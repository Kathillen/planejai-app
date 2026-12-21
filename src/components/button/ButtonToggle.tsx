
import { useEffect, useRef, useState } from "react";
import {
    Animated,
    Pressable,
    Text,
    View,
} from "react-native";

interface ButtonToggleProps {
    values: string[];
    onChange: (value: string) => void;
}

export function ButtonToggle({ values, onChange }: ButtonToggleProps) {
    const [isSelected, setIsSelected] = useState(0);
    const translateX = useRef(new Animated.Value(0)).current;

    const handleSelect = (item: string, index: number) => {
        setIsSelected(index);
        onChange(item);

        Animated.spring(translateX, {
            toValue: index,
            useNativeDriver: false,
            speed: 12,
            bounciness: 4,
        }).start();
    };

    const selectedPosition = translateX.interpolate({
        inputRange: [0, 1],
        outputRange: ["0%", "100%"],
    });

    return (
        <View className="relative -top-8 w-full h-[50px] rounded-full bg-[#E5E5EA] p-[6px]">
            <View className="relative flex-1 flex-row">
                {/* Fundo do botão selecionado */}
                <Animated.View
                    className="absolute top-0 bottom-0 rounded-full bg-third shadow-lg"
                    style={{
                        width: `${100 / values.length}%`,
                        left: selectedPosition,
                    }}
                />

                {values.map((item, index) => (
                    <Pressable
                        key={index}
                        onPress={() => handleSelect(item, index)}
                        className="z-10 flex-1 h-full items-center justify-center rounded-full"
                    >
                        <Text
                            className={`font-bold text-[16px] ${
                                isSelected === index
                                    ? "text-white"
                                    : "text-[#9CA3AF]"
                            }`}
                        >
                            {item}
                        </Text>
                    </Pressable>
                ))}
            </View>
        </View>
    );
}
