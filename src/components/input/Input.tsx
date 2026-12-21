
import React, { forwardRef } from "react";
import {
    View,
    Text,
    TextInput,
    type TextInputProps,
} from "react-native";

import clsx from "clsx";

interface InputProps extends TextInputProps {
    title?: string;
    icon?: React.ReactNode;
    className?: string;
}

export const Input = forwardRef<
    React.ElementRef<typeof TextInput>,
    InputProps
>(
    ({ title, icon, className, onFocus, onBlur, ...props }, ref) => {

        const [isFocused, setIsFocused] = React.useState(false);

        return (
            <View className="w-full flex-col gap-2">

                {title && (
                    <Text className="text-[16px] font-medium text-[#111827]">
                        {title}
                    </Text>
                )}

                <View
                    className={clsx(
                        "relative w-full h-[50px] flex-row items-center rounded-[10px] bg-[#E5E5EA] border-2",
                        isFocused
                            ? "border-[#068E64]"
                            : "border-transparent"
                    )}
                >
                    <TextInput
                        ref={ref}
                        {...props}
                        onFocus={(event) => {
                            setIsFocused(true);
                            onFocus?.(event);
                        }}
                        onBlur={(event) => {
                            setIsFocused(false);
                            onBlur?.(event);
                        }}
                        placeholderTextColor="#9CA3AF"
                        selectionColor="#068E64"
                        cursorColor="#068E64"
                        underlineColorAndroid="transparent"
                        className={clsx(
                            "flex-1 h-full text-[16px] text-[#111827] px-[10px] outline-none",
                            icon && "pr-12",
                            className
                        )}
                    />
                    {icon && (
                        <View className="absolute right-4 items-center justify-center">
                            {icon}
                        </View>
                    )}
                </View>
            </View>
        );
    }
);

Input.displayName = "Input";
