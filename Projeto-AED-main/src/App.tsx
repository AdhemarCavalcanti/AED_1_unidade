import { CExplanation } from './components/CExplanation'
import { HeroCard } from './components/HeroCard'
import { QueueVisualizer } from './components/QueueVisualizer'
import { AddPatientForm } from './components/AddPatientForm'
import { HeapVisualizer } from './components/HeapVisualizer'
import { OperationTimeline } from './components/OperationTimeline'
import { sortQueue, type NewPatientInput, usePriorityQueue } from './hooks/usePriorityQueue'
import { useState } from 'react'

const priorityLabel = {
  1: 'Emergência',
  2: 'Alta prioridade',
  3: 'Prioridade média',
  4: 'Observação',
}

type RecentEntry = {
  name: string
  position: number
  priority: number
}

function App() {
  const {
    queue,
    servedPatient,
    currentOperation,
    log,
    highlighted,
    addPatient,
    operations,
    heapState,
    isPaused,
    togglePause,
  } = usePriorityQueue()
  const [recentEntry, setRecentEntry] = useState<RecentEntry | null>(null)

  const handleAddPatient = (input: NewPatientInput) => {
    const newPatient = addPatient(input)
    const ordered = sortQueue([...queue, newPatient])
    const position = ordered.findIndex(patient => patient.id === newPatient.id) + 1
    setRecentEntry({
      name: newPatient.name,
      position,
      priority: newPatient.priority,
    })
  }

  return (
    <div className="app-shell">
      <HeroCard />

      <main className="app-main">
        <section className="app-main__queue">
          <div className="queue-controls">
            <p className="queue-controls__label">Fluxo automático da triagem</p>
            <button className="queue-controls__button" type="button" onClick={togglePause}>
              {isPaused ? 'Retomar simulação' : 'Pausar simulação'}
            </button>
          </div>
          <QueueVisualizer
            queue={queue}
            servedPatient={servedPatient}
            currentOperation={currentOperation}
            highlighted={highlighted}
          />
          <HeapVisualizer heapState={heapState} highlighted={highlighted} recentOperation={operations[0]} />
          <OperationTimeline operations={operations} />
        </section>

        <section className="app-main__explanations">
          <AddPatientForm onAdd={handleAddPatient} />
          {recentEntry && (
            <div className="add-form__message">
              <p>
                <strong>{recentEntry.name}</strong> entraria na posição{' '}
                <strong>{recentEntry.position}</strong> da fila, com prioridade{' '}
                <strong>{priorityLabel[recentEntry.priority as keyof typeof priorityLabel]}</strong>.
              </p>
            </div>
          )}
          <CExplanation currentOperation={currentOperation} log={log} />
          <div className="flow-card">
            <h2>Como a fila de prioridade se conecta ao hospital</h2>
            <ol>
              <li>
                Cada paciente chega com um score de gravidade (como um `priority` em C) e é empurrado para
                a estrutura.
              </li>
              <li>
                O heap garante que o topo esteja sempre com a gravidade mais alta; aqui, o paciente mais
                crítico aparece em destaque antes de ser atendido.
              </li>
              <li>
                À medida que o paciente sai da fila, a função `heap_pop` reorganiza o vetor, semelhantemente
                ao próximo paciente sendo escolhido pela equipe médica.
              </li>
            </ol>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
