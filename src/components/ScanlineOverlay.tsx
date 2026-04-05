import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';

// 1×6 px repeating pattern: top 2 px = rgba(0,0,0,0.10), bottom 4 px = transparent
const PERIOD = 6;
const LINE_H = 2;
// Safe count for screens up to ~1100 px tall
const LINE_COUNT = Math.ceil(1100 / PERIOD) + 1;
const LINES = Array.from({ length: LINE_COUNT });

const ScanlineOverlay = memo(() => (
  <View style={[StyleSheet.absoluteFill, styles.container]} pointerEvents="none">
    {LINES.map((_, i) => (
      <View key={i} style={styles.line} />
    ))}
  </View>
));

ScanlineOverlay.displayName = 'ScanlineOverlay';

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    zIndex: 2,
  },
  line: {
    height: LINE_H,
    width: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.10)',
    marginBottom: PERIOD - LINE_H, // 4 px transparent gap
  },
});

export default ScanlineOverlay;
