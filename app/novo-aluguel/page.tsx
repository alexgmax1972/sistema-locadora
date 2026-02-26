"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

// ESTA LINHA ABAIXO É A MAIS IMPORTANTE (Export Default)
export default function NovoAluguel() {
  const router = useRouter();
  
  const [dados, setDados] = useState({
    cliente: "",
    veiculo: null as any,
    dias: 1,
    valorTotal: 0
  });

  const getCookie = (name: string) => {
    if (typeof document === "undefined") return "";
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return decodeURIComponent(parts.pop()?.split(";").shift() || "");
    return "";
  };

  useEffect(() => {
    const clienteNome = getCookie("clienteSelecionado");
    const veiculoSalvo = localStorage.getItem("veiculo");

    if (!clienteNome || !veiculoSalvo) {
      alert("Por favor, selecione primeiro um cliente e um veículo.");
      router.push("/");
      return;
    }

    const veiculoObj = JSON.parse(veiculoSalvo);
    setDados(prev => ({
      ...prev,
      cliente: clienteNome,
      veiculo: veiculoObj,
      valorTotal: Number(veiculoObj.diaria)
    }));
  }, [router]);

  const handleDiasChange = (numDias: number) => {
    const total = numDias * Number(dados.veiculo.diaria);
    setDados(prev => ({ ...prev, dias: numDias, valorTotal: total }));
  };

  const finalizarAluguel = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Salva no histórico antes de ir para a tela de sucesso
    const novoHistorico = {
      cliente: dados.cliente,
      veiculo: dados.veiculo.modelo,
      placa: dados.veiculo.placa,
      dias: dados.dias,
      total: dados.valorTotal,
      data: new Date().toLocaleDateString("pt-BR")
    };

    const historicoAtual = JSON.parse(localStorage.getItem("historicoAlugueis") || "[]");
    historicoAtual.push(novoHistorico);
    localStorage.setItem("historicoAlugueis", JSON.stringify(historicoAtual));

    router.push("/aluguel-sucesso");
  };

  if (!dados.veiculo) return <div className="container py-5">Carregando dados...</div>;

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container">
        <h2 className="text-center text-primary mb-4 fw-bold">Finalizar Aluguel</h2>
        
        <div className="card shadow-sm mx-auto border-0" style={{ maxWidth: "700px" }}>
          <div className="card-body p-4">
            <form onSubmit={finalizarAluguel}>
              
              <div className="row mb-4">
                <div className="col-md-6 border-end">
                  <label className="text-muted small text-uppercase fw-bold">Cliente Selecionado</label>
                  <p className="fs-5 fw-bold text-dark">{dados.cliente}</p>
                </div>
                <div className="col-md-6 ps-md-4">
                  <label className="text-muted small text-uppercase fw-bold">Veículo Escolhido</label>
                  <p className="fs-5 fw-bold text-dark">{dados.veiculo.modelo} ({dados.veiculo.placa})</p>
                </div>
              </div>

              <div className="mb-4">
                <label className="form-label fw-bold">Quantos dias de locação?</label>
                <input 
                  type="number" 
                  className="form-control form-control-lg border-primary"
                  min="1"
                  value={dados.dias}
                  onChange={(e) => handleDiasChange(Number(e.target.value))}
                  required
                />
              </div>

              <div className="bg-primary text-white p-4 rounded-4 mb-4 text-center shadow-sm">
                <span className="d-block small text-uppercase opacity-75">Valor Total a Pagar</span>
                <h2 className="display-4 fw-bold mb-0">R$ {dados.valorTotal.toFixed(2)}</h2>
                <small className="opacity-75">Valor da diária: R$ {Number(dados.veiculo.diaria).toFixed(2)}</small>
              </div>

              <div className="d-grid gap-2">
                <button type="submit" className="btn btn-success btn-lg py-3 fw-bold">
                  Confirmar e Gerar Aluguel
                </button>
                <Link href="/" className="btn btn-link text-decoration-none text-muted">
                  Cancelar Operação
                </Link>
              </div>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
}