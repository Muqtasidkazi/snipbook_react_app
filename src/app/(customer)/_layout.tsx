import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Tabs } from 'expo-router';
import type { ComponentProps } from 'react';
import { StyleSheet } from 'react-native';
import type { ColorValue } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { RoleGuard } from '@/components/role-guard';
import { colors, spacing, typography } from '@/theme/tokens';

type IconName = ComponentProps<typeof MaterialCommunityIcons>['name'];

function TabIcon({
  name,
  color,
  focused,
}: {
  name: IconName;
  color: ColorValue;
  focused: boolean;
}) {
  return <MaterialCommunityIcons name={name} color={color} size={focused ? 25 : 23} />;
}

export default function CustomerLayout() {
  const insets = useSafeAreaInsets();
  return (
    <RoleGuard allowedRoles={['customer']}>
      <Tabs
        backBehavior="history"
        screenOptions={{
          headerShown: false,
          tabBarHideOnKeyboard: true,
          tabBarActiveTintColor: colors.gold,
          tabBarInactiveTintColor: colors.muted,
          tabBarLabelPosition: 'below-icon',
          tabBarLabelStyle: styles.label,
          tabBarIconStyle: styles.icon,
          tabBarItemStyle: styles.item,
          tabBarStyle: [
            styles.tabBar,
            { height: 58 + insets.bottom, paddingBottom: insets.bottom },
          ],
          sceneStyle: styles.scene,
          animation: 'fade',
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Home',
            tabBarIcon: ({ color, focused }) => (
              <TabIcon name={focused ? 'home' : 'home-outline'} color={color} focused={focused} />
            ),
          }}
        />
        <Tabs.Screen
          name="explore"
          options={{
            title: 'Explore',
            tabBarIcon: ({ color, focused }) => (
              <TabIcon name="magnify" color={color} focused={focused} />
            ),
          }}
        />
        <Tabs.Screen
          name="bookings"
          options={{
            title: 'Bookings',
            tabBarIcon: ({ color, focused }) => (
              <TabIcon
                name={focused ? 'calendar-check' : 'calendar-check-outline'}
                color={color}
                focused={focused}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="saved"
          options={{
            title: 'Saved',
            tabBarIcon: ({ color, focused }) => (
              <TabIcon name={focused ? 'heart' : 'heart-outline'} color={color} focused={focused} />
            ),
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: 'Profile',
            tabBarIcon: ({ color, focused }) => (
              <TabIcon
                name={focused ? 'account' : 'account-outline'}
                color={color}
                focused={focused}
              />
            ),
          }}
        />
        <Tabs.Screen name="map" options={{ href: null }} />
        <Tabs.Screen name="barbers/[barberId]" options={{ href: null }} />
        <Tabs.Screen name="stores/[salonId]" options={{ href: null }} />
        <Tabs.Screen name="book/start" options={{ href: null }} />
        <Tabs.Screen name="book/addons" options={{ href: null }} />
        <Tabs.Screen name="book/datetime" options={{ href: null }} />
        <Tabs.Screen name="book/notes" options={{ href: null }} />
        <Tabs.Screen name="book/review" options={{ href: null }} />
        <Tabs.Screen name="book/confirm" options={{ href: null }} />
        <Tabs.Screen name="bookings/[bookingId]" options={{ href: null }} />
        <Tabs.Screen name="owner-onboarding" options={{ href: null }} />
      </Tabs>
    </RoleGuard>
  );
}

const styles = StyleSheet.create({
  scene: { backgroundColor: colors.obsidianMatte },
  tabBar: {
    height: 66,
    paddingTop: spacing[2],
    borderTopWidth: 1,
    borderTopColor: colors.graphite,
    backgroundColor: colors.charcoal,
  },
  item: { paddingVertical: spacing[1] },
  icon: { marginTop: 0 },
  label: { marginTop: 1, fontFamily: typography.family.medium, fontSize: 10, lineHeight: 13 },
});
