
import * as Notifications from "expo-notifications";
import { useEffect } from "react";
import { View, ActivityIndicator, Platform  } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { SplashIntro } from "./components/SplashIntro";

import Login from "./pages/login";
import Cadastro from "./pages/cadastro";
import Demo from "./pages/demo";

import Inicio from "./pages/inicio";
import Perfil from "./pages/perfil";
import Transacoes from "./pages/transactions";
import PlanejeAqui from "./pages/planejeaqui";

import { PrivateLayout } from "./layouts/PrivateLayout";

const Stack = createNativeStackNavigator();

Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldShowBanner: true,
        shouldShowList: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
    }),
});

function InicioScreen() {
    return (
        <PrivateLayout title="inicio">
            <Inicio />
        </PrivateLayout>
    );
}

function TransacoesScreen() {
    return (
        <PrivateLayout title="transacoes">
            <Transacoes />
        </PrivateLayout>
    );
}

function PlanejeAquiScreen() {
    return (
        <PrivateLayout title="planejeaqui">
            <PlanejeAqui />
        </PrivateLayout>
    );
}

function PerfilScreen() {
    return (
        <PrivateLayout hideHeader>
            <Perfil />
        </PrivateLayout>
    );
}

function AppNavigator() {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <View className="flex-1 items-center justify-center bg-background">
                <ActivityIndicator size="large" color="#068E64" />
            </View>
        );
    }

    return (
        <NavigationContainer>
            <Stack.Navigator 
            screenOptions={{
                headerShown: false,
                animation: "slide_from_right",
                animationDuration: 600,
            }}>
                {!user ? (
                    <>
                        <Stack.Screen name="Login" component={Login} />
                        <Stack.Screen name="Cadastro" component={Cadastro} />
                        <Stack.Screen name="Demo" component={Demo} />
                    </>
                ) : (
                    <>
                        <Stack.Screen name="PlanejAI - Inicio" component={InicioScreen} />
                        <Stack.Screen name="PlanejAI - Transacoes" component={TransacoesScreen} />
                        <Stack.Screen name="PlanejAI - Planeje Aqui" component={PlanejeAquiScreen} />
                        <Stack.Screen name="PlanejAI - Perfil" component={PerfilScreen} />
                    </>
                )}
            </Stack.Navigator>
        </NavigationContainer>
    );
}

function AppContent() {

    const { loading } = useAuth();

    useEffect(() => {
        if (Platform.OS === "web") {
            return;
        }

        async function configurarNotificacao() {
            try {
                await Notifications.setNotificationChannelAsync("lembretes", {
                    name: "Lembretes PlanejAI",
                    importance: Notifications.AndroidImportance.MAX,
                    sound: "default",
                });

                const { status: existingStatus } =
                    await Notifications.getPermissionsAsync();

                let finalStatus = existingStatus;

                if (existingStatus !== "granted") {
                    const { status } =
                        await Notifications.requestPermissionsAsync();
                    finalStatus = status;
                }

                if (finalStatus !== "granted") return;

                const notificacoes =
                    await Notifications.getAllScheduledNotificationsAsync();

                for (const notificacao of notificacoes) {
                    if (notificacao.content.title === "PlanejAI 💙") {
                        await Notifications.cancelScheduledNotificationAsync(
                            notificacao.identifier
                        );
                    }
                }

                const data = new Date();
                data.setHours(23, 15, 0, 0);

                if (data <= new Date()) {
                    data.setDate(data.getDate() + 1);
                }

                await Notifications.scheduleNotificationAsync({
                    content: {
                        title: "PlanejAI 💙",
                        body: "Está na hora de conferir sua organização financeira!",
                        sound: "default",
                    },
                    trigger: {
                        type: Notifications.SchedulableTriggerInputTypes.DATE,
                        date: data,
                        channelId: "lembretes",
                    },
                });
            } catch (error) {
                console.error("Erro ao configurar notificações:", error);
            }
        }

        configurarNotificacao();
    }, []);

    return (
        <SplashIntro isReady={!loading}>
            <AppNavigator />
        </SplashIntro>
    );
}

export default function App() {
    return (
        <SafeAreaProvider>
            <AuthProvider>
                <AppContent />
            </AuthProvider>
        </SafeAreaProvider>
    );
}
