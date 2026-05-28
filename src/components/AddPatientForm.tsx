import { useState } from 'react'
import type { FormEvent } from 'react'
import type { NewPatientInput } from '../hooks/usePriorityQueue'

type Props = {
  onAdd: (patient: NewPatientInput) => void
}

const initialState: NewPatientInput = {
  name: '',
  priority: 2,
  condition: '',
  symptoms: '',
  department: 'Clínica Geral',
}

export function AddPatientForm({ onAdd }: Props) {
  const [form, setForm] = useState(initialState)

  const handleChange = (field: keyof NewPatientInput, value: string | number) => {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!form.name.trim()) {
      return
    }
    onAdd(form)
    setForm({ ...initialState })
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h3>Simule um paciente</h3>
      <div className="add-form__grid">
        <label>
          Nome
          <input
            type="text"
            value={form.name}
            onChange={event => handleChange('name', event.target.value)}
            required
          />
        </label>
        <label>
          Prioridade
          <select
            value={form.priority}
            onChange={event => handleChange('priority', Number(event.target.value))}
          >
            <option value={1}>1 — Emergência</option>
            <option value={2}>2 — Alta prioridade</option>
            <option value={3}>3 — Prioridade média</option>
            <option value={4}>4 — Observação</option>
          </select>
        </label>
        <label>
          Condição
          <input
            type="text"
            value={form.condition}
            onChange={event => handleChange('condition', event.target.value)}
          />
        </label>
        <label>
          Sintomas
          <input
            type="text"
            value={form.symptoms}
            onChange={event => handleChange('symptoms', event.target.value)}
          />
        </label>
        <label>
          Setor sugerido
          <input
            type="text"
            value={form.department}
            onChange={event => handleChange('department', event.target.value)}
          />
        </label>
      </div>
      <button type="submit">Ver onde ela entra</button>
    </form>
  )
}
