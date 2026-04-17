import { useState } from 'react'
import './App.css'
import fundo from './assets/sukuna.png'

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <main>
    
      <div className="fundo">
        <div className="card">
          <h1>Faça seu login:</h1>
          <p>Crie sua conta e desbloqueie sues personagens favoritos!</p>
      
        <button>Criar uma conta</button>

        <div className="form">
          <input 
            type='email' 
            name='Usuário'
            placeholder='Usuário Ex: SouNovo'
          />

          <input 
            type="password" 
            name='Senha' 
            placeholder='Senha Ex: abc123'
          />

          <button>Já tenho conta</button>

        </div> 

        </div> 
      </div> 
  
    </main>
    </>
  )
}


