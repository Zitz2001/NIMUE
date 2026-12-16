[NIMUE](README.md) / Architecture

# Building Avalon

**Product vision · The roles describe responsibilities, not a fully automated team.**

![A luminous structure takes shape along the lines of a digital blueprint. Gold marks the decisions that belong to a person.](assets/avalon.jpg)

Think of the software project and its development environment as **the construction site**. **The blueprint** is the shared record of the requirements, architecture and plan. When the blueprint changes, the owner should know why. The owner should not have to assign every tool or follow every conversation.

## One request, six steps

*Illustrative walkthrough. The example uses fictional notes, not a deployed workflow.*

### 1. The Patron · Product Owner

Decide what should change, what must stay intact and when the team must ask again.

**Example:** “Make review faster. Keep a person responsible for approval.”

### 2. The Architect · Design

Turn the goal into a blueprint: requirements, constraints, a design and tests that would show whether it works.

**Example:** Propose a summary that links each claim to its source. Ask before using real requests.

### 3. The Foreman · Coordination

Break the approved plan into assignments. Give each specialist only the context and authority the task needs.

**Example:** Use two fictional notes. Allow a draft only, with no access to the approval system.

### 4. The Craftsmen · Specialist agents

Prepare a change within the agreed limits. Report what changed, what was tested and what remains uncertain.

**Example:** Draft the summary. One note promises whole minutes. Another shows 1.5 minutes.

### 5. The Inspectors · Independent review

Compare the proposal with the original request and the evidence. Return discrepancies to the team.

**Example:** Reject a draft that quietly rounds 1.5 to 2. It conceals a conflict in the notes.

### 6. The Patron · Product Owner

Accept the proposal, request a revision or stop. Deciding to apply a change is a separate choice.

**Example:** Keep the trial on hold until the team agrees what the duration should mean.

## What sits underneath?

![A digital coordinator connects the plan, the proposed change and its checks.](assets/orchestrator.jpg)

**Project context.** The prototype can read selected files at a specific version. An answer should identify its sources and acknowledge missing information. Permission to read gives no authority to edit.

**Coordination.** I chose Hermes, an existing tool for coordinating AI agents, instead of building another scheduler. Python integrations read permitted files and run separately approved tasks. TypeScript checks help connect the records of execution and review. A passing test alone cannot establish that connection.

**Model choice.** A model can be good at one task and costly or unsuitable for another. Keeping the task definition, permitted data and acceptance criteria separate from the provider makes comparisons possible. Switching providers should never silently widen access to project data. Interchangeability is a design goal, not a claim that every provider works today.

**Authority.** The aim is to delegate routine coordination while bringing consequential decisions back to the owner. Stop when the evidence is missing, a limit changes or the proposal conflicts with the request. An accepted proposal does not authorize a release.

[See where this mattered in practice](review.md)
