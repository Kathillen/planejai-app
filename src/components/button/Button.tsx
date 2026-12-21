
import React, { forwardRef } from "react";
import {
    Pressable,
    Text,
    View,
    type PressableProps,
} from "react-native";

import clsx from "clsx";

interface ButtonProps extends Omit<PressableProps, "children"> {
    variant?: "primary" | "white" | "black" | "transparent" | "sidebar";
    size?: "sm" | "md" | "lg";
    icon?: React.ReactNode;
    children: React.ReactNode;
    className?: string;
    textClassName?: string;
}

export const Button = forwardRef<
    React.ElementRef<typeof Pressable>,
    ButtonProps
>(
    (
        {
            variant = "primary",
            size = "md",
            icon,
            className,
            textClassName,
            children,
            disabled,
            ...props
        },
        ref
    ) => {

        const variants = {
            primary: "bg-primary",
            white: "bg-white",
            black: "bg-black",
            transparent: "bg-transparent border border-[#E3E3E3]",
            sidebar: "bg-transparent",
        };

        const textVariants = {
            primary: "text-white",
            white: "text-[#262626]",
            black: "text-white",
            transparent: "text-[#262626]",
            sidebar: "text-[#262626]",
        };

        const sizes = {
            sm: "h-[24px] px-3",
            md: "h-[32px] px-4",
            lg: "h-[40px] px-6",
        };

        const textSizes = {
            sm: "text-[10px]",
            md: "text-[12px]",
            lg: "text-[14px]",
        };

        return (
            <Pressable
                ref={ref}
                disabled={disabled}
                className={clsx(
                    "flex-row items-center justify-center gap-2 rounded-[12px]",
                    variants[variant],
                    sizes[size],
                    disabled && "opacity-50",
                    className
                )}
                {...props}
            >
                {icon}

                {typeof children === "string" || typeof children === "number" ? (
                    <Text
                        className={clsx(
                            "font-medium",
                            textVariants[variant],
                            textSizes[size],
                            textClassName
                        )}
                    >
                        {children}
                    </Text>
                ) : (
                    <View>{children}</View>
                )}
            </Pressable>
        );
    }
);

Button.displayName = "Button";
