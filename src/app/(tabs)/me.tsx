import { useTry3d } from '@/cloud/crew';
import { COMPANY } from '@/engine/company';
import Constants from 'expo-constants';
import { router } from 'expo-router';
import { Image, Platform, Pressable, View, Linking } from 'react-native';

import { useCloud } from '@/cloud/CloudProvider';
import { FEATURES } from '@/engine/features';
import { useLanguage } from '@/i18n';
import { useApp } from '@/store/AppContext';
import { inClaudeApp } from '@/ui/host';
import { C, List, ListRow, Muted, Screen, Section } from '@/ui/kit';
import { Text } from '@/ui/text';
import { useWide } from '@/ui/wide';

import type { SettingsPage } from '../settings';

const open = (s: SettingsPage) => router.push(`/settings?s=${s}`);

/** Me: who you are, then one row per thing you can set up. Every row opens its own page. */
export default function Me() {
  const { profile, team = [], aiAllowed, apiKey, presets, inbox = [], projects } = useApp();
  const receiptsWaiting = inbox.filter((x) => x.status === 'new').length;
  const cloud = useCloud();
  const try3d = useTry3d(cloud.user?.id);
  const wide = useWide();
  const { language } = useLanguage();
  if (!profile) return null;
  const types = profile.specialties.filter((id) => id !== 'small').length;
  const priced = Object.keys(presets).length;
  const aiOn = aiAllowed && (inClaudeApp || !!apiKey || !!cloud.user);
  const initials = profile.companyName.trim().split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? '').join('') || 'B';
  const version = Constants.expoConfig?.version;

  const company = (
    <>
      <Pressable accessibilityRole="button" accessibilityLabel={`${profile.companyName}. Edit company info.`} onPress={() => open('company')}
        style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 6, opacity: pressed ? 0.7 : 1 })}>
        {profile.logo ? (
          <Image source={{ uri: profile.logo }} resizeMode="contain" style={{ width: 52, height: 52, borderRadius: 12, backgroundColor: C.panel }} />
        ) : (
          <View style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: C.ink, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ color: '#FFFFFF', fontSize: 18, fontWeight: '600' }}>{initials}</Text>
          </View>
        )}
        <View style={{ flex: 1, gap: 2 }}>
          <Text raw style={{ color: C.ink, fontSize: 20, fontWeight: '700', letterSpacing: -0.2 }} numberOfLines={1}>{profile.companyName}</Text>
          <Text style={{ color: C.muted, fontSize: 14 }} numberOfLines={1}>{[profile.contactName, profile.phone].filter(Boolean).join(' · ') || 'Add your name and phone'}</Text>
        </View>
        <Text style={{ color: C.accent, fontSize: 15, fontWeight: '500' }}>Edit</Text>
      </Pressable>
    </>
  );
  const prices = (
    <>
      <Section title="Prices and quotes" />
      <List>
        <ListRow title="My prices" right={priced ? `${types} type${types === 1 ? '' : 's'} of work` : 'Not set'} onPress={() => router.push('/pricing')} />
        <ListRow title="Markup and tax" right={`${profile.markupPct}% · ${profile.salesTaxPct}%`} onPress={() => open('rules')} />
        <ListRow title="Payment schedule" right={`${profile.schedule.length} payment${profile.schedule.length === 1 ? '' : 's'}`} onPress={() => open('schedule')} />
        <ListRow title="Getting paid" right={profile.payLink ? 'Payment link' : profile.payNote ? 'Set' : 'Not set'} onPress={() => open('pay')} />
        <ListRow title="Notices on quotes" onPress={() => open('notices')} />
      </List>
    </>
  );
  const work = (
    <>
      <Section title="Your work" />
      <List>
        <ListRow title="Work you do" right={`${types} type${types === 1 ? '' : 's'} of work`} onPress={() => open('work')} />
        <ListRow title="How you work" onPress={() => open('about')} />
        <ListRow title="Receipts" right={receiptsWaiting ? `${receiptsWaiting} to sort` : undefined} onPress={() => router.push('/receipts')} />
        <ListRow title="Money sheet" right={projects.length ? (projects.length === 1 ? '1 job' : `${projects.length} jobs`) : undefined} onPress={() => router.push('/books')} />
        <ListRow title="Crew and subs" right={team.length ? String(team.length) : undefined} onPress={() => router.push('/team')} />
        <ListRow title="Time clock" onPress={() => router.push('/timeclock')} />
        {try3d && Platform.OS !== 'web' ? <ListRow title="3D from drawings" sub="Opens in your browser" onPress={() => void Linking.openURL(`${COMPANY.site}/app/model3d?try3d=1`)} /> : null}
        {FEATURES.house3d && Platform.OS === 'web' ? <ListRow title="3D from drawings" onPress={() => router.push('/model3d')} /> : null}
        <ListRow title="ADU check page" onPress={() => router.push('/adu')} />
        <ListRow title="Connected apps" onPress={() => router.push('/connections')} />
      </List>
    </>
  );
  const account = (
    <>
      <Section title="Account" />
      <List>
        <ListRow title={cloud.user ? (cloud.user.email ?? 'Account') : 'Log in to Studwise'} onPress={() => router.push(cloud.user ? '/account' : '/login')} />
        <ListRow title="Your plan" onPress={() => router.push('/plan')} />
        {cloud.user && <ListRow title="Team accounts" onPress={() => router.push('/team-accounts')} />}
        <ListRow title="Backup" right={cloud.user ? 'On' : 'This phone only'} onPress={() => open('backup')} />
      </List>
    </>
  );
  const appRows = (
    <>
      <Section title="App" />
      <List>
        <ListRow title="Language" right={language?.name ?? 'English'} onPress={() => router.push('/language')} />
        <ListRow title="Studwise AI" right={aiOn ? 'On' : 'Off'} onPress={() => open('ai')} />
        <ListRow title="Help and support" onPress={() => router.push('/help')} />
        <ListRow title="Terms and privacy" onPress={() => router.push('/terms')} />
      </List>
    </>
  );
  const versionLine = (
    <>
      <Muted style={{ textAlign: 'center', fontSize: 12 }}>Studwise AI{version ? ` · version ${version}` : ''}</Muted>
    </>
  );

  // A computer screen: the same rows in two columns, so everything is in view without scrolling.
  if (wide) {
    const sheet = { flex: 1, minWidth: 0, backgroundColor: C.card, borderRadius: 18, borderWidth: 1, borderColor: C.line, padding: 24, gap: 16 };
    return (
      <Screen size="page">
        <View style={[sheet, { flex: undefined }]}>{company}</View>
        <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 20 }}>
          <View style={sheet}>{prices}{account}</View>
          <View style={sheet}>{work}{appRows}</View>
        </View>
        {versionLine}
      </Screen>
    );
  }

  return (
    <Screen>
      {company}{prices}{work}{account}{appRows}{versionLine}
    </Screen>
  );
}
