
import { View } from "react-native";
import type { Meta } from "./types/Meta";
import { MetaProgressBar } from "./MetaProgressBar";

interface ListaMetasProps {
    metas: Meta[];
    onSelectMeta: (meta: Meta) => void;
}

export function ListaMetas({
    metas,
    onSelectMeta,
}: ListaMetasProps) {

    const metasAtivas = metas.filter(
        (meta) => meta.status === "ativa"
    );

    return (
        <View className="flex flex-col gap-6 w-full">
            {metasAtivas.map((meta) => (
                <MetaProgressBar
                    key={meta.id}
                    meta={meta}
                    onPress={onSelectMeta}
                />
            ))}
        </View>
    );
}
