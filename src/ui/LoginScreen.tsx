import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useCloud } from '@/cloud/CloudProvider';
import { DOOR, FrontDoor } from './FrontDoor';
import { PUBLISHER } from '@/engine/legal';
import { Banner, Button, C, Field } from './kit';
import { ARRIVAL } from './startMode';
import { TAP } from './tap';
import { SERIF_TITLE, Text } from './text';
import { useWide } from './wide';

type Mode = 'in' | 'up' | 'forgot';
const okEmail = (e: string) => /^\S+@\S+\.\S+$/.test(e.trim());
/** What a new password needs (shown as a checklist while typing, like CompanyCam). */
export const PASSWORD_RULES = [
  { label: 'At least 8 characters', ok: (p: string) => p.length >= 8 },
  { label: '1 uppercase letter', ok: (p: string) => /[A-Z]/.test(p) },
  { label: '1 lowercase letter', ok: (p: string) => /[a-z]/.test(p) },
  { label: '1 number', ok: (p: string) => /\d/.test(p) },
];

/** The front door: log in, make an account, or reset a forgotten password. Also opens as a pop-up wherever the app needs you signed in. */
/** `gate`: shown on its own before the app (no navigator yet), so there is nothing to close or go back to. */
export function LoginScreen({ gate }: { gate?: boolean }) {
  const cloud = useCloud();
  const insets = useSafeAreaInsets();
  const wide = useWide();
  // From a "Start free trial" button on the website (web only): the visitor has no account yet, so open on Create account.
  const [mode, setMode] = useState<Mode>(() => (gate ? ARRIVAL.mode() : 'in'));
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ tone: 'warn' | 'ok' | 'info'; text: string } | null>(null);
  const [tried, setTried] = useState(false);

  // Opened as a pop-up: close it once signed in, back to where the contractor was.
  useEffect(() => {
    if (!gate && cloud.user && router.canGoBack()) router.back();
  }, [cloud.user, gate]);

  const go = (m: Mode) => { setMode(m); setMsg(null); setPassword(''); setConfirm(''); setTried(false); };
  const strong = PASSWORD_RULES.every((r) => r.ok(password));
  const emailErr = tried && !okEmail(email) ? (email.trim() ? 'Enter a valid email address' : 'Email is required') : null;
  const passErr = tried && mode !== 'forgot' ? (!password ? 'Password is required' : mode === 'up' && !strong ? 'The password needs everything in the list below' : null) : null;
  const confirmErr = tried && mode === 'up' && password && confirm !== password ? 'The two passwords don’t match' : null;

  const submit = async () => {
    setMsg(null);
    setTried(true);
    if (!okEmail(email)) return;
    if (mode === 'forgot') {
      setBusy(true);
      const err = await cloud.resetPassword(email);
      setBusy(false);
      setMsg(err ? { tone: 'warn', text: err } : { tone: 'ok', text: `If ${email.trim()} has an account, a link to choose a new password is on its way. Check your inbox and spam folder.` });
      return;
    }
    if (!password || (mode === 'up' && (!strong || password !== confirm))) return;
    setBusy(true);
    const err = mode === 'in' ? await cloud.signIn(email, password) : await cloud.signUp(email, password);
    setBusy(false);
    if (err) setMsg({ tone: /confirm/i.test(err) ? 'info' : 'warn', text: err });
    else ARRIVAL.forget(); // they are in: logging out later shows Log in, as always
  };

  const title = mode === 'in' ? 'Log in' : mode === 'up' ? 'Create your account' : 'Forgot your password?';
  const cta = busy ? 'One moment…' : mode === 'in' ? 'Log in' : mode === 'up' ? 'Create account' : 'Send reset link';

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: wide ? DOOR.ink : C.bg, flexDirection: wide ? 'row' : 'column' }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      {wide ? <FrontDoor tall topInset={insets.top + 24} /> : null}
      <ScrollView keyboardShouldPersistTaps="handled" style={wide ? { flexGrow: 0, flexBasis: 520, backgroundColor: C.bg } : { backgroundColor: DOOR.ink }}
        contentContainerStyle={{ flexGrow: 1 }}>
        {wide ? null : <FrontDoor compact={mode !== 'in'} topInset={insets.top} />}
        <View style={{
          flexGrow: 1, gap: 16, padding: wide ? 48 : 20, paddingTop: wide ? insets.top + 72 : 28, paddingBottom: insets.bottom + 24,
          backgroundColor: C.bg, borderTopLeftRadius: wide ? 0 : 28, borderTopRightRadius: wide ? 0 : 28, marginTop: wide ? 0 : -24,
          width: '100%', maxWidth: wide ? 520 : 480, alignSelf: 'center',
        }}>
        {!gate && router.canGoBack() ? (
          <Pressable accessibilityRole="button" accessibilityLabel="Close" onPress={() => router.back()} hitSlop={12}
            style={{ ...TAP, alignItems: 'center', position: 'absolute', top: wide ? insets.top + 12 : 8, right: 12, zIndex: 2 }}>
            <Ionicons name="close" size={26} color={C.ink2} />
          </Pressable>
        ) : null}

        <View style={{ gap: 14 }}>
          <Text accessibilityRole="header" style={{ color: C.ink, fontSize: 32, fontFamily: SERIF_TITLE, letterSpacing: -0.6 }}>{title}</Text>
          {gate && mode === 'up' && ARRIVAL.trial() ? (
            <Text style={{ color: C.ink2, fontSize: 15, lineHeight: 21 }}>Try any plan free for 14 days. Cancel before the trial ends and you pay nothing.</Text>
          ) : null}
          {mode === 'forgot' ? (
            <Text style={{ color: C.ink2, fontSize: 14, lineHeight: 20 }}>Enter the email you signed up with. We’ll email you a link to choose a new password.</Text>
          ) : null}
          <Field label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" autoCorrect={false}
            autoComplete="email" textContentType="emailAddress" maxLength={120} error={emailErr} returnKeyType={mode === 'forgot' ? 'send' : 'next'}
            onSubmitEditing={mode === 'forgot' ? submit : undefined} />
          {mode !== 'forgot' ? (
            <>
              <Field label="Password" value={password} onChangeText={setPassword} error={passErr}
                secureTextEntry={!show} autoCapitalize="none" autoCorrect={false} maxLength={72}
                autoComplete={mode === 'up' ? 'new-password' : 'current-password'} textContentType={mode === 'up' ? 'newPassword' : 'password'}
                returnKeyType={mode === 'in' ? 'go' : 'next'} onSubmitEditing={mode === 'in' ? submit : undefined} />
              {mode === 'up' ? (
                <Field label="Type the password again" value={confirm} onChangeText={setConfirm} error={confirmErr} secureTextEntry={!show} autoCapitalize="none"
                  autoCorrect={false} maxLength={72} autoComplete="new-password" textContentType="newPassword" returnKeyType="go" onSubmitEditing={submit} />
              ) : null}
              {mode === 'up' ? (
                <View style={{ backgroundColor: C.cardHi, borderRadius: 14, padding: 12, gap: 6 }}>
                  <Text style={{ color: C.ink2, fontWeight: '600', fontSize: 14 }}>Password needs:</Text>
                  {PASSWORD_RULES.map((r) => {
                    const ok = r.ok(password);
                    return (
                      <View key={r.label} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                        <Ionicons name={ok ? 'checkmark-circle' : 'ellipse-outline'} size={18} color={ok ? C.okInk : C.muted} />
                        <Text style={{ color: ok ? C.okInk : C.ink2, fontSize: 14 }}>{r.label}</Text>
                      </View>
                    );
                  })}
                </View>
              ) : null}
              <Pressable accessibilityRole="button" onPress={() => setShow((v) => !v)} hitSlop={8} style={{ ...TAP, flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center', gap: 6, alignSelf: 'flex-start' }}>
                <Ionicons name={show ? 'eye-off-outline' : 'eye-outline'} size={18} color={C.ink2} />
                <Text style={{ color: C.ink2, fontSize: 14 }}>{show ? 'Hide password' : 'Show password'}</Text>
              </Pressable>
            </>
          ) : null}
          {msg ? <Banner tone={msg.tone} title={msg.text} /> : null}
          <Button title={cta} icon={mode === 'forgot' ? 'mail-outline' : 'arrow-forward'} disabled={busy} onPress={submit} />
          {mode === 'in' ? (
            <Pressable accessibilityRole="button" onPress={() => go('forgot')} hitSlop={8} style={{ ...TAP, alignSelf: 'center' }}>
              <Text style={{ color: C.accent, fontSize: 15, fontWeight: '600' }}>Forgot password?</Text>
            </Pressable>
          ) : null}
        </View>

        {mode === 'in' ? (
          <>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <View style={{ flex: 1, height: 1, backgroundColor: C.line }} />
              <Text style={{ color: C.muted, fontSize: 13 }}>New to Studwise?</Text>
              <View style={{ flex: 1, height: 1, backgroundColor: C.line }} />
            </View>
            <Button kind="secondary" title="Create new account" icon="person-add-outline" onPress={() => go('up')} />
          </>
        ) : (
          <Button kind="ghost" title="Back to log in" icon="arrow-back" onPress={() => go('in')} />
        )}

        <View style={{ flex: 1 }} />
        <Text style={{ color: C.muted, fontSize: 12, textAlign: 'center', lineHeight: 18 }}>
          Your account keeps your work backed up, turns on Studwise’s AI, and lets clients sign online. Next you’ll review the Terms of Use and AI notice.{'\n'}{PUBLISHER.split(',')[0]}
        </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
