import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ProductsContext } from './context/ProductsContext.jsx'
import AppRoutes from './routes/AppRoutes.jsx'

createRoot(document.getElementById('root')).render(
    <ProductsContext>
        <AppRoutes />
    </ProductsContext>
)
