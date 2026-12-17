[NIMUE](../README.md) / Technical Preview

# Independent Verification

A worker reports that a change is complete. The host checks the repository and finds a different commit. Should the change go to review?

In NIMUE, the answer is no. I want a reviewer to know which change they are looking at before spending time on it. This preview shows the decision that comes **before** independent review. It does not perform that review.

## Run the five tests

From the root of this repository, with Node.js 24 and npm:

```sh
cd technical-preview
npm ci --ignore-scripts --no-audit --no-fund
npm test
```

Expect one test file and five passing tests. Installation needs registry access or a populated npm cache. The tests need no account, model, agent service, Docker daemon or real project. Zod validates the worker’s report; Vitest runs the tests. The implementation uses Node’s built-in crypto module to compute a candidate identifier.

## Read one refusal first

Open [the tests](tests/kanban-host-finalizer.test.ts) at “denies eligibility for a mismatched candidate binding”. The expected commit changes, but the simulated host still reports the original commit. Even though the worker says `completed`, the result is `eligibleForReview: false`.

Follow [finalizeWorkerCandidate](src/kanban/host-finalizer.ts) through three checks: validate the report against the assignment, compare it with the host’s account of the change, then require evidence for each requested check. The [worker schema](src/schemas/agent-contracts.ts) uses the [command and path definitions](src/schemas/command-spec.ts) and [execution context](src/schemas/execution-context.ts).

| Existing test case | What it checks |
| --- | --- |
| Matching assignment | The candidate is eligible, its identity is recorded and the required checks are accounted for. |
| Different commit | The host’s observation conflicts with the expected revision. The candidate is refused. |
| Unauthorised file | A reported change outside the allowed paths stops the handoff. |
| Failed check | The failure blocks review and the failed check’s evidence is retained. |
| Verification sequence | The successful case calls every required check. If reconciliation throws, the candidate is refused. |

## Where the evidence stops

These five TypeScript files come unchanged from the private NIMUE-Core snapshot. The test label retains ADE, the internal project name. The fixtures use invented paths and revision identifiers. The decision logic is real; the host operations `reconcile` and `verify` are supplied by test doubles. They do not inspect a live Git checkout or run the commands named in the fixture.

The result depends on a trusted assignment and accurate host evidence. An eligible result neither approves the change nor merges or releases it. These tests do not establish sandbox isolation, prove that a change is correct or validate the complete agent workflow.

## Permission for technical evaluation

You may download and make local copies of this Technical Preview, inspect its source, install its dependencies, run the code and tests locally, and discuss your findings for technical evaluation, including candidate assessment. Please retain this notice with your copies.

This permission covers only the material in `technical-preview/`. It is not an open-source licence. It grants no permission for redistribution, incorporation into other products or production use. Rights under applicable law, GitHub’s terms and third-party licences are unaffected. Dependencies retain their own licences. No rights to the private implementation or NIMUE artwork are granted.
