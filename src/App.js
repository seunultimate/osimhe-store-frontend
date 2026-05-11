import {BrowserRouter, Routes, Route} from 'react-router-dom';
import {useState} from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Register from './components/Register';
import Login from './components/Login';
import Dashboard from "./components/Dashboard";
import Products from "./components/Products";
import Customers from "./components/Customers";
import Sales from "./components/Sales";
import AppLayout from "./components/AppLayout";
import Analytics from "./components/Analytics";

function App() {
    const [products, setProducts] = useState([]);
    const [customers, setCustomers] = useState([]);
    const [sales, setSales] = useState([]);

  return(
      <div>
          <BrowserRouter>
              <Routes>
                  <Route path="/" element={<><Navbar /><Hero /></>} />
                  <Route path="/register" element={<><Navbar /><Register /></>} />
                  <Route path="/login" element={<><Navbar /><Login /></>} />
                  <Route path="/dashboard" element={
                      <AppLayout>
                          <Dashboard
                                  products={products}
                                  customers={customers}
                                  sales={sales}
                              />
                      </AppLayout>
                  }/>

                  <Route path="/products" element={
                      <AppLayout>
                          <Products products={products} setProducts={setProducts} />
                      </AppLayout>
                  } />
                  <Route path="/customers" element={
                      <AppLayout>
                          <Customers customers={customers} setCustomers={setCustomers} />
                      </AppLayout>
                  } />
                  <Route path="/sales" element={
                      <AppLayout>
                          <Sales sales={sales} setSales={setSales} />
                      </AppLayout>
                  } />
                  <Route path="/analytics" element={
                      <AppLayout>
                          <Analytics sales={sales} products={products} />
                      </AppLayout>
                  }/>
              </Routes>
          </BrowserRouter>
      </div>
  );
}
export default App;