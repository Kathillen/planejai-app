
import { ReactNode } from "react";
import { Pressable, Text, View } from "react-native";
import { useRouter } from "expo-router";

import { UserCircleIcon } from "../components/icons/UserCircleIcon";

interface HeaderProps {
    title?: ReactNode;
    subtitle?: ReactNode;
}

export function Header({ title, subtitle }: HeaderProps) {
    const router = useRouter();

    return (
        <View className="h-[26%] w-full">
            <View className="relative left-5 top-10 w-[90%]">

                {/* Título, subtítulo e perfil */}
                <View className="w-full flex-row items-start justify-between">

                    {/* Título e subtítulo */}
                    <View className="flex-1">
                        {typeof title === "string" || typeof title === "number" ? (
                            <Text className="text-[24px] font-semibold text-heading">
                                {title}
                            </Text>
                        ) : (
                            title
                        )}

                        {typeof subtitle === "string" || typeof subtitle === "number" ? (
                            <Text className="text-sm text-[#111827]">
                                {subtitle}
                            </Text>
                        ) : (
                            subtitle
                        )}
                    </View>

                    {/* Acesso ao perfil */}
                    <Pressable
                        onPress={() => router.push("/perfil")}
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
