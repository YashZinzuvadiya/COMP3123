import { useSelector } from 'react-redux';
import Counter from './components/Counter.jsx';
import LoginForm from './components/LoginForm.jsx';
import Dashboard from './components/Dashboard.jsx';

export default function App() {
  const token = useSelector((state) => state.auth.token);

  return (
    <main>
      <h1>React Redux + JWT</h1>
      <p className="muted">COMP3123 Lab Exercise 10 - Student ID 101475983</p>
      <Counter />
      <section className="card">
        <h2>2. JWT authentication</h2>
        {token ? <Dashboard /> : <LoginForm />}
      </section>
    </main>
  );
}
