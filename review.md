[NIMUE](README.md) / Field notes

# Four trials in the development of NIMUE

I use AI agents to develop NIMUE. Before I accept a change, I need to know which version an independent reviewer checked. If I have to reconstruct that from several conversations, I’m still doing the coordination myself.

## The missing run identifier

*September 2026 · Internal test*

We used NIMUE’s own development work to test how it records an assignment. A label such as “worker” identifies a role. To check a result I also need to know which run produced it. It took three attempts to get a record we could accept.

| Attempt | What happened | Decision |
| --- | --- | --- |
| First | The worker finished, but its run identifier failed validation. | Stop. Correct the format check. |
| Second | The worker finished and 82 focused tests passed. One record used a fixed label instead of the actual run identifier. | Keep the failed record. Fix the way the software captures the identifier. |
| Third | A fresh run produced a complete record. An independent review reported 83 passing checks. | Accept this attempt only. No integration was needed for this exercise. |

The two test counts come from different checks. The useful change was that a reviewer could trace the third result to its run. Both blocked records stayed intact.

### The brief I’d want as the owner

*Reconstruction of the second attempt, not a log excerpt.*

> Hold the result. The tests passed, but one record doesn’t identify the run. Fix the recorder and review a fresh attempt. Keep the failed record as it is.

## Whole minutes

*October 2026 · Independent review pilot*

A small duration function passed all three tests. The documentation promised whole minutes, yet the function could return fractions. The reviewer asked the original worker for a correction. The pilot ended before anyone verified a fix or approved the result.

In September, the recorder needed a precise check on an identifier. Here, someone had to read the documentation alongside the code and notice that they disagreed.

## Starting without the chat history

*November 2026 · Assisted recovery*

A fresh conversation reconstructed the current phase, earlier decisions and open work from a limited set of versioned project files. A person helped it get started. The assistant could point to the records it used, but it could not establish that the saved version was still the latest.

This is how I would frame that task today, using the same read-only boundary:

> From the permitted project files, identify the last accepted step and the next unresolved question. Give the document and version behind each claim. If a source is missing, say what you cannot verify. Do not start the work.

I’d keep the version next to the answer so the next reviewer knows exactly how far to trust it.

## One file

*December 2026 · Supervised local trial*

The assignment specified the exact contents of one text file. After the worker finished, a separate check on the host compared the contents with the request and found no other file changes. That establishes what happened in this trial. It doesn’t prove the worker was incapable of changing another file.

[Research: comparing reasoning strategies](experiment.md)
