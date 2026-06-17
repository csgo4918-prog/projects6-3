import Btn from './Btn'
import useStore from './store'
import './App.css'

function App() {
  const num = useStore((state) => state.num)

  return (
    <div className="app-container">
      <h1>Счетчик: {num}</h1>
      <Btn />
    </div>
  )
}

export default App