# 🚀 Projeto 1ª Unidade - Simulador de Fila de Prioridade (AED)

> Aplicação web desenvolvida em React, TypeScript e Vite para simulação e visualização de uma Fila de Prioridade de Pacientes (Heap), integrando conceitos de Algoritmos e Estruturas de Dados.

---

## 💻 Sobre o Projeto

Este projeto foi estruturado para unir a lógica de uma estrutura de dados de fila de prioridades (comumente usada em triagens de hospitais) a uma interface gráfica moderna e fluida. O projeto utiliza **React** no frontend com o ecossistema rápido do **Vite**, e mantém a implementação base do algoritmo em **C** dentro do diretório público.

### ✨ Funcionalidades Principais
- [ ] Visualização em tempo real da Fila de Prioridade (Min-Heap / Max-Heap).
- [ ] Inserção de pacientes com diferentes níveis de gravidade (Push).
- [ ] Remoção do próximo paciente a ser atendido baseado na prioridade (Pop).
- [ ] Interface responsiva e interativa construída com componentes React.

---

## 🛠️ Estrutura do Repositório

De acordo com a arquitetura do projeto:
* `src/hooks/usePriorityQueue.ts`: Hook customizado React que gerencia o estado e as regras da fila no ecossistema frontend.
* `public/assets/priority_queue.c`: Arquivo contendo a lógica pura e estruturada do algoritmo implementada em linguagem C.

---

## 📦 Como Executar o Projeto

Siga os passos abaixo para instalar as dependências e rodar o projeto localmente.

### 📋 Pré-requisitos
Antes de começar, você precisará ter instalado em sua máquina:
* [Node.js](https://nodejs.org/) (Versão 18 ou superior)
* Um gerenciador de pacotes (como **npm**, que já vem com o Node)
* *Opcional:* Um compilador C (como `gcc`) caso queira testar o arquivo `.c` de forma isolada.

---

### 🚀 Executando o Frontend (React + Vite)

1. **Clone o repositório para a sua máquina:**
   ```bash
   git clone [https://github.com/seu-usuario/PROJETO_1_UNIDADE.git](https://github.com/seu-usuario/PROJETO_1_UNIDADE.git)

2. Acesse a pasta raiz do projeto:
  cd PROJETO_1_UNIDADE

3. Instale todas as dependências necessárias:
  npm install

5. nicie o servidor de desenvolvimento do Vite:
   npm run dev
  
