import ReactDOM from 'react-dom/client';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import 'bootstrap-icons/font/bootstrap-icons.css';


import Layout from './pages/Layout';
import Home from './pages/Home';
import Service from './pages/Service';
import Login from './pages/Login';
import Product from './pages/Product';
import Form from './pages/Form';

export default function App()
{
  return(
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout/>}>
        <Route index element={<Home/>}/>
        <Route path="service" element={<Service/>}/>
        <Route path="login" element={<Login/>}/>
        <Route path="product" element={<Product/>}/>
        <Route path="form" element={<Form/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

const r1=ReactDOM.createRoot(document.getElementById('root'))
r1.render(<App/>)