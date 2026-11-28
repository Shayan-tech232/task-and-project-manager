# Question 2 — Task and Project Manager

1. Install Node.js 22+ and start MongoDB Community locally, or use a MongoDB Atlas database.
2. In this folder (beside package.json), run `npm install`. 
3. Set MONGO_URI to your exam database. The sample URI works for a local MongoDB server. Replace the JWT_SECRET placeholder with a private random value. Generate one with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`.
4. Run `npm run seed` to create the demo users, projects and tasks. Then run `npm run dev` and open the local frontend URL printed by Vite (normally http://localhost:5173).
5. To serve the production build instead, run `npm run build`, then `npm start` and open http://localhost:5000 (or the PORT set in .env).

## Test users created by the seed command

| Name | Email | Demo password | Project | Task |
| --- | --- | --- | --- | --- |
| Shayan | shayan@gmail.com | shayan789 | Mobile App | Build Mobile App For Restaurant |
| Zain | zain@gmail.com | zain456123 | Ecommerce App | Build Ecommerce App |

I personally tested these demo accounts on Mongo DB compass and it runs successfully . These are fictional accounts for a dedicated exam database. Re-running the seed preserves existing accounts and workspaces. Register creates an empty account. Each account can use its own project names and move tasks between its projects. Deleting a project also deletes its tasks.
