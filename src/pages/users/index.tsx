
import { View, Text } from "react-native";

export default function Users() {
    return (
        <View className="flex-1 bg-background p-8">
            <Text className="text-3xl font-bold text-heading">
                Usuários
            </Text>

            <Text className="mt-2 text-muted">
                Gerencie os usuários da plataforma.
            </Text>
        </View>
    );
}
