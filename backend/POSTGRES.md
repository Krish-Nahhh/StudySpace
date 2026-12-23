# StudySpace on Vercel and Neon

Production runs at https://study-space-two.vercel.app. The Vercel project study-space uses frontend as its root. Deploy from the repository root so the build has access to backend. Keep the Vercel option to include files outside the root enabled.

- The production Neon integration study-space-neon supplies DATABASE_URL. JWT_SECRET is a sensitive Vercel variable. Never put either in React environment variables.
- frontend/vercel.json installs both applications. The build runs backend/migrate.js to apply schema.sql before routing traffic. Preview builds need their own isolated database and secret for API testing.
- frontend/api/server.js exports the HTTP server for Express and Socket.IO. Check /api/health for database connectivity. Active chats refresh from PostgreSQL every five seconds to reconcile messages across server instances.
- Run npx vercel deploy --prod --skip-domain from the linked repository root, check the staged build with vercel curl /api/health --deployment <deployment-host>, then use vercel promote <deployment-host>.
- For local development, install dependencies in both directories. Set DATABASE_URL to a separate development database and JWT_SECRET to an independent random secret in backend/.env. Start npm start in backend and frontend separately.

Production began with an empty database. The legacy MongoDB importer requires empty tables and must not be used on the live deployment. Keep legacy credentials separate. Check Render auto-deploy settings before pushing main because the old service also tracks that branch.
