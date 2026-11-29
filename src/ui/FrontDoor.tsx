import { useEffect } from 'react';
import { View, type ViewStyle } from 'react-native';
import Animated, {
  Easing, FadeIn, FadeInDown, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withRepeat, withSequence, withTiming,
} from 'react-native-reanimated';

import { BrandMark } from './BrandMark';
import { Text } from './text';

/** Colors of the front door: deep ink with the Studwise blue and orange. */
export const DOOR = { ink: '#11151B', blue: '#2457F5', orange: '#FF6A1A', mint: '#B9F2D3', glass: 'rgba(255,255,255,0.10)', glassLine: 'rgba(255,255,255,0.18)' };

type Chip = { label: string; value: string; hot?: boolean; ok?: boolean; pos: ViewStyle; drift: number };

/** Numbers from a real estimate, floating like the pieces of a job coming together. */
const CHIPS: Chip[] = [
  { label: 'Client price', value: '$15,427', hot: true, pos: { top: '8%', left: '6%' }, drift: 9 },
  { label: 'Tile walls', value: '45 SF', pos: { top: '20%', right: '5%' }, drift: 12 },
  { label: 'Markup', value: '20%', pos: { top: '44%', left: '30%' }, drift: 7 },
  { label: 'Quote', value: 'Signed', ok: true, pos: { bottom: '12%', left: '4%' }, drift: 11 },
  { label: 'Planned profit', value: '$2,572', pos: { bottom: '22%', right: '7%' }, drift: 10 },
];

function FloatingChip({ chip, index }: { chip: Chip; index: number }) {
  const still = useReducedMotion();
  const y = useSharedValue(0);
  useEffect(() => {
    if (still) return;
    const ms = 2600 + index * 420;
    y.value = withDelay(index * 180, withRepeat(withSequence(
      withTiming(-chip.drift, { duration: ms, easing: Easing.inOut(Easing.sin) }),
      withTiming(chip.drift, { duration: ms, easing: Easing.inOut(Easing.sin) }),
    ), -1, true));
  }, [still, chip.drift, index, y]);
  const float = useAnimatedStyle(() => ({ transform: [{ translateY: y.value }] }));

  return (
    <Animated.View entering={still ? undefined : FadeIn.delay(350 + index * 120).duration(700)}
      style={[{ position: 'absolute' }, chip.pos, float]}>
      <View style={{
        paddingVertical: 10, paddingHorizontal: 14, borderRadius: 18, gap: 1,
        backgroundColor: chip.hot ? DOOR.orange : DOOR.glass,
        borderWidth: chip.hot ? 0 : 1, borderColor: DOOR.glassLine,
      }}>
        <Text style={{ fontSize: 11, color: chip.hot ? 'rgba(17,21,27,0.72)' : 'rgba(255,255,255,0.62)' }}>{chip.label}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          {chip.ok ? <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: DOOR.mint }} /> : null}
          <Text style={{ fontSize: 17, fontWeight: '700', letterSpacing: -0.2, color: chip.hot ? DOOR.ink : '#FFFFFF' }}>{chip.value}</Text>
        </View>
      </View>
    </Animated.View>
  );
}

/**
 * The top of the sign-in screen: a dark stage with the app's own numbers floating in, and the promise in large type.
 * `compact` keeps only the mark and the headline (making an account, resetting a password).
 * `tall` fills a desktop column.
 */
export function FrontDoor({ compact, tall, topInset = 0 }: { compact?: boolean; tall?: boolean; topInset?: number }) {
  const still = useReducedMotion();
  const enter = (d: number) => (still ? undefined : FadeInDown.delay(d).duration(800));

  return (
    <View style={{ backgroundColor: DOOR.ink, overflow: 'hidden', paddingTop: topInset + 20, paddingHorizontal: tall ? 64 : 24, paddingBottom: tall ? 72 : compact ? 40 : 52, flex: tall ? 1 : undefined, justifyContent: tall ? 'space-between' : undefined }}>
      {/* Soft light behind the numbers. */}
      <View pointerEvents="none" style={{ position: 'absolute', width: 520, height: 520, borderRadius: 260, right: -200, top: compact ? -320 : -80, backgroundColor: DOOR.blue, opacity: 0.38 }} />
      <View pointerEvents="none" style={{ position: 'absolute', width: 260, height: 260, borderRadius: 130, left: -120, top: -120, backgroundColor: DOOR.orange, opacity: 0.12 }} />

      <Animated.View entering={enter(0)} style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <BrandMark size={30} />
        <Text style={{ color: '#FFFFFF', fontSize: 17, fontWeight: '700', letterSpacing: -0.2 }}>Studwise AI</Text>
      </Animated.View>

      {compact ? null : (
        <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants"
          style={{ height: tall ? 380 : 200, marginTop: 12, marginHorizontal: -8, maxWidth: tall ? 720 : undefined }}>
          {CHIPS.map((c, i) => <FloatingChip key={c.label} chip={c} index={i} />)}
        </View>
      )}

      <View style={{ marginTop: compact ? 28 : 8, maxWidth: tall ? 640 : undefined }}>
        <Animated.View entering={enter(120)}>
          <Text accessibilityRole="header" style={{ color: '#FFFFFF', fontSize: tall ? 52 : compact ? 30 : 36, lineHeight: tall ? 54 : compact ? 33 : 38, fontWeight: '800', letterSpacing: tall ? -1.6 : -1 }}>
            Price the job before you leave the driveway.
          </Text>
        </Animated.View>
        {compact ? null : (
          <Animated.View entering={enter(240)}>
            <Text style={{ color: 'rgba(255,255,255,0.7)', fontSize: tall ? 18 : 15, lineHeight: tall ? 26 : 21, marginTop: 12, maxWidth: 440 }}>
              Describe the work or snap a few photos. Studwise writes the estimate with your own prices.
            </Text>
          </Animated.View>
        )}
      </View>
    </View>
  );
}
