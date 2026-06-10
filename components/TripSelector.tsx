import { StyleSheet } from 'react-native';
import { Menu, Button } from 'react-native-paper';
import { useState } from 'react';
import { useData } from '@/context/DataContext';
import { Colors } from '@/constants/theme';

export function TripSelector() {
  const { trips, selectedTripId, setSelectedTripId } = useData();
  const [visible, setVisible] = useState(false);

  const selectedTrip = trips.find((t) => t.id === selectedTripId);

  if (trips.length === 0) return null;

  return (
    <Menu
      visible={visible}
      onDismiss={() => setVisible(false)}
      anchor={
        <Button
          mode="outlined"
          icon="chevron-down"
          onPress={() => setVisible(true)}
          style={styles.button}
          textColor={Colors.primary}
        >
          {selectedTrip?.name ?? 'Chọn chuyến đi'}
        </Button>
      }
    >
      {trips.map((trip) => (
        <Menu.Item
          key={trip.id}
          onPress={() => {
            setSelectedTripId(trip.id);
            setVisible(false);
          }}
          title={trip.name}
        />
      ))}
    </Menu>
  );
}

const styles = StyleSheet.create({
  button: {
    borderColor: Colors.primary,
    borderRadius: 12,
    marginBottom: 12,
  },
});
