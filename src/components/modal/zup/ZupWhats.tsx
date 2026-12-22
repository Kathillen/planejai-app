
import {
    View,
    Text,
    Image,
    Linking,
} from "react-native";

import { Button } from "../../button/Button";
import zupDeitado from "../../zup/zup-deitado.png";
import zupSentadoCelular from "../../zup/zup-sentado.png";

interface ZupModalProps {
    isLoading?: boolean;
}

export function ZupModal({ isLoading = false }: ZupModalProps) {

    const handleGoWhats = async () => {
        const url = "https://zup-money-chat.lovable.app";

        try {
            await Linking.openURL(url);
        } catch (error) {
            console.error("Erro ao abrir o chat do Zup:", error);
        }
    };

    return (
        <View className="relative flex flex-col h-[28vh] w-full shadow-lg border-gray-200 border-2 rounded-[40px] bg-[#E5E7EB]">

            {/* Imagem do Zup */}
            <Image
                source={isLoading ? zupSentadoCelular : zupDeitado}
                resizeMode="contain"
                className={`absolute ${isLoading ? "top-[-100px]" : "top-[-70px]"} right-0  `}
                style={{
                    width:"140px",
                    height:"140px",
                    zIndex: 10,
                }}
            />

            {/* Primeira seção */}
            <View className="relative flex flex-col left-[20px] top-[20px] gap-2">

                {isLoading ? (
                    <>
                        <View className="h-7 w-44 rounded-md bg-gray-300" />

                        <View className="flex flex-col gap-2">
                            <View className="h-4 w-56 rounded-md bg-gray-300" />
                            <View className="h-4 w-40 rounded-md bg-gray-300" />
                        </View>
                    </>
                ) : (
                    <>
                        <Text className="font-semibold text-[22px] text-gray-900">
                            Zup no WhatsApp
                        </Text>

                        <Text className="text-[16px] text-gray-700">
                            Suas finanças organizadas com uma{"\n"}
                            simples mensagem.
                        </Text>
                    </>
                )}
            </View>

            {/* Segunda seção */}
            <View className="absolute w-full left-8 bottom-4">

                {isLoading ? (
                    <View className="w-[82%] h-12 rounded-lg bg-gray-300" />
                ) : (
                    <Button
                        variant="primary"
                        size="lg"
                        className="w-[82%]"
                        onPress={handleGoWhats}
                    >
                        Conversar agora
                    </Button>
                )}

            </View>
        </View>
    );
}
