
import { useEffect, useState } from "react";
import { View } from "react-native";

import { getUserInfos } from "./service";
import { useAuth } from "../../contexts/AuthContext";

import { ZupModal } from "../../components/modal/zup/ZupWhats";
import { OverviewChart } from "../../components/graphics/OverviewChart";
import { ErrorZup } from "../../components/modal/ErrorModalZup/ErrorModalZup";

interface UserInfos {
    name?: string;
    birthDate?: string | null;
    phone?: string | null;
    email?: string;
    city_UF?: string;
    has_children?: boolean | string;
    has_work?: boolean | string;
    work?: string | null;
    is_studying?: boolean | string;
    education?: string | null;
    monthly_income?: number | string | null;
    total_entries_per_month: number | string | null;
    total_output_per_month: number | string | null;
    total_invoices_per_month: number | string | null;
    currentMonth: string | null;
    entries: unknown[];
    outputs: unknown[];
}

export default function Inicio() {
    const [data, setData] = useState<UserInfos | null>(null);

    const { user, token, loading, isDemo } = useAuth();

    const [isLoading, setIsLoading] = useState(false);
    const [hasError, setHasError] = useState(false);

    useEffect(() => {
        let isMounted = true;

        async function fetchUserInfos() {

            if (isDemo) {
                setData(mockUserInfos);
                setIsLoading(false);
                setHasError(false);
                return;
            }

            if (!user?.id || !token) {
                setIsLoading(false);
                return;
            }

            setIsLoading(true);
            setHasError(false);

            try {
                const response = await getUserInfos(user.id, token);

                if (isMounted) {
                    setData(response.data);
                }

            } catch (error) {
                console.error("Erro ao buscar informações:", error);

                if (isMounted) {
                    setHasError(true);
                }

            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        }

        if (!loading) {
            fetchUserInfos();
        }

        return () => {
            isMounted = false;
        };

    }, [user?.id, token, loading, isDemo]);

    const formattedMonth = data?.currentMonth
        ? data.currentMonth.charAt(0).toUpperCase() +
          data.currentMonth.slice(1)
        : "";

    const mockUserInfos: UserInfos = {
        name: "Usuário Demonstração",
        birthDate: null,
        phone: null,
        email: "demo@planejai.com",
        city_UF: "Caruaru - PE",
        has_children: false,
        has_work: true,
        work: "Estudante",
        is_studying: true,
        education: "Ensino Superior",
        monthly_income: 3200,
        total_entries_per_month: 3200,
        total_output_per_month: 1850,
        total_invoices_per_month: 450,
        currentMonth: "dezembro",
        entries: [],
        outputs: [],
    };

    return (
        <View className="min-h-screen w-[86%] self-center flex-col items-center gap-4 bg-background">

            <View className="mt-10 w-full">
                {/* Modal do ZUP */}
            <ZupModal isLoading={isLoading}  />
            </View>
            

            {/* Gráfico financeiro */}
            <View className="mt-4 w-full">

                <OverviewChart
                    currentBalance={data?.monthly_income ?? 0}
                    entries={Number(data?.total_entries_per_month ?? 0)}
                    outputs={Number(data?.total_output_per_month ?? 0)}
                    invoices={Number(data?.total_invoices_per_month ?? 0)}
                    isLoading={isLoading}
                    month={formattedMonth}
                />

            </View>

            {/* Modal de erro */}
            {hasError && <ErrorZup />}

        </View>
    );
}
