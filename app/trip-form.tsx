import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { Button, Text, TextInput } from 'react-native-paper';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { useData } from '@/context/DataContext';
import { DatePickerField } from '@/components/DatePickerField';
import { Colors } from '@/constants/theme';
import { toISODate } from '@/utils/format';

export default function TripFormScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { trips, addTrip, updateTrip } = useData();
  const isEdit = Boolean(id);

  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [startDate, setStartDate] = useState(toISODate(new Date()));
  const [endDate, setEndDate] = useState(toISODate(new Date()));
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (id) {
      const trip = trips.find((t) => t.id === id);
      if (trip) {
        setName(trip.name);
        setLocation(trip.location);
        setStartDate(trip.startDate);
        setEndDate(trip.endDate);
        setNotes(trip.notes);
      }
    }
  }, [id, trips]);

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert('Thiếu thông tin', 'Vui lòng nhập tên chuyến đi');
      return;
    }
    if (!location.trim()) {
      Alert.alert('Thiếu thông tin', 'Vui lòng nhập địa điểm');
      return;
    }
    if (new Date(endDate) < new Date(startDate)) {
      Alert.alert('Ngày không hợp lệ', 'Ngày kết thúc phải sau ngày bắt đầu');
      return;
    }

    setSaving(true);
    const data = {
      name: name.trim(),
      location: location.trim(),
      startDate,
      endDate,
      notes: notes.trim(),
    };

    if (isEdit && id) {
      await updateTrip({ ...data, id });
    } else {
      await addTrip(data);
    }
    setSaving(false);
    router.back();
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.header}>
        <Text variant="headlineSmall" style={styles.title}>
          {isEdit ? 'Sửa chuyến đi' : 'Thêm chuyến đi'}
        </Text>
      </View>
      <ScrollView contentContainerStyle={styles.form}>
        <TextInput
          label="Tên chuyến đi"
          value={name}
          onChangeText={setName}
          mode="outlined"
          style={styles.input}
          outlineColor={Colors.border}
          activeOutlineColor={Colors.primary}
        />
        <TextInput
          label="Địa điểm"
          value={location}
          onChangeText={setLocation}
          mode="outlined"
          style={styles.input}
          outlineColor={Colors.border}
          activeOutlineColor={Colors.primary}
        />
        <DatePickerField label="Ngày bắt đầu" value={startDate} onChange={setStartDate} />
        <DatePickerField label="Ngày kết thúc" value={endDate} onChange={setEndDate} />
        <TextInput
          label="Ghi chú"
          value={notes}
          onChangeText={setNotes}
          mode="outlined"
          multiline
          numberOfLines={4}
          style={styles.input}
          outlineColor={Colors.border}
          activeOutlineColor={Colors.primary}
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
});
