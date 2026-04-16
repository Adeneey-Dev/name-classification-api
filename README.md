# HNG Backend Stage 0 — Name Classification API

A simple REST API that classifies a name by gender using the [Genderize.io](https://genderize.io) API.

## 🚀 Live URL

> https://name-classification-api-adeneey-dev178-13p0zrbm.leapcell.dev

## 📌 Endpoint

### `GET /api/classify?name={name}`

**Success Response (200)**

```json
{
  "status": "success",
  "data": {
    "name": "john",
    "gender": "male",
    "probability": 0.99,
    "sample_size": 1234,
    "is_confident": true,
    "processed_at": "2026-04-11T10:00:00.000Z"
  }
}
```

**Error Responses**

| Status  | Meaning                           |
| ------- | --------------------------------- |
| 400     | Missing or empty `name` parameter |
| 422     | `name` is not a string            |
| 500/502 | Server or upstream failure        |

```json
{ "status": "error", "message": "<reason>" }
```

## 🔧 Run Locally

```bash
git clone https://github.com/Adeneey-Dev/name-classification-api
cd hng-backend-stage0
npm install
npm run dev
```

Then test:
GET http://localhost:3000/api/classify?name=james

## 🛠️ Tech Stack

- Node.js + Express
- Axios (HTTP client)
- CORS enabled (`Access-Control-Allow-Origin: *`)
- Deployed on Leapcell

PORT=3000

# Make sure you're in the project root

git add .
git commit -m "feat: add GET /api/classify endpoint with genderize.io integration"
git push origin main

# Success case

curl "https://name-classification-api-adeneey-dev178-13p0zrbm.leapcell.dev/api/classify?name=james"

# Missing name (400)

curl "https://name-classification-api-adeneey-dev178-13p0zrbm.leapcell.dev/api/classify"

# Empty name (400)

curl "https://name-classification-api-adeneey-dev178-13p0zrbm.leapcell.dev/api/classify?name="

Expected success output:
{
"status": "success",
"data": {
"name": "james",
"gender": "male",
"probability": 0.99,
"sample_size": 4356,
"is_confident": true,
"processed_at": "2026-04-11T10:00:00.000Z"
}
}

🧩 Key Logic Summary
Field Rules
sample_size Renamed from count
is_confident probability >= 0.7 AND sample_size >= 100
processed_at new Date().toISOString() — dynamic, never hardcoded
Edge case gender === null or count === 0 → 200 with error status
