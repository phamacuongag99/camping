import { StyleSheet, View } from 'react-native';
import { Card, IconButton, Text } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Trip } from '@/types/models';
import { Colors } from '@/constants/theme';
import { formatDate } from '@/utils/format';

interface TripCardProps {
  trip: Trip;
  progress: number;
  expenseTotal: number;
  onPress: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export function TripCard({ trip, progress, expenseTotal, onPress, onEdit, onDelete }: TripCardProps) {
  return (
    <Card style={styles.card} mode="elevated" onPress={onPress}>
      <Card.Content>
        <View style={styles.header}>
          <View style={styles.titleRow}>
            <MaterialCommunityIcons name="pine-tree" size={22} color={Colors.primary} />
            <Text variant="titleMedium" style={styles.name}>
              {trip.name}
            </Text>
          </View>
          <View style={styles.actions}>
            <IconButton icon="pencil" size={20} onPress={onEdit} />
            <IconButton icon="delete" size={20} iconColor={Colors.error} onPress={onDelete} />
          </View>
        </View>
        <View style={styles.row}>
          <MaterialCommunityIcons name="map-marker" size={16} color={Colors.textSecondary} />
          <Text variant="bodyMedium" style={styles.detail}>
            {trip.location}
          </Text>
        </View>
        <View style={styles.row}>
          <MaterialCommunityIcons name="calendar-range" size={16} color={Colors.textSecondary} />
          <Text variant="bodyMedium" style={styles.detail}>
            {formatDate(trip.startDate)} – {formatDate(trip.endDate)}
          </Text>
        </View>
        <View style={styles.stats}>
          <Text variant="labelSmall" style={styles.stat}>
            Đã đóng gói: {progress}%
          </Text>
          <Text variant="labelSmall" style={styles.stat}>
            Chi phí: {expenseTotal.toLocaleString('vi-VN')} ₫
          </Text>
        </View>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
    borderRadius: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  name: {
    color: Colors.text,
    fontWeight: '600',
    flex: 1,
  },
  actions: {
    flexDirection: 'row',
    marginRight: -8,
    marginTop: -8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 6,
  },
  detail: {
    color: Colors.textSecondary,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  stat: {
    color: Colors.primary,
    fontWeight: '600',
  },
});
