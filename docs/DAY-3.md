# Day 3: Auth middleware, validation, error handler, profile endpoints

Goal: a protected route returns 401 without a token.

## 1. Start on the local branch
```cmd
git checkout local
git pull
git branch
```
The list must show `* local`.

## 2. Install one new package
```cmd
cd server
npm install express-validator
```

## 3. Add the Day 3 files
Unzip into your `skillswap-board` folder. Choose **replace** for any file that already exists.

New files:
- `server/middleware/authMiddleware.js` (checks the token)
- `server/middleware/validators.js` (input rules)
- `server/middleware/errorHandler.js` (one place for errors)
- `server/controllers/userController.js`
- `server/routes/userRoutes.js`
- `server/utils/publicUser.js`

Updated files (replace):
- `server/app.js`
- `server/controllers/authController.js`
- `server/routes/authRoutes.js`

## 4. Run the server
```cmd
npm run dev
```
You should see `MongoDB connected` and `Server running`.

## 5. Test in Thunder Client
First log in (`POST /api/auth/login`) and copy the `token` from the response.

For the protected routes, open the **Auth** tab, choose **Bearer**, and paste the token. (Or add a header `Authorization` with the value `Bearer <token>`.)

| Test | Request | Expected |
|---|---|---|
| No token | GET `/api/users/me` | 401 |
| Fake token | GET `/api/users/me` with token `abc` | 401 |
| Valid token | GET `/api/users/me` | 200 and your user, no password |
| Update profile | PUT `/api/users/me` with body below | 200, skills lowercase and trimmed |
| Empty name | PUT `/api/users/me` with `{"name": ""}` | 400 |
| Skills not a list | PUT `/api/users/me` with `{"offers": "guitar"}` | 400 |
| Try to change email | PUT `/api/users/me` with `{"email": "hack@x.com"}` | 200, email unchanged |
| Bad register email | POST `/api/auth/register` with email `abc` | 400 |
| Missing login password | POST `/api/auth/login` with only an email | 400 |
| Unknown route | GET `/api/nothing` | 404 |

Body for the update test:
```json
{
  "name": "Test User",
  "bio": "I love music and learning new things",
  "location": "Kathmandu",
  "offers": ["Guitar ", "excel"],
  "wants": ["Cooking", "Spanish"]
}
```
Expected `offers`: `["guitar", "excel"]`.

## 6. Check the database
In Atlas, open **Browse Collections > skillswap > users** and confirm the skills are saved in lowercase.

## 7. Commit and push (from the skillswap-board folder)
```cmd
git status
git add .
git commit -m "feat: add auth middleware, validation, error handler and profile endpoints"
git push
```
Check that `.env` and `node_modules` are not in `git status`.

## 8. End of day: merge to main
Pull request title:
```
feat: Day 3 auth middleware, validation and profile endpoints
```
Pull request description:
```
Adds JWT auth middleware that protects routes and returns 401 without a valid token.
Adds express-validator rules, a central error handler and GET/PUT /api/users/me.
Profile updates only allow safe fields and store skills trimmed, lowercase and unique.
```
After merging, sync your computer:
```cmd
git checkout main
git pull
git checkout local
git merge main
git push
```

## Done when
- [ ] Protected route returns 401 without a token
- [ ] GET and PUT `/api/users/me` work with a token
- [ ] Skills are saved lowercase and trimmed
- [ ] All tests above give the expected result
- [ ] Code is pushed and merged to `main`
