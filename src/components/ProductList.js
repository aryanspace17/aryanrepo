import React from 'react';
import Product from './Product.js'

export default function Productlist(props) {
  return (
    props.productList.length === 0 ? <h1 className='text-center'>No Products in Cart</h1> :
    props.productList.map((product,i)=>{
        return <Product product={product} key={i} 
        incrementQuantity={props.incrementQuantity} index={i} 
        decrementQuantity={props.decrementQuantity}
         removeItem={props.removeItem} />
    })
  )
}
 