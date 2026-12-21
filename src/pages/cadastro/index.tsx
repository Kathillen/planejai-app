
import { useState } from "react";
import {
    View,
    Text,
    Image,
    Pressable,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
} from "react-native";

import { useRouter } from "expo-router";
import { useForm, Controller } from "react-hook-form";
import axios from "axios";

import ZupLendo from "../../components/zup/zupLendo.png";
import ZupOlhoAberto from "../../components/zup/Zup-olhoAberto.png";
import ZupOlhoFechado from "../../components/zup/Zup-olhoFechado.png";

import { Input } from "../../components/input/Input";
import { Button } from "../../components/button/Button";
import { ArrowLeftIcon } from "../../components/icons/ArrowLeftIcon";
import { LoadingModal } from "../../components/modal/loadingModal/LoadingZup";

import { createAccount } from "./service";
import { useAuth } from "../../contexts/AuthContext";

type LoadingStatus = "loading" | "success" | "error";

interface CadastroForm {
    nome: string;
    email: string;
    password: string;
}

export default function Cadastro() {
    const router = useRouter();

    const { authenticate } = useAuth();

    const [showPassWord, setShowPassword] = useState(false);

    const [status, setStatus] = useState<LoadingStatus>("loading");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [userName, setUserName] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    const {
        control,
        handleSubmit,
        formState: { isValid, errors },
    } = useForm<CadastroForm>({
        mode: "onChange",
        defaultValues: {
            nome: "",
            email: "",
            password: "",
        },
    });

    const onSubmitCreateAccount = async (data: CadastroForm) => {
        const payload = {
            email: data.email,
            name: data.nome,
            password: data.password,
        };

        setIsModalOpen(true);
        setIsSubmitting(true);
        setStatus("loading");
        setErrorMessage("");

        try {
            const response = await createAccount(payload);

            if (response.success) {
                await authenticate(
                    response.token,
                    response.user
                );

                setUserName(response.user.nome);
                setStatus("success");
            } else {
                setErrorMessage(
                    response.message ||
                    "Não foi possível realizar o cadastro."
                );

                setStatus("error");
            }
        } catch (error) {
            if (axios.isAxiosError(error)) {
                const mensagem = error.response?.data?.message;

                setErrorMessage(
                    mensagem || "Erro ao realizar cadastro!"
                );

                console.error("Status HTTP:", error.response?.status);
                console.error("Erro da API:", error.response?.data);
            } else {
                setErrorMessage(
                    "Ocorreu um erro inesperado ao realizar o cadastro!"
                );

                console.error(error);
            }

            setStatus("error");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <>
            <KeyboardAvoidingView
                className="flex-1 bg-[#d5d6d6d9]"
                behavior={Platform.OS === "ios" ? "padding" : undefined}
            >
                <View className="flex-1 justify-end">

                    {/* Container principal */}
                    <View className="
                        relative
                        h-[82%]
                        w-full
                        rounded-t-[40px]
                        bg-background
                    ">

                        {/* ZUP */}
                        <Image
                            source={ZupLendo}
                            resizeMode="contain"
                            className="
                                absolute
                                -top-[100px]
                                self-center
                                z-10
                                
                            "
                            style={{
                                width: 140,
                                height: 140
                            }}
                        />

                        <ScrollView
                            showsVerticalScrollIndicator={false}
                            keyboardShouldPersistTaps="handled"
                            contentContainerClassName="items-center pb-10"
                        >
                            <View className="w-full items-center gap-6 pt-[30px]">

                                {/* Título e voltar */}
                                <View className="w-full flex-row items-center justify-center">

                                    <Pressable
                                        onPress={() => router.replace("/login")}
                                        className="absolute left-6"
                                    >
                                        <ArrowLeftIcon size={24} />
                                    </Pressable>

                                    <Text className="
                                        text-[24px]
                                        font-semibold
                                        text-center
                                        text-heading
                                    ">
                                        Cadastre-se
                                    </Text>

                                </View>

                                {/* Formulário */}
                                <View className="w-[76%] gap-4">

                                    {/* Nome */}
                                    <View className="gap-1">
                                        <Controller
                                            control={control}
                                            name="nome"
                                            rules={{
                                                required: "O nome é obrigatório",
                                                minLength: {
                                                    value: 3,
                                                    message: "Informe um nome válido",
                                                },
                                            }}
                                            render={({ field: { onChange, value } }) => (
                                                <Input
                                                    title="Informe seu nome completo"
                                                    placeholder="Digite seu nome"
                                                    value={value}
                                                    onChangeText={onChange}
                                                />
                                            )}
                                        />

                                        {errors.nome && (
                                            <Text className="text-red-500 text-xs mt-1">
                                                {errors.nome.message}
                                            </Text>
                                        )}
                                    </View>

                                    {/* E-mail */}
                                    <View className="gap-1">
                                        <Controller
                                            control={control}
                                            name="email"
                                            rules={{
                                                required: "O e-mail é obrigatório",
                                                pattern: {
                                                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                                    message: "Informe um e-mail válido",
                                                },
                                            }}
                                            render={({ field: { onChange, value } }) => (
                                                <Input
                                                    title="Informe seu E-mail"
                                                    placeholder="Digite seu E-mail"
                                                    value={value}
                                                    onChangeText={onChange}
                                                    keyboardType="email-address"
                                                    autoCapitalize="none"
                                                />
                                            )}
                                        />

                                        {errors.email && (
                                            <Text className="text-red-500 text-xs mt-1">
                                                {errors.email.message}
                                            </Text>
                                        )}
                                    </View>

                                    {/* Senha */}
                                    <View className="gap-1">
                                        <Controller
                                            control={control}
                                            name="password"
                                            rules={{
                                                required: "A senha é obrigatória",
                                                minLength: {
                                                    value: 8,
                                                    message: "A senha deve ter 8 caracteres",
                                                },
                                            }}
                                            render={({ field: { onChange, value } }) => (
                                                <Input
                                                    title="Crie uma senha"
                                                    placeholder="Digite aqui"
                                                    value={value}
                                                    onChangeText={onChange}
                                                    secureTextEntry={!showPassWord}
                                                    icon={
                                                        <Pressable
                                                            onPress={() =>
                                                                setShowPassword(!showPassWord)
                                                            }
                                                        >
                                                            <Image
                                                                source={
                                                                    showPassWord
                                                                        ? ZupOlhoFechado
                                                                        : ZupOlhoAberto
                                                                }
                                                                resizeMode="contain"
                                                                style={{
                                                                    width: 30,
                                                                    height: 30
                                                                }}
                                                            />
                                                        </Pressable>
                                                    }
                                                />
                                            )}
                                        />

                                        {errors.password && (
                                            <Text className="text-red-500 text-xs mt-1">
                                                {errors.password.message}
                                            </Text>
                                        )}
                                    </View>

                                    {/* Informação */}
                                    <Text className="
                                        text-[12px]
                                        font-medium
                                        text-gray-400
                                    ">
                                        Após o cadastro, as demais informações poderão ser modificadas nas configurações do perfil.
                                    </Text>

                                    {/* Botão */}
                                    <View className="mt-8">
                                        <Button
                                            variant="primary"
                                            size="lg"
                                            disabled={!isValid || isSubmitting}
                                            className="w-full"
                                            onPress={() => handleSubmit(onSubmitCreateAccount)()}
                                        >
                                            {isSubmitting
                                                ? "Cadastrando..."
                                                : "Continue"}
                                        </Button>
                                    </View>

                                </View>
                            </View>
                        </ScrollView>
                    </View>
                </View>
            </KeyboardAvoidingView>

            {/* Modal de carregamento */}
            <LoadingModal
                isOpen={isModalOpen}
                status={status}
                name={userName.split(" ")[0]}
                message={
                    status === "success"
                        ? "Estamos criando sua conta..."
                        : ""
                }
                errorMessage={errorMessage}
                onClose={() => {
                    setIsModalOpen(false);

                    if (status === "success") {
                        router.replace("/inicio");
                    }
                }}
            />
        </>
    );
}
