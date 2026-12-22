
import { useRef, useState } from "react";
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
    const [containerWidth, setContainerWidth] = useState(0);

    const translateX = useRef(new Animated.Value(0)).current;

    const segmentWidth = containerWidth / values.length;

    const handleSelect = (item: string, index: number) => {
        setIsSelected(index);
        onChange(item);

        Animated.timing(translateX, {
            toValue: index * segmentWidth,
            duration: 300,
            useNativeDriver: false,
        }).start();
    };

    return (
        <View className="relative -top-8 w-full h-[50px] rounded-full bg-[#E5E5EA] p-[6px]">
            <View
                className="relative flex-1 flex-row overflow-hidden rounded-full"
                onLayout={(event) => {
                    setContainerWidth(event.nativeEvent.layout.width);
                }}
            >
                <Animated.View
                    pointerEvents="none"
                    className="absolute left-0 top-0 bottom-0 rounded-full bg-[#000305] shadow-lg"
                    style={{
                        width: segmentWidth,
                        transform: [{ translateX }],
                    }}
                />

                {values.map((item, index) => (
                    <Pressable
                        key={item}
                        onPress={() => handleSelect(item, index)}
                        className="flex-1 h-full items-center justify-center rounded-full"
                        style={{ zIndex: 1 }}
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
