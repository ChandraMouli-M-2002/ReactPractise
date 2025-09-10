import React from 'react'
import { Outlet ,Link} from 'react-router-dom'

const Products = () => {
  return (
    <>
    <div style={{display:'flex',gap:'10px'}}>
    <Link to='list'>List</Link>
    <Link to='details'>Details</Link>
    </div>
    <div>Products</div>
    <Outlet/>
    </>
  )
}

export default Products