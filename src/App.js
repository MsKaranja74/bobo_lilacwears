import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import SignInComponent from './components/SignInComponent';
import GetProductsComponent from './components/GetProductsComponent';
import SignUpComponent from './components/SignUpComponent';
import MakePaymentComponent from './components/MakePaymentComponent';
import AddProductsComponent from './components/AddProductsComponent';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.min.js";
import NavbarComponent from './components/NavbarComponent';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <NavbarComponent />
        <header className="App-header">
          <h1>Lilac Wears</h1>
        </header>
      </div>
      <Routes>
        <Route path='/Signin' element={<SignInComponent />} />
        <Route path='/' element={<GetProductsComponent />} />
        <Route path='/signup' element={<SignUpComponent />} />
        <Route path='/makepayment' element={<MakePaymentComponent />} />
        <Route path='/addproducts' element={<AddProductsComponent />} />
        <Route path='/navbar' element={<NavbarComponent />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
