# Auth Service API Documentation

## Overview

- Service: auth-service
- Base URL (local): http://localhost:8081
- Content type: application/json
- Authentication: Bearer JWT (for protected endpoints in this and other services)

This document covers public authentication endpoints exposed by auth-service.

## Authentication Model

- Access token: JWT used as Bearer token for API authorization.
- Refresh token: JWT used only with refresh endpoint to rotate and issue a new token pair.
- Signing algorithm: RS256
- Public key endpoint (JWKS): GET /.well-known/jwks.json

### Default token TTL

- Access token expires in 900 seconds (15 minutes)
- Refresh token expires in 1209600 seconds (14 days)

## Endpoints

### 1) Sign up

- Method: POST
- Path: /auth/signup
- Auth required: No
- Success status: 201 Created
- Success body: empty

Request body:

```json
{
  "email": "alice@example.com",
  "username": "alice",
  "password": "P@ssw0rd123"
}
```

Validation rules:

- email: required, valid email format
- username: required, length 3 to 50
- password: required, length 8 to 72

Possible error responses:

- 400 Bad Request

```json
{
  "message": "Invalid request payload"
}
```

- 409 Conflict (duplicate email or username)

```json
{
  "message": "Email already exists: alice@example.com"
}
```

or

```json
{
  "message": "Username already exists: alice"
}
```

cURL:

```bash
curl -X POST http://localhost:8081/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email":"alice@example.com",
    "username":"alice",
    "password":"P@ssw0rd123"
  }'
```

### 2) Login

- Method: POST
- Path: /auth/login
- Auth required: No
- Success status: 200 OK

Request body:

```json
{
  "usernameOrEmail": "alice",
  "password": "P@ssw0rd123"
}
```

Response body:

```json
{
  "accessToken": "<jwt>",
  "refreshToken": "<jwt>",
  "expiresIn": 900
}
```

Notes:

- usernameOrEmail accepts either username or email.
- Successful login revokes prior refresh token for the same user and stores the new one.

Possible error responses:

- 400 Bad Request

```json
{
  "message": "Invalid request payload"
}
```

- 401 Unauthorized

```json
{
  "message": "Invalid username/email or password"
}
```

cURL:

```bash
curl -X POST http://localhost:8081/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "usernameOrEmail":"alice",
    "password":"P@ssw0rd123"
  }'
```

### 3) Refresh token

- Method: POST
- Path: /auth/refresh-token
- Auth required: No
- Success status: 200 OK

Request body:

```json
{
  "refreshToken": "<jwt>"
}
```

Response body:

```json
{
  "accessToken": "<jwt>",
  "refreshToken": "<jwt>",
  "expiresIn": 900
}
```

Behavior:

- Refresh token must exist in storage and not be revoked.
- Refresh token must be unexpired and have claim type=refresh.
- Token subject must match stored user.
- On success, previous refresh token is revoked and a new token pair is issued.

Possible error responses:

- 400 Bad Request

```json
{
  "message": "Invalid request payload"
}
```

- 401 Unauthorized

```json
{
  "message": "Invalid refresh token"
}
```

cURL:

```bash
curl -X POST http://localhost:8081/auth/refresh-token \
  -H "Content-Type: application/json" \
  -d '{
    "refreshToken":"<jwt>"
  }'
```

### 4) JWKS endpoint

- Method: GET
- Path: /.well-known/jwks.json
- Auth required: No
- Success status: 200 OK

Response shape:

```json
{
  "keys": [
    {
      "kty": "RSA",
      "kid": "auth-service-key",
      "use": "sig",
      "alg": "RS256",
      "n": "<base64url-modulus>",
      "e": "AQAB"
    }
  ]
}
```

Use this endpoint for downstream JWT signature verification.

## Token Claims Reference

### Access token claims

- sub: user id
- iss: auth-service
- iat: issued-at timestamp
- exp: expiration timestamp
- type: access
- uid: user id
- preferred_username: username
- roles: array of roles
- scope: space-delimited scopes string

Current scope mapping for USER and ADMIN roles:

- media.read
- media.write
- media.delete

### Refresh token claims

- sub: user id
- iss: auth-service
- iat: issued-at timestamp
- exp: expiration timestamp
- type: refresh

## Global Error Format

Most errors are returned as:

```json
{
  "message": "<error message>"
}
```

Common status codes:

- 400 Bad Request
- 401 Unauthorized
- 403 Forbidden
- 409 Conflict

## Actuator (public)

- GET /actuator/health
- GET /actuator/info

## Quick Test Flow

1. Sign up user
2. Login to get accessToken and refreshToken
3. Call refresh-token with refreshToken
4. Verify token signature against JWKS endpoint
