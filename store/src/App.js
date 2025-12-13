import logo from './logo.svg';
import './App.css';
import Nav from './components/nav';
import ClassPage from './components/classComponent';
import Counter from './components/counter';
import Footer from './components/footer';
import Home from './components/home';
import Product from './components/products';
import {BrowserRouter  , Route,Routes} from 'react-router-dom';
import Message from './components/Message';
import SupProduct from './components/SupProduct';
import Prod from './components/prod';
import ProdSup from './components/supProd';
function App() {
  // pass value from componet to anther

  return (
   <BrowserRouter>
   {/* <Message/> */}
    <Nav/>
   <Routes>
   
     <Route path='/' Component={Home}/>
          <Route path='/prod' Component={Product}/>
            <Route path='/p' Component={Prod}/>
             <Route path='/ps' Component={ProdSup}/>

            <Route path='/Sprod' Component={SupProduct}/>

         {/* <Product/> */}
   </Routes>
     <Footer/>
   </BrowserRouter>
      
      
     
    
  );
}

export default App;
