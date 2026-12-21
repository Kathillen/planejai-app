
import { useEffect } from "react";
import {
    View,
    Text,
    ActivityIndicator,
} from "react-native";

import { useAuth } from "../../contexts/AuthContext";

export default function Demo() {
    const { loginDemo } = useAuth();

    useEffect(() => {
        loginDemo();
    }, []);

    return (
        <View className="flex-1 bg-background items-center justify-center gap-4 px-6">
            <ActivityIndicator size="large" color="#2563EB" />

            <Text className="text-heading text-base text-center">
                Preparando sua demonstração do PlanejAI...
            </Text>
        </View>
    );
}
