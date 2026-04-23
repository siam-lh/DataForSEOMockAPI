# Mock DataForSEO Backlinks API

A static mock server that mimics the DataForSEO `/v3/backlinks/backlinks/live` endpoint.

## Setup

```bash
npm install
node index.js
```

The server starts on **port 3000** by default. Set `PORT` env variable to change it.

## Credentials

| Field    | Value                    |
|----------|--------------------------|
| Username | `siam@leemonhive.com`    |
| Password | `password`               |

> **Note:** Update `VALID_PASS` in `index.js` to your real password before deploying.

## Usage

Exactly the same curl command as the real DataForSEO API:

```bash
login="siam@leemonhive.com"
password="password"
cred="$(printf ${login}:${password} | base64)"

curl --location --request POST "http://localhost:3000/v3/backlinks/backlinks/live" \
  --header "Authorization: Basic ${cred}" \
  --header "Content-Type: application/json" \
  --data-raw '[
    {
      "target": "forbes.com",
      "mode": "as_is",
      "filters": ["dofollow", "=", true],
      "limit": 5
    }
  ]'
```

## Authentication

- Uses **HTTP Basic Auth** (Base64-encoded `username:password`)
- Returns `401` if the `Authorization` header is missing
- Returns `403` if credentials are wrong
- Returns `404` for any unrecognized route

## Response

Always returns the same static JSON payload with 5 backlink items for `forbes.com`.
