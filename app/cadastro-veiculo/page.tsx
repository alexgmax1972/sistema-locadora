"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function CadastroVeiculo() {
  // Estado inicial do formul�rio
  const [form, setForm] = useState({
    modelo: "",
    placa: "",
    tipo: "",
    ano: "",
    diaria: "",
    status: "Dispon�vel",
  });

  // Fun��o para lidar com as mudan�as nos inputs (substitui o v-model)
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const setCookie = (name: string, value: string, days = 1) => {
    const date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    document.cookie = `${name}=${value}; expires=${date.toUTCString()}; path=/`;
  };

  const salvarVeiculo = (e: React.FormEvent) => {
    e.preventDefault(); // Substitui o @submit.prevent

    const { modelo, placa, tipo, ano, diaria, status } = form;

    if (!modelo || !placa || !tipo || !ano || !diaria || !status) {
      alert("Preencha todos os campos.");
      return;
    }

    localStorage.setItem("veiculo", JSON.stringify(form));
    setCookie("veiculoSelecionado", modelo, 1);

    alert("Ve�culo cadastrado com sucesso!");

    // Reseta o formul�rio
    setForm({
      modelo: "",
      placa: "",
      tipo: "",
      ano: "",
      diaria: "",
      status: "Dispon�vel",
    });
  };

  return (
    <div className="bg-light min-vh-100">
      <div className="container py-5">
        <h2 className="text-center text-primary mb-4">Cadastro de Ve�culo</h2>
        <div className="card p-4 shadow-sm">
          <form onSubmit={salvarVeiculo}>
            <div className="mb-3">
              <label className="form-label">Modelo</label>
              <input
                name="modelo"
                value={form.modelo}
                onChange={handleChange}
                type="text"
                className="form-control"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Placa</label>
              <input
                name="placa"
                value={form.placa}
                onChange={handleChange}
                type="text"
                className="form-control"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Tipo</label>
              <input
                name="tipo"
                value={form.tipo}
                onChange={handleChange}
                type="text"
                className="form-control"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Ano</label>
              <input
                name="ano"
                value={form.ano}
                onChange={handleChange}
                type="number"
                className="form-control"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Di�ria</label>
              <input
                name="diaria"
                value={form.diaria}
                onChange={handleChange}
                type="number"
                step="0.01"
                className="form-control"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Status</label>
              <input
                name="status"
                value={form.status}
                onChange={handleChange}
                type="text"
                className="form-control"
              />
            </div>

            <div className="d-flex justify-content-between">
              <button type="submit" className="btn btn-primary">
                Salvar
              </button>
              <Link href="/" className="btn btn-secondary">
                Voltar
              </Link>
            </div>
          </form>
        </div>
      </div>
      
      <style jsx>{`
        .min-vh-100 { min-height: 100vh; }
      `}</style>
    </div>
  );
}