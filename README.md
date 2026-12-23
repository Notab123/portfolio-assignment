# Assignment 2

**Name:** Yernur Kanapiyauly
**Group:** SE-2509

## Objective

In this assignment I made a backend application with Node.js and Express.js for managing portfolio profiles. The app uses MVC, modular routing with `express.Router()`, middleware for validation and logging, and centralized error handling. There is no frontend, all features are tested with Postman.

## Project Structure

```
portfolio-assignment/
├── controllers/
│   └── profileController.js
├── data/
│   └── profiles.json
├── middleware/
│   ├── logger.js
│   └── validateProfile.js
├── models/
│   └── profileModel.js
├── routes/
│   └── profileRoutes.js
├── screenshots/
├── .gitignore
├── app.js
├── package-lock.json
└── package.json
```

## API Endpoints

| Method | Endpoint | Description | Status codes |
|--------|----------|-------------|--------------|
| GET | `/api/profiles` | Get all profiles | 200 |
| GET | `/api/profiles/:id` | Get one profile by id | 200, 404 |
| POST | `/api/profiles` | Create a new profile | 201, 400 |
| PUT | `/api/profiles/:id` | Update a profile | 200, 400, 404 |
| DELETE | `/api/profiles/:id` | Delete a profile | 200, 404 |

Profile fields: `id`, `name`, `email`, `title`, `bio`.

## Step 1: Project Setup

Created a new folder, ran `npm init -y` and installed Express with `npm install express`. In `package.json` I changed the entry point to `app.js` and added a `start` script.

![Step 1 - npm init and npm install express](screenshots/01-setup.png)

## Step 2: Project Structure

Created folders for models, controllers, routes, middleware and data, so routing, logic and data are separate.

![Step 2 - project structure](screenshots/02-structure.png)

## Step 3: Express Server

In `app.js` I created the Express app and set it to listen on port 3000. `express.json()` parses JSON bodies, the logger middleware is connected before the routes, and the profile routes are mounted on `/api/profiles`. After the routes there is a 404 handler for unknown routes and an error handler with four parameters.

![Step 3 - server start](screenshots/03-server.png)

## Step 4: Model

`models/profileModel.js` works with the data. Profiles are stored in `data/profiles.json`, and the model reads and writes this file with the `fs` module. It exports `getAll`, `getById`, `create`, `update` and `remove`. New profiles get the next id automatically. `create` and `update` take only the four profile fields, so extra fields from the request body are ignored.

## Step 5: Controller and Routes

`controllers/profileController.js` handles the requests. Each function calls the model and sends a JSON response. If a profile is not found, it returns 404 with `{ "error": "Profile not found" }`. All functions use `try/catch` and pass errors to `next(err)`.

`routes/profileRoutes.js` uses `express.Router()` and connects each endpoint to its controller function. The validation middleware is added only to POST and PUT.

## Step 6: Middleware and Error Handling

`middleware/logger.js` logs the method and URL of every request with a timestamp.

`middleware/validateProfile.js` checks that `name`, `email`, `title` and `bio` are not empty. If something is wrong, the server returns 400 with a message and the list of missing fields.

In `app.js` the error handler returns 400 for invalid JSON and 500 for other errors, so the server does not crash on bad input.

![Step 6 - logger output and error log](screenshots/04-logger.png)

## Step 7: Testing in Postman

Tested all endpoints in Postman, valid and invalid requests.

### GET /api/profiles

Returns all profiles, status 200.

![GET all profiles](screenshots/05-get-all.png)

### GET /api/profiles/:id

Returns one profile by id.

![GET profile by id](screenshots/06-get-one.png)

### GET /api/profiles/999 (not found)

Returns 404, profile does not exist.

![GET missing profile](screenshots/07-get-404.png)

### POST /api/profiles (valid)

Creates a profile, returns 201 with the created object.

![POST valid](screenshots/08-post-valid.png)

### POST /api/profiles (missing fields)

Returns 400 and the list of missing fields.

![POST missing fields](screenshots/09-post-400.png)

### PUT /api/profiles/:id (valid)

Updates the profile, returns 200 with the updated object.

![PUT valid](screenshots/10-put-valid.png)

### PUT /api/profiles/:id (invalid data)

Returns 400 because `name` is empty and `bio` is missing.

![PUT invalid](screenshots/11-put-400.png)

### PUT /api/profiles/999 (not found)

Returns 404, profile does not exist.

![PUT missing](screenshots/12-put-404.png)

### DELETE /api/profiles/:id

Deletes the profile, returns 200 with the deleted object.

![DELETE profile](screenshots/13-delete.png)

### DELETE /api/profiles/:id (already deleted)

Returns 404 because the profile was already deleted.

![DELETE missing](screenshots/14-delete-404.png)

### Unknown route

Returns 404 with `{ "error": "Route not found" }`.

![Unknown route](screenshots/15-route-404.png)

### Invalid JSON

Returns 400 with `{ "error": "Invalid JSON in request body" }`.

![Invalid JSON](screenshots/16-bad-json.png)

### Server error (500)

To test the 500 handler I put invalid JSON into `data/profiles.json` and sent GET /api/profiles. The server returned 500 with `{ "error": "Internal server error" }` and logged the error in the console.

![Server error](screenshots/17-error-500.png)

## Summary

I started with the project setup and folder structure, then wrote the model, controller and routes, added the logger and validation middleware, and finished with the error handlers in `app.js`. After that I tested all endpoints in Postman, including invalid requests and error cases.

The hardest part was error handling. Malformed JSON and requests without a body should return 400 and not crash the server, so I checked how Express passes these errors to the error middleware. The project helped me understand how routes, controllers and models work together, and how middleware and centralized error handling work in practice.
