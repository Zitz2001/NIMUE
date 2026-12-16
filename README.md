![NIMUE — Delegate the work. Keep the decision. A crystalline intelligence rendered in turquoise light.](assets/nimue.jpg)

# NIMUE

**Native Integration and Mediation for User-directed Engineering**

*Delegate the work. Keep the decision.*

I use AI agents to develop NIMUE. Before I accept a change, I need to know which version an independent reviewer checked. If I have to reconstruct that from several conversations, I’m still doing the coordination myself.

My goal is to agree on a plan with NIMUE and let it coordinate the work. A request for wider access, for example, should come back to me.

NIMUE is a working prototype. So far, supervised trials have covered individual steps. The full workflow is still a design goal. The implementation is private.

[Architecture](architecture.md) · [Field notes](review.md) · [Research](experiment.md) · [Workshop](workshop.md)

## The handoff between agents

I chose Hermes to coordinate the agents rather than write another scheduler. I wanted to work on a problem that scheduling alone can’t solve: linking a review to the exact run that produced the change.

In one internal test, an agent finished its assignment and 82 checks passed. The software had written a fixed label into a field that should have identified the run. Without that link the reviewer couldn’t verify the result, so the attempt stayed blocked.

The fix was in the recording software. Switching models would have left the same label in place. [Read the record of all three attempts](review.md#the-missing-run-identifier)

## Building Avalon

![Responsibility map. The owner sets the goal. The architect plans, the foreman coordinates, specialists prepare a change and independent inspectors review it. The owner decides.](assets/blueprint.png)

I use a construction site to explain the division of work. As the **Patron**, I agree on a blueprint with the **Architect**. The **Foreman** coordinates the **Craftsmen**. The **Inspectors** check the work independently and report back. I decide whether to accept it.

Gold marks the owner’s decisions. Cyan marks work I want to delegate. [Follow one request through the proposed workflow](architecture.md#one-request-six-steps)

## Notes from development

An independent reviewer [sent a duration function back for correction](review.md#whole-minutes). It passed all three tests but could return fractions even though the documentation promised whole minutes.

Two later trials tested narrower tasks: [recovering project context](review.md#starting-without-the-chat-history) from a fixed set of files and [checking a one-file change](review.md#one-file) on the host. Both required supervision.

## Deciding where AI helps

In a [comparison of four strategies](experiment.md), all 24 scripted runs finished. The adaptive strategy never switched effort levels in any of its six runs. The runs used no live models and provide no basis for choosing a strategy or claiming savings.

The [workshop exercise](workshop.md) starts with a fictional service team asking for automatic approval. If reviewers are waiting for missing information, a change to the request form may be enough.

![The digital lake, a network of fine cyan and gold light.](assets/lake.jpg)

## Measuring review time

A short brief can move work into a follow-up conversation. I’d count that time too, then check whether reviewers missed more defects. I wouldn’t keep a faster format if it made errors harder to spot.
