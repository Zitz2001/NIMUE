[NIMUE](README.md) / Architecture

# Building Avalon

**Product vision · The roles describe responsibilities, not a fully automated team.**

![A luminous structure takes shape along the lines of a digital blueprint. Gold marks the decisions that belong to a person.](assets/avalon.jpg)

The construction site is the software project and the environment where the work takes place. The blueprint records the requirements, design and plan. I use Avalon to explain when the owner needs to be involved. An inspector can send faulty work back to a specialist. Changing what the blueprint promises is a decision for the owner.

The Architect remains the owner’s contact throughout. The Foreman handles task assignments behind the scenes. The owner doesn’t have to manage sessions, branches or reports from individual agents.

## One request, six steps

This fictional example borrows a discrepancy from a [real review](review.md#whole-minutes). The dialogue and the proposed summary are illustrative.

### 1. The Patron · Product Owner

Decide what should change, what must stay intact and when the team must ask again.

> “Help us review changes faster. A person still has to approve each one.”

### 2. The Architect · Design

Turn the goal into a blueprint: requirements, constraints, a design and tests that would show whether it works.

> Design a short summary that points back to the original notes. Agree on how to flag a contradiction.

### 3. The Foreman · Coordination

Break the approved plan into assignments. Give each specialist only the context and authority the task needs.

> Give the worker two fictional notes. It can draft a summary but has no access to the approval system.

### 4. The Craftsmen · Specialist agents

Prepare a change within the agreed limits. Report what changed, what was tested and what remains uncertain.

> Note A promises whole minutes. Note B gives an example of 1.5 minutes. The draft rounds it to 2.

### 5. The Inspectors · Independent review

Compare the proposal with the original request and the evidence. Return discrepancies to the team.

> Return the draft. Rounding hides the discrepancy the reviewer needs to see.

### 6. The Patron · Product Owner

Accept the proposal, request a revision or stop. Deciding to apply a change is a separate choice.

> Ask the team to settle what the function should return before approving the change.

## The architecture behind the roles

![A digital coordinator connects the plan, the proposed change and its checks.](assets/orchestrator.jpg)

I chose Hermes to coordinate the agents rather than write another scheduler. I wanted to work on a problem that scheduling alone can’t solve: linking a review to the exact run that produced the change.

OpenCode and Codex are optional ways to carry out coding assignments. In supervised sandbox work, the host still had to inspect the result. A separate workspace alone doesn’t guarantee that a worker only touched the intended files.

The prototype uses Python tools to read selected files at a specific project version. Running a prepared task requires separate permission. TypeScript checks help connect the records of execution and review. The [September trial](review.md#the-missing-run-identifier) exposed a weakness in that link: the software recorded a generic label instead of a run identifier.

### Changing providers

I want to be able to change the model without renegotiating the assignment. The permitted files, acceptance criteria and limits on data sharing should stay with the project. If another provider needs data that the owner hasn’t approved for transfer, the task should stop there. This is a design constraint; I haven’t established that providers are interchangeable.

### Accepting work

A reviewer can recommend a change. The owner decides whether to accept it. Applying it to the project or releasing it requires a separate decision.

## Beyond one change

These are product directions, not scheduled releases. The first priority is a reliable handoff for one approved change. A dashboard full of tasks won’t help if the owner still has to work out which version was reviewed.

### Returning to a project

For an existing repository, I’d start by reading the permitted sources and checking what already works. A living Blueprint should distinguish decisions from suggestions, explain why an alternative was set aside and flag anything that may be out of date. After a break, the Architect should be able to say what changed, what still holds and which decision is waiting. A new idea shouldn’t silently rewrite the plan.

### More independence within the same limits

I’d delegate routine corrections inside the agreed scope before handing over larger tasks. A request for wider access, a higher budget or a change in behaviour should come back to the owner. For a visible change, I’d want to try a preview, point to the problem and ask for a revision without starting over. The underlying evidence should be available on demand.

### Maintenance and Mission Control

A bug report, an approved log excerpt or a monitoring alert could start an investigation. I’d want the team to reproduce the fault and propose a regression test before suggesting a fix. Sentry is one possible source of reports, not a current integration. An alert would confer no permission to deploy.

Across projects, Mission Control could put pending decisions ahead of routine activity. A phone might be enough to defer a request or answer a question. If a change needs a full preview, it should wait for a larger screen.

### Open design questions

- **Hosting.** A local-first workspace and a self-hosted server for remote work serve different needs. Neither requires every model to run locally. Local models are candidates subject to quality, cost and data constraints.
- **Model choice.** Choosing a provider, a model and how much reasoning to use are distinct decisions. A budget needs to cover failed attempts and review time, too. The [scripted comparison](experiment.md) didn’t establish a winning strategy.
- **Learning and extension.** Feedback could suggest a reusable rule. A missing tool could prompt a search for an existing integration or a proposal for a small adapter. I’d require review, testing and explicit approval before adopting either, with a way to undo the change.

[Read the field notes](review.md)
