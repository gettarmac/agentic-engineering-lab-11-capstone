# What each stage leaves behind

Write these as you go, in this order. The tests read them for their shape; whether they are true
is for you to stand behind as the change's owner.

| Stage | File | What it holds |
|---|---|---|
| 1. Brief | `capstone/BRIEF.md` | The filled-in brief, the agent's restatement with its assumptions, and the steps, one pull request each |
| 2. Build | `test/acceptance.test.js`, `capstone/CHECK-FIRST.txt` | The acceptance check, written before the build, and the output of running it then, failing |
| 3. Checks | `capstone/RUN.txt`, `capstone/PRODUCT.md` | The output of your final full `node --test` run, and what you saw in the running app as a user with nothing and as one with a lot |
| 4. Review | `capstone/REVIEW.md` | The AI reviewer's findings, each marked fix or dismiss with a reason; your explanation back; the owner's read |
| 5. Security pass | `capstone/SECURITY.md` | The code and the agent, against the module's list |
| 6. Release record | `RELEASE-RECORD.md` | One page, with the eleven lines and the undo |
