# What each stage leaves behind

Write these as you go, in this order. The tests read them for their shape; whether they are true
is for you to stand behind, because you answer for the change.

| Stage | File | What it holds |
|---|---|---|
| 1. Brief | `capstone/BRIEF.md` | The filled-in brief, corrected after a fresh agent attacked it; the agent's restatement with its assumptions; and the steps, one pull request each |
| 2. Build | `test/acceptance.test.js`, `capstone/CHECK-FIRST.txt` | The acceptance check, written before the build by a session that won't build it, and the output of running it then, failing because the feature isn't there |
| 3. Checks | `capstone/RUN.txt`, `capstone/PRODUCT.md` | The output of a full `node --test` run, and what you saw in the running app as a user with nothing, as one with a lot, and with the data failing to load |
| 4. Review | `capstone/REVIEW.md` | The AI reviewer's findings, each marked fix or dismiss with a reason; your explanation back; the owner's read |
| 5. Security pass | `capstone/SECURITY.md` | The code: what a fresh session got at on the running copy, and the acceptance check failing once the rule it guards is taken out. The agent: what it could reach and what it read |
| 6. Release | `RELEASE-RECORD.md`, `capstone/RUN.txt` again | One page with the eleven lines. Its Evidence line gives the counts from the last full run and the commit you ran it on |

Every fix after stage 3 changes the code. Once the last one is in, run `node --test` again and replace
`capstone/RUN.txt`, so that it describes the version you would release.

If you changed the code to see a check fail, do it in a copy of the folder, never in this one.
