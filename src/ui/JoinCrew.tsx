import { useState } from 'react';

import { joinCrew } from '@/cloud/crew';
import { Button, C, Card, Field, H2, Muted } from '@/ui/kit';
import { Text } from '@/ui/text';

/** For an employee: the code from the boss turns this account into a time clock. */
export function JoinCrew() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  if (!open) return <Button kind="secondary" title="I’m an employee: clock in for a company" onPress={() => setOpen(true)} />;
  return (
    <Card style={{ gap: 10 }}>
      <H2>Join your employer’s time clock</H2>
      <Muted>Ask your boss for the code. This account will only show your hours.</Muted>
      <Field label="Your name" value={name} onChangeText={setName} autoCapitalize="words" />
      <Field label="Code" value={code} onChangeText={setCode} autoCapitalize="characters" autoCorrect={false} />
      {err ? <Text style={{ color: C.danger }}>{err}</Text> : null}
      <Button title="Join" disabled={busy || !name.trim() || code.trim().length < 8} onPress={() => { setBusy(true); setErr(null); joinCrew(code.trim(), name.trim()).catch((e: Error) => { setErr(e.message); setBusy(false); }); }} />
    </Card>
  );
}
