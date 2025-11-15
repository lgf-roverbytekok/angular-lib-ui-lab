# Verdaccio - Local dev registry (Quick guide)

1. Start Verdaccio:
   docker compose up -d

2. Create user:
   npm adduser --registry http://localhost:4873

3. Publish:
   ./scripts/publish-to-verdaccio.sh

4. Consume in app:
   Add .npmrc.consume to app root and npm install @lgf-roverbytekok/ui --registry http://localhost:4873
