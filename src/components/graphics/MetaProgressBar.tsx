
import { Pressable, View, Text } from "react-native";
import { ChevronRight } from "lucide-react-native";
import type { Meta } from "./types/Meta";

interface MetaProgressBarProps {
    meta: Meta;
    onPress?: (meta: Meta) => void;
}

export function MetaProgressBar({
    meta,
    onPress,
}: MetaProgressBarProps) {

    // Calcula o percentual de progresso da meta.
    const progresso = meta.valor_objetivo > 0
        ? Math.min(
            Math.max(
                (meta.valor_atual / meta.valor_objetivo) * 100,
                0
            ),
            100
        )
        : 0;

    // Define a cor de acordo com o progresso.
    const corProgresso = progresso >= 50
        ? "bg-primary"
        : "bg-[#001039]";

    return (
        <View className="w-full">

            {/* Nome da meta */}
            <Text className="text-[18px] font-semibold text-[#374151] mb-0.5">
                {meta.nome}
            </Text>

            <Pressable
                onPress={() => onPress?.(meta)}
                className="relative flex-row items-center w-full h-[66px] overflow-hidden rounded-xl bg-white border border-gray-200 shadow-md active:opacity-90"
            >

                {/* Barra de progresso */}
                <View
                    className={`absolute left-0 top-0 h-full ${corProgresso}`}
                    style={{
                        width: `${progresso}%`,
                    }}
                />

                {/* Percentual */}
                <View className="absolute inset-0 items-center justify-center z-10">
                    <Text
                        className="text-[14px] font-bold"
                        style={{
                            color: progresso < 50
                                ? "#001039"
                                : "#FFFFFF",
                        }}
                    >
                        {Math.round(progresso)}%
                    </Text>
                </View>

                {/* Seta */}
                <View className="absolute right-1.5 z-20">
                    <ChevronRight
                        size={18}
                        color="#000000"
                    />
                </View>

            </Pressable>

        </View>
    );
}
