import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  Easing, FadeInDown, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withRepeat, withSequence, withTiming,
} from 'react-native-reanimated';

import { BrandMark } from './BrandMark';
import { BigMoney } from './MoneyCard';
import { SERIF, Text } from './text';
import { C } from './theme';

/** Colors of the front door: the bank green of the money cards. */
export const DOOR = { ink: C.bank, ink2: C.bank2, on: C.onBank, muted: C.onBankMuted, line: 'rgba(201,170,107,0.30)', mint: C.mint, brass: C.brass };

/** A fanned stack of job statements: the top one shows a signed job's planned profit, the two behind it peek out. */
function StatementStack({ tall }: { tall?: boolean }) {
  const still = useReducedMotion();
  const y = useSharedValue(0);
  useEffect(() => {
    if (still) return;
    y.value = withDelay(900, withRepeat(withSequence(
      withTiming(-6, { duration: 3200, easing: Easing.inOut(Easing.sin) }),
      withTiming(0, { duration: 3200, easing: Easing.inOut(Easing.sin) }),
    ), -1, true));
  }, [still, y]);
  const float = useAnimatedStyle(() => ({ transform: [{ translateY: y.value }] }));
  const enter = (d: number) => (still ? undefined : FadeInDown.delay(d).duration(900));
  const card = { position: 'absolute' as const, left: 0, right: 0, borderRadius: 24, borderWidth: 1, borderColor: DOOR.line };

  return (
    <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={{ height: tall ? 290 : 228, marginTop: tall ? 48 : 24 }}>
      <Animated.View entering={enter(200)} style={[card, { top: 0, left: 28, right: 28, height: 120, backgroundColor: '#1B4338', opacity: 0.6 }]} />
      <Animated.View entering={enter(320)} style={[card, { top: 20, left: 14, right: 14, height: 120, backgroundColor: '#1D463B', opacity: 0.85 }]} />
      <Animated.View entering={enter(440)} style={[card, { top: 44, padding: 20, backgroundColor: '#1A3F34', shadowColor: '#000', shadowOpacity: 0.35, shadowRadius: 24, shadowOffset: { width: 0, height: 18 }, elevation: 10 }, float]}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: tall ? 40 : 22 }}>
          <View>
            <Text style={{ color: DOOR.on, fontSize: 15, fontWeight: '600' }}>Lee kitchen remodel</Text>
            <Text style={{ color: DOOR.muted, fontSize: 13 }}>Planned profit</Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 999, backgroundColor: 'rgba(147,215,180,0.13)' }}>
            <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: DOOR.mint }} />
            <Text style={{ color: DOOR.mint, fontSize: 12, fontWeight: '600' }}>Signed</Text>
          </View>
        </View>
        <BigMoney value="$2,572" size={tall ? 92 : 64} />
      </Animated.View>
    </View>
  );
}

/**
 * The top of the sign-in screen: the brand, a stack of job statements, and the promise in large serif type.
 * `compact` keeps only the mark and the headline (making an account, resetting a password).
 * `tall` fills a desktop column.
 */
export function FrontDoor({ compact, tall, topInset = 0 }: { compact?: boolean; tall?: boolean; topInset?: number }) {
  const still = useReducedMotion();
  const enter = (d: number) => (still ? undefined : FadeInDown.delay(d).duration(800));

  return (
    <View style={{ backgroundColor: DOOR.ink, overflow: 'hidden', paddingTop: topInset + 20, paddingHorizontal: tall ? 72 : 24,
      paddingBottom: tall ? 72 : compact ? 40 : 52, flex: tall ? 1 : undefined, justifyContent: tall ? 'space-between' : undefined }}>
      {/* Soft light in the corner. */}
      <View pointerEvents="none" style={{ position: 'absolute', width: 560, height: 560, borderRadius: 280, right: -260, top: -300, backgroundColor: '#2A5A4C', opacity: 0.55 }} />

      <Animated.View entering={enter(0)} style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <BrandMark size={30} />
        <Text style={{ color: DOOR.on, fontSize: 17, fontWeight: '700', letterSpacing: -0.2 }}>Studwise</Text>
      </Animated.View>

      {compact ? null : <View style={{ maxWidth: tall ? 520 : undefined }}><StatementStack tall={tall} /></View>}

      <View style={{ marginTop: compact ? 28 : 6, maxWidth: tall ? 620 : undefined }}>
        <Animated.View entering={enter(140)}>
          <Text accessibilityRole="header" style={{ color: DOOR.on, fontFamily: SERIF, fontSize: tall ? 76 : compact ? 38 : 48, lineHeight: tall ? 76 : compact ? 40 : 50, letterSpacing: tall ? -2.4 : -1.4 }}>
            Know what you made.
          </Text>
        </Animated.View>
        {compact ? null : (
          <Animated.View entering={enter(260)}>
            <Text style={{ color: DOOR.muted, fontSize: tall ? 18 : 15, lineHeight: tall ? 27 : 22, marginTop: 12, maxWidth: 440 }}>
              Estimates with your own prices, signed from a link, with every dollar tracked to the job.
            </Text>
          </Animated.View>
        )}
      </View>
    </View>
  );
}
