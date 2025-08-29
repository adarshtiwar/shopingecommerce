import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { BrowserRouter } from 'react-router-dom';
import ShopContextProvider from './content/ShopContext.jsx'; // Corrected the import
import 'bootstrap/dist/css/bootstrap.min.css';

createRoot(document.getElementById('root')).render(
  (
    <BrowserRouter>
      <ShopContextProvider> {/* Corrected the wrapper */}
        <App />
      </ShopContextProvider>
    </BrowserRouter>
  )
);
