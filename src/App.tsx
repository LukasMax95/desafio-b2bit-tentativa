import React from 'react'
import B2Bit_Logo from './assets/B2Bit Logo.png'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Init from './components/Init.tsx'
import './App.css'

function App() {

  return (
    <>
      
      <div className="card">
        <div>
        <h1>Desafio B2Bit</h1>
        <label className='label1'>Realização:</label>
        <div className="b2bit">
          <img src={B2Bit_Logo} className='logo' alt="B2Bit Logo"/>
        </div>
      </div>
      <p className='label1'><b>Candidato:</b> LukasMax95 <br/>
      <a href='https://github.com/LukasMax95/desafio-b2bit-tentativa/tree/master'> <b>Github:</b> Desafio B2Bit Tentativa</a></p>
      <p className ='label1'>Esse é o meu projeto para o desafio do processo seletivo da B2bit.<br/><br/><b>Para conferir clique em Iniciar:</b></p>

        <Init />
        <div>
          <br/>
          <label className='label1'>Em um oferecimento de:</label>
          <h1>Vite + React</h1>
          <a href="https://vite.dev" target="_blank">
            <img src={viteLogo} className="logo" alt="Vite logo" />
          </a>
          <a href="https://react.dev" target="_blank">
            <img src={reactLogo} className="logo react" alt="React logo" />
          </a>
        </div>
      </div>
      
    </>
  )
}

export default App;
