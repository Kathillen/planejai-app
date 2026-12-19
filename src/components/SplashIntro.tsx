
import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Image,
  StyleSheet,
  Text,
  View,
} from 'react-native';

interface SplashIntroProps {
  children: React.ReactNode;
}

export function SplashIntro({ children }: SplashIntroProps) {
  const [visible, setVisible] = useState(true);

  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.8)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const textTranslate = useRef(new Animated.Value(15)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 650,
          useNativeDriver: false,
        }),
        Animated.spring(scale, {
          toValue: 1,
          friction: 6,
          tension: 60,
          useNativeDriver: false,
        }),
      ]),
      Animated.parallel([
        Animated.timing(textOpacity, {
          toValue: 1,
          duration: 450,
          useNativeDriver: false,
        }),
        Animated.timing(textTranslate, {
          toValue: 0,
          duration: 450,
          useNativeDriver: false,
        }),
      ]),
      Animated.delay(500),
      Animated.timing(opacity, {
        toValue: 0,
        duration: 350,
        useNativeDriver: false,
      }),
    ]).start(() => {
      setVisible(false);
    });
  }, []);

  return (
    <View style={styles.container}>
      {children}

      {visible && (
        <View style={styles.overlay}>
          <Animated.View
            style={{
              alignItems: 'center',
              opacity,
              transform: [{ scale }],
            }}
          >
            <Image
              source={require('../../assets/logo-PlanejAI.png')}
              style={styles.logo}
              resizeMode="contain"
            />

            <Animated.View
              style={{
                opacity: textOpacity,
                transform: [{ translateY: textTranslate }],
                alignItems: 'center',
              }}
            >
              <Text style={styles.title}>PlanejAI</Text>
              <Text style={styles.subtitle}>
                Sua vida financeira em equilíbrio.
              </Text>
            </Animated.View>
          </Animated.View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  overlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  logo: {
    width: 130,
    height: 130,
    marginBottom: 18,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#0F172A',
    letterSpacing: -0.8,
  },
  subtitle: {
    marginTop: 6,
    fontSize: 13,
    color: '#64748B',
  },
});
