[NIMUE](README.md) / Field note 01

# Would you accept a result that passed 82 tests?

**Engineering incident · September 2026**

The second attempt stayed on hold. The software had recorded a generic label where it needed a unique identifier. When an AI worker finishes, another person needs to know which assignment, execution and change belong together. A label such as “worker” tells us the role. It cannot tell us which run produced a result.

| Attempt | What happened | Decision |
| --- | --- | --- |
| First | The worker finished, but its run identifier failed validation. | Stop. Correct the format check. |
| Second | The worker finished and 82 focused tests passed. One record used a fixed label instead of the actual run identifier. | Keep the failed record. Fix the way the software captures the identifier. |
| Third | A fresh run produced a complete record. An independent review reported 83 passing checks. | Accept this attempt only. No integration was needed for this exercise. |

**A stronger model would still have encountered the same fixed label.** The fix belonged in the recording software. The two test counts come from different checks. Their difference is not a measure of improvement.

## What I would put in front of the decision maker

*Reconstructed for this case study, not a log or a quotation.*

**Decision requested:** Hold the second attempt.\
**Reason:** The tests passed, but one part of the record cannot identify the run.\
**Recommended action:** Correct the recording software. Review fresh evidence without changing the historical record.

## When the documentation disagrees with the code

**Separate workflow pilot · October 2026**

A small duration utility passed all three tests. Its documentation promised whole minutes, yet the function could return fractions. The reviewer asked for a correction and the task went back to the original worker. The pilot stopped there. It did not demonstrate a completed correction and approval cycle.

One problem called for a precise software check. The other needed someone to compare the promise with the behaviour. Treating both as “try the model again” would have hidden the distinction.

## What if the next reviewer starts with no chat history?

**Assisted recovery trial · November 2026**

A fresh conversation reconstructed the current phase, earlier decisions and open work from a limited set of versioned project files. A person helped it get started. The assistant could point to the records it used, but it could not establish that the saved version was still the latest.

This is how I would frame that task today, using the same read-only boundary:

> From the permitted project files, identify the last accepted step and the next unresolved question. Give the document and version behind each claim. If a source is missing, say what you cannot verify. Do not start the work.

The useful feature was the ability to check an answer against its source. It did not require giving the assistant every previous conversation.

## How small can an assignment be?

**Supervised local trial · December 2026**

One approved task specified the contents of a single text file. A separate check on the host confirmed the exact result and found no other file changes. That is evidence for one bounded task. It does not establish secure isolation for arbitrary work or a fully automated review process.

[Next: how much AI effort is enough?](experiment.md)