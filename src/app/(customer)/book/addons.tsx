import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import {
  BookingBottomBar,
  BookingHeader,
  BookingInfoCard,
  BookingProgress,
} from '@/components/booking-flow';
import { Button, Card, Screen, Text } from '@/components/ui';
import { useStoreDetails } from '@/hooks/use-marketplace';
import { useBookingDraftStore } from '@/stores/booking-draft-store';
import { colors, radii, spacing } from '@/theme/tokens';

const addOns = [
  { id: 'hair-wash', name: 'Hair wash', price: 150, minutes: 10, icon: 'shower-head' },
  { id: 'styling', name: 'Styling', price: 200, minutes: 10, icon: 'hair-dryer' },
  { id: 'massage', name: 'Head massage', price: 250, minutes: 15, icon: 'hand-heart-outline' },
] as const;

export default function BookingAddOnsScreen() {
  const draft = useBookingDraftStore();
  const store = useStoreDetails(draft.storeSlug ?? '');
  const [selected, setSelected] = useState<string[]>([]);
  const total = useMemo(
    () =>
      addOns
        .filter((item) => selected.includes(item.id))
        .reduce((sum, item) => sum + item.price, 0),
    [selected],
  );

  if (!draft.storeSlug || !draft.serviceIds[0] || !draft.professionalId) {
    return (
      <Screen>
        <BookingHeader title="Add-ons" />
        <BookingInfoCard>
          <Text variant="label">Booking selection missing</Text>
          <Text color={colors.textSecondary}>Please choose a service and professional again.</Text>
        </BookingInfoCard>
        <Button onPress={() => router.back()}>Choose again</Button>
      </Screen>
    );
  }

  return (
    <Screen contentStyle={styles.content}>
      <BookingHeader title="Add-ons" subtitle={store.data?.name ?? 'Customize your visit'} />
      <BookingProgress step={2} />

      <BookingInfoCard>
        <Text variant="label">Optional extras</Text>
        <Text color={colors.textSecondary}>
          These are visual placeholders for now. Final add-on pricing will be wired when the backend
          add-ons contract is added.
        </Text>
      </BookingInfoCard>

      <View style={styles.section}>
        {addOns.map((item) => {
          const isSelected = selected.includes(item.id);
          return (
            <Pressable
              key={item.id}
              onPress={() =>
                setSelected((current) =>
                  current.includes(item.id)
                    ? current.filter((value) => value !== item.id)
                    : [...current, item.id],
                )
              }
              style={[styles.addOnCard, isSelected && styles.selectedCard]}
            >
              <View style={styles.iconBox}>
                <MaterialCommunityIcons
                  name={item.icon}
                  size={22}
                  color={isSelected ? colors.obsidianMatte : colors.razorGold}
                />
              </View>
              <View style={styles.grow}>
                <Text variant="label">{item.name}</Text>
                <Text variant="caption" color={colors.textSecondary}>
                  +{item.minutes} min
                </Text>
              </View>
              <Text variant="label" color={colors.razorGold}>
                ₹{item.price}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Card style={styles.totalCard}>
        <Text variant="caption" color={colors.textSecondary}>
          Add-ons subtotal
        </Text>
        <Text variant="title">₹{total}</Text>
      </Card>

      <BookingBottomBar>
        <Button onPress={() => router.push('/(customer)/book/datetime')}>
          Continue to date & time
        </Button>
        <Button variant="ghost" onPress={() => router.push('/(customer)/book/datetime')}>
          Skip add-ons
        </Button>
      </BookingBottomBar>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: spacing[4], paddingBottom: spacing[10] },
  section: { gap: spacing[3] },
  addOnCard: {
    minHeight: 74,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[3],
    padding: spacing[3],
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.large,
    backgroundColor: colors.deepSlate,
  },
  selectedCard: { borderColor: colors.razorGold, backgroundColor: 'rgba(201,168,76,0.10)' },
  iconBox: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.medium,
    backgroundColor: 'rgba(201,168,76,0.12)',
  },
  grow: { flex: 1, minWidth: 0, gap: spacing[1] },
  totalCard: { padding: spacing[4] },
});
