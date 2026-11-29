export default function AlunoCard ({ nome, curso }) {
  return (
    <article className="card">
      <h2>{nome}</h2>
      <p>Curso: {curso}</p>
    </article>
  )
}