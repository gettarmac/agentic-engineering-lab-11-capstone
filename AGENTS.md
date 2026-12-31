# Fernrow: rules for agents

Fernrow runs plot letting for allotment societies in England. This repository is one Node service
with nothing to install.

## Running it

- `node --test` runs every test. All of them pass before a change is finished, and none is skipped.
- `node server.js` serves the app on port 3000.

## How the code is laid out

- `lib/app.js` routes a request to a handler. Handlers take `{ memberId, params, body }` and return
  `{ status, body, headers }`, or throw `HttpError`.
- The data is one JSON file per table, in the folder `lib/db.js` reads. Read and write it through
  `readTable` and `writeTable` on every call, never at start-up, because the tests point
  `FERNROW_DATA` at a scratch folder per test. A table whose file does not exist is empty.
- Feature flags are in `flags.json` in the data folder (`lib/flags.js`). A new feature ships behind a
  flag that is off.
- Pages are HTML strings. Anything that came from a person or from the data goes through
  `escapeHtml` in `lib/html.js`.

## Do not change

- `lib/session.js` belongs to the platform team, who run sign-in for every Fernrow service.
- `lib/rent.js` belongs to the treasurer's team, who reconcile it against each society's bank account.

If a change seems to need either file, stop and say so. Do not edit it.

## Dependencies

None. Do not add a `dependencies` section to `package.json` or copy a library in. Node's own
modules are enough.
