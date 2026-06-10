import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { Button, Text, TextInput } from 'react-native-paper';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { useData } from '@/context/DataContext';
import { DEFAULT_CHECKLIST_CATEGORIES } from '@/constants/categories';
import { CategoryPicker } from '@/components/CategoryPicker';
import { Colors } from '@/constants/theme';

export default function ChecklistFormScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const {
    trips,
    checklist,
    selectedTripId,
    addChecklistItem,
    updateChecklistItem,
    checklistCategories,
    addChecklistCategory,
    deleteChecklistCategory,
  } = useData();
  const isEdit = Boolean(id);

  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [category, setCategory] = useState<string>(DEFAULT_CHECKLIST_CATEGORIES[0]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (id) {
      const item = checklist.find((c) => c.id === id);
      if (item) {
        setName(item.name);
        setQuantity(String(item.quantity));
        setCategory(item.category);
      }
    }
  }, [id, checklist]);

  const handleSave = async () => {
    if (!selectedTripId) {
      Alert.alert('Chưa chọn chuyến đi', 'Vui lòng tạo hoặc chọn một chuyến đi trước');
      return;
    }
    if (!name.trim()) {
      Alert.alert('Thiếu thông tin', 'Vui lòng nhập tên đồ dùng');
      return;
    }
    const qty = parseInt(quantity, 10);
    if (isNaN(qty) || qty < 1) {
      Alert.alert('Số lượng không hợp lệ', 'Số lượng phải là số nguyên dương');
      return;
    }

    setSaving(true);
    if (isEdit && id) {
      const existing = checklist.find((c) => c.id === id);
      if (existing) {
        await updateChecklistItem({
          ...existing,
          name: name.trim(),
          quantity: qty,
          category,
        });
      }
    } else {
      await addChecklistItem({
        tripId: selectedTripId,
        name: name.trim(),
        quantity: qty,
        completed: false,
        category,
      });
    }
    setSaving(false);
    router.back();
  };

  if (trips.length === 0) {
    return (
      <View style={styles.empty}>
        <Text variant="bodyLarge" style={styles.emptyText}>
          Tạo chuyến đi trước khi thêm đồ dùng
        </Text>
        <Button mode="contained" onPress={() => router.back()} buttonColor={Colors.primary}>
          Quay lại
        </Button>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.header}>
        <Text variant="headlineSmall" style={styles.title}>
          {isEdit ? 'Sửa đồ dùng' : 'Thêm đồ dùng'}
        </Text>
      </View>
      <ScrollView contentContainerStyle={styles.form}>
        <TextInput
          label="Tên đồ dùng"
          value={name}
          onChangeText={setName}
          mode="outlined"
          style={styles.input}
          outlineColor={Colors.border}
          activeOutlineColor={Colors.primary}
        />
        <TextInput
          label="Số lượng"
          value={quantity}
          onChangeText={setQuantity}
          mode="outlined"
          keyboardType="number-pad"
          style={styles.input}
          outlineColor={Colors.border}
          activeOutlineColor={Colors.primary}
        />
        <CategoryPicker
          categories={checklistCategories}
          selected={category}
          onSelect={setCategory}
          onAdd={addChecklistCategory}
          onDelete={deleteChecklistCategory}
          defaultCategories={DEFAULT_CHECKLIST_CATEGORIES}
        />
        <View style={styles.buttons}>
          <Button mode="outlined" onPress={() => router.back()} style={styles.btn}>
            Hủy
          </Button>
          <Button
            mode="contained"
            onPress={handleSave}
            loading={saving}
            buttonColor={Colors.primary}
            style={styles.btn}
          >
            Lưu
          </Button>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    padding: 20,
    paddingTop: 48,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  title: {
    color: Colors.primary,
    fontWeight: '700',
  },
  form: {
    padding: 16,
    paddingBottom: 32,
  },
  input: {
    marginBottom: 12,
    backgroundColor: Colors.background,
  },
  buttons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  btn: {
    flex: 1,
    borderRadius: 12,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
    gap: 16,
    backgroundColor: Colors.background,
  },
  emptyText: {
    color: Colors.textSecondary,
    textAlign: 'center',
  },
});
