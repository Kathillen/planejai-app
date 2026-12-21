
import { CloseIcon } from "../../icons/CloseIcon";

import SuccesLoad from "./zupLoadSucces.gif";
import LoadGifError from "./zupLoadError.gif";
import zupLoading from "./zupLoading.gif";

type LoadingStatus = "loading" | "success" | "error";

interface LoadingModalProps {
  isOpen: boolean;
  status: LoadingStatus;
  message?: string;
  name?: string;
  errorMessage?: string;
  onClose: () => void;
}

export function LoadingModal({
  isOpen,
  status,
  name,
  message,
  errorMessage,
  onClose,
}: LoadingModalProps) {

  if (!isOpen) return null;

  const isLoading = status === "loading";
  const isSuccess = status === "success";

  const gif = isLoading
    ? zupLoading
    : isSuccess
      ? SuccesLoad
      : LoadGifError;

  const title = isLoading
    ? "Estamos preparando tudo!"
    : isSuccess
      ? `Tudo certo! Bem-vindo(a), ${name || "de volta"}!`
      : "Ops! Não foi possível continuar.";

  const description = isLoading
    ? message || "Estamos verificando suas informações..."
    : isSuccess
      ? message || "Seu acesso foi realizado com sucesso!"
      : errorMessage || "Verifique seus dados e tente novamente.";

  
return (
  <div
    data-testid="loading-modal"
    data-status={status}
    className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/45 backdrop-blur-sm"
  >

    <div className="relative flex w-[90%] max-w-[380px] flex-col items-center gap-4 rounded-2xl bg-white px-7 py-8 shadow-xl">

      {/* Botão de fechar */}
      <button
        data-testid="modal-close"
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 text-gray-500 hover:text-gray-800"
        aria-label="Fechar carregamento"
      >
        <CloseIcon size={24} />
      </button>

      {/* GIF do ZUP */}
      <img
        data-testid="modal-animation"
        src={gif}
        alt={
          isLoading
            ? "ZUP realizando o carregamento"
            : isSuccess
              ? "ZUP comemorando o sucesso"
              : "ZUP indicando um erro"
        }
        className="h-48 w-48 object-contain"
      />

      {/* Título */}
      <h2
        data-testid="modal-title"
        className="text-center text-xl font-semibold text-gray-800"
      >
        {title}
      </h2>

      {/* Mensagem */}
      <p
        data-testid="modal-message"
        className="text-center text-sm text-gray-500"
      >
        {description}
      </p>

      {/* Barra de progresso */}
      <div
        data-testid="modal-progress"
        className="h-2 w-[80%] overflow-hidden rounded-full bg-gray-200"
        role="progressbar"
        aria-label="Progresso da operação"
        aria-valuetext={
          isLoading
            ? "Processando"
            : isSuccess
              ? "Processamento concluído"
              : "Processamento com erro"
        }
      >
        <div
          className={`h-full rounded-full transition-all duration-700 ease-out ${
            isLoading
              ? "w-2/5 animate-loading bg-primary"
              : isSuccess
                ? "w-full bg-primary"
                : "w-full bg-red-500"
          }`}
        />
      </div>

      {/* Rodapé */}
      <span
        data-testid="modal-footer"
        className="text-xs text-gray-400"
      >
        {isLoading
          ? "Isso pode levar alguns segundos..."
          : isSuccess
            ? "Processamento finalizado!"
            : "Tente novamente."}
      </span>

    </div>
  </div>
);

}
