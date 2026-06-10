import { Alert, SectionList, StyleSheet, View } from 'react-native';
import {
  ActivityIndicator,
  Checkbox,
  FAB,
  IconButton,
  ProgressBar,
  Text,
} from 'react-native-paper';
import { useRouter } from 'expo-router';
import { useMemo } from 'react';
import { useData } from '@/context/DataContext';
import { TripSelector } from '@/components/TripSelector';
import { EmptyState } from '@/components/EmptyState';
import { Colors } from '@/constants/theme';
import { ChecklistItem } from '@/types/models';

export default function ChecklistScreen() {
  const router = useRouter();
  const {
    loading,
    trips,
    checklist,
    selectedTripId,
    toggleChecklistItem,
    deleteChecklistItem,
    tripChecklistProgress,
    checklistCategories,
  } = useData();

  const tripItems = useMemo(
    () => checklist.filter((c) => c.tripId === selectedTripId),
    [checklist, selectedTripId]
  );

  const sections = useMemo(() => {
    return checklistCategories
      .map((category) => ({
        title: category,
        data: tripItems.filter((item) => item.category === category),
      }))
      .filter((section) => section.data.length > 0);
  }, [tripItems, checklistCategories]);

  const progress = selectedTripId ? tripChecklistProgress(selectedTripId) : 0;

  const handleDelete = (item: ChecklistItem) => {
    Alert.alert('Xóa mục', `Xóa "${item.name}" khỏi danh sách?`, [
      { text: 'Hủy', style: 'cancel' },
      { text: 'Xóa', style: 'destructive', onPress: () => deleteChecklistItem(item.id) },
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
        message="Tạo chuyến đi trước khi thêm danh sách đồ dùng"
      />
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TripSelector />
        <View style={styles.progressWrap}>
          <View style={styles.progressLabel}>
            <Text variant="labelLarge" style={styles.progressText}>
              Tiến độ đóng gói
            </Text>
            <Text variant="titleMedium" style={styles.progressValue}>
              {progress}%
            </Text>
          </View>
          <ProgressBar
            progress={progress / 100}
            color={Colors.primary}
            style={styles.progressBar}
          />
        </View>
      </View>

      {tripItems.length === 0 ? (
        <EmptyState
          icon="bag-suitcase"
          title="Danh sách trống"
          message="Nhấn nút + để thêm đồ dùng cần mang theo"
        />
      ) : (
        <SectionList
          sections={sections}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderSectionHeader={({ section }) => (
            <Text variant="titleSmall" style={styles.sectionHeader}>
              {section.title}
            </Text>
          )}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <Checkbox
                status={item.completed ? 'checked' : 'unchecked'}
                onPress={() => toggleChecklistItem(item.id)}
                color={Colors.primary}
              />
              <View style={styles.itemInfo}>
                <Text
                  variant="bodyLarge"
                  style={[styles.itemName, item.completed && styles.itemDone]}
                >
                  {item.name}
                </Text>
                <Text variant="bodySmall" style={styles.itemQty}>
                  Số lượng: {item.quantity}
                </Text>
              </View>
              <IconButton
                icon="pencil"
                size={18}
                onPress={() =>
                  router.push({ pathname: '/checklist-form', params: { id: item.id } })
                }
              />
              <IconButton
                icon="delete"
                size={18}
                iconColor={Colors.error}
                onPress={() => handleDelete(item)}
              />
            </View>
          )}
        />
      )}

      <FAB
        icon="plus"
        style={styles.fab}
        color="#fff"
        onPress={() => router.push('/checklist-form')}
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
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  progressWrap: {
    marginTop: 4,
  },
  progressLabel: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  progressText: {
    color: Colors.text,
  },
  progressValue: {
    color: Colors.primary,
    fontWeight: '700',
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.border,
  },
  list: {
    padding: 16,
    paddingBottom: 88,
  },
  sectionHeader: {
    color: Colors.primary,
    fontWeight: '700',
    marginTop: 12,
    marginBottom: 8,
    backgroundColor: Colors.surface,
    padding: 8,
    borderRadius: 8,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 12,
    marginBottom: 8,
    paddingRight: 4,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    color: Colors.text,
  },
  itemDone: {
    textDecorationLine: 'line-through',
    color: Colors.textSecondary,
  },
  itemQty: {
    color: Colors.textSecondary,
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
    backgroundColor: Colors.primary,
    borderRadius: 16,
  },
});
