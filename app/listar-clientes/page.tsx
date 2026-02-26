"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function ListaClientes() {
  const router = useRouter();

  // ref(null) → useState
  const [cliente, setCliente] = useState<any>(null);

  // onMounted → useEffect
  useEffect(() => {
    const data = localStorage.getItem("cliente");

    if (data) {
      setCliente(JSON.parse(data));
    }
  }, []);

  // Cookie helper
  const setCookie = (
    name: string,
    value: string,
    days = 1
  ) => {
    const d = new Date();
    d.setTime(
      d.getTime() + days * 24 * 60 * 60 * 1000
    );

    document.cookie = `${name}=${value}; expires=${d.toUTCString()}; path=/`;
  };

  // Selecionar cliente
  const selecionarCliente = () => {
    if (!cliente) {
      alert("Nenhum cliente cadastrado.");
      return;
    }

    setCookie(
      "clienteSelecionado",
      cliente.nome,
      1
    );

    alert(
      "Cliente selecionado: " + cliente.nome
    );

    router.push("/listar-veiculos");
  };

  return (
    <div className="bg-light min-vh-100">
      <div className="container py-5">
        
        <h2 className="text-center text-primary mb-4">
          Lista de Clientes
        </h2>

        <div className="card p-4 shadow-sm">
          
          <table className="table table-striped">
            <thead className="table-dark">
              <tr>
                <th>Nome</th>
                <th>CPF/CNPJ</th>
                <th>Data Nascimento</th>
                <th>Endereço</th>
              </tr>
            </thead>

            <tbody>
              {cliente ? (
                <tr>
                  <td>{cliente.nome}</td>
                  <td>{cliente.cpfCnpj}</td>
                  <td>{cliente.dataNascimento}</td>
                  <td>{cliente.endereco}</td>
                </tr>
              ) : (
                <tr>
                  <td
                    colSpan={4}
                    className="text-center text-muted"
                  >
                    Nenhum cliente cadastrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          <div className="mt-3 d-flex justify-content-between">
            
            <button
              className="btn btn-primary"
              onClick={selecionarCliente}
            >
              Selecionar Cliente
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

      {/* Scoped style */}
      <style jsx>{`
        .min-vh-100 {
          min-height: 100vh;
        }
      `}</style>
    </div>
  );
}
