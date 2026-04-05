import React, { useEffect, useRef } from 'react';
import { StyleSheet, View, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from 'react-native-reanimated';

const { height: SCREEN_H } = Dimensions.get('window');

/**
 * Simulates a rolling-shutter / CRT beam artifact:
 * a scan line with chromatic fringing that sweeps down the screen
 * periodically (every 8–16 s), evoking old CRT and rolling-shutter cameras.
 */
export default function RollingShutterOverlay() {
  const scanY = useSharedValue(-24);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const runScan = () => {
      // Reset above screen, then sweep to below screen
      scanY.value = -80;
      scanY.value = withTiming(SCREEN_H + 80, {
        duration: 3200,
        easing: Easing.linear,
      });
      // Schedule next scan after a random pause (8–16 s)
      timerRef.current = setTimeout(runScan, 10000 + Math.random() * 6000);
    };

    // First scan after 3 s
    timerRef.current = setTimeout(runScan, 3000);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const beamStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: scanY.value }],
  }));

  return (
    <View style={[StyleSheet.absoluteFill, styles.root]} pointerEvents="none">
      <Animated.View style={[styles.beam, beamStyle]}>
        {/* Red chromatic fringe — offset slightly right */}
        <View style={styles.fringeRed} />
        {/* Core bright scan line */}
        <View style={styles.core} />
        {/* Cyan chromatic fringe — offset slightly left */}
        <View style={styles.fringeCyan} />
        {/* Diffuse bloom below */}
        <View style={styles.bloom} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    zIndex: 10,
  },
  beam: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  fringeRed: {
    height: 3,
    marginLeft: 4,
    marginRight: -4,
    backgroundColor: 'rgba(255, 60, 60, 0.22)',
  },
  core: {
    height: 4,
    backgroundColor: 'rgba(200, 220, 255, 0.16)',
  },
  fringeCyan: {
    height: 3,
    marginLeft: -4,
    marginRight: 4,
    backgroundColor: 'rgba(60, 220, 255, 0.18)',
  },
  bloom: {
    height: 60,
    backgroundColor: 'rgba(100, 160, 255, 0.04)',
  },
});
