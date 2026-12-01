# PhishNet – Campus Phishing Reporting & Alert Portal

SIT725 Task 4.2P – Add a Database

## Stack
Node.js · Express · MongoDB (Mongoose) · Materialize CSS · jQuery

## Data model – `PhishReport`
| Field | Type | Notes |
|---|---|---|
| reporterEmail | String | required |
| emailSubject | String | required |
| suspiciousUrl | String | required |
| threatLevel | String | low / medium / high |
| status | String | pending / verified / false-alarm |
| reportedAt | Date | defaults to now |

## API
- `GET /api/reports` – list all reports from MongoDB
- `POST /api/reports` – save a new report

## Run locally
```bash
npm install
npm run seed     # loads 5 sample phishing reports
npm start        # http://localhost:3000
```
MongoDB must be running locally (`mongodb://127.0.0.1:27017/phishnetDB`), or set `MONGO_URI`.

## Structure
```
models/PhishReport.js
controllers/reportController.js
routes/reportRoutes.js
public/ (index.html, js/app.js, css/style.css)
seed.js
server.js
```
