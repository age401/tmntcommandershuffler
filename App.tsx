import React, { useEffect, useRef, useState } from 'react';
import { View, StyleSheet, Animated, Modal } from 'react-native';
import { useFonts, PressStart2P_400Regular } from '@expo-google-fonts/press-start-2p';
import * as SplashScreen from 'expo-splash-screen';
import HomeScreen from './src/screens/HomeScreen';
import DisclaimerScreen from './src/screens/DisclaimerScreen';
import { CardImageProvider } from './src/context/CardImageCache';

SplashScreen.preventAutoHideAsync();

const DISCLAIMER_HOLD_MS  = 3000; // how long disclaimer stays fully visible
const CROSSFADE_DURATION  = 500;  // ms for the opacity cross-fade

export default function App() {
  const [fontsLoaded, fontError] = useFonts({ PressStart2P_400Regular });
  const [showDisclaimer, setShowDisclaimer] = useState(true);
  const disclaimerOpacity = useRef(new Animated.Value(1)).current;

  // Hide the native splash screen once fonts are ready
  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  // Start cross-fade after fonts load + hold duration
  useEffect(() => {
    if (!fontsLoaded && !fontError) return;

    const timer = setTimeout(() => {
      Animated.timing(disclaimerOpacity, {
        toValue: 0,
        duration: CROSSFADE_DURATION,
        useNativeDriver: true,
      }).start(() => {
        setShowDisclaimer(false);
      });
    }, DISCLAIMER_HOLD_MS);

    return () => clearTimeout(timer);
  }, [fontsLoaded, fontError, disclaimerOpacity]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <View style={styles.root}>
      <CardImageProvider>
        <HomeScreen />
      </CardImageProvider>

      {/* Modal renders at OS level — guaranteed above every elevation/z-index in HomeScreen.
          transparent={true} lets HomeScreen show through as disclaimer fades to opacity 0. */}
      <Modal
        visible={showDisclaimer}
        transparent
        animationType="none"
        statusBarTranslucent
        hardwareAccelerated
      >
        <Animated.View style={[styles.root, { opacity: disclaimerOpacity }]}>
          <DisclaimerScreen />
        </Animated.View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
