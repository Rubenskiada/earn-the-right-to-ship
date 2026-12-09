# Earn the Right to Ship

A Forge app for Jira, Confluence and Rovo. Approval of a change request stays locked until the person approving it passes a short quiz. A Rovo agent writes the quiz from a real past incident report in Confluence.

Built for Codegeist 2026.

## The problem

Teams write careful incident reports, then nobody reads them again. The same kind of change gets approved the same way, and the same failure comes back. Our example, in [demo/incident-report.md](demo/incident-report.md): a capacitor swap passed every ripple test, but it doubled the inrush current and tripped a fuse on cold starts in 37 field units. The lesson was written down. Nothing made the next approver read it.

## How it works

1. **The gate.** A Jira workflow validator, `Earn the Right to Ship gate`, sits on the approval transition, for example "Done". When someone makes the transition, the validator checks whether that person has passed the quiz for that work item. If not, Jira blocks the transition and says why.
2. **The quiz.** The Rovo agent **Earn the Right to Ship Coach** asks for a Confluence incident page. It reads the page through the `generate-quiz` action, then writes 3 multiple-choice questions using only that page's text. It grades the answers in chat.
3. **The result.** The agent calls the `record-result` action with the work item key and the score. The app saves the result in Forge storage under the **signed-in user's** account ID, taken from the invocation context and never typed in. So nobody can pass the quiz for someone else. 2 of 3 or better is a pass.
4. **Approval.** The same person makes the transition again. The validator finds the pass and lets it through.

The agent works with any incident page and any work item; nothing in the app is hard-coded to the demo.

## Parts

| File | What it does |
|------|--------------|
| `manifest.yml` | Declares the Rovo agent, its two actions, the Jira workflow validator, a Jira dashboard gadget and their functions. |
| `src/rovo.js` | The two actions. `getConfluencePage` reads an incident page (Confluence REST API v2) and returns its plain text. `recordResult` saves the score for the signed-in user. |
| `src/validator.js` | The workflow validator. Blocks the transition unless the person making it has a saved pass for that work item. |
| `src/frontend/index.jsx`, `src/index.js` | A dashboard gadget (UI Kit) that shows the quiz status for a work item and lets an engineer record their confidence in the change. |

Scopes: `read:page:confluence`, `read:jira-work`, `storage:app`.

## Install and test (for judges)

**You need:** an Atlassian Cloud site with Jira, Confluence and Rovo turned on. A free Forge developer site from `forge site provision` works.

1. **Install the app** from the installation link on the Devpost page. Install it into both **Jira** and **Confluence** on the same site. The app is registered as **Keelwise**, so that is the name you'll see on the install screen.
2. **Create the incident page.** In Confluence, create a page and paste in the text of [demo/incident-report.md](demo/incident-report.md), or use any real incident report. Publish it, and note the **page ID**: the number after `/pages/` in the page URL.
3. **Create a company-managed Jira space** (project). App validators can't be added to team-managed spaces; this is a Jira limitation.
4. **Turn on the gate.** In the space, go to **Space settings > Workflows**, edit the workflow, and select the transition into **Done**. Add a validator, choose **Earn the Right to Ship gate**, then save and publish the workflow.
5. **Create a work item**, for example "Change request: swap capacitor C12 from 100 µF to 220 µF".
6. **Try to approve it.** Move the work item to **Done**. Jira blocks it with the message "Approval locked for <key>…".
7. **Take the quiz.** Open Rovo, choose **Earn the Right to Ship Coach**, and click the starter "Quiz me on a past incident before I approve a change". Give it the page ID and the work item key. Answer the 3 questions in one message, for example `1B, 2A, 3C`. When Rovo asks to run **Record result**, confirm.
8. **Approve again.** Move the work item to **Done**. It goes through.

To see the lock again, use a new work item: results are saved per work item and per person.

## Build it yourself

Needs Node 22 or later and the Forge CLI.

```
npm install
forge register
forge deploy
forge install --product jira
forge install --product confluence
```

Then follow steps 2 to 8 above.

## License

MIT. See [LICENSE](LICENSE).
