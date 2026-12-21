---
description: "Start the next Statistics module task"
agent: agent
---
Start a new task for the Statistics module.

1. Follow the session-start steps in .github/copilot-instructions.md (repo location if unknown, module check, remind me to close Studio Pro).
2. Read docs/06-tasks.md and pick the first task that isn't done/blocked (or the task I name: ${input:task:task number, e.g. T2 — leave blank for next}).
3. Read docs/01-overview.md plus ONLY the docs that task needs; check docs/07-decisions.md for OPEN items it touches.
4. Create the git branch feature/T<n>-<short-name>.
5. Inspect the current model for the parts this task touches and give me:
   - a DIFF LIST (add / rename / remove / fix) vs the docs,
   - any questions or assumptions,
   - the planned batches in order.
6. STOP and wait for my OK before changing anything.
