---
name: finish-task
description: Run all gates for the current Statistics task, record the results, commit, and list what to check in Studio Pro.
disable-model-invocation: true
---
Read `.github/prompts/finish-task.prompt.md` and follow it, with these additions:

- "Full validation" means every gate in `CLAUDE.md`, with `sh scripts/test-isolated.sh` as the test gate. Lint,
  `docker check` and the tests are independent, so run them in parallel. Report each result, including failures.
- Append the results to the top of `FINDINGS.md` with today's date.
- Stage files by name and leave unrelated changes out of the commit. Don't push unless asked.
- Mark the task done only after the user confirms the Studio Pro check; until then keep it `[in progress]`.
