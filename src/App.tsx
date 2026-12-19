
import * as Notifications from 'expo-notifications';
import { useEffect } from 'react';
import { useState } from "react";
import {
  SafeAreaProvider,
  SafeAreaView,
} from "react-native-safe-area-context";

import HomeScreen from "./screens/Home";
import TransactionsScreen from "./screens/Transactions";
import GoalsScreen from "./screens/Goals";
import ProfileScreen from "./screens/Profile";

import { BottomNav, TabName } from "./components/BottomNav";
import { SplashIntro } from "./components/SplashIntro";

// Fora do componente App
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function App() {
  const [activeTab, setActiveTab] = useState<TabName>("inicio");

  function renderScreen() {
    switch (activeTab) {
      case "inicio":
        return <HomeScreen />;

      case "transacoes":
        return <TransactionsScreen />;

      case "metas":
        return <GoalsScreen />;

      case "perfil":
        return <ProfileScreen />;

      default:
        return <HomeScreen />;
    }
  }

    useEffect(() => {
  async function configurarNotificacao() {
    // Cria o canal de notificações no Android
    await Notifications.setNotificationChannelAsync('lembretes', {
      name: 'Lembretes PlanejAI',
      importance: Notifications.AndroidImportance.MAX,
      sound: 'default',
    });

    // Solicita permissão
    const { status: existingStatus } =
      await Notifications.getPermissionsAsync();

    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== 'granted') {
      console.log('Permissão de notificação não concedida');
      return;
    }

    // Horário do teste
    const data = new Date();
    data.setHours(23, 15, 0, 0);

    // Se já passou das 22:05, agenda para amanhã
    if (data <= new Date()) {
      data.setDate(data.getDate() + 1);
    }

    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'PlanejAI 💙',
        body: 'Está na hora de conferir sua organização financeira!',
        sound: 'default',
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: data,
        channelId: 'lembretes',
      },
    });

    console.log('Notificação agendada para:', data);
  }

  configurarNotificacao();
}, []);

  return (
    <SafeAreaProvider>
      <SplashIntro>
        <SafeAreaView
          className="flex-1 bg-background"
          edges={["top", "left", "right"]}
        >
          {renderScreen()}

          <BottomNav
            activeTab={activeTab}
            onChange={setActiveTab}
          />
        </SafeAreaView>
      </SplashIntro>
    </SafeAreaProvider>
  );
}
