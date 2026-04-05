import React, { useState, useCallback, useRef, useEffect } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { COLORS, FONTS } from '../constants/theme';
import { pickRandomCommander, PickResult } from '../logic/picker';
import ScanlineOverlay from '../components/ScanlineOverlay';
import RollingShutterOverlay from '../components/RollingShutterOverlay';
import NeonText from '../components/NeonText';
import CowabungaButton from '../components/CowabungaButton';
import CardReveal from '../components/CardReveal';

// SVG assets imported as React components via react-native-svg-transformer
import TmntLogo from '../../assets/images/tmnt-logo.svg';
import TurtleIcon from '../../assets/images/img-turtle-icon.svg';
import QuestionMarkIcon from '../../assets/images/img-questionmark.svg';

export default function HomeScreen() {
  const [currentResult, setCurrentResult] = useState<PickResult | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Turtle idle bounce — 3 px up/down loop
  const bounceY = useSharedValue(0);
  useEffect(() => {
    bounceY.value = withRepeat(
      withSequence(
        withTiming(-3, { duration: 480, easing: Easing.inOut(Easing.ease) }),
        withTiming(0, { duration: 480, easing: Easing.inOut(Easing.ease) }),
      ),
      -1,
      false,
    );
  }, []);
  const bounceStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: bounceY.value }],
  }));

  // Unmount cleanup
  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleCowabungaPress = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setShowResult(false);

    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    const result = pickRandomCommander();
    setCurrentResult(result);

    timeoutRef.current = setTimeout(() => {
      setShowResult(true);
      timeoutRef.current = setTimeout(() => {
        setIsAnimating(false);
      }, 850);
    }, 150);
  }, [isAnimating]);

  return (
    <View style={styles.root}>
      <StatusBar style="light" hidden />

      {/* Background gradient — dark top → purple bottom */}
      <LinearGradient
        colors={[COLORS.background, COLORS.backgroundMid, COLORS.backgroundBottom]}
        locations={[0, 0.38, 1]}
        style={StyleSheet.absoluteFill}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
      />

      {/* CRT scanlines — behind all UI content */}
      <ScanlineOverlay />

      {/* Header — TMNT logo + subtitle */}
      <View style={styles.header}>
        <TmntLogo width={296} height={70} />
        <NeonText color={COLORS.neonPurple} fontSize={9} style={styles.subtitle}>
          COMMANDER SHUFFLER
        </NeonText>
      </View>

      {/* Card area */}
      <View style={styles.cardArea}>
        {currentResult ? (
          <CardReveal result={currentResult} visible={showResult} />
        ) : (
          <PlaceholderCard />
        )}
      </View>

      {/* Turtle icon — idle bounce animation */}
      <View style={styles.turtleArea}>
        <Animated.View style={bounceStyle}>
          <TurtleIcon width={36} height={30} />
        </Animated.View>
      </View>

      {/* Button */}
      <View style={styles.buttonArea}>
        <CowabungaButton onPress={handleCowabungaPress} disabled={isAnimating} />
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Animated.Text style={styles.insertCoin}>
          INSERT COIN TO CONTINUE
        </Animated.Text>
      </View>

      {/* Rolling shutter on top of everything including cards */}
      <RollingShutterOverlay />
    </View>
  );
}

// ─── Placeholder card (Welcome state) ────────────────────────────────────────

function PlaceholderCard() {
  const pulseOpacity = useSharedValue(0.6);
  useEffect(() => {
    pulseOpacity.value = withRepeat(
      withSequence(
        withTiming(1.0, { duration: 1000 }),
        withTiming(0.4, { duration: 1000 }),
      ),
      -1,
      true,
    );
  }, []);
  const pulseStyle = useAnimatedStyle(() => ({ opacity: pulseOpacity.value }));

  return (
    <View style={styles.placeholderCard}>
      {/* Gradient background */}
      <LinearGradient
        colors={['#0D0D1F', '#1A0D2E']}
        style={StyleSheet.absoluteFill}
      />
      {/* Question mark SVG — pulsing */}
      <Animated.View style={[styles.questionMarkWrapper, pulseStyle]}>
        <QuestionMarkIcon width={96} height={96} />
      </Animated.View>
      {/* PRESS START */}
      <Text style={styles.pressStart}>PRESS START</Text>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingTop: 64,
    alignItems: 'center',
    gap: 24,
  },
  subtitle: {
    letterSpacing: 3,
  },
  cardArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    zIndex: 3,
  },

  // Placeholder card (210×293 = Magic card ratio)
  placeholderCard: {
    width: 210,
    height: 293,
    borderRadius: 10,
    borderWidth: 2.5,
    borderColor: COLORS.neonPurple,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    // Glow
    shadowColor: COLORS.neonPurple,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 22,
    elevation: 12,
  },
  questionMarkWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressStart: {
    fontFamily: FONTS.pixel,
    fontSize: 7,
    color: COLORS.textDim,
    textAlign: 'center',
    lineHeight: 14,
  },

  turtleArea: {
    alignItems: 'center',
    paddingBottom: 6,
  },
  buttonArea: {
    paddingBottom: 16,
    paddingTop: 8,
  },
  footer: {
    // Extra bottom padding accounts for Android's gesture/navigation bar (~48 px)
    paddingBottom: 56,
    alignItems: 'center',
  },
  insertCoin: {
    fontFamily: FONTS.pixel,
    fontSize: 7,
    color: COLORS.neonGreen,
    textShadowColor: COLORS.neonGreen,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 6,
    letterSpacing: 2,
  },
});
