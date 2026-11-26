import { useDispatch, useSelector } from 'react-redux';
import { increment, decrement, incrementBy, reset } from '../features/counter/counterSlice.js';

export default function Counter() {
  // useSelector subscribes this component to part of the state
  const { value, lastAction } = useSelector((state) => state.counter);
  // useDispatch sends actions to the store
  const dispatch = useDispatch();

  return (
    <section className="card">
      <h2>1. Redux counter</h2>
      <p className="count">{value}</p>
      <div className="row">
        <button onClick={() => dispatch(decrement())}>-1</button>
        <button onClick={() => dispatch(increment())}>+1</button>
        <button onClick={() => dispatch(incrementBy(5))}>+5</button>
        <button className="secondary" onClick={() => dispatch(reset())}>Reset</button>
      </div>
      <p className="muted">Last action: {lastAction}</p>
    </section>
  );
}
