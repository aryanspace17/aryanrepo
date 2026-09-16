
import './App.css';
import Navbar from './components/ Navbar';
import ProductList from './components/ProductList'
import product from './components/Product';
import React, { useState } from 'react';
import Footer from './components/Footer';
import AddItem from './components/AddItem';

function App() { 
  const products = [
    {
      price: 99778,
      name : "I Phone 17 Pro",
      quantity : 0,
    },
    {
      price: 59000,
      name : "I Phone 15 +",
      quantity : 0,
    },
    {
      price: 85000,
      name : "I Phone 16 Pro", 
      quantity : 0,
    }
  ]
  let [productlist , setProductList] = useState(products);

   const incrementQuantity = (index) => {
    let newProductList = [...productlist];
    newProductList[index].quantity ++;
    setProductList(newProductList);
  };
   const decrementQuantity = (index) => {
    let newProductList = [...productlist];
    newProductList[index].quantity >  0 ? newProductList[index].quantity-- 
    :(newProductList[index].quantity = 0);
    setProductList(newProductList);
  };

  const resetQuantity = () => {
    let newProductList = [...productlist];
    newProductList.forEach((product) => {
      product.quantity = 0;
    })
    setProductList(newProductList);
  };
  
   
  const totalAmount = productlist.reduce((total,product)=>{ 
    return total + product.price * product.quantity;
  },0);


  const removeItem = (index) => {
    let newProductList = [...productlist];
    let newtotalAmount = totalAmount ;
    
    newProductList.splice(index  ,1);
    setProductList(newProductList);
    
  };
   
   const addItem = (name,price) => {
   let newProductList = [...productlist];
    newProductList.push({
    price: price,
    name : name,
    quantity : 0,
   });
   setProductList(newProductList);
  }

  return (
     <>
     <Navbar/>
     <AddItem addItem={addItem}/>
     <main className='container mt-5'>
     <ProductList productList ={productlist } incrementQuantity={incrementQuantity} decrementQuantity={decrementQuantity}  removeItem={removeItem} />
     </main>
     <br></br>
     <Footer totalAmount={totalAmount} resetQuantity={resetQuantity} />
    
     </>
  );

 }

export default App;
