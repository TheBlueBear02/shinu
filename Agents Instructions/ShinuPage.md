# Shinu page behavior

## Data source

- The app fetches `data/sentences.json`.
- Expected shape:
  - `yes`: array of strings
  - `no`: array of strings

## Sentence selection

- On load, the app randomly prefers either `yes` or `no` first.
- If the preferred branch is empty, it falls back to the other branch.
- If both are empty, an error message is shown.

## Background color rules (result theme)

The page background reflects which branch the displayed sentence came from:

- **Yes**: `body.result-yes` → green background.
- **No**: `body.result-no` → red background.
- **Loading / error / no data**: no result class is applied (default background).

Implementation notes:

- Theme classes are toggled in `app.js` via `setResultTheme(key)`.
- Colors are defined in `styles.css` using `body.result-yes` / `body.result-no`.

## Typography

- The main sentence text size/weight is controlled by `.output { font-size: clamp(...); font-weight: ... }` in `styles.css`.

