# OPA Notes App

This is a small Express.js application that delegates authorization decisions to Open Policy Agent (OPA).

## Requirements
- Node.js
- Docker (for running OPA)

## Run OPA
```bash
docker run -d -p 8181:8181 --name opa openpolicyagent/opa run --server --addr :8181
```

## Upload the policy
```bash
curl -X PUT http://localhost:8181/v1/policies/auth --data-binary @auth.rego
```

## Start the app
```bash
npm install
npm start
```

## Test the app route
```bash
curl -X POST http://localhost:3000/secure \
  -H "Content-Type: application/json" \
  -d '{"user": {"role": "manager", "id": 2}, "resource": "reports", "action": "write"}'
```

## Use Postman
1. Import `OPA-Notes.postman_collection.json` into Postman.
2. Start OPA and your Node app.
3. Run the `Health Check`, `Test OPA evaluation`, and `Test Express /secure` requests.

## Notes
- The app sends authorization requests to OPA at `http://localhost:8181/v1/data/auth/allow` by default.
- You can override the OPA endpoint with `OPA_URL` and server port with `PORT`.
