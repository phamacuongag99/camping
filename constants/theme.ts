import { MD3LightTheme } from 'react-native-paper';

export const Colors = {
  primary: '#2E7D32',
  secondary: '#66BB6A',
  background: '#FFFFFF',
  surface: '#F5F9F5',
  text: '#1B2E1B',
  textSecondary: '#5A6F5A',
  border: '#E0E8E0',
  error: '#C62828',
  light: {
    text: '#1B2E1B',
    background: '#FFFFFF',
    tint: '#2E7D32',
    icon: '#5A6F5A',
    tabIconDefault: '#5A6F5A',
    tabIconSelected: '#2E7D32',
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: '#66BB6A',
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: '#66BB6A',
  },
};

export const paperTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: Colors.primary,
    secondary: Colors.secondary,
    background: Colors.background,
    surface: Colors.surface,
    onPrimary: '#FFFFFF',
    onSecondary: '#FFFFFF',
    onBackground: Colors.text,
    onSurface: Colors.text,
    error: Colors.error,
  },
};
