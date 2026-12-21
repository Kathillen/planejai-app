
import { useEffect, useState, type ReactNode } from "react";
import { Text } from "react-native";
import { useRoute } from "@react-navigation/native";

import { LayoutDefault } from "./LayoutDefault";
import { Header } from "./Header";
import { NavigationBar } from "./NavigationBar";

import { useAuth } from "../contexts/AuthContext";
import { getUserInfos } from "../pages/inicio/service";

interface PrivateLayoutProps {
    children: ReactNode;
    title?: "inicio" | "transacoes" | "planejeaqui";
    hideHeader?: boolean;
}

export function PrivateLayout({
    children,
    title,
    hideHeader = false,
}: PrivateLayoutProps) {
    const route = useRoute();

    const { user, token, loading, isDemo } = useAuth();

    const [userName, setUserName] = useState("");

    useEffect(() => {
        async function fetchUserInfos() {
            if (isDemo) {
                setUserName(user?.nome?.split(" ")[0] || "Demonstração");
                return;
            }

            if (!user?.id || !token) {
                setUserName("");
                return;
            }

            try {
                const response = await getUserInfos(user.id, token);

                setUserName(
                    response.data?.name?.split(" ")[0] || ""
                );
            } catch (error) {
                console.error("Erro ao buscar informações:", error);
            }
        }

        if (!loading) {
            fetchUserInfos();
        }
    }, [user?.id, user?.nome, token, loading, isDemo]);

    const pageInfo: Record<
        string,
        { title: string; subtitle?: string }
    > = {
        inicio: {
            title: `Bem-vindo(a), ${userName}!\nSuas finanças estão\nseguras comigo.`,
        },

        transacoes: {
            title: "Transações aqui",
            subtitle:
                "Acompanhe seu consumo e receba dicas do Zup para melhorar sua organização.",
        },

        planejeaqui: {
            title: "Planeje Aqui",
            subtitle:
                "Acompanhe seu progresso e receba dicas do ZUP para o próximo passo.",
        },
    };

    const currentPage = title ? pageInfo[title] : undefined;

    const headerTitle =
        title === "inicio" ? (
            <Text className="text-[26px] font-semibold text-heading">
                {currentPage?.title}
            </Text>
        ) : (
            currentPage?.title || ""
        );

    return (
        <LayoutDefault
            header={
                !hideHeader && currentPage ? (
                    <Header
                        title={headerTitle}
                        subtitle={currentPage.subtitle}
                    />
                ) : null
            }
            navigation={
                route.name !== "Perfil" ? <NavigationBar /> : null
            }
        >
            {children}
        </LayoutDefault>
    );
}
