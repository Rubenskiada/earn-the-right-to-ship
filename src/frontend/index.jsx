import React, { useEffect, useState } from 'react';
import ForgeReconciler, {
  Button,
  Heading,
  Inline,
  Lozenge,
  SectionMessage,
  Stack,
  Text,
  Textfield,
  useProductContext,
} from '@forge/react';
import { invoke } from '@forge/bridge';

const App = () => {
  const context = useProductContext();
  const accountId = context?.accountId;

  const [keyInput, setKeyInput] = useState('');
  const [issueKey, setIssueKey] = useState(null);
  const [record, setRecord] = useState(null);
  const [confidence, setConfidence] = useState('');
  const [message, setMessage] = useState(null);

  useEffect(() => {
    if (!issueKey || !accountId) return;
    invoke('getStatus', { issueKey, accountId }).then(setRecord);
  }, [issueKey, accountId]);

  const loadItem = () => {
    const trimmed = keyInput.trim().toUpperCase();
    if (!trimmed) {
      setMessage('Enter a work item key, for example KAN-1.');
      return;
    }
    setMessage(null);
    setIssueKey(trimmed);
  };

  const saveConfidence = async () => {
    if (!issueKey) {
      setMessage('Load a work item first.');
      return;
    }
    const value = Number(confidence);
    if (confidence === '' || Number.isNaN(value) || value < 0 || value > 100) {
      setMessage('Enter a number from 0 to 100.');
      return;
    }
    const updated = await invoke('setConfidence', { issueKey, accountId, confidence: value });
    setRecord(updated);
    setMessage('Confidence saved.');
  };

  const passed = record?.passed === true;

  return (
    <Stack space="space.200">
      <Heading as="h2">Earn the Right to Ship</Heading>
      <Text>Enter a work item key, then pass the quiz with the Earn the Right to Ship Coach in Rovo to unlock approval.</Text>

      <Inline space="space.100" alignBlock="center">
        <Textfield
          name="issueKey"
          placeholder="Work item key, for example KAN-1"
          value={keyInput}
          onChange={(event) => setKeyInput(event.target.value)}
        />
        <Button appearance="default" onClick={loadItem}>Load</Button>
      </Inline>

      {issueKey && (
        <Stack space="space.100">
          <Text>Work item: {issueKey}</Text>
          <Inline space="space.100" alignBlock="center">
            <Text>Quiz status:</Text>
            <Lozenge appearance={passed ? 'success' : 'moderate'}>{passed ? 'Passed' : 'Not passed'}</Lozenge>
          </Inline>

          {record?.score != null && <Text>Last quiz score: {record.score} of {record.total}</Text>}

          <Textfield
            name="confidence"
            placeholder="Your confidence this change is safe (0 to 100)"
            value={confidence}
            onChange={(event) => setConfidence(event.target.value)}
          />
          <Inline space="space.100">
            <Button appearance="primary" onClick={saveConfidence}>Save confidence</Button>
          </Inline>

          {record?.confidence != null && <Text>Confidence on record: {record.confidence}%</Text>}

          <SectionMessage
            appearance={passed ? 'confirmation' : 'warning'}
            title={passed ? 'Approval unlocked' : 'Approval locked'}
          >
            <Text>
              {passed
                ? 'This engineer has passed the quiz. Approval may proceed.'
                : 'Approval stays locked until the engineer passes the quiz with the Earn the Right to Ship Coach.'}
            </Text>
          </SectionMessage>
        </Stack>
      )}

      {message && <Text>{message}</Text>}
    </Stack>
  );
};

ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
