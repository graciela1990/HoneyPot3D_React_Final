import './App.css';
///import { Header } from './components/Header/Header';
///import { Nav } from "./components/Nav/Nav";
import { ItemDetailContainer } from './components/ItemDetailContainer/ItemDetailContainer';
import { ItemListContainer } from './components/ItemListContainer/ItemListContainer';
import {BrowserRouter,Route,Routes} from "react-router-dom";
import { CartProvider } from './context/CartContext/CartProvider';
import { Footer } from './components/Footer/Footer';
import { Cart } from './components/Cart/Cart';
import { ProductFormContainer } from './components/adminComponents/ProductFormContainer/ProductFormContainer';
import { AdminLayout } from './layouts/AdminLayout';
import { MainLayout } from './layouts/MainLayout';
import { RutaProtegida } from './components/RutaProtegida/RutaProtegida';
import { Login } from './components/Login/Login';

function App() {
  return(
    <>
    <BrowserRouter>
        <CartProvider>
          {/*<Header/>*/}
          {/*<Nav/>*/}
          <Routes>
            <Route element = {<MainLayout/>}>
            <Route path= "/" element={<ItemListContainer/>}/>
            <Route path= "/category/:category" element={<ItemListContainer/>}/>
            <Route path="/detail/:id" element={<ItemDetailContainer/>}/>
            <Route path="/carrito" element= {<Cart/>}/>
            </Route>
          
            <Route path="/admin" element= {<AdminLayout/>}>
              <Route index element= {<Login/>}/>
              <Route 
              path="alta-productos" 
              element= {
              <RutaProtegida>
                <ProductFormContainer/>
              </RutaProtegida>
              }
              />
           </Route>

          {/*<Route path="/admin" element= {<ProductFormContainer />}/>*/}
            
          </Routes> 
        <Footer/>       
      </CartProvider> 
    </BrowserRouter>
    </>
    
  );

}

export default App
