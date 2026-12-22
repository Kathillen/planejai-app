
import { View, Text } from "react-native";

import { FoodIcon } from "../icons/FoodIcon";
import { HealthIcon } from "../icons/HealthIcon";
import { HouseIcon } from "../icons/HouseIcon";
import { LeisureIcon } from "../icons/LeisureIcon";
import { SignatureIcon } from "../icons/SignatureIcon";
import { TransportIcon } from "../icons/TransportIcon";

interface OverviewChartProps {
    currentBalance: number | string;
    entries?: number;
    outputs?: number;
    invoices?: number;
    month?: string;
    isLoading?: boolean;
}

export function OverviewChart({
    currentBalance,
    entries = 0,
    outputs = 0,
    month,
    invoices = 0,
    isLoading = false,
}: OverviewChartProps) {

    // Organiza os dados do gráfico.
    const chartData = [
        { title: "Entradas", value: entries },
        { title: "Saídas", value: outputs },
        { title: "Contas a Pagar", value: invoices },
    ];

    // Define a escala do gráfico.
    const maxValue = Math.max(
        100,
        ...chartData.map((item) => item.value)
    );

    const chartMax = Math.ceil(maxValue / 100) * 100;
    const middleValue = Math.round(chartMax / 2);

    // Formata o saldo em reais.
    const formattedBalance = Number(currentBalance ?? 0).toLocaleString(
        "pt-BR",
        {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }
    );

    // Skeleton do gráfico.
    const renderSkeleton = () => (
        <View className="w-full h-full flex-row items-end justify-around px-8">
            {[65, 90, 45].map((height, index) => (
                <View
                    key={index}
                    className="flex-1 h-full flex-col items-center justify-end gap-2"
                >
                    <View
                        className="w-[36px] bg-gray-200 rounded-t-[9px]"
                        style={{ height: `${height}%` }}
                    />

                    <View className="w-12 h-2 bg-gray-200 rounded-sm" />
                </View>
            ))}
        </View>
    );

    return (
        <View className="relative w-full min-h-[300px] rounded-[24px]">

            {/* Informações do saldo */}
            <View className="mb-5">

                <Text className="text-[16px]">
                    Saldo Atual
                </Text>

                {isLoading ? (
                    <View className="h-8 w-40 bg-gray-200 rounded-md mt-1" />
                ) : (
                    <Text className="text-[24px] font-bold">
                        R$ {formattedBalance}
                    </Text>
                )}

                {isLoading ? (
                    <View className="h-3 w-32 bg-gray-200 rounded-md mt-2" />
                ) : (
                    <Text className="text-[14px] text-gray-500">
                        Seus registros de {month}
                    </Text>
                )}

            </View>

            {/* Área do gráfico */}
            <View className="relative flex-row h-[180px] w-full mt-8">

                {isLoading ? (
                    renderSkeleton()
                ) : (
                    <>
                        {/* Eixo vertical */}
                        <View className="w-[45px] h-[150px] relative">

                            {[
                                { value: chartMax, position: 0 },
                                { value: middleValue, position: 50 },
                                { value: 0, position: 100 },
                            ].map((item) => (
                                <Text
                                    key={item.value}
                                    className="absolute left-2 text-[12px] text-gray-500"
                                    style={{
                                        top: `${item.position}%`,
                                        transform: [{ translateY: -7 }],
                                    }}
                                >
                                    {item.value}
                                </Text>
                            ))}

                        </View>

                        {/* Área das barras */}
                        <View className="flex-1 h-[150px] relative">

                            {/* Linhas de referência */}
                            <View className="absolute inset-0 justify-between">
                                <View className="w-full border-t border-gray-300" />
                                <View className="w-full border-t border-gray-300" />
                                <View className="w-full border-b-2 border-gray-900" />
                            </View>

                            {/* Barras */}
                            <View className="absolute inset-0 flex-row items-end justify-around px-1">

                                {chartData.map((item) => {
                                    const barHeight =
                                        (item.value / chartMax) * 100;

                                    return (
                                        <View
                                            key={item.title}
                                            className="relative flex-1 h-full items-center justify-end"
                                        >

                                            {item.value > 0 && (
                                                <Text
                                                    className="absolute w-[50px] font-medium text-[10px] text-[#000305]"
                                                    style={{
                                                        bottom: `${barHeight}%`,
                                                        zIndex: 10,
                                                        left: 68,
                                                        transform: [
                                                            { translateY: 12 },
                                                        ],
                                                    }}
                                                >
                                                    R$ {item.value}
                                                </Text>
                                            )}

                                            <View
                                                className="w-[36px] max-w-[75%] bg-[#000305] rounded-t-[9px]"
                                                style={{
                                                    height: `${Math.max(barHeight, item.value > 0 ? 3 : 0)}%`,
                                                }}
                                            />

                                        </View>
                                    );
                                })}

                            </View>

                            {/* Nomes das barras */}
                            <View className="absolute -bottom-7 left-0 w-full flex-row justify-around">
                                {chartData.map((item) => (
                                    <View
                                        key={item.title}
                                        className="flex-1 items-center"
                                    >
                                        <Text className="text-[10px] text-center">
                                            {item.title}
                                        </Text>
                                    </View>
                                ))}
                            </View>

                        </View>
                    </>
                )}

            </View>

            {/* Informação de atualização */}
            <View className="flex-row items-center mt-8">
                <Text className="text-blue-500 text-[18px]">
                    °
                </Text>

                <Text className="text-[#6B7280] text-[14px] flex-1">
                    Suas informações estão sendo atualizadas em tempo real.
                </Text>
            </View>

        </View>
    );
}

interface OverviewChartPerCategoryProps {
    allValues: number;
    transport?: number;
    food?: number;
    health?: number;
    leisure?: number;
    house?: number;
    signature?: number;
    month?: any;
    transactionCount?: number;
    isLoading?: boolean;
}

export function OverviewChartPerCategory({
    allValues,
    transport = 0,
    food = 0,
    month,
    health = 0,
    leisure = 0,
    house = 0,
    signature = 0,
    transactionCount = 0,
    isLoading = false,
}: OverviewChartPerCategoryProps) {

    const chartData = [
        {
            id: "food",
            title: "Comida",
            icon: FoodIcon,
            value: food,
        },
        {
            id: "leisure",
            title: "Lazer",
            icon: LeisureIcon,
            value: leisure,
        },
        {
            id: "transport",
            title: "Transporte",
            icon: TransportIcon,
            value: transport,
        },
        {
            id: "signature",
            title: "Assinaturas",
            icon: SignatureIcon,
            value: signature,
        },
        {
            id: "house",
            title: "Casa",
            icon: HouseIcon,
            value: house,
        },
        {
            id: "health",
            title: "Saúde",
            icon: HealthIcon,
            value: health,
        },
    ];

    // Define o valor máximo das barras.
    const maxValue = Math.max(
        100,
        ...chartData.map((item) => item.value)
    );

    const chartMax = Math.ceil(maxValue / 100) * 100;

    // Formata o total em reais.
    const formattedBalance = Number(allValues ?? 0).toLocaleString(
        "pt-BR",
        {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }
    );

    // Skeleton das categorias.
    const renderSkeleton = () => (
        <View className="flex-row h-full w-full">

            {/* Skeleton dos ícones */}
            <View className="w-[58px] flex-col justify-around shrink-0">
                {Array.from({ length: 6 }).map((_, index) => (
                    <View
                        key={index}
                        className="flex-col items-center justify-center h-[55px] gap-1"
                    >
                        <View className="w-6 h-2 bg-gray-200 rounded-sm" />
                        <View className="w-6 h-6 bg-gray-200 rounded-md" />
                    </View>
                ))}
            </View>

            {/* Skeleton das barras */}
            <View className="relative flex-1 h-full border-l border-gray-200 justify-around pl-3">
                {[75, 45, 90, 55, 65, 35].map((width, index) => (
                    <View
                        key={index}
                        className="w-full h-[32px] flex-row items-center"
                    >
                        <View
                            className="h-full bg-gray-200 rounded-r-[10px]"
                            style={{ width: `${width}%` }}
                        />
                    </View>
                ))}
            </View>

        </View>
    );

    return (
        <View className="w-full">

            {/* Cabeçalho */}
            <View className="flex-row justify-between items-center">

                <View className="relative left-2">

                    <Text className="text-[24px] font-bold text-[#111827]">
                        Saídas
                    </Text>

                    {isLoading ? (
                        <View className="h-3 w-36 bg-gray-200 rounded-md mt-2" />
                    ) : (
                        <Text className="text-[14px] text-gray-500 font-semibold">
                            {transactionCount} Transações em {month}
                        </Text>
                    )}

                </View>

                <View className="text-right relative right-2 items-end">

                    {isLoading ? (
                        <View className="h-8 w-32 bg-gray-200 rounded-md ml-auto" />
                    ) : (
                        <Text className="text-[26px] font-bold text-[#111827]">
                            R$ {formattedBalance}
                        </Text>
                    )}

                    <Text className="text-[14px] font-semibold text-gray-500">
                        Total de consumo
                    </Text>

                </View>

            </View>

            {/* Card do gráfico */}
            <View className="w-full flex-row relative bg-white justify-center mt-[20px] shadow-md rounded-[20px] border-2 border-gray-100">

                <View className=" w-[94%] h-[330px]">

                    {isLoading ? (
                        renderSkeleton()
                    ) : (
                        <View className="flex-row h-full w-full">

                            {/* Ícones das categorias */}
                            <View className="w-[58px] flex-col justify-around shrink-0 z-10">

                                {chartData.map((item) => {
                                    const Icon = item.icon;

                                    return (
                                        <View
                                            key={item.id}
                                            className="items-center justify-center h-[55px]"
                                        >
                                            <Text className="text-[#6B7280] text-[8px] font-semibold">
                                                {item.title}
                                            </Text>

                                            <Icon
                                                size={24}
                                                color="#6B7280"
                                            />
                                        </View>
                                    );
                                })}

                            </View>

                            {/* Área das barras */}
                            <View className="relative flex-1 h-full border-l border-black">

                                {/* Linhas de referência */}
                                <View className="absolute inset-0 flex-row justify-between right-4">
                                    {[0, 1, 2, 3].map((line) => (
                                        <View
                                            key={line}
                                            className="h-full border-l border-gray-200"
                                        />
                                    ))}
                                </View>

                                {/* Barras */}
                                <View className="relative z-10 flex-col justify-around h-full">
                                    {chartData.map((item) => {
                                        const barWidth = (item.value / chartMax) * 100;
                                        const isLarge = barWidth >= 70;
                                    
                                        return (
                                            <View
                                                key={item.id}
                                                className="relative w-full h-[32px] flex-row items-center"
                                            >
                                                {/* Barra horizontal */}
                                                <View
                                                    className="absolute left-0 h-full bg-[#000305] rounded-r-[10px] justify-center"
                                                    style={{
                                                        width: `${barWidth}%`,
                                                    }}
                                                >
                                                    {/* Valor dentro da barra grande */}
                                                    {item.value > 0 && isLarge && (
                                                        <Text
                                                            className="absolute right-2 text-white font-semibold text-[11px]"
                                                            numberOfLines={1}
                                                        >
                                                            R$ {item.value.toLocaleString("pt-BR", {
                                                                minimumFractionDigits: 2,
                                                                maximumFractionDigits: 2,
                                                            })}
                                                        </Text>
                                                    )}
                                                </View>
                                                
                                                {/* Valor imediatamente depois da barra */}
                                                {item.value > 0 && !isLarge && (
                                                    <Text
                                                        className="absolute text-[#000305] font-semibold text-[11px]"
                                                        style={{
                                                            left: `${barWidth}%`,
                                                            marginLeft: 6,
                                                            maxWidth: "45%",
                                                        }}
                                                        numberOfLines={1}
                                                        adjustsFontSizeToFit
                                                    >
                                                        R$ {item.value.toLocaleString("pt-BR", {
                                                            minimumFractionDigits: 2,
                                                            maximumFractionDigits: 2,
                                                        })}
                                                    </Text>
                                                )}
                                            </View>
                                        );
                                    })}
                                </View>

                            </View>

                        </View>
                    )}

                </View>

            </View>

        </View>
    );
}
