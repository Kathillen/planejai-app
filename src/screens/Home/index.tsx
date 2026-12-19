
import { ScrollView, Text, View } from "react-native";
import { StatCard } from "../../components/StatCard";
import { TransactionItem } from "../../components/TransactionsItem";

export default function HomeScreen() {
  return (
    <ScrollView
      className="flex-1 bg-background"
      showsVerticalScrollIndicator={false}
      contentContainerClassName="pb-6"
    >
      <View className="px-5 pt-5">
        <View className="mb-7 flex-row items-center justify-between">
          <View>
            <Text className="text-sm text-muted">
              Olá, Kathillen! 👋
            </Text>

            <Text className="mt-1 text-2xl font-bold text-heading">
              Seu financeiro
            </Text>
          </View>

          <View className="h-11 w-11 items-center justify-center rounded-full bg-blue-100">
            <Text className="text-xl">👤</Text>
          </View>
        </View>

        <View className="mb-5 rounded-3xl bg-blue-600 p-5">
          <Text className="text-sm font-medium text-blue-100">
            Saldo total disponível
          </Text>

          <Text className="mt-3 text-3xl font-bold text-white">
            R$ 3.450,00
          </Text>

          <Text className="mt-2 text-xs text-blue-100">
            Seu dinheiro, mais organizado.
          </Text>
        </View>

        <Text className="mb-3 text-lg font-bold text-heading">
          Resumo financeiro
        </Text>

        <View className="mb-7 flex-row gap-3">
          <StatCard
            title="Entradas"
            value="R$ 4.500"
            subtitle="Neste mês"
            icon="↗"
            type="income"
          />

          <StatCard
            title="Saídas"
            value="R$ 1.050"
            subtitle="Neste mês"
            icon="↘"
            type="expense"
          />
        </View>

        <View className="mb-4 flex-row items-center justify-between">
          <Text className="text-lg font-bold text-heading">
            Últimas movimentações
          </Text>

          <Text className="text-sm font-semibold text-primary">
            Ver todas
          </Text>
        </View>

        <View className="rounded-2xl bg-white px-4">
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

        <View className="mt-6 rounded-2xl border border-blue-100 bg-blue-50 p-4">
          <Text className="text-base font-bold text-heading">
            💡 Dica do PlanejAI
          </Text>

          <Text className="mt-2 text-sm leading-5 text-gray-600">
            Acompanhar seus gastos diariamente ajuda a identificar
            oportunidades para economizar e alcançar seus objetivos.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
