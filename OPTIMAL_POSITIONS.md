# Optimal Person Positions for 2×2 Meter Grid (Equal Spacing)

**Goal**: Distance to edges = Distance between people

Each person occupies **5×3 small grid squares (50cm × 30cm)**.

## Equal Spacing Algorithm

For a grid with `cols` columns and `rows` rows:

1. Divide the grid into `(cols + 1) × (rows + 1)` equal segments
2. Place each person at the center of their segment

```
Person Position:
X = (column + 1) / (cols + 1)
Y = (row + 1) / (rows + 1)
```

This ensures:
- **Distance from left edge to first person = Distance between adjacent people**
- **Distance between adjacent people = Distance from last person to right edge**
- Same principle applies vertically

## Optimal Layouts (4-20 people)

### 4 People - 2×2 Grid
```
Grid segments: 3×3
Positions:
Person 1: (0.333, 0.333)  [Col 0, Row 0]
Person 2: (0.667, 0.333)  [Col 1, Row 0]
Person 3: (0.333, 0.667)  [Col 0, Row 1]
Person 4: (0.667, 0.667)  [Col 1, Row 1]

Spacing: 33.3% to edges and between people (both directions)
```

### 5-6 People - 3×2 Grid
```
Grid segments: 4×3
Positions:
Person 1: (0.250, 0.333)  [Col 0, Row 0]
Person 2: (0.500, 0.333)  [Col 1, Row 0]
Person 3: (0.750, 0.333)  [Col 2, Row 0]
Person 4: (0.250, 0.667)  [Col 0, Row 1]
Person 5: (0.500, 0.667)  [Col 1, Row 1]
Person 6: (0.750, 0.667)  [Col 2, Row 1]

Horizontal spacing: 25% 
Vertical spacing: 33.3%
```

### 7-9 People - 3×3 Grid
```
Grid segments: 4×4
Positions:
Person 1: (0.250, 0.250)  [Col 0, Row 0]
Person 2: (0.500, 0.250)  [Col 1, Row 0]
Person 3: (0.750, 0.250)  [Col 2, Row 0]
Person 4: (0.250, 0.500)  [Col 0, Row 1]
Person 5: (0.500, 0.500)  [Col 1, Row 1]
Person 6: (0.750, 0.500)  [Col 2, Row 1]
Person 7: (0.250, 0.750)  [Col 0, Row 2]
Person 8: (0.500, 0.750)  [Col 1, Row 2]
Person 9: (0.750, 0.750)  [Col 2, Row 2]

Spacing: 25% both directions (perfect square distribution)
```

### 10-12 People - 4×3 Grid
```
Grid segments: 5×4
Positions:
Person 1: (0.200, 0.250)   [Col 0, Row 0]
Person 2: (0.400, 0.250)   [Col 1, Row 0]
Person 3: (0.600, 0.250)   [Col 2, Row 0]
Person 4: (0.800, 0.250)   [Col 3, Row 0]
Person 5: (0.200, 0.500)   [Col 0, Row 1]
Person 6: (0.400, 0.500)   [Col 1, Row 1]
Person 7: (0.600, 0.500)   [Col 2, Row 1]
Person 8: (0.800, 0.500)   [Col 3, Row 1]
Person 9: (0.200, 0.750)   [Col 0, Row 2]
Person 10: (0.400, 0.750)  [Col 1, Row 2]
Person 11: (0.600, 0.750)  [Col 2, Row 2]
Person 12: (0.800, 0.750)  [Col 3, Row 2]

Horizontal spacing: 20%
Vertical spacing: 25%
```

### 13-16 People - 4×4 Grid
```
Grid segments: 5×5
Positions:
Person 1: (0.200, 0.200)   [Col 0, Row 0]
Person 2: (0.400, 0.200)   [Col 1, Row 0]
Person 3: (0.600, 0.200)   [Col 2, Row 0]
Person 4: (0.800, 0.200)   [Col 3, Row 0]
Person 5: (0.200, 0.400)   [Col 0, Row 1]
Person 6: (0.400, 0.400)   [Col 1, Row 1]
Person 7: (0.600, 0.400)   [Col 2, Row 1]
Person 8: (0.800, 0.400)   [Col 3, Row 1]
Person 9: (0.200, 0.600)   [Col 0, Row 2]
Person 10: (0.400, 0.600)  [Col 1, Row 2]
Person 11: (0.600, 0.600)  [Col 2, Row 2]
Person 12: (0.800, 0.600)  [Col 3, Row 2]
Person 13: (0.200, 0.800)  [Col 0, Row 3]
Person 14: (0.400, 0.800)  [Col 1, Row 3]
Person 15: (0.600, 0.800)  [Col 2, Row 3]
Person 16: (0.800, 0.800)  [Col 3, Row 3]

Spacing: 20% both directions (perfect square distribution)
```

### 17-20 People - 5×4 Grid
```
Grid segments: 6×5
Positions:
Person 1: (0.167, 0.200)   [Col 0, Row 0]
Person 2: (0.333, 0.200)   [Col 1, Row 0]
Person 3: (0.500, 0.200)   [Col 2, Row 0]
Person 4: (0.667, 0.200)   [Col 3, Row 0]
Person 5: (0.833, 0.200)   [Col 4, Row 0]
Person 6: (0.167, 0.400)   [Col 0, Row 1]
Person 7: (0.333, 0.400)   [Col 1, Row 1]
Person 8: (0.500, 0.400)   [Col 2, Row 1]
Person 9: (0.667, 0.400)   [Col 3, Row 1]
Person 10: (0.833, 0.400)  [Col 4, Row 1]
Person 11: (0.167, 0.600)  [Col 0, Row 2]
Person 12: (0.333, 0.600)  [Col 1, Row 2]
Person 13: (0.500, 0.600)  [Col 2, Row 2]
Person 14: (0.667, 0.600)  [Col 3, Row 2]
Person 15: (0.833, 0.600)  [Col 4, Row 2]
Person 16: (0.167, 0.800)  [Col 0, Row 3]
Person 17: (0.333, 0.800)  [Col 1, Row 3]
Person 18: (0.500, 0.800)  [Col 2, Row 3]
Person 19: (0.667, 0.800)  [Col 3, Row 3]
Person 20: (0.833, 0.800)  [Col 4, Row 3]

Horizontal spacing: 16.7%
Vertical spacing: 20%
```

## Summary

- **Square layouts** (4, 9, 16 people) provide perfectly balanced equal spacing
- **Near-square layouts** minimize difference between horizontal and vertical spacing
- All layouts guarantee: **edge distance = inter-person distance**
- Layouts prioritize visual balance over maximum horizontal spread

### Key Principle
```
For 9 people in 3×3 grid:
┌─────25%─────┬─────25%─────┬─────25%─────┬─────25%─────┐
│             │             │             │             │
│    25%      ●     25%     ●     25%     ●    25%     │
│             │             │             │             │
├─────────────┼─────────────┼─────────────┤─────────────┤
│             │             │             │             │
│    25%      ●     25%     ●     25%     ●    25%     │
│             │             │             │             │
├─────────────┼─────────────┼─────────────┤─────────────┤
│             │             │             │             │
│    25%      ●     25%     ●     25%     ●    25%     │
│             │             │             │             │
└─────25%─────┴─────25%─────┴─────25%─────┴─────25%─────┘

All gaps = 25% (perfectly equal spacing)
```
