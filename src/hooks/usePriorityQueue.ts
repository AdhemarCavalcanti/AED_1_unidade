import { useEffect, useMemo, useRef, useState } from 'react'
import type { Dispatch, SetStateAction } from 'react'
import type { Patient } from '../data/patients'
import { patients } from '../data/patients'

const priorityDescription: Record<number, string> = {
  1: 'Emergência',
  2: 'Alta prioridade',
  3: 'Prioridade média',
  4: 'Observação',
}

export const sortQueue = (items: Patient[]) =>
  [...items].sort((a, b) => a.priority - b.priority)

export type NewPatientInput = {
  name: string
  priority: number
  condition: string
  symptoms: string
  department: string
}

export type OperationStep = {
  id: string
  type: 'push' | 'pop' | 'swap'
  description: string
  timestamp: number
  patient: Patient
  from?: number
  to?: number
}

const buildPatient = (input: NewPatientInput): Patient => ({
  id: Date.now() + Math.floor(Math.random() * 9999),
  triageTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  note: 'Paciente adicionado na triagem digital.',
  ...input,
})

const recordStep = (step: OperationStep, setter: Dispatch<SetStateAction<OperationStep[]>>) => {
  setter(prev => [step, ...prev].slice(0, 4))
}

export function usePriorityQueue() {
  const initialQueue = useMemo(() => sortQueue(patients.slice(0, 4)), [])
  const [queue, setQueue] = useState<Patient[]>(initialQueue)
  const [servedPatient, setServedPatient] = useState<Patient | null>(null)
  const [currentOperation, setCurrentOperation] = useState('Triagem inicial em andamento')
  const [log, setLog] = useState<string[]>(['Fila inicial carregada com pacientes críticos.'])
  const [operations, setOperations] = useState<OperationStep[]>([])
  const [isPaused, setIsPaused] = useState(false)
  const nextPatientIndex = useRef(4)

  const highlighted = useMemo(() => queue[0] ?? null, [queue])
  const heapState = useMemo(
    () => queue.map((patient, index) => ({ patient, position: index })),
    [queue],
  )
  const isPausedRef = useRef(isPaused)
  useEffect(() => {
    isPausedRef.current = isPaused
  }, [isPaused])

  useEffect(() => {
    initialQueue.forEach(patient => {
      recordStep(
        {
          id: `${patient.id}-init`,
          type: 'push',
          description: `${patient.name} entra na fila com prioridade ${priorityDescription[patient.priority]}.`,
          timestamp: Date.now(),
          patient,
          to: initialQueue.indexOf(patient),
        },
        setOperations,
      )
    })
  }, [initialQueue])

  useEffect(() => {
    let addTimer: number | undefined
    const interval = window.setInterval(() => {
      setQueue(prevQueue => {
        if (isPausedRef.current) {
          return prevQueue
        }
        if (prevQueue.length === 0) {
          setCurrentOperation('Aguardando novos pacientes na triagem.')
          return prevQueue
        }
        const next = prevQueue.reduce(
          (best, patient) => (patient.priority < best.priority ? patient : best),
          prevQueue[0],
        )
        setServedPatient(next)
        setCurrentOperation(`Atendendo ${next.name} — ${priorityDescription[next.priority]}`)
        setLog(prev => [`Atendimento iniciado: ${next.name}`, ...prev].slice(0, 3))
        recordStep(
          {
            id: `${next.id}-pop`,
            type: 'pop',
            description: `${next.name} é removido da raiz.`,
            timestamp: Date.now(),
            patient: next,
            from: 0,
          },
          setOperations,
        )

        const remaining = prevQueue.filter(patient => patient.id !== next.id)
        const nextRoot = remaining[0]
        if (nextRoot) {
          recordStep(
            {
              id: `${nextRoot.id}-swap`,
              type: 'swap',
              description: `${nextRoot.name} sobe ao topo para substituir ${next.name}.`,
              timestamp: Date.now(),
              patient: nextRoot,
              from: remaining.indexOf(nextRoot) + 1,
              to: 0,
            },
            setOperations,
          )
        }

        return remaining
      })

      if (addTimer) {
        window.clearTimeout(addTimer)
      }

      addTimer = window.setTimeout(() => {
        setQueue(prevQueue => {
          if (isPausedRef.current) {
            return prevQueue
          }
          const template = patients[nextPatientIndex.current % patients.length]
          const newPatient: Patient = {
            ...template,
            id: Date.now() + Math.floor(Math.random() * 9999),
            triageTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          }
          nextPatientIndex.current += 1
          setLog(prev => [`${newPatient.name} chegou na triagem`, ...prev].slice(0, 3))
          const nextQueue = sortQueue([...prevQueue, newPatient])
          recordStep(
            {
              id: `${newPatient.id}-push`,
              type: 'push',
              description: `${newPatient.name} entra na fila em posição ${nextQueue.indexOf(newPatient) + 1}.`,
              timestamp: Date.now(),
              patient: newPatient,
              to: nextQueue.indexOf(newPatient),
            },
            setOperations,
          )
          return nextQueue
        })
      }, 2400)
    }, 8000)

    return () => {
      window.clearInterval(interval)
      if (addTimer) {
        window.clearTimeout(addTimer)
      }
    }
  }, [])

  const addPatient = (input: NewPatientInput) => {
    const newPatient = buildPatient(input)
    setQueue(prev => {
      const nextQueue = sortQueue([...prev, newPatient])
      setLog(logPrev => [`${newPatient.name} foi triado com prioridade ${priorityDescription[newPatient.priority]}`, ...logPrev].slice(0, 3))
      recordStep(
        {
          id: `${newPatient.id}-push-manual`,
          type: 'push',
          description: `${newPatient.name} entra manualmente na fila.`,
          timestamp: Date.now(),
          patient: newPatient,
          to: nextQueue.indexOf(newPatient),
        },
        setOperations,
      )
      return nextQueue
    })
    return newPatient
  }

  const togglePause = () => setIsPaused(prev => !prev)

  return {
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
  }
}
