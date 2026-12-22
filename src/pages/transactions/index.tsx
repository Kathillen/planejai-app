
import { useEffect, useState } from "react";

import {
    View,
    Image,
} from "react-native";

import { ButtonToggle } from "../../components/button/ButtonToggle";
import { OverviewChartPerCategory } from "../../components/graphics/OverviewChart";
import { useAuth } from "../../contexts/AuthContext";

import zupNatal from "../../components/zup/zupNatalGif.gif";

import {
    getAccountsForPaid,
    getOutputsPerCategory,
} from "./service";

import { AccountsPayable } from "../../components/tables/AccountsPayable";
import { ErrorZup } from "../../components/modal/ErrorModalZup/ErrorModalZup";

interface UserInfos {
    outputsByPurpose?: any;
    accounts?: any[];
    total_output_per_month_value?: number;
    total_output_per_month?: number;
    currentMonth?: string | null;
}

export default function Transactions() {

    const optionsScreen = [
        "Gastos",
        "Contas a Pagar",
    ];

    const [isLoading, setIsLoading] = useState(false);
    const [data, setData] = useState<UserInfos | null>(null);

    const { user, token, loading } = useAuth();

    const [selectScreen, setSelectedPurpose] = useState("Gastos");
    const [hasError, setHasError] = useState(false);

    useEffect(() => {
        let isMounted = true;

        async function fetchUserInfos() {
            if (!user?.id || !token) {
                setHasError(true);
                setIsLoading(false);
                return;
            }

            setIsLoading(true);
            setHasError(false);
            setData(null);

            try {
                if (selectScreen === "Gastos") {

                    const response = await getOutputsPerCategory(
                        user.id,
                        token
                    );

                    if (isMounted) {
                        setData(response.data);
                    }

                } else if (selectScreen === "Contas a Pagar") {

                    const response = await getAccountsForPaid(
                        user.id,
                        token
                    );

                    const accounts = Array.isArray(response.data)
                        ? response.data
                        : response.data?.data ?? [];

                    if (isMounted) {
                        setData({ accounts });
                    }
                }

            } catch (error) {
                console.error(
                    "Erro ao buscar informações:",
                    error
                );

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

    }, [user?.id, token, loading, selectScreen]);

    return (
        <View className="flex-1 w-full bg-background">

            <View className="
                flex-1
                w-[96%]
                self-center
                items-center
                gap-4
            ">

                {/* Alternância entre Gastos e Contas a Pagar */}
                <ButtonToggle
                    values={optionsScreen}
                    onChange={(value) => setSelectedPurpose(value)}
                />

                {/* Conteúdo da tela */}
                <View className="w-full mt-[-8px]">

                    {hasError ? (
                        <ErrorZup />
                    ) : selectScreen === "Gastos" ? (

                        <OverviewChartPerCategory
                            allValues={
                                data?.total_output_per_month_value ?? 0
                            }
                            transport={
                                data?.outputsByPurpose?.transporte?.total ?? 0
                            }
                            food={
                                data?.outputsByPurpose?.alimentacao?.total ?? 0
                            }
                            month={data?.currentMonth}
                            health={
                                data?.outputsByPurpose?.emergencia?.total ?? 0
                            }
                            signature={
                                data?.outputsByPurpose?.assinatura?.total ?? 0
                            }
                            house={
                                data?.outputsByPurpose?.moradia?.total ?? 0
                            }
                            leisure={
                                data?.outputsByPurpose?.lazer?.total ?? 0
                            }
                            transactionCount={
                                data?.total_output_per_month ?? 0
                            }
                            isLoading={isLoading}
                        />

                    ) : (

                        <AccountsPayable
                            data={data?.accounts ?? []}
                            isLoading={isLoading}
                        />

                    )}

                </View>

                {/* ZUP */}
                <View className="
                    w-full
                    mt-6
                    ml-4
                    h-[80px]
                ">
                    <Image
                        source={zupNatal}
                        resizeMode="contain"
                        className=" rounded-md"
                        style={{
                            width: "100px",
                            height: "100px"
                        }}
                    />
                </View>

            </View>

        </View>
    );
}
