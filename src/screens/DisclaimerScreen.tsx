import React, { useEffect } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { COLORS, FONTS } from '../constants/theme';
import ScanlineOverlay from '../components/ScanlineOverlay';
import NeonText from '../components/NeonText';
import TmntLogo from '../../assets/images/tmnt-logo.svg';

const FILL_DURATION = 3000;

const NEON_BLUE  = '#14A5FF';
const NEON_CYAN  = '#14EFFF';
const BAR_WIDTH  = 128;
const BAR_HEIGHT = 20;

export default function DisclaimerScreen() {
  const fillWidth = useSharedValue(0);

  useEffect(() => {
    fillWidth.value = withTiming(BAR_WIDTH, {
      duration: FILL_DURATION,
      easing: Easing.linear,
    });
  }, [fillWidth]);

  const fillStyle = useAnimatedStyle(() => ({
    width: fillWidth.value,
  }));

  return (
    <View style={styles.root}>
      <StatusBar style="light" hidden />

      <LinearGradient
        colors={[COLORS.background, COLORS.backgroundMid, COLORS.backgroundBottom]}
        locations={[0, 0.38, 1]}
        style={StyleSheet.absoluteFill}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
      />

      {/* Content sits between background and scanlines */}
      <View style={styles.content}>
        <TmntLogo width={296} height={70} />

        <NeonText color={COLORS.neonPurple} fontSize={9} style={styles.subtitle}>
          COMMANDER SHUFFLER
        </NeonText>

        <Text style={styles.bodyText}>
          is unofficial Fan Content permitted under the Fan Content Policy. Not approved/endorsed by Wizards. Portions of the materials used are property of Wizards of the Coast. ©Wizards of the Coast LLC.
        </Text>

        <View style={styles.barContainer}>
          <Animated.View style={[styles.barFill, fillStyle]} />
        </View>
      </View>

      {/* Scanlines on top of everything */}
      <ScanlineOverlay />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 48,
  },
  subtitle: {
    marginTop: 24,
    marginBottom: 22,
  },
  bodyText: {
    fontFamily: FONTS.pixel,
    fontSize: 9,
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 12,
    width: 294,
    marginBottom: 64,
  },
  barContainer: {
    width: BAR_WIDTH,
    height: BAR_HEIGHT,
    borderRadius: 6,
    borderWidth: 3,
    borderColor: NEON_BLUE,
    backgroundColor: '#0A1A05',
    overflow: 'hidden',
    shadowColor: NEON_BLUE,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 9,
    elevation: 10,
  },
  barFill: {
    position: 'absolute',
    left: 0,
    top: 0,
    height: BAR_HEIGHT,
    backgroundColor: NEON_CYAN,
  },
});
