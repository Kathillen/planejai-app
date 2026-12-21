
import { useState } from "react";

import {
    View,
    Text,
    Pressable,
    ScrollView,
    Modal,
} from "react-native";

import {
    Plus,
    Trophy,
    X,
    ThumbsUp,
    ThumbsDown,
} from "lucide-react-native";

import type { Meta } from "../../components/graphics/types/Meta";
import { ListaMetas } from "../../components/graphics/ListaMetas";

export default function PlanejeAqui() {

    // Dados temporários para visualizar a tela.
    const [metas] = useState<Meta[]>([
        {
            id: 1,
            nome: "Samsung",
            valor_objetivo: 2500,
            valor_atual: 2400,
            status: "ativa",
        },
        {
            id: 2,
            nome: "Moto",
            valor_objetivo: 15000,
            valor_atual: 3150,
            status: "ativa",
        },
        {
            id: 3,
            nome: "Presente de Natal",
            valor_objetivo: 500,
            valor_atual: 420,
            status: "ativa",
        },
    ]);

    const [metaSelecionada, setMetaSelecionada] =
        useState<Meta | null>(null);

    const [avaliacao, setAvaliacao] =
        useState<"positiva" | "negativa" | null>(null);

    const metasConcluidas = metas.filter(
        (meta) => meta.status === "concluida"
    ).length;

    const totalMetas = metas.length;

    const percentual = metaSelecionada
        ? Math.min(
            (metaSelecionada.valor_atual /
                metaSelecionada.valor_objetivo) * 100,
            100
        )
        : 0;

    function fecharModal() {
        setMetaSelecionada(null);
        setAvaliacao(null);
    }

    return (
        <View className="flex-1 bg-[#F9FAFB]">

            <ScrollView
                className="flex-1"
                contentContainerClassName="px-5 pt-7 pb-36"
                showsVerticalScrollIndicator={false}
            >

                {/* Resumo das metas */}
                <View className="flex-row items-center gap-3 mb-7">

                    <View className="
                        w-11 h-11
                        rounded-full
                        border-[4px]
                        border-[#5EAC03]
                        items-center justify-center
                    ">
                        <Trophy
                            size={20}
                            color="#001039"
                        />
                    </View>

                    <View>
                        <Text className="text-[15px] font-medium text-[#171D2B]">
                            Metas de Outubro
                        </Text>

                        <Text className="text-[12px] text-gray-500">
                            {metasConcluidas}/{totalMetas} sonhos completos
                        </Text>
                    </View>

                </View>

                {/* Lista de metas */}
                <View className="mt-2">
                    <ListaMetas
                        metas={metas}
                        onSelectMeta={(meta) => {
                            setAvaliacao(null);
                            setMetaSelecionada(meta);
                        }}
                    />
                </View>

            </ScrollView>

            {/* Botão adicionar meta */}
            <Pressable
                onPress={() => {
                    console.log("Adicionar nova meta");
                }}
                className="
                    absolute
                    bottom-[105px]
                    right-5
                    w-14 h-14
                    rounded-full
                    bg-white
                    shadow-md
                    items-center justify-center
                    z-40
                "
            >
                <Plus
                    size={32}
                    color="#171D2B"
                />
            </Pressable>

            {/* Modal de análise do ZUP */}
            <Modal
                visible={!!metaSelecionada}
                transparent
                animationType="slide"
                statusBarTranslucent
                onRequestClose={fecharModal}
            >
                <View className="flex-1 bg-black/50 justify-end">

                    <Pressable
                        className="flex-1"
                        onPress={fecharModal}
                    />

                    <View className="
                        bg-[#F9FAFB]
                        rounded-t-[28px]
                        h-[78%]
                        w-full
                        px-6
                        justify-center
                    ">

                        <ScrollView
                            showsVerticalScrollIndicator={false}
                            contentContainerClassName="py-8"
                        >

                            {/* Cabeçalho */}
                            <View className="flex-row justify-between items-center mb-3">

                                <Text className="text-[25px] font-bold text-[#171D2B]">
                                    ZUP Análise
                                </Text>

                                <Pressable
                                    onPress={fecharModal}
                                    hitSlop={10}
                                >
                                    <X
                                        size={22}
                                        color="#171D2B"
                                    />
                                </Pressable>

                            </View>

                            <Text className="text-[20px] font-semibold text-[#374151] mb-5">
                                {metaSelecionada?.nome}
                            </Text>

                            {/* Progresso da meta */}
                            <View className="
                                bg-white
                                rounded-xl
                                p-5
                                shadow-md
                                border border-gray-100
                                mb-5
                            ">

                                <Text className="font-semibold text-[16px] text-black mb-4">
                                    Quanto tenho guardado?
                                </Text>

                                <View className="flex-row items-center flex-wrap gap-2 mb-4">

                                    <Text className="text-[20px] font-bold text-[#374151]">
                                        {metaSelecionada?.valor_atual.toLocaleString(
                                            "pt-BR",
                                            {
                                                style: "currency",
                                                currency: "BRL",
                                            }
                                        )}
                                    </Text>

                                    <Text className="text-[15px] text-black">
                                        de {metaSelecionada?.valor_objetivo.toLocaleString(
                                            "pt-BR",
                                            {
                                                style: "currency",
                                                currency: "BRL",
                                            }
                                        )}
                                    </Text>

                                </View>

                                {/* Barra de progresso */}
                                <View className="
                                    w-full
                                    h-6
                                    rounded-full
                                    bg-[#F0F0F5]
                                    overflow-hidden
                                ">
                                    <View
                                        className="
                                            h-full
                                            bg-[#001039]
                                            rounded-full
                                        "
                                        style={{
                                            width: `${percentual}%`,
                                        }}
                                    />
                                </View>

                                <Text className="text-[13px] text-[#001039] mt-5 mb-3">
                                    Seus hábitos financeiros melhoraram.
                                </Text>

                                <View className="
                                    bg-[#5EAC03]
                                    self-start
                                    px-3 py-1
                                    rounded
                                ">
                                    <Text className="text-white text-[12px] font-medium">
                                        Desempenho Alto
                                    </Text>
                                </View>

                            </View>

                            {/* Dica do ZUP */}
                            <View className="
                                bg-white
                                rounded-xl
                                p-5
                                shadow-md
                                border border-gray-100
                                mb-5
                            ">

                                <Text className="
                                    text-[14px]
                                    font-semibold
                                    text-black
                                    leading-6
                                ">
                                    Identificamos um aumento de{" "}
                                    <Text className="font-bold">
                                        15% nos seus gastos com delivery
                                    </Text>
                                    {" "}nesta semana. Reduzir um pouco os pedidos pode
                                    ajudar a economizar e direcionar esse dinheiro
                                    para sua meta. Pequenas mudanças fazem a diferença! 💙
                                </Text>

                            </View>

                            {/* Avaliação da dica */}
                            <View className="
                                bg-white
                                rounded-xl
                                p-5
                                shadow-md
                                border border-gray-100
                                flex-row items-center
                                justify-between
                                gap-3
                            ">

                                <Text className="
                                    text-[13px]
                                    text-[#001039]
                                    leading-5
                                    flex-1
                                ">
                                    Essa dica do ZUP foi útil para você?
                                </Text>

                                <Pressable
                                    onPress={() => setAvaliacao("positiva")}
                                    className={`
                                        w-[46px] h-[46px]
                                        rounded-full
                                        items-center justify-center
                                        ${avaliacao === "positiva"
                                            ? "bg-[#D1FAE5]"
                                            : "bg-[#F1F1F6]"
                                        }
                                    `}
                                >
                                    <ThumbsUp
                                        size={20}
                                        color={avaliacao === "positiva" ? "#068E64" : "#001039"}
                                        strokeWidth={2.2}
                                    />
                                </Pressable>

                                <Pressable
                                    onPress={() => setAvaliacao("negativa")}
                                    className={`
                                        w-[46px] h-[46px]
                                        rounded-full
                                        items-center justify-center
                                        ${avaliacao === "negativa"
                                            ? "bg-[#FEE2E2]"
                                            : "bg-[#F1F1F6]"
                                        }
                                    `}
                                >
                                    <ThumbsDown
                                        size={20}
                                        color={avaliacao === "negativa" ? "#DC2626" : "#001039"}
                                        strokeWidth={2.2}
                                    />
                                </Pressable>

                            </View>

                        </ScrollView>

                    </View>

                </View>
            </Modal>

        </View>
    );
}
