# Privacy policy: Earn the Right to Ship (Keelwise)

Last updated: 9 December 2026

Earn the Right to Ship is a Forge app built for the Codegeist 2026 hackathon. It runs entirely on Atlassian Forge and sends no data outside Atlassian.

## What the app reads

- The text of a Confluence page, only when you give its page ID to the Rovo agent. The text is used to write the quiz and is not stored.
- The key of the Jira work item being moved, when the workflow validator runs.

## What the app stores

For each quiz, the app stores one record in Forge storage, which Atlassian hosts:

- the Jira work item key;
- your Atlassian account ID;
- your quiz score and the number of questions;
- whether you passed;
- optionally, a confidence number you enter in the dashboard gadget.

Nothing else is stored: no names, no email addresses, and no page text.

## Where data goes

Nowhere outside Atlassian. The app has no external servers and makes no calls outside Atlassian's APIs.

## Deleting data

Uninstalling the app removes its Forge storage, following Atlassian's Forge data retention rules. To ask a question about your data, open an issue at https://github.com/Rubenskiada/earn-the-right-to-ship/issues.
