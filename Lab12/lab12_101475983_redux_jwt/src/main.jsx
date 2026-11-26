import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import App from './App.jsx';
import { store } from './store.js';
import './index.css';

// Provider makes the single Redux store available to every component
createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <App />
  </Provider>
);
