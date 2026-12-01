# Member 3 package — Priority Management
Branch: `feature/member-3-priority`
Copy these three files. Requires Member 5 migration `priority_rules`.
After copy, integration lead mounts in `src/server.js`: `app.use('/api/admin/priority', require('./routes/priority.routes'));`
Test (after schema migration): GET `/api/admin/priority/rules`, PUT `/api/admin/priority/rules/GENERAL` with JSON `{"rank":4,"enabled":true}` and admin headers.
Commit and push only your module:
`git add src/services/priority.service.js src/controllers/priority.controller.js src/routes/priority.routes.js`
`git commit -m "feat: implement configurable priority rules"`
`git push origin feature/member-3-priority`
