
import type { ReactNode } from "react";
import { View, ScrollView } from "react-native";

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
        <View className="flex-1 bg-background">

            {/* Cabeçalho */}
            <View className="w-full px-6 py-4">
                {header}
            </View>

            {/* Conteúdo da página */}
            {scrollable ? (
                <ScrollView
                    className="flex-1"
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    {children}
                </ScrollView>
            ) : (
                <View className="flex-1">
                    {children}
                </View>
            )}

            {/* Barra de navegação */}
            {navigation}

        </View>
    );
}
