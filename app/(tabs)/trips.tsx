import { Alert, FlatList, StyleSheet, View } from 'react-native';
import { ActivityIndicator, FAB } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { useData } from '@/context/DataContext';
import { TripCard } from '@/components/TripCard';
import { EmptyState } from '@/components/EmptyState';
import { Colors } from '@/constants/theme';

export default function TripsScreen() {
  const router = useRouter();
  const { loading, trips, deleteTrip, setSelectedTripId, tripExpenses, tripChecklistProgress } =
    useData();

  const handleDelete = (id: string, name: string) => {
    Alert.alert('Xóa chuyến đi', `Bạn có chắc muốn xóa "${name}"?`, [
      { text: 'Hủy', style: 'cancel' },
      {
        text: 'Xóa',
        style: 'destructive',
        onPress: () => deleteTrip(id),
      },
    ]);
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {trips.length === 0 ? (
        <EmptyState
          icon="pine-tree"
          title="Chưa có chuyến đi"
          message="Nhấn nút + để tạo chuyến cắm trại đầu tiên của bạn"
        />
      ) : (
        <FlatList
          data={trips}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <TripCard
              trip={item}
              progress={tripChecklistProgress(item.id)}
              expenseTotal={tripExpenses(item.id)}
              onPress={() => {
                setSelectedTripId(item.id);
                router.push('/checklist');
              }}
              onEdit={() =>
                router.push({ pathname: '/trip-form', params: { id: item.id } })
              }
              onDelete={() => handleDelete(item.id, item.name)}
            />
          )}
        />
      )}
      <FAB
        icon="plus"
        style={styles.fab}
        color="#fff"
        onPress={() => router.push('/trip-form')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: {
    padding: 16,
    paddingBottom: 88,
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
    backgroundColor: Colors.primary,
    borderRadius: 16,
  },
});
