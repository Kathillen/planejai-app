
import { Text, View } from "react-native";

interface StatCardProps {
  title: string;
  value: string;
  subtitle: string;
  icon: string;
  type: "balance" | "income" | "expense";
}

export function StatCard({
  title,
  value,
  subtitle,
  icon,
  type,
}: StatCardProps) {
  const colors = {
    balance: "bg-blue-600",
    income: "bg-green-50",
    expense: "bg-red-50",
  };

  const textColors = {
    balance: "text-white",
    income: "text-green-700",
    expense: "text-red-600",
  };

  return (
    <View className={`${colors[type]} flex-1 rounded-2xl p-4`}>
      <View className="mb-4 flex-row items-center justify-between">
        <Text className={`${textColors[type]} text-sm font-medium`}>
          {title}
        </Text>

        <Text className="text-xl">{icon}</Text>
      </View>

      <Text className={`${textColors[type]} text-xl font-bold`}>
        {value}
      </Text>

      <Text className={`${textColors[type]} mt-2 text-xs opacity-80`}>
        {subtitle}
      </Text>
    </View>
  );
}
