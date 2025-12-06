import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom'; // Importer BrowserRouter
import './index.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);

root.render(
    <BrowserRouter> {/* Envelopper toute l'application avec BrowserRouter */}
        <App />
    </BrowserRouter>
);
