export default function ProfessorCard ({ nome, area }) {
  return (
    <article className="card">
      <h2>{nome}</h2>
      <p>Área: {area}</p>
    </article>
  )
}