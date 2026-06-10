import { Alert, FlatList, StyleSheet, View } from 'react-native';
import { ActivityIndicator, Card, FAB, IconButton, Text } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { useMemo } from 'react';
import { useData } from '@/context/DataContext';
import { TripSelector } from '@/components/TripSelector';
import { EmptyState } from '@/components/EmptyState';
import { Colors } from '@/constants/theme';
import { formatCurrency, formatDate } from '@/utils/format';
import { Expense } from '@/types/models';

export default function ExpensesScreen() {
  const router = useRouter();
  const { loading, trips, expenses, selectedTripId, deleteExpense, tripExpenses } = useData();

  const tripExpenseList = useMemo(
    () =>
      expenses
        .filter((e) => e.tripId === selectedTripId)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
    [expenses, selectedTripId]
  );

  const total = selectedTripId ? tripExpenses(selectedTripId) : 0;

  const handleDelete = (item: Expense) => {
    Alert.alert('Xóa chi phí', `Xóa "${item.title}"?`, [
      { text: 'Hủy', style: 'cancel' },
      { text: 'Xóa', style: 'destructive', onPress: () => deleteExpense(item.id) },
    ]);
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  if (trips.length === 0) {
    return (
      <EmptyState
        icon="pine-tree"
        title="Chưa có chuyến đi"
        message="Tạo chuyến đi trước khi ghi chi phí"
      />
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TripSelector />
        <Card style={styles.totalCard} mode="elevated">
          <Card.Content>
            <Text variant="labelLarge" style={styles.totalLabel}>
              Tổng chi phí
            </Text>
            <Text variant="headlineMedium" style={styles.totalValue}>
              {formatCurrency(total)}
            </Text>
          </Card.Content>
        </Card>
      </View>

      {tripExpenseList.length === 0 ? (
        <EmptyState
          icon="cash"
          title="Chưa có chi phí"
          message="Nhấn nút + để ghi lại khoản chi tiêu"
        />
      ) : (
        <FlatList
          data={tripExpenseList}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <Card style={styles.card} mode="elevated">
              <Card.Content style={styles.cardContent}>
                <View style={styles.cardInfo}>
                  <Text variant="titleMedium" style={styles.title}>
                    {item.title}
                  </Text>
                  <Text variant="bodyMedium" style={styles.category}>
                    {item.category} · {formatDate(item.date)}
                  </Text>
                  <Text variant="titleLarge" style={styles.amount}>
                    {formatCurrency(item.amount)}
                  </Text>
                </View>
                <View style={styles.actions}>
                  <IconButton
                    icon="pencil"
                    size={20}
                    onPress={() =>
                      router.push({ pathname: '/expense-form', params: { id: item.id } })
                    }
                  />
                  <IconButton
                    icon="delete"
                    size={20}
                    iconColor={Colors.error}
                    onPress={() => handleDelete(item)}
                  />
                </View>
              </Card.Content>
            </Card>
          )}
        />
      )}

      <FAB
        icon="plus"
        style={styles.fab}
        color="#fff"
        onPress={() => router.push('/expense-form')}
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
  header: {
    padding: 16,
    paddingBottom: 8,
  },
  totalCard: {
    borderRadius: 16,
    backgroundColor: Colors.surface,
    marginTop: 4,
  },
  totalLabel: {
    color: Colors.textSecondary,
  },
  totalValue: {
    color: Colors.primary,
    fontWeight: '700',
  },
  list: {
    padding: 16,
    paddingBottom: 88,
  },
  card: {
    marginBottom: 10,
    borderRadius: 16,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardInfo: {
    flex: 1,
  },
  title: {
    color: Colors.text,
    fontWeight: '600',
  },
  category: {
    color: Colors.textSecondary,
    marginTop: 2,
  },
  amount: {
    color: Colors.primary,
    fontWeight: '700',
    marginTop: 4,
  },
  actions: {
    flexDirection: 'row',
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
    backgroundColor: Colors.primary,
    borderRadius: 16,
  },
});
