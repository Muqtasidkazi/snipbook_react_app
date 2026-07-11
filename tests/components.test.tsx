import { fireEvent, render, screen } from '@testing-library/react-native';

import {
  Badge,
  BottomSheet,
  Button,
  Card,
  Chip,
  EmptyState,
  ErrorState,
  Header,
  Input,
  LoadingSkeleton,
  Screen,
  Text,
} from '@/components/ui';
import { SalonCard } from '@/components/salon-card';
import { PasswordInput } from '@/components/password-input';

const mockPush = jest.fn();
jest.mock('expo-router', () => ({ router: { push: (...args: unknown[]) => mockPush(...args) } }));

describe('core components', () => {
  it('renders and presses a button', () => {
    const onPress = jest.fn();
    render(<Button onPress={onPress}>Book now</Button>);
    fireEvent.press(screen.getByRole('button', { name: 'Book now' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('renders card, input error, and empty state primitives', () => {
    render(
      <Card>
        <Text>Profile</Text>
        <Input label="Name" error="Name is required" />
        <EmptyState title="No bookings" />
      </Card>,
    );
    expect(screen.getByText('Profile')).toBeOnTheScreen();
    expect(screen.getByText('Name is required')).toBeOnTheScreen();
    expect(screen.getByText('No bookings')).toBeOnTheScreen();
  });

  it('exposes loading and disabled button states without firing presses', () => {
    const onPress = jest.fn();
    render(
      <Button loading onPress={onPress}>
        Continue
      </Button>,
    );
    const button = screen.getByRole('button');
    expect(button.props.accessibilityState).toEqual({ disabled: true, busy: true });
    fireEvent.press(button);
    expect(onPress).not.toHaveBeenCalled();
  });

  it('renders the aligned navigation and feedback primitives', () => {
    render(
      <>
        <Header title="Explore" subtitle="Nearby salons" onBack={jest.fn()} />
        <Chip selected>Haircut</Chip>
        <Badge label="Open" tone="success" />
        <LoadingSkeleton width="80%" />
        <ErrorState title="Something went wrong" />
      </>,
    );
    expect(screen.getByText('Explore')).toBeOnTheScreen();
    expect(screen.getByText('Haircut')).toBeOnTheScreen();
    expect(screen.getByText('Open')).toBeOnTheScreen();
    expect(screen.getByLabelText('Loading content')).toBeOnTheScreen();
  });

  it.each([
    [360, 640],
    [390, 844],
  ])('keeps shared screen content responsive at %i×%i', (width, height) => {
    const { toJSON } = render(
      <Screen contentStyle={{ width: '100%', maxWidth: width, minHeight: height }}>
        <Card>
          <Input label="Search" />
          <Button>Search salons</Button>
        </Card>
      </Screen>,
    );
    expect(toJSON()).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Search salons' })).toBeOnTheScreen();
  });

  it('renders and dismisses the bottom sheet', () => {
    const onDismiss = jest.fn();
    render(
      <BottomSheet visible onDismiss={onDismiss}>
        <Text>Filters</Text>
      </BottomSheet>,
    );
    fireEvent.press(screen.getByLabelText('Close sheet'));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it('toggles password visibility accessibly', () => {
    render(<PasswordInput label="Password" value="secretpass1" />);
    const input = screen.getByDisplayValue('secretpass1');
    expect(input.props.secureTextEntry).toBe(true);
    fireEvent.press(screen.getByRole('button', { name: 'Show password' }));
    expect(input.props.secureTextEntry).toBe(false);
  });

  it('renders a salon result and opens its details', () => {
    render(
      <SalonCard
        salon={{
          id: 'salon-1',
          slug: 'the-grooming-lab',
          name: 'The Grooming Lab',
          description: 'Premium grooming.',
          categories: ['barbershop'],
          rating: 4.8,
          reviewCount: 120,
          startingPrice: 749,
          currency: 'INR',
          location: {
            addressLine: '12 Main Road',
            area: 'Bandra West',
            city: 'Mumbai',
            state: 'Maharashtra',
            postalCode: '400050',
            latitude: 19.06,
            longitude: 72.83,
          },
          isOpen: true,
        }}
      />,
    );
    fireEvent.press(screen.getByRole('button', { name: 'View The Grooming Lab' }));
    expect(mockPush).toHaveBeenCalledWith({
      pathname: '/(customer)/stores/[salonId]',
      params: { salonId: 'the-grooming-lab' },
    });
  });
});
