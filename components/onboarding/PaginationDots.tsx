import { StyleSheet, View } from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  SharedValue,
  useAnimatedStyle,
} from 'react-native-reanimated';

interface DotProps {
  index: number;
  scrollX: SharedValue<number>;
  pageWidth: number;
  color: string;
}

function Dot({ index, scrollX, pageWidth, color }: DotProps) {
  const style = useAnimatedStyle(() => {
    const inputRange = [
      (index - 1) * pageWidth,
      index * pageWidth,
      (index + 1) * pageWidth,
    ];
    const width = interpolate(scrollX.value, inputRange, [8, 28, 8], Extrapolation.CLAMP);
    const opacity = interpolate(scrollX.value, inputRange, [0.35, 1, 0.35], Extrapolation.CLAMP);
    return { width, opacity };
  });

  return <Animated.View style={[styles.dot, { backgroundColor: color }, style]} />;
}

interface PaginationDotsProps {
  count: number;
  scrollX: SharedValue<number>;
  pageWidth: number;
  color: string;
}

export function PaginationDots({ count, scrollX, pageWidth, color }: PaginationDotsProps) {
  return (
    <View style={styles.container}>
      {Array.from({ length: count }).map((_, index) => (
        <Dot key={index} index={index} scrollX={scrollX} pageWidth={pageWidth} color={color} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    height: 8,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
});
