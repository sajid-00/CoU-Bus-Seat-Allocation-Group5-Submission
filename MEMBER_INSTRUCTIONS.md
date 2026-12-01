# Member 5 package — Database, Audit & Tests
Branch: `feature/member-5-database-testing`
Copy the included migration, audit service and test into the project.
1. `git switch feature/member-5-database-testing`
2. Copy files into their matching paths.
3. Run `npm test`.
4. Commit: `git add migrations/002_group5_features.sql src/services/audit.service.js tests/schema.test.js`
5. `git commit -m "feat: add group5 schema and audit testing"`
6. `git push origin feature/member-5-database-testing`
Migration should be run by integration lead after review: `npm run migrate`.
