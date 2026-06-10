import { Alert, Pressable, StyleSheet, View } from 'react-native';
import { Button, Chip, IconButton, Text, TextInput } from 'react-native-paper';
import { useState } from 'react';
import { Colors } from '@/constants/theme';
import { isDefaultCategory } from '@/constants/categories';

interface CategoryPickerProps {
  label?: string;
  categories: string[];
  selected: string;
  onSelect: (category: string) => void;
  onAdd: (name: string) => Promise<boolean>;
  onDelete?: (name: string) => Promise<void>;
  defaultCategories: string[];
}

export function CategoryPicker({
  label = 'Danh mục',
  categories,
  selected,
  onSelect,
  onAdd,
  onDelete,
  defaultCategories,
}: CategoryPickerProps) {
  const [newName, setNewName] = useState('');
  const [adding, setAdding] = useState(false);

  const handleAdd = async () => {
    const trimmed = newName.trim();
    if (!trimmed) {
      Alert.alert('Thiếu thông tin', 'Vui lòng nhập tên danh mục');
      return;
    }
    if (categories.some((c) => c.toLowerCase() === trimmed.toLowerCase())) {
      Alert.alert('Trùng lặp', 'Danh mục này đã tồn tại');
      return;
    }
    setAdding(true);
    const ok = await onAdd(trimmed);
    setAdding(false);
    if (ok) {
      onSelect(trimmed);
      setNewName('');
    }
  };

  const handleDelete = (name: string) => {
    Alert.alert('Xóa danh mục', `Xóa danh mục "${name}"? Các mục đã gán vẫn giữ nguyên danh mục.`, [
      { text: 'Hủy', style: 'cancel' },
      {
        text: 'Xóa',
        style: 'destructive',
        onPress: () => onDelete?.(name),
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text variant="labelLarge" style={styles.label}>
        {label}
      </Text>
      <View style={styles.chipRow}>
        {categories.map((cat) => {
          const isCustom = !isDefaultCategory(cat, defaultCategories);
          const isSelected = selected === cat;
          return (
            <View key={cat} style={styles.chipWrap}>
              <Chip
                selected={isSelected}
                onPress={() => onSelect(cat)}
                style={[styles.chip, isSelected && styles.chipSelected]}
                textStyle={[styles.chipText, isSelected && styles.chipTextSelected]}
                showSelectedOverlay={false}
              >
                {cat}
              </Chip>
              {isCustom && onDelete && (
                <Pressable style={styles.deleteBtn} onPress={() => handleDelete(cat)}>
                  <IconButton icon="close-circle" size={16} iconColor={Colors.error} />
                </Pressable>
              )}
            </View>
          );
        })}
      </View>
      <View style={styles.addRow}>
        <TextInput
          label="Thêm danh mục mới"
          value={newName}
          onChangeText={setNewName}
          mode="outlined"
          style={styles.addInput}
          outlineColor={Colors.border}
          activeOutlineColor={Colors.primary}
          dense
        />
        <Button
          mode="contained-tonal"
          icon="plus"
          onPress={handleAdd}
          loading={adding}
          buttonColor={Colors.surface}
          textColor={Colors.primary}
          style={styles.addBtn}
        >
          Thêm
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    color: Colors.text,
    marginBottom: 10,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingBottom: 4,
  },
  chipWrap: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  chip: {
    backgroundColor: Colors.surface,
    borderColor: Colors.border,
    borderWidth: 1,
  },
  chipSelected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  chipText: {
    color: Colors.text,
  },
  chipTextSelected: {
    color: '#FFFFFF',
  },
  deleteBtn: {
    marginLeft: -8,
    marginRight: -4,
  },
  addRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 12,
  },
  addInput: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  addBtn: {
    borderRadius: 12,
    marginTop: 6,
  },
});
