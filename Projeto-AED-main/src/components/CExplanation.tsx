import { useEffect, useState } from 'react'

type Props = {
  currentOperation: string
  log: string[]
}

export function CExplanation({ currentOperation, log }: Props) {
  const [code, setCode] = useState('Carregando código da fila de prioridade...')

  useEffect(() => {
    fetch('/assets/priority_queue.c')
      .then(response => response.text())
      .then(text => setCode(text))
      .catch(() => setCode('// Não foi possível carregar o código C.'))
  }, [])

  return (
    <section className="c-explanation">
      <header>
        <p>Estrutura em C que espelha a triagem</p>
        <h2>Fila de prioridade baseada em heap binário</h2>
      </header>
      <div className="c-explanation__body">
        <pre>
          <code>{code}</code>
        </pre>
        <div className="c-explanation__notes">
          <p>
            Estado Atual: <strong>{currentOperation}</strong>
          </p>
          <ul>
            {log.map(entry => (
              <li key={entry}>{entry}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
