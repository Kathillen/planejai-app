import type { ReactNode } from "react";
import { View, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface LayoutDefaultProps {
    header?: ReactNode;
    navigation?: ReactNode;
    children: ReactNode;
    scrollable?: boolean;
}

export function LayoutDefault({
    header,
    navigation,
    children,
    scrollable = true,
}: LayoutDefaultProps) {

    return (
        <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
            {scrollable ? (
                <ScrollView className="flex-1" showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
                    <View className="w-full px-6 py-4">
                        {header}
                    </View>

                    {children}
                </ScrollView>
            ) : (
                <View className="flex-1">
                    <View className="w-full px-6 py-4">
                        {header}
                    </View>

                    {children}
                </View>
            )}

            {navigation}
        </SafeAreaView>
    );
}