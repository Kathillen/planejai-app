
import { Text, View } from "react-native";

interface TransactionItemProps {
  title: string;
  category: string;
  date: string;
  value: string;
  type: "income" | "expense";
  icon: string;
}

export function TransactionItem({
  title,
  category,
  date,
  value,
  type,
  icon,
}: TransactionItemProps) {
  const isIncome = type === "income";

  return (
    <View className="flex-row items-center justify-between border-b border-border py-4">
      <View className="flex-row items-center gap-3">
        <View className="h-11 w-11 items-center justify-center rounded-xl bg-gray-100">
          <Text className="text-xl">{icon}</Text>
        </View>

        <View>
          <Text className="font-semibold text-heading">
            {title}
          </Text>

          <Text className="mt-1 text-xs text-muted">
            {category} • {date}
          </Text>
        </View>
      </View>

      <Text
        className={`font-bold ${
          isIncome ? "text-success" : "text-heading"
        }`}
      >
        {isIncome ? "+" : "-"} {value}
      </Text>
    </View>
  );
}
