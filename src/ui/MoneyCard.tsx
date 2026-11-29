import type { ReactNode } from 'react';
import { Pressable, View, type ViewStyle } from 'react-native';

import { splitMoney } from '@/engine/format';
import { C } from './theme';
import { NUM, SERIF, Text } from './text';

/** A big money number in the serif, with a small brass $. */
export function BigMoney({ value, size = 64, color = C.onBank }: { value: string; size?: number; color?: string }) {
  const { sign, body } = splitMoney(value);
  return (
    <View style={{ flexDirection: 'row', alignItems: 'flex-start' }} accessible accessibilityLabel={value}>
      {sign ? <Text style={{ fontFamily: SERIF, color: C.brass, fontSize: Math.round(size * 0.38), lineHeight: Math.round(size * 0.62), marginRight: 2 }}>{sign}</Text> : null}
      <Text style={{ fontFamily: SERIF, color, fontSize: size, lineHeight: Math.round(size * 1.02), letterSpacing: -size * 0.03 }} numberOfLines={1} adjustsFontSizeToFit>{body}</Text>
    </View>
  );
}

/**
 * The dark green card that leads a screen with one number: "To collect" on Home, "Planned profit" on a job.
 * A label, the number, a line under it, then optional small figures in a row and buttons.
 */
export function MoneyCard({ label, value, sub, subTone, figures, children, onPress, style }: {
  label: string;
  value: string;
  sub?: string;
  /** "bad" shows the line under the number in a warm red (an overdue invoice). */
  subTone?: 'bad';
  figures?: { label: string; value: string }[];
  children?: ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
}) {
  const body = (
    <>
      {/* Soft light in the corner, like the card on the website. */}
      <View pointerEvents="none" style={{ position: 'absolute', width: 320, height: 320, borderRadius: 160, right: -150, top: -190, backgroundColor: C.bank2, opacity: 0.9 }} />
      <Text style={{ color: C.onBankMuted, fontSize: 13 }}>{label}</Text>
      <View style={{ marginTop: 6, marginBottom: 2 }}><BigMoney value={value} /></View>
      {sub ? <Text style={{ color: subTone === 'bad' ? '#F3B3A6' : C.onBankMuted, fontSize: 13 }}>{sub}</Text> : null}
      {figures?.length ? (
        <View style={{ flexDirection: 'row', marginTop: 16, paddingTop: 14, borderTopWidth: 1, borderColor: C.bankLine }}>
          {figures.map((f, i) => (
            <View key={f.label} style={{ flex: 1, paddingLeft: i ? 12 : 0, borderLeftWidth: i ? 1 : 0, borderColor: C.bankLine }}>
              <Text style={{ color: C.onBankMuted, fontSize: 12 }}>{f.label}</Text>
              <Text style={{ color: C.onBank, fontSize: 16, fontWeight: '600', fontFamily: NUM, marginTop: 1 }} numberOfLines={1} adjustsFontSizeToFit>{f.value}</Text>
            </View>
          ))}
        </View>
      ) : null}
      {children ? <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 16 }}>{children}</View> : null}
    </>
  );
  const box: ViewStyle = {
    backgroundColor: C.bank, borderRadius: 26, padding: 20, paddingTop: 18, overflow: 'hidden',
    borderWidth: 1, borderColor: 'rgba(201,170,107,0.28)', ...style,
  };
  return onPress ? (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [box, { opacity: pressed ? 0.94 : 1 }]}>{body}</Pressable>
  ) : <View style={box}>{body}</View>;
}

/** A small pill button on the dark card: light for the main action, outlined for the other. */
export function CardChip({ title, onPress, light }: { title: string; onPress: () => void; light?: boolean }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} hitSlop={4}
      style={({ pressed }) => ({ height: 38, paddingHorizontal: 16, borderRadius: 19, justifyContent: 'center',
        backgroundColor: light ? C.onBank : 'transparent', borderWidth: light ? 0 : 1, borderColor: C.bankLine, opacity: pressed ? 0.8 : 1 })}>
      <Text style={{ color: light ? C.bank : C.onBank, fontSize: 14, fontWeight: '600' }}>{title}</Text>
    </Pressable>
  );
}

/** A white tile beside the card for a smaller count (quotes out, active jobs). */
export function StatTile({ label, value, onPress }: { label: string; value: string; onPress?: () => void }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`${label} ${value}`} onPress={onPress}
      style={({ pressed }) => ({ flex: 1, backgroundColor: C.card, borderRadius: 18, paddingVertical: 13, paddingHorizontal: 16, opacity: pressed ? 0.85 : 1 })}>
      <Text style={{ color: C.muted, fontSize: 12 }}>{label}</Text>
      <Text style={{ color: C.ink, fontSize: 22, fontWeight: '600', fontFamily: NUM, letterSpacing: -0.2 }}>{value}</Text>
    </Pressable>
  );
}
