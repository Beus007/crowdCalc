# Crowd Calculator

Et værktøj til at beregne hvor mange mennesker der er plads til i et givet område.

## Funktioner

- 🗺️ Interaktivt kort med satellit-billeder
- 📏 Tegn polygoner for at måle areal
- 👥 Beregn antal personer baseret på forskellig folketæthed
- 👁️ **Visuel densitetsvisning** - Se realistiske top-down person-illustrationer i et 2×2 meter grid
- ✋ **Manuel Position Editor** - Placer personer manuelt via drag-and-drop interface
- 📍 Søg efter adresser og steder
- 💾 Gem og genindlæs forvalgte områder
- 📱 **Fuldt responsivt design** - Optimeret til både desktop og mobile
  - Desktop: Sidepanel med kort ved siden, tegne-knapper på kortet (højre side)
  - Mobile: Panel ovenpå, kort nedenunder med samme overlay-kontroler

## Sådan bruger du appen

### Åbn i browser

**Metode 1: Dobbelt-klik på index.html**
- Presets vil blive indlæst fra JavaScript fallback
- Alle funktioner virker fint

**Metode 2: Kør en lokal server (anbefalet)**

Med Python 3:
```bash
cd crowdcalc
python -m http.server 8000
```

Derefter åbn: http://localhost:8000

Med Node.js (hvis du har `npx` installeret):
```bash
cd crowdcalc
npx serve
```

### Brug værktøjet

1. **Vælg et forudvalgt område** fra dropdown-menuen, eller
2. **Søg efter et sted** i søgefeltet, eller
3. **Tegn manuelt** ved at klikke "Tegn polygon" og klikke på kortet

4. **Juster folketæthed:**
   - Brug slider til at vælge mellem 1-5 personer/m²
   - Standard er 2.5 personer/m²
   - Trinvist justerbar med 0.25 personer/m²
   - Beskrivende tekst opdateres automatisk baseret på tæthed
   - **Visuel hjælp:** Se en live-visualisering af hvordan 2×2 meter (4 m²) ser ud med den valgte tæthed

5. **Se resultaterne:**
   - Areal vises i m²
   - Antal personer beregnes automatisk

### Administrer forvalg

Under "Admin" kan du:
- Gemme det aktuelle polygon som et nyt forvalg
- Eksportere alle forvalg som JSON
- Importere forvalg fra JSON
- Slette forvalg (sletninger er permanente - forvalg genindlæses ikke fra fil)

### Manuel Position Editor (NYT!)

Under "Admin" findes nu også en manuel position editor hvor du kan:
1. **Vælg antal personer** (1-30)
2. **Klik "Start placering"** for at åbne editoren
3. **Klik på griddet** for at placere personer (vises som nummererede firkanter)
4. **Træk personer** for at flytte dem til optimal position
5. **Klik "Gem positioner"** når alle personer er placeret
6. **Eksportér alle positioner** som JSON for backup

De gemte positioner vil automatisk blive brugt i visualiseringen når densiteten matcher!

## Forudvalgte områder

Appen kommer med følgende forudvalgte områder:

- **Rådhuspladsen, København** - Københavns centrale torv
- **Flakhaven, Odense** - Odense bymidte
- **Lady Gaga, Copacabana** - Lady Gaga's koncert på Copacabana-stranden (Rio hævdede 2.1M deltagere, men [BBC Verify's analyse](https://www.bbc.com/news/articles/cm20rg0vvp9o) viste at dette var stærkt overdrevet)
- **Christiansborg Slotsplads** - Pladsen foran Christiansborg

## Teknisk information

### Teknologier

- **Leaflet** - Interaktivt kort
- **Leaflet.Draw** - Tegneværktøjer
- **Turf.js** - Geografiske beregninger
- **Nominatim** - Adresse-søgning (OpenStreetMap)
- **LocalStorage** - Gem dine forvalg i browseren

### Crowd Density Reference

Visualiseringen af folketæthed er baseret på:
- [Prof. G. Keith Still's forskning i crowd density](https://www.gkstill.com/Support/crowd-density/CrowdDensity-1.html) - Prof. Still er en internationalt anerkendt ekspert i crowd safety og crowd risk analysis
- [BBC Verify - Lady Gaga concert analyse](https://www.bbc.com/news/articles/cm20rg0vvp9o) - BBC's analyse af crowd density ved Lady Gaga koncerten i Rio (maj 2025)
- [CPLRF Safety Advisory Group - Event Crowd Density Descriptor](https://www.cambridge.gov.uk/media/7325/app-10-event-crowd-density-descriptor.pdf) - Cambridge City Council's officielle retningslinjer for event crowd density

**Vejledende tætheder:**
- **1-2 pers./m²**: Komfortabel - folk kan bevæge sig frit omkring (UK Event Guidance anbefaler 2 pers./m²)
- **3-4 pers./m²**: Tæt pakket - man skal skubbe folk til siden for at komme frem (UK guidance for kø-systemer: 4 pers./m²)
- **5 pers./m²**: Øvre grænse for stående/viewing områder - ingen kan bevæge sig og folk bliver mast

### Filer

- `index.html` - Hovedfil
- `assets/app.js` - JavaScript logik
- `assets/style.css` - Styling
- `presets.json` - Forudvalgte områder (fallback i app.js)
- `OPTIMAL_POSITIONS.md` - Detaljerede beregninger af optimale positioner for 4-20 personer

## Ændringer

### 2024-11-12
- ✅ Rettet bug hvor presets ikke blev indlæst korrekt
- ✅ Tilføjet fallback for presets direkte i JavaScript
- ✅ Forbedret console logging for debugging
- ✅ Rettet stavefejl: "Rådhudspladsen" → "Rådhuspladsen"
- ✅ Appen virker nu både med og uden lokal server
- ✅ Ændret folketæthed fra dropdown til slider (1-5 pers./m², trin: 0.25, standard: 2.5)
- ✅ Tilføjet dynamisk beskrivende tekst for forskellige tætheder
- ✅ Forbedret visuelt design med farvekodet slider (grøn → gul → rød)
- ✅ **Ny funktion:** Visuel densitetsvisning - 2×2 meter grid der opdateres live
- ✅ Detaljeret 20×20 grid (10cm × 10cm kvadrater) for præcis visualisering
- ✅ Tykkere linjer for hver meter, tyndere linjer for 10cm-delinger
- ✅ Realistiske top-down person-illustrationer (50cm × 30cm footprint)
- ✅ 4 forskellige person-designs for variation og realisme
- ✅ Baseret på Prof. G. Keith Still's crowd density forskning
- ✅ Intelligent distribution med overlap-prevention (5×3 ruder per person = 50cm × 30cm)
- ✅ Billeder strækkes til eksakt 50cm × 30cm for optimal visualisering
- ✅ **Manuelt optimerede positioner** - håndplaceret for maksimal afstand og balance
- ✅ Jævn fordeling over hele 2×2 meter området
- ✅ **Hardcodede optimale layouts** for 4-20 personer (manuelt placeret)
- ✅ Hver position nøje justeret for perfekt visualisering
- ✅ Automatisk fallback til beregnet grid-layout for andre antal
- ✅ **NYHED: Manuel Position Editor** - placer personer manuelt via drag-and-drop interface
- ✅ Manuelle positioner gemmes i localStorage og bruges automatisk
- ✅ Eksportér/importér funktion for deling af optimale positioner
- ✅ Forbedret UI-organisering med sektion-bokse for bedre struktur
- ✅ Fjernet geolokation funktionalitet ("Min placering")
- ✅ **Rettet preset persistens** - slettede forvalg forbliver slettet (genindlæses ikke fra fil)
- ✅ Forkortede knap-labels: "Rediger", "Ryd" (simplere UI)
- ✅ Tilføjet BBC Verify som kilde - analyse af Lady Gaga koncert crowd density
- ✅ Flyttet kilder til under beregninger for bedre layout
- ✅ Tilføjet Digital 1st footer med logo og kontaktlinks (email og LinkedIn)
- ✅ **Fuldt responsivt design for mobile**:
  - Panel vises først, kort nedenunder
  - Kort fylder 60vh (minimum 400px) på mobile
  - Optimeret layout for touchskærme
- ✅ **Tegne-knapper flyttet til kortet** (højre side overlay på både desktop og mobile)
- ✅ Mere intuitivt - knapperne er hvor man tegner
- ✅ Hover-effekter på map controls (løft og skygge)
- ✅ Flotte fade-in animationer når tætheden ændres

## Licens

Dette er et uddannelsesprojekt.

