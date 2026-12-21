
import { CheckCircle2, Circle } from "lucide-react-native";

interface Account {
    id: number;
    name: string;
    account: string;
    value: number;
    dueDate: string;
    installmentsPaid: number;
    totalInstallments: number;
    paid: boolean;
}

interface AccountsPayableProps {
    data?: Account[];
    isLoading?: boolean;
}

export function AccountsPayable({
    data = [],
    isLoading = false,
}: AccountsPayableProps) {

    // Comparo as datas considerando apenas o dia
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Converto a data de vencimento para Date
    const getDueDate = (date: string) => {
        const [year, month, day] = date.split("-").map(Number);
        return new Date(year, month - 1, day);
    };

    // Contas que ainda não venceram e não foram pagas
    const onTime = data.filter((item) => {
        return getDueDate(item.dueDate) >= today && !item.paid;
    });
    
    // Contas vencidas e não pagas
    const overdue = data.filter((item) => {
        return getDueDate(item.dueDate) < today && !item.paid;
    });
    
    // Contas que já foram pagas
    const paidAccounts = data.filter((item) => item.paid);

    // Calculo os dias até o vencimento
    const getDueMessage = (date: string) => {
        const due = getDueDate(date);

        const difference = Math.ceil(
            (due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
        );

        if (difference < 0) {
            return `Vencida há ${Math.abs(difference)} dias`;
        }

        if (difference === 0) {
            return "Vence hoje";
        }

        return `Vence em ${difference} dias`;
    };

    // Defino a cor da mensagem conforme a proximidade do vencimento
    const getDueColor = (date: string, paid: boolean) => {
        const due = getDueDate(date);
    
        const difference = Math.ceil(
            (due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
        );
    
        if (paid) return "text-gray-500";
    
        if (difference < 0) {
            return "text-[#BB5051]";
        }
    
        if (difference <= 10) {
            return "text-orange-500";
        }
    
        return "text-green-600";
    };

    // Formato o valor para moeda brasileira
    const formatCurrency = (value: number) => {
        return value.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
        });
    };
    

    // Renderizo 3 skeletons enquanto os dados estão carregando
    const renderSkeletons = () => (
        Array.from({ length: 3 }).map((_, index) => (
            <div
                key={index}
                className="w-full h-[70px] bg-white rounded-xl shadow-md border-2 border-gray-100 px-5 py-4 flex items-center justify-between animate-pulse"
            >
                {/* Informações da conta */}
                <div className="flex flex-col gap-2 relative left-4">
                    <div className="h-4 w-32 bg-gray-200 rounded-md" />
                    <div className="h-3 w-24 bg-gray-200 rounded-md" />
                </div>

                {/* Valor e status */}
                <div className="flex items-center gap-4 relative right-2">
                    <div className="flex flex-col items-end gap-2">
                        <div className="h-4 w-20 bg-gray-200 rounded-md" />
                        <div className="h-3 w-16 bg-gray-200 rounded-md" />
                    </div>

                    <div className="size-5 rounded-full bg-gray-200" />
                </div>
            </div>
        ))
    );

    // "tabela das contas"
    const renderAccounts = (accounts: Account[]) => (
        accounts.map((item) => (
            <div
                key={item.id}
                className={`w-full h-[70px] text-black ${isLoading ? "bg-gray-400 animate-pulse" :" bg-white"} rounded-xl shadow-md border-2 border-gray-100 px-5 py-4 flex items-center justify-between`}
            >

                <div className="relative flex flex-col gap-1 left-4 top-1">
                    <span className="font-bold text-[14px]">
                        {item.name}
                    </span>

                    <span className="text-[12px] text-[#6B7280] relative -top-2">
                        {item.account}{" "} <br/>
                        {item.dueDate.split("-").reverse().slice(0, 2).join("/")} Data vencimento
                    </span>
                </div>

                <div className="relative right-2 flex items-center gap-4">
                    <div className="flex flex-col items-end gap-1">
                        <span className="font-bold text-md">
                            {formatCurrency(item.value)}
                        </span>

                    <span className={`text-[12px] font-semibold ${getDueColor(item.dueDate, item.paid)}`}>
                        {item.paid ? "Paga" : getDueMessage(item.dueDate)}
                    </span>
                    </div>

                    {item.paid ? (
                        <CheckCircle2
                            size={19}
                            className="text-green-600 fill-green-600 stroke-white"
                        />
                    ) : (
                        <Circle
                            size={19}
                            className="text-gray-800"
                        />
                    )}
                </div>
            </div>
        ))
    );

    return (
        <div className="w-full flex flex-col gap-6 text-[#111827]">

            <section className="flex flex-col gap-3">
                <h2 className="text-xl font-bold relative left-2">
                    Em atraso
                </h2>

                {isLoading ? (
                    renderSkeletons()
                ) : overdue.length > 0 ? (
                    renderAccounts(overdue)
                ) : (
                    <p className="text-sm text-gray-500 relative left-2">
                        Nenhuma conta em atraso.
                    </p>
                )}
            </section>

            <section className="flex flex-col gap-3">
                <h2 className="text-xl font-bold  relative left-2">
                    No prazo
                </h2>

                {isLoading ? (
                    renderSkeletons()
                ) : onTime.length > 0 ? (
                    renderAccounts(onTime)
                ) : (
                    <p className="text-sm text-gray-500 relative left-2">
                        Nenhuma conta no prazo.
                    </p>
                )}
            </section>

            <section className="flex flex-col gap-3">
                <h2 className="text-xl font-bold  relative left-2">
                    Em dia
                </h2>

                {isLoading ? (
                    renderSkeletons()
                ) : paidAccounts.length > 0 ? (
                    renderAccounts(paidAccounts)
                ) : (
                    <p className="text-sm text-gray-500 relative left-2">
                        Nenhuma conta em atraso.
                    </p>
                )}
            </section>

            
            

        </div>
    );
}
