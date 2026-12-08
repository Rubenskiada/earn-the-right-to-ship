# Earn the Right to Ship (Codegeist 2026)

Approval on a change request stays locked until the engineer passes a short quiz.
The quiz is written by a Rovo agent from a real past incident in Confluence.

## Parts

- `manifest.yml`: declares the Jira issue panel, the Rovo agent, two actions and their functions.
- `src/frontend/index.jsx`: the issue panel (UI Kit). Shows the quiz status and the confidence score.
- `src/index.js`: the panel's backend (reads and saves status and confidence).
- `src/rovo.js`: the two actions. `getConfluencePage` reads an incident page. `recordResult` saves the quiz score for the signed-in user.
- `src/validator.js`: the Jira workflow validator. It blocks the approval transition until the person making it has passed the quiz for that work item.

## Setup (after Node 24 and the Forge CLI are working)

1. `npm install`
2. `forge register` (creates the app ID and writes it to manifest.yml)
3. `forge lint`
4. `forge deploy`
5. `forge install` (choose your developer site)
6. Turn on the gate: in Jira, open the project's workflow, select the approval transition (for example "In Review" to "Approved"),
   add a validator, choose **Earn the Right to Ship gate**, then publish the workflow.

## Things to verify on Dec 9

- `forge lint` passes. The Rovo action schema may need small fixes.
- The panel appears on a Jira issue.
- The Rovo agent calls `generate-quiz` and `record-result` as expected.
- The validator blocks the approval transition with the "Approval locked" message, and lets it through after a pass.
- `record-result` saves under the signed-in user (`context.principal.accountId`). If the logs show it fell back to a typed account ID, fix that before the demo, because the validator checks the user making the transition.
- Whether the new workflow editor needs a config screen for the validator. If it will not let you add it, add `view`/`edit` resources.
