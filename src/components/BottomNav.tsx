
import { Pressable, Text, View } from "react-native";

export type TabName = "inicio" | "transacoes" | "metas" | "perfil";

interface BottomNavProps {
  activeTab: TabName;
  onChange: (tab: TabName) => void;
}

const tabs: {
  id: TabName;
  label: string;
  icon: string;
}[] = [
  { id: "inicio", label: "Início", icon: "⌂" },
  { id: "transacoes", label: "Transações", icon: "⇄" },
  { id: "metas", label: "Metas", icon: "◎" },
  { id: "perfil", label: "Perfil", icon: "♙" },
];

export function BottomNav({
  activeTab,
  onChange,
}: BottomNavProps) {
  return (
    <View className="flex-row border-t border-border bg-white px-2 pb-2 pt-3">
      {tabs.map((tab) => {
        const active = activeTab === tab.id;

        return (
          <Pressable
            key={tab.id}
            onPress={() => onChange(tab.id)}
            className="flex-1 items-center gap-1"
          >
            <Text
              className={`text-2xl ${
                active ? "text-primary" : "text-muted"
              }`}
            >
              {tab.icon}
            </Text>

            <Text
              className={`text-xs ${
                active
                  ? "font-bold text-primary"
                  : "text-muted"
              }`}
            >
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
