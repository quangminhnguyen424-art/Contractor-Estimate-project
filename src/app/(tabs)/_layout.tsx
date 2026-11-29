import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { Tabs } from 'expo-router/js-tabs';
import { Pressable, View, type ColorValue } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { C } from '@/ui/kit';
import { Text, SERIF_TITLE } from '@/ui/text';
import { useWide } from '@/ui/wide';

type IconName = React.ComponentProps<typeof Ionicons>['name'];
const icon = (outline: IconName, filled: IconName) =>
  function TabIcon({ color, size, focused }: { color: ColorValue; size: number; focused: boolean }) {
    return <Ionicons name={focused ? filled : outline} color={typeof color === 'string' ? color : C.muted} size={size} />;
  };

/** The orange + in the middle of the tab bar: a new estimate, the one thing the app is for. */
function PlusButton() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Pressable accessibilityRole="button" accessibilityLabel="New estimate" onPress={() => router.push('/new')} hitSlop={6}
        style={({ pressed }) => ({ width: 48, height: 48, borderRadius: 24, backgroundColor: C.orange, alignItems: 'center', justifyContent: 'center', opacity: pressed ? 0.85 : 1 })}>
        <Ionicons name="add" size={28} color="#FFFFFF" />
      </Pressable>
    </View>
  );
}

const TABS: Record<string, { label: string; icon: IconName; active: IconName }> = {
  index: { label: 'Home', icon: 'home-outline', active: 'home' },
  jobs: { label: 'Jobs', icon: 'briefcase-outline', active: 'briefcase' },
  schedule: { label: 'Schedule', icon: 'calendar-outline', active: 'calendar' },
  me: { label: 'Me', icon: 'person-outline', active: 'person' },
};

/** A dark green bar floating above the bottom edge: light icons, the open tab bright, the orange + in the middle. */
function FloatingTabBar({ state, navigateToTab }: { state: { index: number; routes: { key: string; name: string }[] }; navigateToTab: (key: string) => void }) {
  const insets = useSafeAreaInsets();
  const current = state.routes[state.index]?.name;
  return (
    <View style={{ backgroundColor: C.bg, paddingHorizontal: 14, paddingTop: 6, paddingBottom: Math.max(insets.bottom - 6, 10) }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', height: 64, width: '100%', maxWidth: 520, alignSelf: 'center', borderRadius: 32,
        backgroundColor: C.bank, paddingHorizontal: 6, shadowColor: C.bank, shadowOpacity: 0.28, shadowRadius: 18, shadowOffset: { width: 0, height: 10 }, elevation: 8 }}>
        {state.routes.map((r) => {
          if (r.name === 'new') return <PlusButton key={r.key} />;
          const t = TABS[r.name];
          if (!t) return null;
          const on = current === r.name;
          return (
            <Pressable key={r.key} accessibilityRole="tab" accessibilityState={{ selected: on }} accessibilityLabel={t.label}
              onPress={() => navigateToTab(r.key)} style={{ flex: 1, alignItems: 'center', justifyContent: 'center', height: 64, gap: 3 }}>
              <Ionicons name={on ? t.active : t.icon} size={22} color={on ? C.onBank : C.onBankMuted} />
              <Text style={{ fontSize: 11, fontWeight: on ? '600' : '500', color: on ? C.onBank : C.onBankMuted }} numberOfLines={1}>{t.label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export default function TabsLayout() {
  // On a computer screen the rail beside the whole app (ui/web/SideNav) replaces the tab bar.
  const wide = useWide();
  return (
    <Tabs
      tabBar={(props) => (wide ? null : <FloatingTabBar state={props.state} navigateToTab={props.navigateToTab} />)}
      screenOptions={{
        headerStyle: { backgroundColor: C.bg },
        headerShadowVisible: wide,
        headerTintColor: C.ink,
        headerTitleStyle: { fontWeight: '600', fontSize: 17 },
        headerTitle: ({ children }) => <Text numberOfLines={1} style={{ fontFamily: SERIF_TITLE, fontSize: wide ? 26 : 21, letterSpacing: wide ? -0.4 : -0.3, color: C.ink }}>{children}</Text>,
        tabBarActiveTintColor: C.accent,
        tabBarInactiveTintColor: C.muted,
        tabBarLabelStyle: { fontWeight: '600', fontSize: 12 },
        sceneStyle: { backgroundColor: C.bg },
        headerRight: wide ? () => null : () => (
          <View style={{ flexDirection: 'row' }}>
          <Pressable accessibilityRole="button" accessibilityLabel="Help and support" onPress={() => router.push('/help')} hitSlop={10} style={{ paddingHorizontal: 16 }}>
            <Ionicons name="help-circle-outline" size={23} color={C.ink2} />
          </Pressable>
          </View>
        ),
      }}>
      <Tabs.Screen name="index" options={{ title: wide ? 'Home' : 'Studwise AI', tabBarLabel: 'Home', tabBarIcon: icon('home-outline', 'home') }} />
      <Tabs.Screen name="jobs" options={{ title: 'Jobs', tabBarLabel: 'Jobs', tabBarIcon: icon('briefcase-outline', 'briefcase') }} />
      <Tabs.Screen name="new" options={{ title: 'New estimate', tabBarLabel: '', tabBarButton: () => <PlusButton /> }} />
      <Tabs.Screen name="schedule" options={{ title: 'Schedule', tabBarIcon: icon('calendar-outline', 'calendar') }} />
      <Tabs.Screen name="me" options={{ title: wide ? 'Settings' : 'Me', headerRight: () => null }} />
    </Tabs>
  );
}
