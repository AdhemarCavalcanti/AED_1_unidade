import { AnimatePresence, motion } from 'framer-motion'
import type { Patient } from '../data/patients'

const priorityLabel = {
  1: 'Emergência',
  2: 'Alta prioridade',
  3: 'Prioridade média',
  4: 'Observação',
}

type Props = {
  queue: Patient[]
  servedPatient: Patient | null
  currentOperation: string
  highlighted: Patient | null
}

const cardVariant = {
  hidden: { opacity: 0, y: -12 },
  visible: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 12 },
}

export function QueueVisualizer({ queue, servedPatient, currentOperation, highlighted }: Props) {
  return (
    <div className="queue-visualizer">
      <div className="queue-visualizer__header">
        <div>
          <p>Triagem em tempo real</p>
          <h2>{currentOperation}</h2>
        </div>
        <span className="queue-visualizer__badge">{queue.length} pacientes aguardando</span>
      </div>

      <div className="queue-visualizer__list">
        <AnimatePresence initial={false}>
          {queue.map(patient => (
            <motion.article
              key={patient.id}
              className={`queue-card ${highlighted?.id === patient.id ? 'queue-card--top' : ''}`}
              variants={cardVariant}
              initial="hidden"
              animate="visible"
              exit="exit"
              layout
            >
              <div className={`queue-card__priority queue-card__priority--${patient.priority}`}>
                <span>{priorityLabel[patient.priority as keyof typeof priorityLabel]}</span>
                <strong>#{patient.priority}</strong>
              </div>
              <div>
                <h3>{patient.name}</h3>
                <p>{patient.condition}</p>
                <p className="queue-card__meta">
                  {patient.symptoms} • Triado às {patient.triageTime}
                </p>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      {servedPatient && (
        <div className="queue-visualizer__served">
          <p>Próximo paciente atendido</p>
          <h3>{servedPatient.name}</h3>
          <p>{servedPatient.condition}</p>
          <p className="queue-card__meta">
            Departamento de {servedPatient.department} • {priorityLabel[servedPatient.priority as keyof typeof priorityLabel]}
          </p>
        </div>
      )}
    </div>
  )
}
