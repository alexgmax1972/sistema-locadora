"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function ListaVeiculos() {
  const router = useRouter();

  // ref(null) → useState
  const [veiculo, setVeiculo] = useState<any | null>(
    null
  );

  // onMounted → useEffect
  useEffect(() => {
    const dados =
      localStorage.getItem("veiculo");

    if (dados) {
      setVeiculo(JSON.parse(dados));
    }
  }, []);

  // Cookie helper
  const setCookie = (
    name: string,
    value: string,
    days = 1
  ) => {
    const date = new Date();

    date.setTime(
      date.getTime() +
        days * 24 * 60 * 60 * 1000
    );

    document.cookie = `${name}=${value}; expires=${date.toUTCString()}; path=/`;
  };

  // Selecionar veículo
  const selecionarVeiculo = () => {
    if (!veiculo) {
      alert(
        "Nenhum veículo cadastrado."
      );
      return;
    }

    setCookie(
      "veiculoSelecionado",
      veiculo.modelo,
      1
    );

    alert(
      "Veículo selecionado: " +
        veiculo.modelo
    );

    router.push("/aluguel");
  };

  return (
    <div className="bg-light min-vh-100">
      <div className="container py-5">
        
        <h2 className="text-center text-primary mb-4">
          Lista de Veículos
        </h2>

        <div className="card p-4 shadow-sm">
          
          <table className="table table-striped">
            <thead className="table-dark">
              <tr>
                <th>Modelo</th>
                <th>Placa</th>
                <th>Tipo</th>
                <th>Ano</th>
                <th>Diária</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {!veiculo ? (
                <tr>
                  <td
                    colSpan={6}
                    className="text-center text-muted"
                  >
                    Nenhum veículo cadastrado.
                  </td>
                </tr>
              ) : (
                <tr>
                  <td>{veiculo.modelo}</td>
                  <td>{veiculo.placa}</td>
                  <td>{veiculo.tipo}</td>
                  <td>{veiculo.ano}</td>
                  <td>{veiculo.diaria}</td>
                  <td>{veiculo.status}</td>
                </tr>
              )}
            </tbody>
          </table>

          <div className="mt-3 d-flex justify-content-between">
            
            <button
              className="btn btn-primary"
              onClick={
                selecionarVeiculo
              }
            >
              Selecionar Veículo
            </button>

            <Link
              href="/"
              className="btn btn-secondary"
            >
              Voltar
            </Link>

          </div>
        </div>
      </div>

      <style jsx>{`
        .min-vh-100 {
          min-height: 100vh;
        }
      `}</style>
    </div>
  );
}
