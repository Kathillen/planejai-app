
import { useState } from "react";
import {
    View,
    Text,
    Image,
    Pressable,
    KeyboardAvoidingView,
    ScrollView,
    Platform,
} from "react-native";

import { Controller, useForm } from "react-hook-form";
import { useNavigation } from "@react-navigation/native";
import axios from "axios";

import zupSentadoCelular from "../../components/zup/zup-sentado.png";
import logoGoogle from "../../../assets/logo_google.png";
import ZupOlhoAberto from "../../components/zup/Zup-olhoAberto.png";
import ZupOlhoFechado from "../../components/zup/Zup-olhoFechado.png";
import logoPlanejai from "../../../public/logo-PlanejAI.png"

import { Input } from "../../components/input/Input";
import { Button } from "../../components/button/Button";
import { useAuth } from "../../contexts/AuthContext";
import { LoadingModal } from "../../components/modal/loadingModal/LoadingZup";

interface LoginFormData {
    email: string;
    password: string;
}

interface UserInfos {
    name?: string;
}

type LoadingStatus = "loading" | "success" | "error";

export default function Login() {
    const navigation = useNavigation<any>();

    const {
        control,
        handleSubmit,
    } = useForm<LoginFormData>({
        defaultValues: {
            email: "",
            password: "",
        },
    });

    const [status, setStatus] = useState<LoadingStatus>("loading");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [data, setData] = useState<UserInfos | null>(null);
    const [errorMessage, setErrorMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showPassWord, setShowPassword] = useState(false);

    const { login } = useAuth();

    const onSubmitLogin = async (formData: LoginFormData) => {
        setIsModalOpen(true);
        setIsSubmitting(true);
        setStatus("loading");
        setErrorMessage("");

        const payload = {
            email: formData.email,
            password: formData.password,
        };

        try {
            const authData = await login(payload);

            setData({
                name: authData.user.nome,
            });

            setStatus("success");

        } catch (error) {
            console.error("Erro durante o login:", error);

            let message = "Ocorreu um erro inesperado no login.";

            if (axios.isAxiosError(error)) {
                message =
                    error.response?.data?.message ||
                    "Erro ao realizar login!";
            } else if (error instanceof Error) {
                message = error.message;
            }

            setErrorMessage(message);
            setStatus("error");

        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <>
            <KeyboardAvoidingView
                className="flex-1 bg-[#d5d6d6d9]"
                behavior={Platform.OS === "ios" ? "padding" : "height"}
            >
                <ScrollView
                    contentContainerStyle={{
                        flexGrow: 1,
                        justifyContent: "flex-end",
                    }}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >

                    {/* Painel de login */}
                    <View className="relative h-[96vh] bg-background w-full rounded-t-[40px] px-8 pt-12 top-16 pb-10">

                        {/* Mascote ZUP */}
                        <Image
                            source={zupSentadoCelular}
                            resizeMode="contain"
                            className="absolute -top-[78px] self-center"
                            style={{
                                width: 110,
                                height: 110,
                            }}
                        />

                        <View className="mt-1 items-center w-full gap-6">

                            {/* Título */}
                            <Text className="text-[28px] font-bold text-center text-[#111827]">
                                Entre ou Cadastre-se
                                {"\n"}
                                para acessar seu perfil
                            </Text>

                            <View className="w-full gap-4">

                                {/* Login com Google */}
                                <Pressable
                                    onPress={() => console.log("Testando botão de login")}
                                    className="flex-row w-full h-[46px] items-center justify-start gap-8 rounded-[8px] bg-[#E5E5EA] px-5 active:opacity-80"
                                >
                                    <Image
                                        source={logoGoogle}
                                        resizeMode="contain"
                                        style={{
                                            width: 30,
                                            height: 30,
                                        }}
                                    />

                                    <Text className="text-[14px] text-[#111827] font-medium">
                                        Continuar com Google
                                    </Text>
                                </Pressable>

                                {/* Separador */}
                                <View className="flex-row w-full items-center justify-center gap-3">

                                    <View className="flex-1 h-[1px] bg-gray-400" />

                                    <Text className="text-[12px] font-medium text-gray-400">
                                        ou
                                    </Text>

                                    <View className="flex-1 h-[1px] bg-gray-400" />

                                </View>

                                {/* Campos */}
                                <View className="w-full">

                                    {/* E-mail */}
                                    <Controller
                                        control={control}
                                        name="email"
                                        rules={{
                                            required: "Informe seu e-mail.",
                                            pattern: {
                                                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                                message: "Informe um e-mail válido.",
                                            },
                                        }}
                                        render={({ field: { onChange, onBlur, value } }) => (
                                            <Input
                                                title="E-mail"
                                                placeholder="Digite seu E-mail"
                                                value={value}
                                                onChangeText={onChange}
                                                onBlur={onBlur}
                                                keyboardType="email-address"
                                                autoCapitalize="none"
                                                autoCorrect={false}
                                            />
                                        )}
                                    />

                                    {/* Senha */}
                                    <View className="mt-5">
                                        <Controller
                                            control={control}
                                            name="password"
                                            rules={{
                                                required: "Informe sua senha.",
                                            }}
                                            render={({ field: { onChange, onBlur, value } }) => (
                                                <Input
                                                    title="Senha"
                                                    placeholder="Digite sua senha"
                                                    value={value}
                                                    onChangeText={onChange}
                                                    onBlur={onBlur}
                                                    secureTextEntry={!showPassWord}
                                                    autoCapitalize="none"
                                                    icon={
                                                        <Pressable
                                                            onPress={() =>
                                                                setShowPassword(!showPassWord)
                                                            }
                                                            hitSlop={10}
                                                        >
                                                            <Image
                                                                source={
                                                                    showPassWord
                                                                        ? ZupOlhoFechado
                                                                        : ZupOlhoAberto
                                                                }
                                                                resizeMode="contain"
                                                                style={{
                                                                    width: 36,
                                                                    height: 36,
                                                                }}
                                                            />
                                                        </Pressable>
                                                    }
                                                />
                                            )}
                                        />
                                    </View>

                                </View>

                                {/* Cadastro */}
                                <Pressable
                                    onPress={() => navigation.navigate("Cadastro")}
                                >
                                    <Text className="text-[#5EAC03] underline">
                                        Cadastre-se clicando aqui
                                    </Text>
                                </Pressable>

                                {/* Botão de login */}
                                <Button
                                    variant="primary"
                                    size="lg"
                                    className="w-full"
                                    onPress={() => handleSubmit(onSubmitLogin)()}
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? "Entrando..." : "Entrar"}
                                </Button>

                                <Image
                                        source={logoPlanejai}
                                        resizeMode="contain"
                                        className="w-full absolute -bottom-24 self-center"
                                        style={{
                                            width: 64,
                                            height: 64,
                                        }}
                                    />

                            </View>

                        </View>

                    </View>

                </ScrollView>
            </KeyboardAvoidingView>

            {/* Modal de carregamento */}
            <LoadingModal
                isOpen={isModalOpen}
                status={status}
                name={data?.name?.split(" ")[0]}
                message={
                    status === "loading"
                        ? "Estamos verificando suas credenciais..."
                        : ""
                }
                errorMessage={errorMessage}
                onClose={() => {
                    setIsModalOpen(false);
                }}
            />
        </>
    );
}
