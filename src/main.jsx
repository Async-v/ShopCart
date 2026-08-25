import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ProductsContext } from './context/ProductsContext.jsx'
import AppRoutes from './routes/AppRoutes.jsx'
import { Provider } from 'react-redux'
import { store } from './store/Store.jsx'

createRoot(document.getElementById('root')).render(
    <Provider store={store}>
        <ProductsContext>
            <AppRoutes />
        </ProductsContext>
    </Provider>
)
