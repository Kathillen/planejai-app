
import { ScrollView, Text, View } from "react-native";

const goals = [
  {
    name: "Samsung",
    saved: 2400,
    target: 2500,
    emoji: "📱",
  },
  {
    name: "Moto",
    saved: 3150,
    target: 15000,
    emoji: "🏍️",
  },
  {
    name: "Presente de Natal",
    saved: 420,
    target: 500,
    emoji: "🎁",
  },
];

export default function GoalsScreen() {
  return (
    <ScrollView className="flex-1 bg-background">
      <View className="px-5 pt-6">
        <Text className="text-2xl font-bold text-heading">
          Planeje aqui
        </Text>

        <Text className="mt-1 text-sm text-muted">
          Seus objetivos começam com planejamento.
        </Text>

        <View className="mt-6 gap-4">
          {goals.map((goal) => {
            const progress = Math.min(
              (goal.saved / goal.target) * 100,
              100
            );

            return (
              <View
                key={goal.name}
                className="rounded-2xl bg-white p-4"
              >
                <View className="flex-row items-center justify-between">
                  <View className="flex-row items-center gap-3">
                    <Text className="text-3xl">{goal.emoji}</Text>

                    <Text className="font-bold text-heading">
                      {goal.name}
                    </Text>
                  </View>

                  <Text className="text-sm font-bold text-primary">
                    {progress.toFixed(0)}%
                  </Text>
                </View>

                <View className="mt-5 h-2 overflow-hidden rounded-full bg-gray-100">
                  <View
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${progress}%` }}
                  />
                </View>

                <View className="mt-3 flex-row justify-between">
                  <Text className="text-xs text-muted">
                    R$ {goal.saved.toLocaleString("pt-BR")}
                  </Text>

                  <Text className="text-xs text-muted">
                    Meta: R$ {goal.target.toLocaleString("pt-BR")}
                  </Text>
                </View>
              </View>
            );
          })}
        </View>
      </View>
    </ScrollView>
  );
}
