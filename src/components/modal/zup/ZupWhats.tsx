
import { Button } from "../../button/Button";
import zupDeitado from "../../zup/zup-deitado.png";
import zupSentadoCelular from "../../zup/zup-sentado.png"

interface ZupModalProps {
    isLoading?: boolean;
}

export function ZupModal({ isLoading = false }: ZupModalProps) {

    const handleGoWhats = () => {
        //const phone = "5581992966902";
        //const message = "👋 Olá, Zup! Quero organizar minhas finanças. Pode me ajudar?";
//
        //const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

        const url = `https://zup-money-chat.lovable.app`;

        window.open(url, "_blank");
    };

    return (
        <div className="
            relative
            flex flex-col
            h-[28vh]
            w-full
            shadow-lg
            border-gray-200 border-2
            rounded-[40px]
            bg-[#E5E7EB]
        ">

            {/* Imagem do Zup */}
            <img
                src={isLoading ? zupSentadoCelular : zupDeitado}
                alt="Zup"
                className={`absolute ${isLoading ? "top-[-100px]" : "top-[-70px]"} right-0 z-10 w-[140px]`}
            />

            {/* Primeira seção */}
            <div className="relative flex flex-col left-[20px] top-[20px] gap-2">

                {isLoading ? (
                    <>
                        <div className="h-7 w-44 rounded-md bg-gray-300 animate-pulse" />

                        <div className="flex flex-col gap-2">
                            <div className="h-4 w-56 rounded-md bg-gray-300 animate-pulse" />
                            <div className="h-4 w-40 rounded-md bg-gray-300 animate-pulse" />
                        </div>
                    </>
                ) : (
                    <>
                        <p className="font-semibold text-[22px]">
                            Zup no WhatsApp
                        </p>

                        <p className="text-[16px]">
                            Suas finanças organizadas com uma<br />
                            simples mensagem.
                        </p>
                    </>
                )}
            </div>

            {/* Segunda seção */}
            <div className="absolute w-full left-8 bottom-4">

                {isLoading ? (
                    <div className="
                        w-[82%] h-12
                        rounded-lg bg-gray-300
                        animate-pulse
                    " />
                ) : (
                    <Button
                        variant="primary"
                        size="lg"
                        type="button"
                        className="w-[82%]"
                        onClick={handleGoWhats}
                    >
                        Conversar agora
                    </Button>
                )}

            </div>
        </div>
    );
}
