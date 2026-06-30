import { fireEvent, render, screen } from '@testing-library/react-native';

import { Button, Card, EmptyState, Input, Text } from '@/components/ui';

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
});
