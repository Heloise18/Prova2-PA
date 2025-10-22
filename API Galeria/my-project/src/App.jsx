import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios'

function App() {
  const [divas, setDivas] = useState([])
  useEffect(() => {
    getDivas();
  },[])

  const getDivas = async () => {
      const response = await axios.get('https://avaliacao-bosch.onrender.com/all')
      setDivas(response.data)
      
  }

  return (
    
    <>
    
      <div  className='w-full h-full flex flex-row gap-10  flex-wrap bg-gray-900'> 

        {divas.map((diva) => (
            <div key={diva.id}> 
              <div className={`h-130- w-80 bg-purple-300 flex flex-col p-7 items-center justify-center`} >
                {diva.nome}
                {diva.sobrenome} 
                <br/> Apelido: {diva.apelido} 
                <span className='text-green-800'> {diva.status} </span>
                
                <img className='w-60 h-60' src={diva.imagem} />
              </div> 
            </div>
        ))

        }
      </div>

    </>
  )
}

export default App
