import { motion } from 'framer-motion'
import type { Patient } from '../data/patients'
import type { OperationStep } from '../hooks/usePriorityQueue'

type HeapNode = {
  patient: Patient
  position: number
}

type Props = {
  heapState: HeapNode[]
  highlighted: Patient | null
  recentOperation?: OperationStep
}

const buildLevels = (heapState: HeapNode[]) => {
  const levels: HeapNode[][] = []
  heapState.forEach(node => {
    const level = Math.floor(Math.log2(node.position + 1))
    if (!levels[level]) levels[level] = []
    levels[level].push(node)
  })
  return levels
}

const nodeVariant = {
  idle: { scale: 1, opacity: 1 },
  active: { scale: 1.05, boxShadow: '0 0 0 8px rgba(14,165,233,0.35)' },
}

export function HeapVisualizer({ heapState, highlighted, recentOperation }: Props) {
  const levels = buildLevels(heapState)
  return (
    <section className="heap-visualizer">
      <header>
        <p>Heap binário da fila</p>
        <h3>Observe quem lidera o atendimento</h3>
      </header>
      <div className="heap-visualizer__canvas">
        {levels.map((level, index) => (
          <div key={`level-${index}`} className="heap-visualizer__row">
            {level.map(node => {
              const isRoot = node.position === 0
              const isActive =
                highlighted?.id === node.patient.id || recentOperation?.patient.id === node.patient.id
              return (
                <motion.article
                  key={node.patient.id}
                  className={`heap-node ${isRoot ? 'heap-node--root' : ''}`}
                  variants={nodeVariant}
                  animate={isActive ? 'active' : 'idle'}
                  transition={{ duration: 0.4 }}
                >
                  <span className="heap-node__tag">
                    #{node.position + 1} • {node.patient.triageTime}
                  </span>
                  <strong>{node.patient.name}</strong>
                  <p>{node.patient.condition}</p>
                  <small>
                    Prioridade {node.patient.priority} • {node.patient.department}
                  </small>
                </motion.article>
              )
            })}
          </div>
        ))}
      </div>
      {recentOperation && (
        <div className="heap-visualizer__info">
          <p>{recentOperation.description}</p>
          <span>{recentOperation.type.toUpperCase()}</span>
        </div>
      )}
    </section>
  )
}
