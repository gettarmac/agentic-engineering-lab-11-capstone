# Fernrow

> **This is practice code.** It belongs to lab 11 of [Agentic engineering](https://gettarmac.com/agentic-engineering), Tarmac's free course on building software with AI coding tools. The business, the people and the data are made up. You take one change all the way from request to release.

Fernrow runs plot letting for allotment societies in England: who holds which plot, what rent is
owed, and who is waiting for one. This is its member service, in Node, with nothing to install.

```sh
node --test          # every test
node server.js       # http://localhost:3000
```

The waiting-list page is public. With the server running, open
http://localhost:3000/societies/hove-and-portslade/waiting-list in a browser.

Addresses that need a signed-in member read the session cookie. Sign-in belongs to another service, so
on your own machine make a cookie for member 1 and send it with each request:

```sh
node -e 'import("./lib/session.js").then((s) => console.log(s.sessionCookie(1).split(";")[0]))'
curl -H "Cookie: fernrow=1.<signature>" http://localhost:3000/my/plots
```

The data is in `data/`, one JSON file per table. Flags are in `data/flags.json`.

## Who owns what

| Part | Files | Owner | What they ask in every review |
|---|---|---|---|
| The member service and its data | `lib/plots.js`, `lib/db.js`, `data/` | Priya Natarajan, backend | What can someone see or change that only the plot's holder should? What happens to the new data when a plot changes hands? |
| Screens | `lib/html.js`, `lib/waiting-list.js`, `public/` | Tomás Herrera, frontend | Can someone using a screen reader find each mistake on the form and fix it? Does the page work with JavaScript switched off? |
| Sign-in | `lib/session.js` | the platform team | Do not change. |
| Rent | `lib/rent.js` | the treasurer's team | Do not change. |

## This sprint's tickets

Take either one. Pick the ticket whose code you can't judge by eye, and say why in `capstone/BRIEF.md`.
If neither is code you can judge, any honest reason will do.

- FR-61 is server work. To try it by hand, you make the session cookie above and call addresses with `curl`.
- FR-64 is a screen. You can try all of it in a browser, with no cookie.

### FR-61: plot holders can add co-workers

Many plots are worked by two or three people, and only the holder can sign in to see the plot.
The holder should be able to add up to two other members of the same society as co-workers, who
can then see the plot.

- The flag `coWorkers` turns this on. With it off, everything behaves as it does today.
- `POST /plots/:id/co-workers` with `{ "memberId": 3 }` adds a co-worker. Only the holder may.
  It returns 201 and `{ "coWorkers": [{ "id": 3, "name": "Ellen Price" }] }`. Adding someone who is
  already a co-worker returns 200 with the same list and adds nobody. A third co-worker returns 409.
  A member of another society, a member who does not exist, or the holder themselves returns 400.
  Anyone else gets 404, as for a plot that does not exist. A co-worker trying to add someone may
  get 403 instead.
- `DELETE /plots/:id/co-workers/:memberId` removes one. The holder may remove anyone. A co-worker
  may remove only themselves. It returns 200 with the list left. Anyone else gets 404.
- `GET /plots/:id` shows the plot to its co-workers: the number, the size, the society, the
  holder's name and the list of co-workers. Not the rent owed and not the holder's phone number,
  which are for the holder and the committee. The holder's own view also lists the co-workers.
- `GET /my/plots` lists the plots a member works as a co-worker as well as those they hold, each
  with `"role": "holder"` or `"role": "co-worker"`.
- Keep co-workers in a table of their own. `plots.json` keeps its shape, and a data folder with no
  co-worker table means no plot has co-workers.

### FR-64: a waiting-list form people can fill in

Today the waiting-list page says to ask at the site hut on a Saturday morning. People should be
able to join from the page.

- The flag `waitingListForm` turns this on. With it off, the page is today's page.
- `GET /societies/:slug/waiting-list` shows the society's name in the one `<h1>`, how many people are
  waiting ("Nobody is waiting yet." when nobody is, "1 person is waiting." for one, "12 people are
  waiting." for twelve), and a form that posts to the same address. Its fields: full name
  (`name`), email (`email`), postcode (`postcode`), and plot size (`size`, `half` or `full`, as two
  radio buttons in a `<fieldset>` with a `<legend>`). Every field has an `id` and a visible
  `<label for>` that names it.
- `POST /societies/:slug/waiting-list` with those fields. When they are all right, it adds the
  person to the society's waiting list with today's date and returns 303 with
  `Location: /societies/:slug/waiting-list/joined`. Nothing the person typed goes in that address.
- When something is wrong, it returns 422 and the same page with: a `<title>` that starts
  `Error: `, a summary above the form with `role="alert"` that lists each problem as a link to its
  field (`href="#<the field's id>"`), each wrong field marked `aria-invalid="true"` with
  `aria-describedby` pointing at the message under it, and what the person typed still in the
  fields. A name is needed. An email has text, one `@`, and a domain with a dot. A postcode looks
  like a UK postcode (`BN3 5QT`, `bn35qt`). The size is `half` or `full`.
- `GET /societies/:slug/waiting-list/joined` says the person is on the list.
- Everything that came from a person or from the data is escaped. Some society names have an `&` in
  them.

## The capstone

`capstone/README.md` says what each stage of the work leaves in this repository.
