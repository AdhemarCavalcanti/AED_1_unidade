import { AnimatePresence, motion } from 'framer-motion'
import type { OperationStep } from '../hooks/usePriorityQueue'

type Props = {
  operations: OperationStep[]
}

const typeLabel = {
  push: 'Inserção',
  pop: 'Remoção',
  swap: 'Reordenação',
}

export function OperationTimeline({ operations }: Props) {
  return (
    <section className="operation-timeline">
      <header>
        <p>Passos mais recentes</p>
        <h3>Entenda tudo que acontece no heap</h3>
      </header>
      <div className="timeline-list">
        <AnimatePresence>
          {operations.map(operation => (
            <motion.article
              key={operation.id}
              className="timeline-card"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.4 }}
            >
              <span className="timeline-card__type">{typeLabel[operation.type]}</span>
              <p>{operation.description}</p>
              <div className="timeline-card__meta">
                <small>{operation.patient.condition}</small>
                <small>{new Date(operation.timestamp).toLocaleTimeString()}</small>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </section>
  )
}
