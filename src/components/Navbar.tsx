"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">

        {/* Logo */}
        <Link href="/" className="navbar-brand fw-bold text-white">
          AGM/SOFTWARE
        </Link>

        {/* Botão Mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu */}
        <div className="collapse navbar-collapse" id="navbarMenu">
          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <Link href="/" className="nav-link text-white">
                Início
              </Link>
            </li>

            <li className="nav-item">
              <Link href="/cadastro-cliente" className="nav-link text-white">
                Cadastro Cliente
              </Link>
            </li>

            <li className="nav-item">
              <Link href="/cadastro-veiculo" className="nav-link text-white">
                Cadastro Veículo
              </Link>
            </li>

            <li className="nav-item">
              <Link href="/listar-clientes" className="nav-link text-white">
                Listar Clientes
              </Link>
            </li>

            <li className="nav-item">
              <Link href="/listar-veiculos" className="nav-link text-white">
                Listar Veículos
              </Link>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}