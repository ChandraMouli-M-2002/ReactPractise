
import React from 'react'

const aync = () => {

    function abc(){
    const xyz= fetch('https://dummyjson.com/products')
     .then(res => res.json())
     .then(data =>console.log(data,"After Promise"))
     .catch((error)=>console.log("error"))
     .finally(()=>{console.log('finnaly')})
     console.log(xyz,'ERTTETERTER');
    }

abc();

console.log("outter logging")

//  const showUser = async() => {
//     try{
//         console.log("before async");
//       const user=await fetch('https://dummyjson.com/products');
//       console.log(user,'after async');
//     }catch(error){
//        console.log(error)
//     }finally{
//         console.log("finallhy")
//     }
// }

// showUser();
console.log("outter logging")


  return (
    <div>aync</div>
  )
}

export default aync