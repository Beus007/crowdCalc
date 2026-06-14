/* 
 * CLEAN PAINT FUNCTION REDESIGN
 * 
 * Key insight: Store ONE unified polygon per density level
 * This eliminates opacity layering at the data structure level
 */

// ============================================================================
// DATA STRUCTURE
// ============================================================================

// Instead of: paintedAreas = [{polygon, density}, ...] (multiple per density)
// Use: paintedAreasByDensity = Map<density, GeoJSON> (ONE per density)
const paintedAreasByDensity = new Map(); // density -> GeoJSON polygon
const densityLayers = new Map(); // density -> L.Polygon (for rendering)

// Current stroke state
let currentStrokeCircles = []; // Array of GeoJSON circles from current stroke
let visualFeedbackLayer = null; // Temporary layer for visual feedback

// ============================================================================
// CORE PAINTING FUNCTIONS
// ============================================================================

/**
 * Add a brush circle at the given location
 */
function addBrushCircle(latlng) {
  const circle = turf.circle([latlng.lng, latlng.lat], brushSize, {
    steps: 64,
    units: 'meters'
  });
  currentStrokeCircles.push(circle);
  updateVisualFeedback();
}

/**
 * Union all circles in current stroke into one polygon
 */
function unionCurrentStroke() {
  if (currentStrokeCircles.length === 0) return null;
  
  let result = currentStrokeCircles[0];
  for (let i = 1; i < currentStrokeCircles.length; i++) {
    try {
      result = turf.union(result, currentStrokeCircles[i]);
    } catch (e) {
      console.warn('Union failed:', e);
    }
  }
  return result;
}

/**
 * Finalize the current stroke and merge with painted areas
 */
function finalizeStroke() {
  const newStrokePolygon = unionCurrentStroke();
  if (!newStrokePolygon) {
    currentStrokeCircles = [];
    return;
  }
  
  // Get existing polygon for this density (or null if none exists)
  const existingPolygon = paintedAreasByDensity.get(selectedDensity) || null;
  
  // Union with existing same-density polygon
  let unifiedPolygon = newStrokePolygon;
  if (existingPolygon) {
    try {
      unifiedPolygon = turf.union(existingPolygon, newStrokePolygon);
    } catch (e) {
      console.warn('Union failed:', e);
      unifiedPolygon = newStrokePolygon; // Fallback to just new stroke
    }
  }
  
  // Subtract new stroke from all other density levels
  paintedAreasByDensity.forEach((otherPolygon, otherDensity) => {
    if (otherDensity !== selectedDensity) {
      try {
        const difference = turf.difference(otherPolygon, newStrokePolygon);
        if (difference && difference.geometry && turf.area(difference) > 0.1) {
          paintedAreasByDensity.set(otherDensity, difference);
          updateDensityLayer(otherDensity, difference);
        } else {
          // Area completely covered - remove it
          paintedAreasByDensity.delete(otherDensity);
          removeDensityLayer(otherDensity);
        }
      } catch (e) {
        console.warn('Difference failed:', e);
      }
    }
  });
  
  // Store unified polygon for this density
  paintedAreasByDensity.set(selectedDensity, unifiedPolygon);
  updateDensityLayer(selectedDensity, unifiedPolygon);
  
  // Clear current stroke
  currentStrokeCircles = [];
  clearVisualFeedback();
  updateOutputs();
}

/**
 * Update the Leaflet polygon layer for a density level
 */
function updateDensityLayer(density, geoJSON) {
  // Remove old layer if exists
  removeDensityLayer(density);
  
  // Create new layer
  const color = getDensityColor(density);
  const temp = L.geoJSON(geoJSON);
  temp.eachLayer(function(layer) {
    if (layer instanceof L.Polygon) {
      const polygon = L.polygon(layer.getLatLngs(), {
        color: color,
        weight: 2,
        opacity: 0.2,
        fillColor: color,
        fillOpacity: 0.2
      });
      polygon.addTo(drawnItems);
      densityLayers.set(density, polygon);
    }
  });
}

/**
 * Remove the layer for a density level
 */
function removeDensityLayer(density) {
  const layer = densityLayers.get(density);
  if (layer) {
    drawnItems.removeLayer(layer);
    densityLayers.delete(density);
  }
}

/**
 * Update visual feedback during painting
 */
function updateVisualFeedback() {
  // Clear old feedback
  clearVisualFeedback();
  
  // Union current stroke
  const strokePolygon = unionCurrentStroke();
  if (!strokePolygon) return;
  
  // Union with existing same-density area for preview
  const existingPolygon = paintedAreasByDensity.get(selectedDensity);
  let previewPolygon = strokePolygon;
  if (existingPolygon) {
    try {
      previewPolygon = turf.union(existingPolygon, strokePolygon);
    } catch (e) {
      previewPolygon = strokePolygon;
    }
  }
  
  // Show preview with lighter opacity
  const color = getDensityColor(selectedDensity);
  const temp = L.geoJSON(previewPolygon);
  temp.eachLayer(function(layer) {
    if (layer instanceof L.Polygon) {
      const polygon = L.polygon(layer.getLatLngs(), {
        color: color,
        weight: 2,
        opacity: 0.15,
        fillColor: color,
        fillOpacity: 0.15
      });
      polygon.addTo(visualFeedbackLayer);
    }
  });
}

/**
 * Clear visual feedback
 */
function clearVisualFeedback() {
  if (visualFeedbackLayer) {
    visualFeedbackLayer.clearLayers();
  }
}

/**
 * Clear all painted areas
 */
function clearAllPaintedAreas() {
  paintedAreasByDensity.clear();
  densityLayers.forEach(layer => drawnItems.removeLayer(layer));
  densityLayers.clear();
  currentStrokeCircles = [];
  clearVisualFeedback();
  updateOutputs();
}

/**
 * Update outputs (area and people count)
 */
function updateOutputs() {
  let totalArea = 0;
  let totalPeople = 0;
  
  paintedAreasByDensity.forEach((geoJSON, density) => {
    const area = turf.area(geoJSON);
    totalArea += area;
    totalPeople += Math.floor(area * density);
  });
  
  areaOutEl.textContent = formatNumber(totalArea);
  peopleOutEl.textContent = formatNumber(totalPeople);
}

// ============================================================================
// ADVANTAGES OF THIS APPROACH
// ============================================================================

/*
1. SIMPLICITY
   - One polygon per density = no opacity layering possible
   - Clear data structure: Map<density, polygon>
   - Less code, easier to understand

2. PERFORMANCE
   - Fewer polygons on map = better rendering performance
   - No need to check for overlaps (union handles it automatically)

3. CORRECTNESS
   - Impossible to have overlapping same-density polygons
   - Visual feedback matches final result exactly

4. MAINTAINABILITY
   - Clear separation: data structure vs rendering
   - Easy to add features (undo, export, etc.)
   - Easy to debug (just check the Map)
*/

