![NIMUE — Delegate the work. Keep the decision. A crystalline intelligence rendered in turquoise light.](assets/nimue.jpg)

# NIMUE

**Native Integration and Mediation for User-directed Engineering**

*Delegate the work. Keep the decision.*

A coding agent can finish a task and still leave a person to reconstruct the plan, chase test results and decide which version was reviewed. Add more agents and the owner can end up coordinating the very work they meant to delegate.

NIMUE is a software engineering project with a simple aim: describe the outcome you want, agree on the limits and get a clear decision back. The system should coordinate the technical work and bring you in when a trade-off, a change of scope or a risk needs your judgement.

**Current state:** A working prototype with separate, supervised trials. The full workflow is a design goal. This repository presents the architecture and findings; the implementation remains private.

[Architecture](architecture.md) · [Field notes](review.md) · [Research](experiment.md) · [Workshop](workshop.md)

## A construction site for software

![Responsibility map. The owner sets the goal. The architect plans, the foreman coordinates, specialists prepare a change and independent inspectors review it. The owner decides.](assets/blueprint.png)

The **Patron** is the product owner. The **Architect** turns intent into a blueprint. The **Foreman** coordinates the work. The **Craftsmen** propose changes and the **Inspectors** check them independently. Gold marks a human decision. Cyan marks work that could be delegated.

[Walk through one request](architecture.md) to see where the owner needs to intervene and where a technical team should be able to proceed.

## What has held up in practice?

**82 tests passed. The result stayed on hold.** In an internal trial, one record could not identify the run that produced the work. A stronger model would not have fixed the recording software. A fresh attempt passed independent review after the correction. [Read the incident](review.md)

**Three tests passed. The documentation and code still disagreed.** A reviewer caught a mismatch between whole minutes and fractional output. The task went back for correction. The pilot stopped before final approval. [Follow the handoff](review.md)

**Two more bounded trials.** A guided session recovered project status from selected files at a fixed version. In a separate local test, a worker changed one specified text file and the host verified the result. Neither trial establishes unattended operation or general isolation.

## Which decisions should we automate?

I chose to reuse Hermes for coordination. The aim is to keep the project’s rules independent of any particular model or provider. That leaves room to compare quality, cost, data constraints and the attention required from people before changing tools.

- **Offline research:** Four strategies completed 24 scripted runs. The adaptive rule never had to switch effort levels. [Why the study could not pick a winner](experiment.md)
- **Illustrative workshop:** A team asks for automatic approval. What if a required field is enough? [Try the exercise](workshop.md)

![The digital lake, a network of fine cyan and gold light.](assets/lake.jpg)

## What comes next

Can a shorter handoff save a reviewer time without hiding defects? The next useful comparison would measure interruptions, review time and missed issues together. No reduction in time or cost has been established.
