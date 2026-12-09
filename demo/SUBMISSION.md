# Devpost submission text

Copy each section into the matching field on the Devpost "Enter a Submission" form.

## Checklist

Deadline: **Tuesday 22 December 2026, 12:00 pm Pacific (22:00 in GMT+2)**. Aim to submit by 20 December.

- [x] App deployed to production
- [x] Installation link created (Jira and Confluence, sharing with anyone)
- [x] Public GitHub repo with README, license, privacy policy and terms
- [x] Demo work item REL-2 ready on the demo site
- [x] Record the video (3:00, 1080p)
- [x] Upload it to YouTube (link below)
- [x] Switch the YouTube video from **Unlisted** to **Public**. The rules require a public video.
- [x] On codegeist2026.devpost.com, click **Join hackathon**, then **Enter a submission**
- [x] Paste in each section below, choose the category and the Best Agents bonus prize, and add the video, installation and GitHub links
- [x] Submit (9 December 2026): https://devpost.com/software/earn-the-right-to-ship. It can still be edited until the deadline.
- [x] Test the installation link on a site where the app isn't installed yet (9 December 2026, rubenaronica.atlassian.net: production build installed in Jira and Confluence, and the "Earn the Right to Ship gate" validator is offered in Jira workflows. The Confluence install failed once and worked on retry.)
- [x] Gallery images on Devpost (`docs/images/cover.png`, `docs/images/architecture.png`)

---

## Project name

Earn the Right to Ship

## Tagline (one line)

Approval stays locked until you pass a Rovo quiz written from your team's own past incident.

## Category

**Apps for Specialized Industries** (hardware and manufacturing change control).

## Bonus prizes

**Best Agents (Rovo/Assignable agents).** The app ships a `rovo:agent` (Earn the Right to Ship Coach) and two reusable `action` modules, `generate-quiz` and `record-result`, that the agent calls as tools.

## Installation link

https://developer.atlassian.com/console/install/1417d2be-5a45-4aa8-830e-410551242925?signature=AYABeIGFycADyzKAb5YxYQQOgNoAAAADAAdhd3Mta21zAEthcm46YXdzOmttczp1cy13ZXN0LTI6NzA5NTg3ODM1MjQzOmtleS83MDVlZDY3MC1mNTdjLTQxYjUtOWY5Yi1lM2YyZGNjMTQ2ZTcAuAECAQB4CxqLTo9l4lqXuFjNim1xJM%2Bp%2F3TVP9xHS2BrU5DRRucB8xjoJ3OS1%2FL3xKhQiDJtMAAAAH4wfAYJKoZIhvcNAQcGoG8wbQIBADBoBgkqhkiG9w0BBwEwHgYJYIZIAWUDBAEuMBEEDOlNbfaTqs7fTn5UngIBEIA7FMhWL9NjeCuAwWX0RS79ozCIRe9Kh2uMl9CKO7d6EYZVHauwwuz7fHPzjItbIHJD2gVpwZH5szI3hN0AB2F3cy1rbXMAS2Fybjphd3M6a21zOmV1LXdlc3QtMTo3MDk1ODc4MzUyNDM6a2V5LzQ2MzBjZTZiLTAwYzMtNGRlMi04NzdiLTYyN2UyMDYwZTVjYwC4AQICAHi9bVMAkme4qVQX1fQHo6ePw3H40A7cGfz7yrmSfBWMXgHSoFzRT2lXu8gksx1fGz4CAAAAfjB8BgkqhkiG9w0BBwagbzBtAgEAMGgGCSqGSIb3DQEHATAeBglghkgBZQMEAS4wEQQMyCnwGEeyz2RVyfO9AgEQgDtf92k4SYPDFNeVKlzvr3qx6WuLR%2BPRlXpyqOsr8PnEr7jKLvPjmrrRX7HLrOFLo0KG0Znb%2F9vGshNFHwAHYXdzLWttcwBLYXJuOmF3czprbXM6dXMtZWFzdC0xOjcwOTU4NzgzNTI0MzprZXkvNmMxMjBiYTAtNGNkNS00OTg1LWI4MmUtNDBhMDQ5NTJjYzU3ALgBAgIAeDYASx0XCjkny4iLV6vz%2BKtEGSGT6kdt0QRpkn6D%2FlVEAZYdX44icBuGCwtW%2Bb7%2FD9QAAAB%2BMHwGCSqGSIb3DQEHBqBvMG0CAQAwaAYJKoZIhvcNAQcBMB4GCWCGSAFlAwQBLjARBAyPWi66TyD8QMdfp4UCARCAOznLikRzBe5jbnHBpNW2%2B8WZDQUfzfl2uiYOgarF9G4yoLOL%2Bf2VKFjaYrIrN4JaunQ5mDwz85zo7O8bAgAAAAAMAAAQAAAAAAAAAAAAAAAAAC4IbvC1eAQyi7iLnhjWptH%2F%2F%2F%2F%2FAAAAAQAAAAAAAAAAAAAAAQAAADIK51C2uRsalAr7weB5A2jrfBqby3FcFO9gTx%2Bhuadm6EQWxc5sOy7kUJu6X0vBaoIqe501c0IrI4rMWIlKpDLIQbw%3D&product=jira&product=confluence

It installs into Jira and Confluence. The app is registered as Keelwise.

## Demo video

https://youtu.be/hzA0lZSnSZU

Public on YouTube.

## Code

https://github.com/Rubenskiada/earn-the-right-to-ship

---

## Inspiration

Every engineering team has a folder of incident reports. They are careful, honest and full of lessons, and almost nobody reads them a second time. Then a change that looks harmless comes through review, gets approved in a day, and the same failure happens again.

Our example comes from electronics. A capacitor on a power board went from 100 µF to 220 µF to reduce ripple. It passed every bench test. But it doubled the inrush current to about 18 A, which tripped a 5 A fuse on cold starts. 37 units in the field reset at random for 9 days. The lesson was written down. Nothing made the next approver read it.

We wanted the lesson to stand between the engineer and the approve button.

## What it does

Earn the Right to Ship adds a gate to a Jira workflow. When someone tries to approve a change request, for example by moving it to Done, Jira checks whether that person has passed a quiz for that work item. If not, the transition is blocked with a message that tells them what to do.

The quiz comes from the **Earn the Right to Ship Coach**, a Rovo agent. The engineer points it at an incident report in Confluence. The agent reads the page and writes three multiple-choice questions using only that report: the real root cause, the real missed test, the real side effect. It grades the answers in chat. If the engineer scores 2 of 3 or better, the agent records the pass, and the same transition now goes through.

The result is saved for the **signed-in user**, taken from the Forge invocation context, so nobody can take the quiz on someone else's behalf. Results are per person and per work item, so every new change request needs its own pass.

## How we built it

It is one Forge app with three connected parts:

- **A Rovo agent** (`rovo:agent`) with a prompt that keeps it to the facts of the page, tells it to grade before recording, and never asks the user for an account ID.
- **Two Rovo actions**:
  - `generate-quiz` reads a Confluence page through the REST API v2 and returns its plain text.
  - `record-result` saves the score in Forge storage (`@forge/kvs`) under the key `gate:<work item>:<account ID>`.
- **A Jira workflow validator** (`jira:workflowValidator`) that reads the same storage key for the user making the transition and the work item being moved. It returns a clear error message when the user hasn't passed.

There is also a Jira dashboard gadget, built with UI Kit, that shows a work item's quiz status and records the engineer's own confidence in the change.

Scopes are kept to three: `read:page:confluence`, `read:jira-work` and `storage:app`.

## Challenges we ran into

- **Identity.** Our first version let the agent pass an account ID as an action input. That meant results could be saved under the wrong person, and the gate would never match the user making the transition. We changed `record-result` to take the user from the invocation context only.
- **Action inputs.** Rovo silently ignored our first action schema. It has to be declared as `inputs`, with a title, type and description for each field. Once it was, the agent filled the inputs reliably.
- **Workflow types.** App validators can't be added to team-managed Jira spaces, so the gate needs a company-managed space. The testing instructions say so.
- **Rovo availability.** Rovo wasn't available on our first test site, so we provisioned a Forge developer site to test the full flow end to end.

## Accomplishments that we're proud of

- The whole loop works on a live site: blocked, quizzed, passed, approved.
- The quiz is generated from the page each time, so it works with any team's incident reports. Nothing is hard-coded to the demo.
- The gate uses a native Jira validator, so it fits into workflows teams already have instead of adding a separate approval tool.

## What we learned

Rovo agents become much more useful when they can change something real. Here, an agent's grading decides whether a Jira transition goes through. We also learned to take identity from the platform, never from anything a model or a user types.

## What's next for Earn the Right to Ship

- Let the agent find the relevant incident report itself, by searching Confluence for incidents linked to the same component.
- Let teams set the pass mark and the number of questions per workflow.
- Show the quiz result and the engineer's confidence on the work item itself, as an audit trail for reviewers.
- Publish on the Atlassian Marketplace.

## Built with

Atlassian Forge, Rovo agents, Rovo actions, Jira workflow validators, Confluence REST API v2, Forge storage (KVS), UI Kit, JavaScript, Node.js.

## Testing instructions (for the "how to test" field)

1. Use an Atlassian Cloud site with Jira, Confluence and Rovo. A Forge developer site (`forge site provision`) works.
2. Install the app from the installation link into both Jira and Confluence. It is registered as **Keelwise**, so that is the name on the install screen.
3. In Confluence, create a page with any incident report. Sample text is in `demo/incident-report.md` in the repo. Note the page ID from the URL.
4. Create a **company-managed** Jira space. Team-managed spaces can't use app validators.
5. In the space's workflow, select the transition into Done, add the validator **Earn the Right to Ship gate**, and publish.
6. Create a work item and try to move it to Done. It is blocked.
7. In Rovo, open **Earn the Right to Ship Coach**, click "Quiz me on a past incident before I approve a change", and give it the page ID and the work item key. Answer the 3 questions, then confirm **Record result** when Rovo asks.
8. Move the work item to Done again. It goes through.
