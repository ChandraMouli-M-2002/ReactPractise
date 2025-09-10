import React from 'react'
import { BrowserRouter as Router,Routes,Route, Link } from 'react-router-dom';
import Login from './Login';
import SignUp from './SignUp';
import Crud from './crud';
import Products from './Products';
import ProductList from './ProductList';
import ProductDetails from './/ProductDetails';

const SampleRoute = () => {
    let user='Kesavan';
  return (
    // <div>SampleRoute</div>
    <Router>
        <ul style={{listStyleType:'none',display:'flex',border:'1px solid black',alignItems:'center',justifyContent:'center',gap:100,backgroundColor:'green',width:'50%',borderRadius:'10px'}}>
            <li><Link to='/'>Login</Link></li>
            <li><Link to={`/signup/${user}`}>SignUp</Link></li>
            <li><Link to='/crud'>Crud</Link></li>
            <li><Link to='/products'>Products</Link></li>
        </ul>
         <Routes>
             <Route path='/' element={<Login/>}/>
             <Route path='/signup/:name' element={<SignUp/>}/>
             <Route path='/products' element={<Products/>}>
                <Route index element={<ProductList/>}/>
                <Route path='list' element={<ProductList/>}/>
                <Route path='details' element={<ProductDetails/>}/>
             </Route>
             <Route path='/crud' element={<Crud/>}/>
         </Routes>
    </Router>
  )
}

export default SampleRoute