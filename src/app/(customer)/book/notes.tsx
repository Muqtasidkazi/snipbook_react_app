import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import {
  BookingBottomBar,
  BookingHeader,
  BookingInfoCard,
  BookingProgress,
} from '@/components/booking-flow';
import { Button, Input, Screen, Text } from '@/components/ui';
import { useStoreDetails } from '@/hooks/use-marketplace';
import { useBookingDraftStore } from '@/stores/booking-draft-store';
import { colors, radii, spacing } from '@/theme/tokens';

const prompts = [
  'Preferred haircut length',
  'Beard shape or fade style',
  'Sensitive skin or product allergies',
];

export default function BookingNotesScreen() {
  const draft = useBookingDraftStore();
  const store = useStoreDetails(draft.storeSlug ?? '');

  if (!draft.storeSlug || !draft.startsAt || !draft.endsAt) {
    return (
      <Screen>
        <BookingHeader title="Booking notes" />
        <BookingInfoCard>
          <Text variant="label">Date and time missing</Text>
          <Text color={colors.textSecondary}>Please choose an appointment slot again.</Text>
        </BookingInfoCard>
        <Button onPress={() => router.back()}>Choose slot</Button>
      </Screen>
    );
  }

  return (
    <Screen contentStyle={styles.content}>
      <BookingHeader title="Booking notes" subtitle={store.data?.name ?? 'Optional preferences'} />
      <BookingProgress step={4} />

      <BookingInfoCard>
        <Text variant="label">Help your barber prepare</Text>
        <Text color={colors.textSecondary}>
          Add preferences, references or special requests. You can skip this if everything is
          straightforward.
        </Text>
      </BookingInfoCard>

      <Input
        label="Notes for the salon"
        placeholder="Example: low fade, keep beard length, sensitive skin..."
        value={draft.notes}
        onChangeText={(notes) => draft.updateDraft({ notes })}
        multiline
        style={styles.notesInput}
      />

      <View style={styles.promptList}>
        {prompts.map((prompt) => (
          <View key={prompt} style={styles.promptItem}>
            <MaterialCommunityIcons
              name="check-circle-outline"
              size={18}
              color={colors.razorGold}
            />
            <Text variant="caption" color={colors.textSecondary}>
              {prompt}
            </Text>
          </View>
        ))}
      </View>

      <BookingBottomBar>
        <Button onPress={() => router.push('/(customer)/book/review')}>Review booking</Button>
        <Button variant="ghost" onPress={() => router.push('/(customer)/book/review')}>
          Skip notes
        </Button>
      </BookingBottomBar>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: spacing[4], paddingBottom: spacing[10] },
  notesInput: { minHeight: 132, textAlignVertical: 'top' },
  promptList: { gap: spacing[2] },
  promptItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[2],
    padding: spacing[3],
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.large,
    backgroundColor: colors.deepSlate,
  },
});
