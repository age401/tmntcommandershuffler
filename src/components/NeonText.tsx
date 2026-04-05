import React from 'react';
import { Text, StyleSheet, TextStyle } from 'react-native';
import { COLORS, FONTS } from '../constants/theme';

interface NeonTextProps {
  children: string;
  color?: string;
  fontSize?: number;
  style?: TextStyle;
  textAlign?: 'left' | 'center' | 'right';
}

export default function NeonText({
  children,
  color = COLORS.neonGreen,
  fontSize = 14,
  style,
  textAlign = 'center',
}: NeonTextProps) {
  const glowStyle: TextStyle = {
    fontFamily: FONTS.pixel,
    fontSize,
    color,
    textAlign,
    lineHeight: fontSize * 2,
    textShadowColor: color,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  };

  return <Text style={[glowStyle, style]}>{children}</Text>;
}
