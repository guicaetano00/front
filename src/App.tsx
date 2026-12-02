import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import PHome from './pages/PHome/PHome'
import PLogin from './pages/PLogin/PLogin'
import PTutor from './pages/PTutor/PTutor'
import PPet from './pages/PPet/PPet'
import PAgendamento from './pages/PAgendamento/PAgendamento'
import type { NovoTutor, Tutor } from './components/Tutor/types'
import type { NovoPet, Pet } from './components/Pet/types'
import tutoresIniciais from './assets/data/tutor.json'
import petsIniciais from './assets/data/pet.json'

function App() {
  const [tutores, setTutores] = useState<Tutor[]>(tutoresIniciais)
  const [pets, setPets] = useState<Pet[]>(petsIniciais)

  function cadastrarTutor(novoTutor: NovoTutor) {
    const id = tutores.length > 0 ? Math.max(...tutores.map((tutor) => tutor.id)) + 1 : 1
    setTutores([...tutores, { id, ...novoTutor }])
  }

  function cadastrarPet(novoPet: NovoPet) {
    const id = pets.length > 0 ? Math.max(...pets.map((pet) => pet.id)) + 1 : 1
    setPets([...pets, { id, ...novoPet }])
  }

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<PHome />} />
          <Route path='/login' element={<PLogin />} />
          <Route path='/tutor' element={<PTutor tutores={tutores} onCadastrar={cadastrarTutor} />} />
          <Route path='/pet' element={<PPet tutores={tutores} pets={pets} onCadastrar={cadastrarPet} />} />
          <Route path='/agendamento' element={<PAgendamento tutores={tutores} pets={pets} />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
