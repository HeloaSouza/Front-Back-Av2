export default function CursoCard ({ nome, duracao }) {
  return (
    <article className="card">
      <h2>Curso: {nome}</h2>
      <p>Duração: {duracao}</p>
    </article>
  )
}