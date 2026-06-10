import { ScrollView, StyleSheet, View } from 'react-native';
import { ActivityIndicator, Button, Text } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { useData } from '@/context/DataContext';
import { StatCard } from '@/components/StatCard';
import { Colors } from '@/constants/theme';
import { formatCurrency } from '@/utils/format';

export default function DashboardScreen() {
  const router = useRouter();
  const { loading, totalTrips, upcomingTrips, checklistProgress, totalExpenses } = useData();

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <Text variant="headlineMedium" style={styles.heroTitle}>
          Lên kế hoạch cắm trại
        </Text>
        <Text variant="bodyLarge" style={styles.heroSubtitle}>
          Quản lý chuyến đi, đồ dùng và chi phí — hoàn toàn ngoại tuyến
        </Text>
      </View>

      <View style={styles.statsRow}>
        <StatCard
          title="Tổng chuyến đi"
          value={String(totalTrips)}
          icon="pine-tree"
        />
        <StatCard
          title="Sắp tới"
          value={String(upcomingTrips.length)}
          icon="calendar-clock"
        />
      </View>

      <View style={styles.statsRow}>
        <StatCard
          title="Tiến độ đóng gói"
          value={`${checklistProgress}%`}
          icon="bag-checked"
          subtitle="Tất cả chuyến đi"
        />
        <StatCard
          title="Tổng chi phí"
          value={formatCurrency(totalExpenses)}
          icon="cash"
        />
      </View>

      {upcomingTrips.length > 0 && (
        <View style={styles.section}>
          <Text variant="titleMedium" style={styles.sectionTitle}>
            Chuyến đi sắp tới
          </Text>
          {upcomingTrips.slice(0, 3).map((trip) => (
            <View key={trip.id} style={styles.upcomingItem}>
              <Text variant="bodyLarge" style={styles.upcomingName}>
                {trip.name}
              </Text>
              <Text variant="bodySmall" style={styles.upcomingLocation}>
                {trip.location}
              </Text>
            </View>
          ))}
        </View>
      )}

      <View style={styles.actions}>
        <Button
          mode="contained"
          icon="pine-tree"
          onPress={() => router.push('/trips')}
          style={styles.actionBtn}
          buttonColor={Colors.primary}
        >
          Quản lý chuyến đi
        </Button>
        <Button
          mode="contained"
          icon="checkbox-marked-outline"
          onPress={() => router.push('/checklist')}
          style={styles.actionBtn}
          buttonColor={Colors.secondary}
        >
          Danh sách đồ dùng
        </Button>
        <Button
          mode="contained"
          icon="cash-multiple"
          onPress={() => router.push('/expenses')}
          style={styles.actionBtn}
          buttonColor={Colors.primary}
        >
          Theo dõi chi phí
        </Button>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.background,
  },
  hero: {
    marginBottom: 20,
    padding: 20,
    borderRadius: 16,
    backgroundColor: Colors.surface,
  },
  heroTitle: {
    color: Colors.primary,
    fontWeight: '700',
  },
  heroSubtitle: {
    color: Colors.textSecondary,
    marginTop: 6,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  section: {
    marginTop: 8,
    marginBottom: 16,
    padding: 16,
    borderRadius: 16,
    backgroundColor: Colors.surface,
  },
  sectionTitle: {
    color: Colors.text,
    fontWeight: '600',
    marginBottom: 12,
  },
  upcomingItem: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  upcomingName: {
    color: Colors.text,
    fontWeight: '600',
  },
  upcomingLocation: {
    color: Colors.textSecondary,
  },
  actions: {
    gap: 10,
    marginTop: 8,
  },
  actionBtn: {
    borderRadius: 12,
  },
});
