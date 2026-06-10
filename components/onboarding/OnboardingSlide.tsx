import { Dimensions, StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, {
  Extrapolation,
  interpolate,
  SharedValue,
  useAnimatedStyle,
} from 'react-native-reanimated';
import { OnboardingSlideData } from '@/constants/onboarding';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface OnboardingSlideProps {
  slide: OnboardingSlideData;
  index: number;
  scrollX: SharedValue<number>;
}

export function OnboardingSlide({ slide, index, scrollX }: OnboardingSlideProps) {
  const illustrationStyle = useAnimatedStyle(() => {
    const inputRange = [
      (index - 1) * SCREEN_WIDTH,
      index * SCREEN_WIDTH,
      (index + 1) * SCREEN_WIDTH,
    ];
    const translateY = interpolate(scrollX.value, inputRange, [60, 0, 60], Extrapolation.CLAMP);
    const scale = interpolate(scrollX.value, inputRange, [0.8, 1, 0.8], Extrapolation.CLAMP);
    const opacity = interpolate(scrollX.value, inputRange, [0.3, 1, 0.3], Extrapolation.CLAMP);
    return { transform: [{ translateY }, { scale }], opacity };
  });

  const textStyle = useAnimatedStyle(() => {
    const inputRange = [
      (index - 1) * SCREEN_WIDTH,
      index * SCREEN_WIDTH,
      (index + 1) * SCREEN_WIDTH,
    ];
    const translateX = interpolate(scrollX.value, inputRange, [40, 0, -40], Extrapolation.CLAMP);
    const opacity = interpolate(scrollX.value, inputRange, [0, 1, 0], Extrapolation.CLAMP);
    return { transform: [{ translateX }], opacity };
  });

  return (
    <View style={styles.slide}>
      <LinearGradient
        colors={slide.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradientTop}
      >
        <View style={styles.decorCircle1} />
        <View style={styles.decorCircle2} />
        <View style={styles.decorCircle3} />

        <Animated.View style={[styles.illustration, illustrationStyle]}>
          <View style={[styles.heroRing, { borderColor: slide.accent }]}>
            <MaterialCommunityIcons
              name={slide.heroIcon as keyof typeof MaterialCommunityIcons.glyphMap}
              size={72}
              color="#FFFFFF"
            />
          </View>
          {slide.icons.map((icon, i) => (
            <View
              key={i}
              style={[
                styles.floatingIcon,
                {
                  transform: [
                    { translateX: icon.x },
                    { translateY: icon.y },
                    { rotate: `${icon.rotate ?? 0}deg` },
                  ],
                },
              ]}
            >
              <View style={[styles.iconBubble, { backgroundColor: slide.accent + '55' }]}>
                <MaterialCommunityIcons
                  name={icon.name as keyof typeof MaterialCommunityIcons.glyphMap}
                  size={icon.size * 0.55}
                  color="#FFFFFF"
                />
              </View>
            </View>
          ))}
        </Animated.View>

        <View style={styles.slideNumber}>
          <Text style={styles.slideNumberText}>0{index + 1}</Text>
        </View>
      </LinearGradient>

      <Animated.View style={[styles.content, textStyle]}>
        <Text style={styles.subtitle}>{slide.subtitle}</Text>
        <Text style={styles.title}>{slide.title}</Text>
        <View style={[styles.divider, { backgroundColor: slide.gradient[1] }]} />
        <Text style={styles.description}>{slide.description}</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  slide: {
    width: SCREEN_WIDTH,
    flex: 1,
  },
  gradientTop: {
    height: '52%',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  decorCircle1: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.08)',
    top: -40,
    right: -50,
  },
  decorCircle2: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255,255,255,0.06)',
    bottom: 30,
    left: -30,
  },
  decorCircle3: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.1)',
    top: 60,
    left: 40,
  },
  illustration: {
    width: 220,
    height: 220,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroRing: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  floatingIcon: {
    position: 'absolute',
  },
  iconBubble: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  slideNumber: {
    position: 'absolute',
    bottom: 20,
    right: 28,
    opacity: 0.25,
  },
  slideNumberText: {
    fontSize: 64,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
    paddingHorizontal: 32,
    paddingTop: 32,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#66BB6A',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  title: {
    fontSize: 34,
    fontWeight: '800',
    color: '#1B2E1B',
    lineHeight: 42,
  },
  divider: {
    width: 48,
    height: 4,
    borderRadius: 2,
    marginVertical: 16,
  },
  description: {
    fontSize: 16,
    lineHeight: 26,
    color: '#5A6F5A',
  },
});
