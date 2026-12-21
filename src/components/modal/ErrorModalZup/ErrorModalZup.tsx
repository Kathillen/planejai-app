
import zupError from "../../zup/zup_programando.png"

export function ErrorZup() {
    return (
        <main className="min-h-screen w-[96%] relative flex flex-col left-1/2 -translate-x-1/2 items-center justify-center gap-4 bg-background">

            <img
                src={zupError}
                alt="ZUP programando"
                className="size-[180px]"
            />

            <p className="text-center">
                Algo de errado aconteceu! Tente novamente clicando abaixo
            </p>

            <button
                onClick={() => window.location.reload()}
                className="px-6 py-2 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
            >
                Tentar novamente
            </button>

        </main>
    )
}
