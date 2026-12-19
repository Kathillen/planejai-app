
import { Text, View } from "react-native";

export default function ProfileScreen() {
  return (
    <View className="flex-1 items-center bg-background px-5 pt-10">
      <View className="h-24 w-24 items-center justify-center rounded-full bg-blue-100">
        <Text className="text-4xl">👤</Text>
      </View>

      <Text className="mt-4 text-xl font-bold text-heading">
        Kathillen Sousa
      </Text>

      <Text className="mt-1 text-sm text-muted">
        kathillen@email.com
      </Text>

      <View className="mt-8 w-full rounded-2xl bg-white p-5">
        <Text className="border-b border-border py-4 font-medium text-heading">
          Meus dados
        </Text>

        <Text className="border-b border-border py-4 font-medium text-heading">
          Preferências
        </Text>

        <Text className="border-b border-border py-4 font-medium text-heading">
          Segurança
        </Text>

        <Text className="py-4 font-medium text-red-500">
          Sair da conta
        </Text>
      </View>
    </View>
  );
}
