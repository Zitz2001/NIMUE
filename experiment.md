[NIMUE](README.md) / Field note 02

# When every trial finishes, what have we learned?

**Offline experiment · September 2026**

A system could assign the same level of AI effort to every task, choose a level before work starts, or adjust it after a problem. Before automating that decision, I wanted to know what the available evidence could actually distinguish.

Model choice and reasoning effort are separate decisions. A team might keep the same model but allow more reasoning for an ambiguous task. It might also change models. A fair comparison would vary one decision at a time and record both. This trial compared decision rules, not model capabilities.

## The comparison · 24 scripted runs

Four fixed cases, two of them repeated, gave each strategy six runs. These were scripted examples with predetermined inputs and simulated timing, not live model calls or a benchmark of people.

| Strategy | Completed | What the records show |
| --- | ---: | --- |
| Fixed effort | 6 of 6 | The starting level stayed fixed. |
| Choose before starting | 6 of 6 | The case category determined the initial level. |
| Adjust after a trigger | 6 of 6 | No trigger caused a change of level. |
| Require human sign-off | 6 of 6 | All six runs recorded the scripted sign-off step. |

**The adaptive rule never had to adapt.** Its six completions tell us nothing about whether switching levels would rescue a difficult task. A recorded sign-off step also tells us nothing about how long a real reviewer would need.

## Decision

Keep the comparison descriptive. There was no common independent quality score, real elapsed time or usable billing evidence. The experiment gives no reason to rank these strategies, choose a model or switch live work to an automated policy.

## Whose time counts?

A short answer can still be expensive if a person has to rebuild the context. I would compare a concise decision brief with the existing handoff on similar tasks. I would count interruptions, minutes of review, requests for clarification and missed defects alongside model usage, rework and invoiced cost. If the faster handoff hides more defects, stop the trial.

## What would change my mind?

I would first introduce cases that deliberately trigger a change of level and check that the rule responds as intended. A separate evaluation would need comparable real tasks, independent quality review, measured rework and actual usage and cost data. I would report missing costs as unknown, never as zero.

[Next: a decision exercise for a team](workshop.md)