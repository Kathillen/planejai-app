
import { useState, useEffect } from "react";

import {
    View,
    Text,
    Pressable,
    ScrollView,
} from "react-native";

import { useNavigation } from "@react-navigation/native";

import {
    ArrowLeft,
    UserRound,
    LockKeyhole,
    Wallet,
    Bell,
    Palette,
    EyeOff,
    CircleHelp,
    MessageSquare,
    ChevronRight,
    CircleUserRound,
} from "lucide-react-native";

import { getUserInfos } from "../inicio/service";
import { useAuth } from "../../contexts/AuthContext";

// Título das seções
function SectionTitle({ children }: { children: string }) {
    return (
        <Text className="text-[11px] text-gray-500 ml-4 mb-2 mt-5">
            {children}
        </Text>
    );
}

// Item de menu
function MenuItem({
    icon: Icon,
    title,
    onPress,
}: {
    icon: React.ComponentType<any>;
    title: string;
    onPress?: () => void;
}) {
    return (
        <Pressable
            onPress={onPress}
            className="
                w-full min-h-[44px]
                bg-white
                rounded-[10px]
                shadow-md
                border border-gray-100
                flex-row items-center
                px-4
                gap-5
            "
        >
            <Icon
                size={15}
                color="#171D2B"
                strokeWidth={1.7}
            />

            <View className="flex-1">
                <Text className="text-[13px] font-semibold text-black">
                    {title}
                </Text>

                <Text className="text-[8px] text-gray-500">
                    (Em desenvolvimento)
                </Text>
            </View>

            <ChevronRight
                size={16}
                color="#171D2B"
            />
        </Pressable>
    );
}

// Item com switch
function ToggleItem({
    icon: Icon,
    title,
    checked,
    onChange,
}: {
    icon: React.ComponentType<any>;
    title: string;
    checked: boolean;
    onChange: (value: boolean) => void;
}) {
    return (
        <View className="
            w-full min-h-[44px]
            bg-white
            rounded-[10px]
            shadow-md
            border border-gray-100
            flex-row items-center
            px-4
            gap-5
            mb-2
        ">
            <Icon
                size={15}
                color="#171D2B"
                strokeWidth={1.7}
            />

            <View className="flex-1">
                <Text className="text-[13px] font-semibold text-black">
                    {title}
                </Text>

                <Text className="text-[8px] text-gray-500">
                    (Em desenvolvimento)
                </Text>
            </View>

            <Pressable
                onPress={() => onChange(!checked)}
                accessibilityRole="switch"
                accessibilityState={{ checked }}
                className={`
                    w-[33px] h-[18px]
                    rounded-full
                    flex-row items-center
                    px-[2px]
                    ${checked ? "bg-[#001039]" : "bg-[#D9D9D9]"}
                `}
            >
                <View
                    className={`
                        w-[14px] h-[14px]
                        rounded-full
                        bg-white
                        shadow-sm
                        ${checked ? "ml-[15px]" : "ml-0"}
                    `}
                />
            </Pressable>
        </View>
    );
}

export default function Perfil() {

    const navigation = useNavigation<any>();
    const { logout, user, token, loading, isDemo } = useAuth();

    const [userName, setUserName] = useState("");

    const [notificacoes, setNotificacoes] = useState(true);
    const [tema, setTema] = useState(false);
    const [ocultarValores, setOcultarValores] = useState(false);

    useEffect(() => {
        let isMounted = true;

        async function fetchUserInfos() {

            if (isDemo) {
                setUserName(user?.nome || "Usuário Demonstração");
                return;
            }

            if (!user?.id || !token) {
                setUserName("");
                return;
            }

            try {
                const response = await getUserInfos(user.id, token);

                if (isMounted) {
                    setUserName(response.data?.name || "");
                }
            } catch (error) {
                console.error("Erro ao buscar informações:", error);
            }
        }

        if (!loading) {
            fetchUserInfos();
        }

        return () => {
            isMounted = false;
        };
    }, [user?.id, token, loading]);

    return (
        <ScrollView
            className="flex-1 bg-[#F8F9FB]"
            contentContainerClassName="px-5 pt-5 pb-36"
            showsVerticalScrollIndicator={false}
        >
            {/* Voltar */}
            <Pressable
                onPress={() => navigation.replace("Inicio")}
                className="mb-5"
                hitSlop={10}
            >
                <ArrowLeft
                    size={21}
                    color="#171D2B"
                />
            </Pressable>

            {/* Perfil */}
            <View className="flex-col items-center mb-6">
                <View className="
                    w-[76px] h-[76px]
                    rounded-full
                    bg-[#001039]
                    items-center justify-center
                    border-[5px] border-[#E8EAF0]
                ">
                    <CircleUserRound
                        size={65}
                        color="#F8F9FB"
                        strokeWidth={1.5}
                    />
                </View>

                <Text className="
                    text-[23px]
                    font-bold
                    text-[#171D2B]
                    mt-1
                ">
                    {userName || user?.nome || "Carregando..."}
                </Text>
            </View>

            {/* Minha conta */}
            <SectionTitle>Minha conta</SectionTitle>

            <MenuItem
                icon={UserRound}
                title="Dados Pessoais"
            />

            {/* Segurança */}
            <View className="mt-6 gap-4">
                <SectionTitle>Segurança e Privacidade</SectionTitle>

                <MenuItem
                    icon={LockKeyhole}
                    title="Bloqueio do App"
                />

                <MenuItem
                    icon={Wallet}
                    title="Open Finance"
                />
            </View>

            {/* Preferências */}
            <View className="mt-6 gap-4">
                <SectionTitle>Preferências do Aplicativo</SectionTitle>

                <ToggleItem
                    icon={Bell}
                    title="Notificações"
                    checked={notificacoes}
                    onChange={setNotificacoes}
                />

                <ToggleItem
                    icon={Palette}
                    title="Tema"
                    checked={tema}
                    onChange={setTema}
                />

                <ToggleItem
                    icon={EyeOff}
                    title="Ocultar Valores por Padrão"
                    checked={ocultarValores}
                    onChange={setOcultarValores}
                />
            </View>

            {/* Ajuda */}
            <View className="mt-6 gap-4">
                <SectionTitle>Ajuda e Suporte</SectionTitle>

                <MenuItem
                    icon={CircleHelp}
                    title="Central de Ajuda (FAQ)"
                />

                <MenuItem
                    icon={MessageSquare}
                    title="Fale Conosco"
                />
            </View>

            {/* Rodapé */}
            <View className="mt-8">
                <Pressable>
                    <Text className="
                        text-[13px]
                        font-semibold
                        text-[#001039]
                        underline
                    ">
                        Termos de Uso e Política de Privacidade
                    </Text>
                </Pressable>

                <Text className="text-[10px] text-gray-500 mt-1">
                    v1.0.3
                </Text>

                <Pressable
                    onPress={logout}
                    className="mt-5 self-start"
                >
                    <Text className="text-xs text-red-500 underline">
                        Sair da conta
                    </Text>
                </Pressable>
            </View>
        </ScrollView>
    );
}
