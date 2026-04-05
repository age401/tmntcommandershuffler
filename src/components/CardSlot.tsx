import React, { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  withSpring,
  withRepeat,
  withDelay,
  Easing,
  interpolate,
} from 'react-native-reanimated';
import { Image } from 'expo-image';
import { CardDef } from '../constants/cards';
import { COLORS, CARD_RATIO } from '../constants/theme';
import { useCardImageUri } from '../context/CardImageCache';

interface CardSlotProps {
  card: CardDef;
  visible: boolean;
  delay?: number;
  width: number;
}

export default function CardSlot({ card, visible, delay = 0, width }: CardSlotProps) {
  const { uri, loading } = useCardImageUri(card.id);
  const height = width / CARD_RATIO;
  const translateY = useSharedValue(-350);
  const opacity = useSharedValue(0);
  const scale = useSharedValue(1);
  const glowOpacity = useSharedValue(0.4);

  useEffect(() => {
    if (visible) {
      // Drop in from above
      translateY.value = withDelay(
        delay,
        withTiming(0, { duration: 420, easing: Easing.out(Easing.back(1.4)) })
      );
      opacity.value = withDelay(delay, withTiming(1, { duration: 200 }));

      // Settle bounce after landing
      scale.value = withDelay(
        delay + 400,
        withSequence(
          withTiming(1.05, { duration: 80 }),
          withSpring(1.0, { damping: 8, stiffness: 180 })
        )
      );

      // Glow pulse loop
      glowOpacity.value = withDelay(
        delay + 520,
        withRepeat(
          withSequence(
            withTiming(0.9, { duration: 900 }),
            withTiming(0.4, { duration: 900 })
          ),
          -1,
          true
        )
      );
    } else {
      translateY.value = -350;
      opacity.value = 0;
      scale.value = 1;
      glowOpacity.value = 0.4;
    }
  }, [visible, delay, card.id]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }, { scale: scale.value }],
    opacity: opacity.value,
  }));

  const glowStyle = useAnimatedStyle(() => ({
    shadowOpacity: glowOpacity.value,
  }));

  const accentColor = card.accentColor ?? COLORS.cardBorder;

  return (
    <Animated.View style={[styles.container, { width, height }, animatedStyle]}>
      <Animated.View
        style={[
          styles.slotFrame,
          { width, height, borderColor: accentColor, shadowColor: accentColor },
          glowStyle,
        ]}
      >
        {uri ? (
          <Image
            source={{ uri }}
            style={styles.image}
            contentFit="cover"
            recyclingKey={card.id}
            transition={200}
          />
        ) : (
          <View style={[styles.image, styles.imagePlaceholder]}>
            {loading ? (
              <ActivityIndicator color={accentColor} />
            ) : null}
          </View>
        )}
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  slotFrame: {
    borderWidth: 2.5,
    borderRadius: 10,
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 22,
    elevation: 10,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imagePlaceholder: {
    backgroundColor: '#12101c',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
