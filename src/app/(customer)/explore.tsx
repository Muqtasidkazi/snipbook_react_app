import { useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Pressable, StyleSheet, View } from 'react-native';
import { SalonList } from '@/components/salon-list';
import { BottomSheet, Button, Chip, Divider, Header, Input, Screen, Text } from '@/components/ui';
import { colors, radii, spacing, touchTarget } from '@/theme/tokens';
import type { DiscoveryFilters } from '@/types/marketplace';

export default function ExploreScreen() {
  const params = useLocalSearchParams<{ category?: string }>();
  const [search, setSearch] = useState('');
  const [city, setCity] = useState('Mumbai');
  const [area, setArea] = useState('');
  const [minRating, setMinRating] = useState<number | undefined>();
  const [sort, setSort] = useState<NonNullable<DiscoveryFilters['sort']>>('recommended');
  const [sheet, setSheet] = useState(false);
  const [filters, setFilters] = useState<DiscoveryFilters>({
    city: 'Mumbai',
    ...(params.category ? { category: params.category } : {}),
  });
  const apply = () => {
    setFilters({
      search: search.trim(),
      city: city.trim(),
      area: area.trim(),
      sort,
      ...(params.category ? { category: params.category } : {}),
      ...(minRating === undefined ? {} : { minRating }),
    });
    setSheet(false);
  };
  return (
    <Screen edges={['top', 'left', 'right']}>
      <Header
        title="Nearby Salons"
        subtitle="Find the right grooming experience"
        right={
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Map view"
            onPress={() => router.push('/(customer)/map')}
            style={styles.iconButton}
          >
            <MaterialCommunityIcons name="map-outline" size={22} color={colors.razorGold} />
          </Pressable>
        }
      />
      <View style={styles.searchRow}>
        <View style={styles.grow}>
          <Input
            label="Search"
            placeholder="Search this area"
            value={search}
            onChangeText={setSearch}
            returnKeyType="search"
            onSubmitEditing={apply}
            leading={
              <MaterialCommunityIcons name="magnify" size={20} color={colors.textSecondary} />
            }
          />
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open filters"
          onPress={() => setSheet(true)}
          style={styles.filterButton}
        >
          <MaterialCommunityIcons name="tune-variant" size={22} color={colors.obsidianMatte} />
        </Pressable>
      </View>
      <View style={styles.chips}>
        <Chip selected={!params.category}>All</Chip>
        {params.category ? <Chip selected>{params.category}</Chip> : null}
        <Chip onPress={() => setSheet(true)}>Rating</Chip>
        <Chip onPress={() => setSheet(true)}>Distance</Chip>
      </View>
      <SalonList filters={filters} />
      <BottomSheet visible={sheet} onDismiss={() => setSheet(false)}>
        <Header
          title="Filters"
          right={
            <Pressable
              onPress={() => {
                setCity('Mumbai');
                setArea('');
                setMinRating(undefined);
                setSort('recommended');
              }}
            >
              <Text color={colors.razorGold}>Reset</Text>
            </Pressable>
          }
        />
        <Divider />
        <Input label="City" placeholder="Mumbai" value={city} onChangeText={setCity} />
        <Input label="Area" placeholder="Bandra West" value={area} onChangeText={setArea} />
        <Text variant="label">Minimum rating</Text>
        <View style={styles.chips}>
          <Chip selected={minRating === undefined} onPress={() => setMinRating(undefined)}>
            Any
          </Chip>
          <Chip selected={minRating === 4} onPress={() => setMinRating(4)}>
            4★ & above
          </Chip>
        </View>
        <Text variant="label">Sort by</Text>
        <View style={styles.chips}>
          {(['recommended', 'rating', 'distance'] as const).map((value) => (
            <Chip key={value} selected={sort === value} onPress={() => setSort(value)}>
              {value.charAt(0).toUpperCase() + value.slice(1)}
            </Chip>
          ))}
        </View>
        <Button onPress={apply}>Apply filters</Button>
      </BottomSheet>
    </Screen>
  );
}
const styles = StyleSheet.create({
  searchRow: { flexDirection: 'row', alignItems: 'flex-end', gap: spacing[2] },
  grow: { flex: 1 },
  filterButton: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.medium,
    backgroundColor: colors.razorGold,
  },
  iconButton: {
    width: touchTarget.minimum,
    height: touchTarget.minimum,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing[2] },
});
