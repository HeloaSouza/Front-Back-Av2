import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>Sistema Acadêmico</h1>
      <nav>
        <Link href="/alunos" className="cardAluno">Visualizar Alunos</Link>
        <Link href="/cursos" className="cardCurso">Visualizar Cursos</Link>
        <Link href="/professores" className="cardProf">Visualizar Professores</Link>
      </nav>
    </main>
  );
}