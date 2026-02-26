"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function CadastroCliente() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    nome: "",
    cpfCnpj: "",
    dataNascimento: "",
    endereco: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // --- REGRA DE 18 ANOS ---
    const hoje = new Date();
    const nascimento = new Date(formData.dataNascimento);
    let idade = hoje.getFullYear() - nascimento.getFullYear();
    const mes = hoje.getMonth() - nascimento.getMonth();

    // Ajusta se o aniversário ainda não passou no ano corrente
    if (mes < 0 || (mes === 0 && hoje.getDate() < nascimento.getDate())) {
      idade--;
    }

    if (idade < 18) {
      alert("Erro: O cliente deve ter pelo menos 18 anos.");
      return;
    }

    // Salva no localStorage (sobrescrevendo o anterior para simplificar seu exemplo)
    localStorage.setItem("cliente", JSON.stringify(formData));
    
    alert("Cliente cadastrado com sucesso!");
    router.push("/listar-clientes");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container">
        <div className="card shadow mx-auto" style={{ maxWidth: "600px" }}>
          <div className="card-header bg-primary text-white">
            <h3 className="mb-0">Cadastro de Cliente</h3>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Nome Completo</label>
                <input
                  type="text"
                  name="nome"
                  className="form-control"
                  required
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">CPF ou CNPJ</label>
                <input
                  type="text"
                  name="cpfCnpj"
                  className="form-control"
                  required
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Data de Nascimento</label>
                <input
                  type="date"
                  name="dataNascimento"
                  className="form-control"
                  required
                  onChange={handleChange}
                />
                <small className="text-muted">Mínimo 18 anos necessário.</small>
              </div>

              <div className="mb-3">
                <label className="form-label">Endereço</label>
                <input
                  type="text"
                  name="endereco"
                  className="form-control"
                  required
                  onChange={handleChange}
                />
              </div>

              <div className="d-flex justify-content-between">
                <button type="submit" className="btn btn-success">
                  Salvar Cadastro
                </button>
                <Link href="/" className="btn btn-secondary">
                  Cancelar
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}