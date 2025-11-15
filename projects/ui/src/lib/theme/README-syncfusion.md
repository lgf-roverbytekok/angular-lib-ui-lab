# Syncfusion theme integration notes

This folder contains the theme outputs and integration helpers for Syncfusion.

How it works:
1. run `npm run build:tokens` to generate `_variables.scss` in projects/ui/src/lib/theme/tokens/
2. run `npm run build:theme` to compile projects/ui/src/styles/syncfusion-theme.scss into projects/ui/src/lib/theme/custom-syncfusion.css
3. Import the produced `custom-syncfusion.css` (and variables.css) in Storybook and in the consuming application BEFORE Syncfusion components render.

Security / License:
- Do not commit license keys. The consuming app must register Syncfusion license (registerLicense) during app bootstrap.
