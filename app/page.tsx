"use client";

import React from "react";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="bg-light min-vh-100">
      <div className="container py-5 text-center">
        <h1 className="text-primary mb-4 fw-bold">AGM//SOFTWARE</h1>
        <p className="mb-5 text-secondary">Sistema de Gestão de Locação de Veículos</p>

        <div className="row g-3 justify-content-center">
          {/* SEÇÃO DE CLIENTES */}
          <div className="col-md-3">
            <Link href="/cadastro-cliente" className="btn btn-primary w-100 py-3 shadow-sm border-0">
              <div className="fw-bold">➕ Cadastrar Cliente</div>
            </Link>
          </div>
          <div className="col-md-3">
            <Link href="/listar-clientes" className="btn btn-success w-100 py-3 shadow-sm border-0">
              <div className="fw-bold">👥 Listar Clientes</div>
            </Link>
          </div>

          {/* SEÇÃO DE VEÍCULOS */}
          <div className="col-md-3">
            <Link href="/cadastro-veiculo" className="btn btn-warning w-100 py-3 shadow-sm border-0 text-white">
              <div className="fw-bold">🚗 Cadastrar Veículo</div>
            </Link>
          </div>
          <div className="col-md-3">
            <Link href="/listar-veiculos" className="btn btn-info w-100 py-3 shadow-sm border-0 text-white">
              <div className="fw-bold">📋 Listar Veículos</div>
            </Link>
          </div>

          {/* SEÇÃO DE OPERAÇÃO E HISTÓRICO */}
          <div className="col-md-3">
            {/* 🚨 Importante: Verifique se a pasta no seu Windows se chama 'novo-aluguel' */}
            <Link href="/novo-aluguel" className="btn btn-dark w-100 py-3 shadow-sm border-0">
              <div className="fw-bold">🔑 Novo Aluguel</div>
            </Link>
          </div>

          <div className="col-md-3">
            {/* Novo botão para o histórico que criamos */}
            <Link href="/listar-alugueis" className="btn btn-secondary w-100 py-3 shadow-sm border-0">
              <div className="fw-bold">📊 Histórico / Faturamento</div>
            </Link>
          </div>
        </div>

        <div className="mt-5 text-muted small">
          AGM//SOFTWARE - V 1.0.0
        </div>
      </div>
    </div>
  );
}