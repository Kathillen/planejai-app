import { View, Text, Pressable } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";

import { HomeIcon } from "../components/icons/HomeIcon";
import { TransactionsIcon } from "../components/icons/Transactions";
import { PlanejeAquiIcon } from "../components/icons/PlanejaAqui";

export function NavigationBar() {
    const navigation = useNavigation<any>();
    const route = useRoute();

    const navigationItems = [
        { title: "Inicio", screen: "PlanejAI - Inicio", icon: HomeIcon },
        { title: "Planeje Aqui", screen: "PlanejAI - Planeje Aqui", icon: PlanejeAquiIcon },
        { title: "Transações", screen: "PlanejAI - Transacoes", icon: TransactionsIcon },
    ] as const;

    return (
        <View className="absolute bottom-2 self-center z-50 w-[95%] h-[76px] bg-white border-2 border-gray-200 rounded-[40px] shadow-lg px-2 py-3">
            <View className="flex-1 flex-row items-center justify-around gap-4">
                {navigationItems.map((item) => {
                    const isActive = route.name === item.screen;
                    const Icon = item.icon;

                    const colorIcon = isActive ? "#5EAC03" : "#9CA3AF";

                    return (
                        <Pressable
                            key={item.screen}
                            onPress={() => navigation.navigate(item.screen)}
                            accessibilityRole="button"
                            accessibilityLabel={item.title}
                            accessibilityState={{ selected: isActive }}
                            className={`w-[80px] h-[58px] flex-col items-center justify-center gap-1 rounded-[20px] ${isActive ? "bg-[#F2F2F7]" : "bg-transparent"}`}
                        >
                            <View className="items-center justify-center">
                                <Icon size={24} color={colorIcon} />
                            </View>

                            <Text className={`text-xs font-medium ${isActive ? "text-primary" : "text-gray-400"}`}>
                                {item.title}
                            </Text>
                        </Pressable>
                    );
                })}
            </View>
        </View>
    );
}