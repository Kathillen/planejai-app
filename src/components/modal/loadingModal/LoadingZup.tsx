import { View, Text, Image, Pressable, Modal } from "react-native";
import { CloseIcon } from "../../icons/CloseIcon";

import SuccesLoad from "./zupLoadSucces.gif";
import LoadGifError from "./zupLoadError.gif";
import zupLoading from "./zupLoading.gif";

type LoadingStatus = "loading" | "success" | "error";

interface LoadingModalProps {
    isOpen: boolean;
    status: LoadingStatus;
    message?: string;
    name?: string;
    errorMessage?: string;
    onClose: () => void;
}

export function LoadingModal({
    isOpen,
    status,
    name,
    message,
    errorMessage,
    onClose,
}: LoadingModalProps) {
    const isLoading = status === "loading";
    const isSuccess = status === "success";

    const gif = isLoading ? zupLoading : isSuccess ? SuccesLoad : LoadGifError;

    const title = isLoading
        ? "Estamos preparando tudo!"
        : isSuccess
            ? `Tudo certo! Bem-vindo(a), ${name || "de volta"}!`
            : "Ops! Não foi possível continuar.";

    const description = isLoading
        ? message || "Estamos verificando suas informações..."
        : isSuccess
            ? message || "Seu acesso foi realizado com sucesso!"
            : errorMessage || "Verifique seus dados e tente novamente.";

    return (
        <Modal visible={isOpen} transparent animationType="fade" statusBarTranslucent onRequestClose={onClose}>
            <View className="flex-1 items-center justify-center bg-black/45 px-5">

                <View className="relative w-[90%] max-w-[380px] items-center gap-4 rounded-2xl bg-white px-7 py-8 shadow-xl">

                    {/* Botão de fechar */}
                    <Pressable
                        testID="modal-close"
                        onPress={onClose}
                        className="absolute right-4 top-4 z-10"
                        accessibilityRole="button"
                        accessibilityLabel="Fechar carregamento"
                        hitSlop={10}
                    >
                        <CloseIcon size={24} />
                    </Pressable>

                    {/* GIF do ZUP */}
                    <Image
                        testID="modal-animation"
                        source={gif}
                        resizeMode="contain"
                        style={{
                            height: "200px",
                            width: "200px"
                        }}
                        accessible
                        accessibilityLabel={isLoading ? "ZUP realizando o carregamento" : isSuccess ? "ZUP comemorando o sucesso" : "ZUP indicando um erro"}
                    />

                    {/* Título */}
                    <Text testID="modal-title" className="text-center text-xl font-semibold text-gray-800">
                        {title}
                    </Text>

                    {/* Mensagem */}
                    <Text testID="modal-message" className="text-center text-sm text-gray-500">
                        {description}
                    </Text>

                    {/* Barra de progresso */}
                    <View
                        testID="modal-progress"
                        className="h-2 w-[80%] overflow-hidden rounded-full bg-gray-200"
                        accessibilityRole="progressbar"
                        accessibilityValue={{
                            text: isLoading ? "Processando" : isSuccess ? "Processamento concluído" : "Processamento com erro",
                        }}
                    >
                        <View className={`h-full rounded-full ${isLoading ? "w-2/5 bg-primary" : isSuccess ? "w-full bg-primary" : "w-full bg-red-500"}`} />
                    </View>

                    {/* Rodapé */}
                    <Text testID="modal-footer" className="text-xs text-gray-400">
                        {isLoading
                            ? "Isso pode levar alguns segundos..."
                            : isSuccess
                                ? "Processamento finalizado!"
                                : "Tente novamente."}
                    </Text>

                </View>
            </View>
        </Modal>
    );
}