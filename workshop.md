[NIMUE](README.md) / Workshop exercise

# “Could AI approve routine changes for us?”

*A fictional service team. This is a workshop exercise, not a customer project.*

A service team wants to shorten the queue for routine changes. Before discussing automation, I’d sit with the person who handled the last delayed request and ask them to open it.

> Show me where you stopped. What did you need to know, and who could answer it?

I’d draw the route that request took, including the wait for missing information. Then I’d ask a colleague to mark the places where they would have handled an exception differently.

## Three possible findings

| What we observe | First response |
| --- | --- |
| The same field is usually missing. | Require it on the form. No AI needed. |
| Evidence exists, but reviewers spend time reading scattered notes. | Try a draft summary with a source for each claim. Leave the decision with the reviewer. |
| Nobody agrees who can approve an exception. | Clarify responsibility with the team lead before automating anything. |

## If the evidence is scattered

Only the second finding gives me a reason to try a language model. Start with a fictional request. Agree with the team, IT security and privacy colleagues which data may be used, where it may go and when it is deleted. Do not send live records to a model before that decision. Keep the existing review path available.

### A prompt to test

> List the requested change, the checks performed and any missing evidence. Point to a supplied note for each statement. If the notes disagree, show both. Do not recommend approval.

**Practice input:** Note A says the utility returns whole minutes. Note B gives an example output of 1.5 minutes.\
**Expected response:** Flag the conflict, cite A and B and ask which behaviour is intended. This is a teaching example, not measured model output.

For a first API trial, I’d send only the instruction and the two notes. Both sources fit in the prompt, so I’d leave retrieval out. A draft that silently rounds 1.5 to 2 fails the exercise.

Ask a colleague to demonstrate the process back, including how to reject a misleading draft. Compare it with the simpler form on similar requests. Track review time, follow-up questions and missed issues, not individual employee performance. Stop if a draft hides a critical conflict or exposes restricted data.

If the form solves the problem, stop there. If a summary helps with cases the form can’t resolve, hand the process sketch and test cases to the engineering team. Include the data restrictions, results and unresolved risks, and agree who will collect feedback.

[Back to NIMUE](README.md)