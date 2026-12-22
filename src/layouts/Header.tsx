
import { ReactNode } from "react";
import { Pressable, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { UserCircleIcon } from "../components/icons/UserCircleIcon";

interface HeaderProps {
    title?: ReactNode;
    subtitle?: ReactNode;
}

export function Header({ title, subtitle }: HeaderProps) {
    const navigation = useNavigation<any>();

    return (
        <View className="w-full pt-4">
            <View className="relative left-5 w-[96%]">
                <View className="w-full flex-row items-start justify-between">
                    <View className="flex-1 -left-4">
                        {typeof title === "string" || typeof title === "number" ? (
                            <Text className="text-[24px] font-semibold text-heading">{title}</Text>
                        ) : (
                            title
                        )}

                        {typeof subtitle === "string" || typeof subtitle === "number" ? (
                            <Text className="text-sm text-[#111827]">{subtitle}</Text>
                        ) : (
                            subtitle
                        )}
                    </View>

                    <Pressable
                        onPress={() => navigation.navigate("PlanejAI - Perfil")}
                        accessibilityRole="button"
                        accessibilityLabel="Acessar perfil"
                    >
                        <UserCircleIcon size={32} />
                    </Pressable>
                </View>
            </View>
        </View>
    );
}
