import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { Button, Text, TextInput } from 'react-native-paper';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { useData } from '@/context/DataContext';
import { DatePickerField } from '@/components/DatePickerField';
import { CategoryPicker } from '@/components/CategoryPicker';
import { DEFAULT_EXPENSE_CATEGORIES } from '@/constants/categories';
import { Colors } from '@/constants/theme';
import {
  formatAmountInput,
  formatAmountWhileTyping,
  parseAmountInput,
  toISODate,
} from '@/utils/format';

export default function ExpenseFormScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const {
    trips,
    expenses,
    selectedTripId,
    addExpense,
    updateExpense,
    expenseCategories,
    addExpenseCategory,
    deleteExpenseCategory,
  } = useData();
  const isEdit = Boolean(id);

  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<string>(DEFAULT_EXPENSE_CATEGORIES[0]);
  const [date, setDate] = useState(toISODate(new Date()));
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (id) {
      const expense = expenses.find((e) => e.id === id);
      if (expense) {
        setTitle(expense.title);
        setAmount(formatAmountInput(expense.amount));
        setCategory(expense.category);
        setDate(expense.date);
      }
    }
  }, [id, expenses]);

  const handleSave = async () => {
    if (!selectedTripId) {
      Alert.alert('Chưa chọn chuyến đi', 'Vui lòng tạo hoặc chọn một chuyến đi trước');
      return;
    }
    if (!title.trim()) {
      Alert.alert('Thiếu thông tin', 'Vui lòng nhập tiêu đề');
      return;
    }
    const parsed = parseAmountInput(amount);
    if (isNaN(parsed) || parsed <= 0) {
      Alert.alert('Số tiền không hợp lệ', 'Vui lòng nhập số tiền hợp lệ');
      return;
    }

    setSaving(true);
    if (isEdit && id) {
      await updateExpense({
        id,
        tripId: selectedTripId,
        title: title.trim(),
        amount: parsed,
        category,
        date,
      });
    } else {
      await addExpense({
        tripId: selectedTripId,
        title: title.trim(),
        amount: parsed,
        category,
        date,
      });
    }
    setSaving(false);
    router.back();
  };

  if (trips.length === 0) {
    return (
      <View style={styles.empty}>
        <Text variant="bodyLarge" style={styles.emptyText}>
          Tạo chuyến đi trước khi ghi chi phí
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
          {isEdit ? 'Sửa chi phí' : 'Thêm chi phí'}
        </Text>
      </View>
      <ScrollView contentContainerStyle={styles.form}>
        <TextInput
          label="Tiêu đề"
          value={title}
          onChangeText={setTitle}
          mode="outlined"
          style={styles.input}
          outlineColor={Colors.border}
          activeOutlineColor={Colors.primary}
        />
        <TextInput
          label="Số tiền (VNĐ)"
          value={amount}
          onChangeText={(text) => setAmount(formatAmountWhileTyping(text))}
          mode="outlined"
          keyboardType="decimal-pad"
          style={styles.input}
          outlineColor={Colors.border}
          activeOutlineColor={Colors.primary}
          placeholder="VD: 10.000"
        />
        <CategoryPicker
          categories={expenseCategories}
          selected={category}
          onSelect={setCategory}
          onAdd={addExpenseCategory}
          onDelete={deleteExpenseCategory}
          defaultCategories={DEFAULT_EXPENSE_CATEGORIES}
        />
        <DatePickerField label="Ngày chi tiêu" value={date} onChange={setDate} />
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
