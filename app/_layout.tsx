import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { PaperProvider } from 'react-native-paper';
import 'react-native-reanimated';
import { DataProvider } from '@/context/DataContext';
import { paperTheme } from '@/constants/theme';

export default function RootLayout() {
  return (
    <PaperProvider theme={paperTheme}>
      <DataProvider>
        <Stack>
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen name="onboarding" options={{ headerShown: false }} />
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen
            name="trip-form"
            options={{ presentation: 'modal', title: 'Chuyến đi', headerShown: false }}
          />
          <Stack.Screen
            name="checklist-form"
            options={{ presentation: 'modal', title: 'Danh sách', headerShown: false }}
          />
          <Stack.Screen
            name="expense-form"
            options={{ presentation: 'modal', title: 'Chi phí', headerShown: false }}
          />
        </Stack>
        <StatusBar style="dark" />
      </DataProvider>
    </PaperProvider>
  );
}
