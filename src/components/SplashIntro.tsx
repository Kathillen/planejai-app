
import React, { useEffect, useRef, useState, type ReactNode } from "react";
import {
    Animated,
    Easing,
    Dimensions,
    Image,
    Text,
    View,
    StyleSheet
} from "react-native";

import logoPlanejAI from "../../public/logo-PlanejAI.png";

interface SplashIntroProps {
    children: ReactNode;
    isReady: boolean;
}

const { width } = Dimensions.get("window");
const { height } = Dimensions.get("window");

export function SplashIntro({ children, isReady }: SplashIntroProps) {
    const [animationFinished, setAnimationFinished] = useState(false);

    const logoX = useRef(new Animated.Value(-width)).current;
    const sloganOpacity = useRef(new Animated.Value(0)).current;
    const sloganY = useRef(new Animated.Value(width)).current;
    const footerY = useRef(new Animated.Value(height)).current;
    const footerOpacity = useRef(new Animated.Value(0)).current;
    const splashOpacity = useRef(new Animated.Value(1)).current;

    const [showSplash, setShowSplash] = useState(true);

    useEffect(() => {
        const animation = Animated.sequence([
            Animated.timing(logoX, {
                toValue: 0,
                duration: 1000,
                easing: Easing.out(Easing.cubic),
                useNativeDriver: true,
            }),

            Animated.parallel([
                Animated.timing(sloganOpacity, {
                    toValue: 1,
                    duration: 600,
                    useNativeDriver: true,
                }),
                Animated.timing(sloganY, {
                    toValue: 0,
                    duration: 600,
                    useNativeDriver: true,
                }),
            ]),

            Animated.parallel([
                Animated.timing(footerY, {
                    toValue: 0,
                    duration: 500,
                    useNativeDriver: true,
                }),
                Animated.timing(footerOpacity, {
                    toValue: 1,
                    duration: 500,
                    useNativeDriver: true,
                }),
            ]),

            Animated.delay(800),
        ]);

        animation.start(({ finished }) => {
            if (finished) {
                setAnimationFinished(true);
            }
        });

        return () => animation.stop();
    }, []);

    useEffect(() => {
        if (!animationFinished || !isReady || !showSplash) return;

        Animated.timing(splashOpacity, {
            toValue: 0,
            duration: 600,
            easing: Easing.out(Easing.ease),
            useNativeDriver: true,
        }).start(({ finished }) => {
            if (finished) {
                setShowSplash(false);
            }
        });
    }, [animationFinished, isReady, showSplash]);

    return (
        <View style={{ flex: 1 }}>
            {!showSplash && isReady ? children : null}

            {showSplash && (
                <Animated.View
                    style={{
                        position: "absolute",
                        top: 0,
                        bottom: 0,
                        left: 0,
                        right: 0,
                        zIndex: 999,
                        backgroundColor: "#F9FAFB",
                        alignItems: "center",
                        justifyContent: "center",
                        opacity: splashOpacity,
                    }}
                >
                    <View
                        style={{
                            width: "100%",
                            flexDirection: "row",
                            alignItems: "center",
                            justifyContent: "center",
                            paddingHorizontal: 16,
                        }}
                    >
                        <Animated.View
                            className="items-center justify-center"
                            style={{
                                width: 180,
                                height: 180,
                                transform: [{ translateX: logoX }],
                                zIndex: 2,
                            }}
                        >
                            <Image
                                source={logoPlanejAI}
                                resizeMode="contain"
                                style={{ width: 170, height: 170 }}
                            />
                        </Animated.View>
                        
                        <Animated.View
                            className="items-center justify-center"
                            style={{
                                opacity: sloganOpacity,
                                transform: [{ translateX: sloganY }],
                                marginLeft: -20,
                                top: -10,
                                zIndex: 1,
                            }}
                        >
                            <Text className="text-secondary text-xl font-bold">
                                Organize hoje.
                            </Text>
                            <Text className="text-primary text-xl font-bold">
                                Conquiste amanhã.
                            </Text>
                        </Animated.View>
                    </View>
                </Animated.View>
            )}
        </View>
    );
}
