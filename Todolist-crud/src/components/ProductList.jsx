import React,{useEffect, useState} from 'react'

const ProductList = () => {

    let[Products, setProducts]=useState([]);

    useEffect(()=>{
        fetch("http://localhost:5000/products",{method:"GET"})
        .then((response)=>{return response.json()})
        .then((data)=>{setProducts(data)})
    },[]);

    // console.log(Products,"df");
    //json-server --watch db.json --port 5000  
  return (
    <div>
        <h1>ProductList</h1>
        <section style={{width:'99vw',display:'flex', alignItems:'center',justifyContent:'center',flexWrap:'wrap',gap:'10px',padding:'10px'}}>
            {
                Products.map((product)=>
                   <div style={{flexGrow:1,border:'1px solid grey',display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center'}}>
                      <img src={product.images} width={200} height={200}/>
                      <h1>{product.category}</h1>
                      <h3>Price-{product.price}</h3>
                   </div>
                 )
            }
        </section>
    </div>

  )
}

export default ProductList