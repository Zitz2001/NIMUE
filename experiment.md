[NIMUE](README.md) / Research

# The trigger that never fired

*September 2026 · Offline experiment*

One of the four strategies could change the level of reasoning effort after a problem. In six runs it stayed at the starting level every time. The cases never triggered a switch, so the trial tells me little about the very behaviour I wanted to compare.

## What the 24 runs covered

Four fixed cases, two of them repeated, gave each strategy six runs. The inputs were scripted and the timing was simulated. There were no live model calls.

| Strategy | Completed | What the records show |
| --- | ---: | --- |
| Fixed effort | 6 of 6 | The starting level stayed fixed. |
| Choose before starting | 6 of 6 | The case category determined the initial level. |
| Adjust after a trigger | 6 of 6 | No trigger caused a change of level. |
| Require human sign-off | 6 of 6 | All six runs recorded the scripted sign-off step. |

A completed run means the scenario reached its end. It says nothing about the quality of a proposed change. Likewise, a recorded sign-off step doesn’t tell me how much time a real reviewer would need.

I kept the comparison descriptive. There was no common independent quality score, measured elapsed time or usable billing data. I can’t recommend a strategy or claim savings from these results.

## What I would change in the experiment

First I’d add a case that should trigger a switch and a similar case that should leave the effort unchanged. That would test the rule itself.

For a comparison on real tasks, I’d hold the model fixed while varying reasoning effort. In a separate comparison I’d change the model and keep the task and acceptance criteria fixed. Both need an independent review of the work.

The cost I’m most interested in is easy to miss: the time someone spends rebuilding context after a short handoff. I’d record review time, interruptions and rework alongside missed defects, model usage and invoiced cost. If billing data is missing, I’d mark the cost as unknown.

A short brief can move work into a follow-up conversation. I’d count that time too, then check whether reviewers missed more defects. I wouldn’t keep a faster format if it made errors harder to spot.

[Workshop: a request for automatic approval](workshop.md)
