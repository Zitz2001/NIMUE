[NIMUE](README.md) / Architecture

# Building Avalon

**Product vision · The roles describe responsibilities, not a fully automated team.**

![A luminous structure takes shape along the lines of a digital blueprint. Gold marks the decisions that belong to a person.](assets/avalon.jpg)

The construction site is the software project and the environment where the work takes place. The blueprint records the requirements, design and plan. I use Avalon to explain when the owner needs to be involved. An inspector can send faulty work back to a specialist. Changing what the blueprint promises is a decision for the owner.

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

Hermes already coordinates agents. I kept it and concentrated on what a reviewer needs after a task finishes: the original request, the exact change and a record that links both to the same run.

The prototype uses Python tools to read selected files at a specific project version. Running a prepared task requires separate permission. TypeScript checks help connect the records of execution and review. The [September trial](review.md#the-missing-run-identifier) exposed a weakness in that link: the software recorded a generic label instead of a run identifier.

### Changing providers

I want to be able to change the model without renegotiating the assignment. The permitted files, acceptance criteria and limits on data sharing should stay with the project. If another provider needs data that the owner hasn’t approved for transfer, the task should stop there. This is a design constraint; I haven’t established that providers are interchangeable.

### Accepting work

A reviewer can recommend a change. The owner decides whether to accept it. Applying it to the project or releasing it requires a separate decision.

[Read the field notes](review.md)
