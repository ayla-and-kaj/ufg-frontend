import Scene from './canvas/Scene'
import './styles/App.css'
import TargetReset from './ui/TargetReset'
import VehicleSelector from './ui/VehicleSelector'

function App() {

  return (
    <div className='w-full h-screen overflow-hidden'>
      <Scene />
      <VehicleSelector />
      <TargetReset />
    </div>
  )
}

export default App
