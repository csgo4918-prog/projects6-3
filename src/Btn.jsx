import useStore from './store'

const Btn = () => {
  const { increment, decrement, incrementByFive, decrementByFive } = useStore()

  return (
    <div className="buttons-block">
      <button onClick={increment}>+1</button>
      <button onClick={decrement}>-1</button>
      <button onClick={decrementByFive}>-5</button>
      <button onClick={incrementByFive}>+5</button>
    </div>
  )
}

export default Btn