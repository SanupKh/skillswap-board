# Day 2: User model, register and login

Goal: register and login return a token in Postman.

## 1. Start on the local branch
```cmd
git checkout local
git pull
git branch
```
The branch list must show `* local`.

## 2. Add the Day 2 files
Unzip into your `skillswap-board` folder. Choose **replace** when asked about `server/app.js` (it now includes the auth routes).

New files:
- `server/models/User.js`
- `server/controllers/authController.js`
- `server/routes/authRoutes.js`
- `server/utils/generateToken.js`
- `server/app.js` (updated)

No new packages are needed. `bcryptjs` and `jsonwebtoken` were installed on Day 1.

## 3. Run the server
```cmd
cd server
npm run dev
```
You should see `MongoDB connected` and `Server running`.

## 4. Test in Postman (or the Thunder Client extension in VS Code)
Use method **POST** and header `Content-Type: application/json`. Body type: raw JSON.

**Register:** `http://localhost:5000/api/auth/register`
```json
{
  "name": "Test User",
  "email": "test@example.com",
  "password": "test1234"
}
```
Expected: status **201**, a `token` and a `user` object with no password.

**Login:** `http://localhost:5000/api/auth/login`
```json
{
  "email": "test@example.com",
  "password": "test1234"
}
```
Expected: status **200** with a `token`.

## 5. Test cases to check

| Test | Expected |
|---|---|
| Register with new email | 201, token returned |
| Register the same email again | 409 |
| Register with a missing field | 400 |
| Register with a 3-character password | 400 |
| Register with email `abc` | 400 |
| Login with correct details | 200, token returned |
| Login with wrong password | 401 |
| Login with unknown email | 401 (same message as wrong password) |

## 6. Check the database
In Atlas, open **Database > Browse Collections > skillswap > users**. The password field must look like `$2a$10$...` (a hash), never plain text.

## 7. Commit and push
```cmd
cd ..
git status
git add .
git commit -m "feat: add user model, register and login with JWT"
git push
```
Check that `.env` and `node_modules` are not in `git status`.

## 8. End of day: merge to main
Create a Pull Request on GitHub (base: `main`, compare: `local`), merge it, then sync:
```cmd
git checkout main
git pull
git checkout local
git merge main
git push
```

## Done when
- [ ] Register and login return a token in Postman
- [ ] Password is stored as a hash in the database
- [ ] All 8 test cases above give the expected result
- [ ] Code is pushed and merged to `main`
