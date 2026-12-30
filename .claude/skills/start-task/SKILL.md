---
name: start-task
description: Start or resume a Statistics module task from docs/06-tasks.md, ending with a diff list and plan for approval.
argument-hint: "[T<n>]"
disable-model-invocation: true
---
Task requested: $ARGUMENTS (empty means the next open one; `${input:task...}` in the prompt file means this value).

Read `.github/prompts/start-task.prompt.md` and follow it, with these additions:

- The repo is this folder and the main branch is `main`; don't ask for it.
- Run `git status` first. If there are uncommitted changes, report them and ask before switching branches.
- Read the newest `FINDINGS.md` entries for the task; they can hold a handover that `06-tasks.md` lacks.
- Describe planned changes in plain language, not MDL. Change nothing until the user approves the plan.
