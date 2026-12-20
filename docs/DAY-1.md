# Day 1: Setup and database connection

Goal: the server starts and logs a database connection.

## 1. Add these files to your project
Copy the `server` folder contents, `client/.gitkeep` and `docs/DAY-1.md` from the zip into your `skillswap-board` folder. Keep your own root `.gitignore` and `README.md`.

## 2. Create the MongoDB Atlas cluster
1. Sign up at mongodb.com/atlas and create a free **M0** cluster.
2. **Database Access** > Add Database User. Choose a username and password. Prefer letters and numbers only in the password.
3. **Network Access** > Add IP Address > Allow access from anywhere (0.0.0.0/0). This is fine for development.
4. **Database** > Connect > Drivers. Copy the connection string.
5. Put the database name `skillswap` after the host, before the `?`.

## 3. Create your .env file (PowerShell)
```powershell
cd server
Copy-Item .env.example .env
```
Open `.env` and set `MONGO_URI` (with your username and password filled in) and a long random `JWT_SECRET`. Never commit `.env`.

## 4. Install packages
```powershell
npm install express mongoose dotenv cors bcryptjs jsonwebtoken
npm install --save-dev nodemon
```
`bcryptjs` is used instead of `bcrypt` because it installs on Windows without build tools. The API is the same for our needs.

## 5. Run the server
```powershell
npm run dev
```
Expected output:
```
MongoDB connected: <your-cluster-host>
Server running on http://localhost:5000
```
Open http://localhost:5000/api/health in the browser. You should see `{"success":true,"message":"SkillSwap API is running"}`.

## 6. Commit (from the skillswap-board folder, on the local branch)
```powershell
git status
git add .
git commit -m "chore: server setup with express and mongodb connection"
git push
```
Check that `.env` and `node_modules` do not appear in `git status`.

## Done when
- [ ] Server starts and logs a database connection
- [ ] /api/health returns success
- [ ] Code is pushed to the `local` branch
