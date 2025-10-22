import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import axios from 'axios'

import './App.css'

function App() {
  const [user, setUser] = useState({})
  const [endereco, setEndereco] = useState({})
  const [skills, setSkills] = useState([])
  const [projects, setProjects] = useState([])

  useEffect(() => {
    getUser();
  },[])

  const getUser = async () => {
    const response = await axios.get('https://avaliacao-bosch.onrender.com/usuario')
    setUser(response.data)
    setEndereco(response.data.endereco)
    setSkills(response.data.habilidades)
    setProjects(response.data.projetos)

    console.log(response.data)
  }
  return (
    <>
      <div className='w-full h-full bg-gray-800 flex flex-row'>
        
        <div className='w-90 h-1000 bg-gray-500 flex flex-col items-center p-10' >
          <div className='h-40 rounded-2xl w-40 bg-blue-900 flex  items-center justify-center '>
            
          <img className='h-30 rounded-10xs w-30 ' src="https://imgproxy.domestika.org/unsafe/w:820/plain/src://content-items/014/510/579/miles_01-original.jpg?1699011533" alt="" />
          
          </div>
          <div className=' '>
            <h1  className='font-bold '> {user.nome}</h1>
            <span className='font-semibold'> Idade:  {user.idade}</span> 
            <span className='font-semibold'> {user.email}</span> 
          </div>
          
          <div >
            <span className='font-semibold'> {endereco.rua}</span> 
            <span className='font-semibold'> {endereco.numero}</span> 
            <span className='font-semibold'> {endereco.cidade}</span> 
            <span className='font-semibold'> {endereco.estado}</span> 
          
          </div>
        </div>
        <div className=' p-10'>
          <h1 className='text-white font-bold text-3xl'>Projetos</h1>
          {projects.map((project) => (
            <div key={project.id}>
              <span className='text-white '> {project.nome}</span>
            </div>
          ))}
        </div>
        <div className=' p-10'>
          <h1 className='text-white font-bold text-3xl'>Habilidades</h1>
          <div className='flex flex-col'>
            <span className='text-white '> {skills[0]}</span>
            <span className='text-white '> {skills[1]}</span>
            <span className='text-white '> {skills[2]}</span>
            <span className='text-white '> {skills[3]}</span>
          </div> 
        </div>

      </div>
    </>
  )
}

export default App
