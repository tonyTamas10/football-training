import ReactDOM from 'react-dom/client';
import { App } from './Components/App/app';
import './index.css';

const root: ReactDOM.Root = ReactDOM.createRoot(document.getElementById('flows-root') as HTMLElement);
root.render(
      <App />
);