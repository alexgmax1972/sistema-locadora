"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function ListarAlugueis() {
  const [historico, setHistorico] = useState([]);

  useEffect(() => {
    const dados = JSON.parse(localStorage.getItem("historicoAlugueis") || "[]");
    setHistorico(dados);
  }, []);

  const totalFaturado = historico.reduce((acc, curr: any) => acc + curr.total, 0);

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container">
        <h2 className="text-center text-primary mb-4">Histórico de Aluguéis</h2>

        <div className="card shadow-sm p-4 border-0">
          <div className="table-responsive">
            <table className="table table-hover">
              <thead className="table-dark">
                <tr>
                  <th>Data</th>
                  <th>Cliente</th>
                  <th>Veículo</th>
                  <th>Dias</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {historico.length > 0 ? (
                  historico.map((item: any, index) => (
                    <tr key={index}>
                      <td>{item.data}</td>
                      <td>{item.cliente}</td>
                      <td>{item.veiculo} ({item.placa})</td>
                      <td>{item.dias}</td>
                      <td className="fw-bold text-success">R$ {item.total.toFixed(2)}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="text-center text-muted">Nenhum aluguel registrado.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="alert alert-primary text-end fs-5 mt-3">
            <strong>Faturamento Total: R$ {totalFaturado.toFixed(2)}</strong>
          </div>

          <div className="mt-3">
            <Link href="/" className="btn btn-secondary shadow-sm">
              ⬅️ Voltar ao Menu
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}