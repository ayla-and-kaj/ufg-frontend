import Scene from './canvas/Scene'
import './styles/App.css'
import VehicleSelector from './ui/VehicleSelector'

function App() {

  return (
    <div className='w-full h-screen overflow-hidden'>
      <Scene />
      <VehicleSelector />
    </div>
  )
}

export default App
