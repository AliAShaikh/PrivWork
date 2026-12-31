---
name: pause-task
description: Pause the current Statistics task safely and write a handover for the next session.
disable-model-invocation: true
---
Read `.github/prompts/pause-task.prompt.md` and follow it, with these additions:

- Undo only your own batch, and only after checking `git status`; ask before reverting anything you didn't change.
- Stage files by name. If unrelated changes are in the working tree, list them and leave them out of the commit.
