---
description: "Pause the current Statistics task mid-way (handover to a new chat)"
agent: agent
---

Pause the current task. It is NOT finished.

1. Finish or undo the batch you're in. Never stop with the model half-edited.
2. Run the mxcli validation (per AGENTS.md). Fix errors until clean.
   If something can't be fixed now, revert that batch instead.
3. Commit on the task branch with a message starting "WIP T<n>:".
4. In docs/06-tasks.md, set the task to ` — [in progress]` and add a short indented handover under it:
   - Done: <batches completed>
   - Next: <next batch, exact element names>
   - Open questions / blockers: <if any>
5. Add any new assumptions or decisions to docs/07-decisions.md.
6. Give me a "Check in Studio Pro" list for what changed so far.

Do NOT start the next task.

