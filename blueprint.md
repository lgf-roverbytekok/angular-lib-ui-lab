# Blueprint included in repo (summary)
- Map tokens (figma.tokens.json) -> tokens.generated.json via scripts/map-tokens.js
- Style Dictionary builds variables.css, _variables.scss, tokens.ts into projects/ui/src/lib/theme/tokens/
- Build-time theme compilation for Syncfusion from projects/ui/src/styles/syncfusion-theme.scss -> custom-syncfusion.css
- Sample components: Button (pure) and SfButton (Syncfusion wrapper)
- Storybook configured to import variables.css and custom-syncfusion.css
- CI templates included for build and publish
- Verdaccio docker-compose + config included for local registry testing
