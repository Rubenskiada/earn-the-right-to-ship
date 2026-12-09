import { kvs } from '@forge/kvs';
import { gateKey } from './gate';

// Jira workflow validator: the transition only goes through if the person
// making it has passed the quiz for this work item.
export async function checkGate(event, context) {
  const issueKey = event?.issue?.key;
  // Jira sends the account ID of the user making the transition.
  const accountId = event?.atlassianId || context?.principal?.accountId;

  if (!issueKey || !accountId) {
    return {
      result: false,
      errorMessage: 'Earn the Right to Ship could not identify the work item or the user, so approval stays locked.',
    };
  }

  const record = await kvs.get(gateKey(issueKey, accountId));
  if (record?.passed === true) {
    return { result: true };
  }

  return {
    result: false,
    errorMessage: `Approval locked for ${issueKey}. Ask the Earn the Right to Ship Coach in Rovo to quiz you on a past incident, and score at least 2 of 3 to unlock this step.`,
  };
}
