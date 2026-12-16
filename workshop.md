[NIMUE](README.md) / Workshop exercise

# “Could AI approve routine changes for us?”

**Illustrative scenario · Proposed method, not a customer deployment**

A service team spends time chasing missing information before it can review a change. The team asks for automatic approval. I would start by sitting with the person who handled the last delayed request.

> Show me where you stopped. What did you need to know, and who could answer it?

Together we would sketch today’s process: request → find missing details → compare evidence → decide. I would ask the people doing the work to correct that sketch, particularly where exceptions or informal checks matter.

## Choose the smallest useful intervention

| What we observe | First response |
| --- | --- |
| The same field is usually missing. | Require it on the form. No AI needed. |
| Evidence exists, but reviewers spend time reading scattered notes. | Try a draft summary with a source for each claim. Leave the decision with the reviewer. |
| Nobody agrees who can approve an exception. | Clarify responsibility with the team lead before automating anything. |

## A reversible pilot

Start with a fictional request. Agree with the team, IT security and privacy colleagues which data may be used, where it may go and when it is deleted. Do not send live records to a model before that decision. Keep the existing review path available.

**Example instruction for the summary trial**

> List the requested change, the checks performed and any missing evidence. Point to a supplied note for each statement. If the notes disagree, show both. Do not recommend approval.

**Practice input:** Note A says the utility returns whole minutes. Note B gives an example output of 1.5 minutes.\
**Expected response:** Flag the conflict, cite A and B and ask which behaviour is intended. This is a teaching example, not measured model output.

For a first trial with a language model API, I would send only the instruction and the two fictional notes. I would check whether the draft cites both notes, flags the conflict and leaves approval to the owner. With both sources supplied, there is no need to build a retrieval system.

Ask a colleague to demonstrate the process back, including how to reject a misleading draft. Compare it with the simpler form on similar requests. Track review time, follow-up questions and missed issues, not individual employee performance. Stop if a draft hides a critical conflict or exposes restricted data.

If the form solves the problem, keep the form. If assisted review adds value, give the engineering team the process sketch, sample cases, data boundaries, results, unresolved risks and a named owner for feedback.

[Back to NIMUE](README.md)