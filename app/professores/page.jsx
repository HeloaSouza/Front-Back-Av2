"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import ProfessorCard from "../../components/ProfessorCard";

export default function ProfessoresPage() {
  const [professores, setProfessores] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/professores")
      .then((res) => res.json())
      .then((dados) => setProfessores(dados))
      .catch((erro) => console.error("Erro ao buscar professores:", erro));
  }, []);

  return (
    <main>
      <Link href="/">← Voltar para Home</Link>
      <h1>Professores</h1>

      {professores.map((professor) => (
        <ProfessorCard
          key={professor.id}
          nome={professor.nome}
          area={professor.area}
        />
      ))}
    </main>
  );
}