# ui-lab — Lab for @lgf-roverbytekok/ui

This repo is a laboratory for design tokens (map → Style Dictionary), Storybook, Syncfusion wrappers and publishing via Verdaccio.

Quick start
1. Install dependencies:
   npm ci

2. Generate tokens and theme:
   npm run build:tokens
   npm run build:theme

3. Start Storybook:
   npm run storybook

4. Build library:
   npm run build-lib

To create a ZIP of the lab:
   npm run zip

Verdaccio (local registry) - publish & consume
- Start Verdaccio:
  docker compose up -d
- Authenticate:
  npm adduser --registry http://localhost:4873
- Publish:
  ./scripts/publish-to-verdaccio.sh
- Consume in an app: add .npmrc.consume to app root and run:
  npm install @lgf-roverbytekok/ui --registry http://localhost:4873
