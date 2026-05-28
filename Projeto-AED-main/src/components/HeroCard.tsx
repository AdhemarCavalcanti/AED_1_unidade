import { patients } from '../data/patients'

export function HeroCard() {
  const emergencyCount = patients.filter(patient => patient.priority === 1).length
  const highCount = patients.filter(patient => patient.priority === 2).length

  return (
    <section className="hero-card">
      <div>
        <p className="hero-card__label">Hospital Regional Santa Clara</p>
        <h1>Fila de prioridade traduzida para o ritmo de um pronto-socorro</h1>
        <p className="hero-card__lead">
          Pacientes entram na triagem e são adicionados a uma fila onde a gravidade determina quem
          entra primeiro na sala de atendimento. A ordem é decidida como em um heap de prioridade em C:
          o paciente mais grave (menor prioridade numérica) sobe ao topo.
        </p>
      </div>
      <div className="hero-card__stats">
        <div>
          <p>Emergências críticas</p>
          <strong>{emergencyCount}</strong>
        </div>
        <div>
          <p>Prioridades altas</p>
          <strong>{highCount}</strong>
        </div>
      </div>
    </section>
  )
}
