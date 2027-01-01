# Express GenAI

A practice backend for todos and notes, with a text endpoint powered by Google Gemini.

## Built with
Express, TypeScript, TypeORM, MongoDB, Google Gemini, Swagger

## Run it
1. Start MongoDB on port 27017.
2. Create a `.env` file in the project folder containing `GEMINI_API_KEY=your_key`. Git ignores this file, so your key stays private.
3. Run `npm install`, then `npm run start:backend`.

The API runs on port 3001, with docs at `/api-docs`.

## Main endpoints
| Method and path | Purpose |
|---|---|
| `POST /add/user`, `GET /user` | Create and fetch a user |
| `POST /add/todo`, `GET /todos` | Create and list todos |
| `POST /add/note`, `GET /notes` | Create and list notes |
| `POST /text/search` | Send a prompt to Gemini |
