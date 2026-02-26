"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AluguelSucesso() {
  const router = useRouter();

  // Função para remover cookies
  const deleteCookie = (name: string) => {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
  };

  useEffect(() => {
    // Opcional: Você pode limpar os cookies assim que a página carrega 
    // ou esperar o usuário clicar no botão. Limpar aqui é mais seguro.
    deleteCookie("clienteSelecionado");
    deleteCookie("veiculoSelecionado");
    // Se quiser apagar o veículo do localStorage também:
    // localStorage.removeItem("veiculo");
  }, []);

  function voltar() {
    router.push("/");
  }

  return (
    <div className="container py-5 text-center">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card p-5 shadow-lg border-0 rounded-4">
            <div className="mb-4">
              <span className="display-1 text-success">✅</span>
            </div>
            
            <h1 className="text-success fw-bold mb-3">
              Aluguel Registrado!
            </h1>

            <div className="mb-4">
              <p className="fs-5 text-secondary">
                O processo de locação foi concluído com sucesso em nossa base de dados.
              </p>
              <p className="fs-6 fw-light">
                Obrigado por utilizar o sistema <strong>AGM//SOFTWARE</strong>.
              </p>
            </div>

            <hr className="my-4 opacity-25" />

            <button
              className="btn btn-primary btn-lg w-100 shadow-sm transition-all"
              onClick={voltar}
              style={{ borderRadius: '10px' }}
            >
              Voltar ao Menu Principal
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}