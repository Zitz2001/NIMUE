![NIMUE — Delegate the work. Keep the decision. A crystalline intelligence rendered in turquoise light.](assets/nimue.jpg)

# NIMUE

**Native Integration and Mediation for User-directed Engineering**

*Delegate the work. Keep the decision.*

NIMUE is a software development environment for product owners who want to work with AI agents without managing the handoffs between them. The goal is one conversation with the Architect, from the first idea to a change you can review.

> **Working prototype.** Individual steps have been demonstrated under supervision. The full workflow is still in development.

**[Technical Preview · Independent Verification](technical-preview/README.md)** — Read the original TypeScript and run five tests to see when a completed task should be held back from review.

[Architecture](architecture.md) · [Field notes](review.md) · [Research](experiment.md) · [Workshop](workshop.md)

## The Patron and the Architect

*The intended experience*

You’re the **Patron**, the person responsible for the product. The **Architect** is your single point of contact for design and delivery. Together you weigh alternatives and agree on a **Blueprint**: what to build, what to preserve and how you’ll judge the result.

Once you approve the work, NIMUE would split it into tasks, choose models and coordinate specialist agents to implement and test the change. An independent reviewer would check the result against the Blueprint.

The Architect would bring back a preview or a concise account of what changed, what passed and what remains uncertain. You could ask for revisions, accept the work or stop. Release would still be a separate decision.

## Building Avalon

![Responsibility map. The owner sets the goal. The architect plans, the foreman coordinates, specialists prepare a change and independent inspectors review it. The owner decides.](assets/blueprint.png)

Think of the project as a construction site. The Architect stays in touch with you while the Foreman organises the work of the Craftsmen. The Inspectors can send a defect back for repair. Only you can approve a change to the agreed design.

[Follow one request through six steps](architecture.md#one-request-six-steps)

## What works today

**Technical review.** NIMUE-Core is a separate, private snapshot of the implementation. All 506 selected tests passed across 20 test files. The tests cover individual components, not the full workflow. I can arrange access on request for a technical evaluation.

With guidance, the Architect recovered project context from selected files at a fixed version. In a separate trial, a reviewer caught a mismatch that tests missed. In another, an independent check confirmed that only the requested file changed and its contents matched exactly. [Read the field notes](review.md)

**Hermes** coordinates agents. **OpenCode** and **Codex** have served as coding tools in supervised work. **Docker Sandboxes (SBX)** provided separate workspaces for worker trials. These tools have not been verified as a single autonomous delivery system.

## Looking after live projects

*Long-term vision · Not available in the prototype*

Once a product ships, the Patron should be able to spend less time chasing updates and more time deciding what needs to change.

### Continuous Maintenance

When something breaks, you’d get a diagnosis and an independently reviewed fix. NIMUE would investigate bug reports, logs and monitoring alerts, then coordinate the repair within the limits you set. Sentry is a possible future integration.

### Remote Engineering

Away from your desk, you could talk through a new requirement with the Architect, inspect a result on your phone and decide whether to accept it or ask for another pass.

### Mission Control

Work could continue across several projects in parallel. One view would show you the results, significant events and decisions waiting for you, so you wouldn’t have to check each project in turn.

> **A future scenario.** On the train, you see two updates in Mission Control. A booking form is ready to preview. In another project, a fix for duplicate invoices has passed independent review. You ask the Architect to prioritise the fix and leave the form for a larger screen.

## Roadmap

**Current focus.** Connect the Architect’s understanding of an existing project to one approved task and a review of the exact result. Make it possible to resume later without rebuilding the conversation.

**Longer term.** Keep a living Blueprint as the product evolves. Let owners try a change in a visual preview, manage maintenance across projects and make decisions from a phone.

**Open research.** Study how model choice and reasoning effort affect cost, missed defects and the time owners spend reviewing work.

[Explore the longer-term design](architecture.md#beyond-one-change) · [See the experiment](experiment.md) · [Try the fictional workshop](workshop.md)
