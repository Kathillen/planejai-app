
import { ScrollView, Text, View } from "react-native";
import { TransactionItem } from "../../components/TransactionsItem";

export default function TransactionsScreen() {
  return (
    <ScrollView className="flex-1 bg-background">
      <View className="px-5 pt-6">
        <Text className="text-2xl font-bold text-heading">
          Transações
        </Text>

        <Text className="mt-1 text-sm text-muted">
          Acompanhe suas movimentações financeiras.
        </Text>

        <View className="mt-6 rounded-2xl bg-white px-4">
          <TransactionItem
            title="Salário"
            category="Renda"
            date="18 dez"
            value="4.500,00"
            type="income"
            icon="💰"
          />

          <TransactionItem
            title="Supermercado"
            category="Alimentação"
            date="17 dez"
            value="320,00"
            type="expense"
            icon="🛒"
          />

          <TransactionItem
            title="Internet"
            category="Contas"
            date="15 dez"
            value="99,90"
            type="expense"
            icon="🌐"
          />

          <TransactionItem
            title="Transporte"
            category="Mobilidade"
            date="14 dez"
            value="45,00"
            type="expense"
            icon="🚗"
          />
        </View>
      </View>
    </ScrollView>
  );
}
