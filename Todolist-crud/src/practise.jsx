// import React, { useRef, useState } from "react";

// const practise = () => {
//   const [items, setItems] = useState([
//     // { id: 1, label: "react", check: true },
//     // { id: 2, label: "javascript", check: false },
//     // { id: 3, label: "Node", check: true },
//   ]);
//   let inputRef = useRef(); 

//   const[isEditing,setIsEditing]=useState(false);
//   const[currentId,setCurrentId]=useState(null);

//   const handleDelete=(id)=>{
//      const newlist = items.filter((item)=>item.id !== id).map((item,index)=>({...item,id:index+1}));
//      console.log(newlist);
//      setItems(newlist);
//   }

//   const handleChange=(id)=>{
//      const newlist=items.map((item)=>item.id==id?{...item,check:!item.check}:item);
//      setItems(newlist);
//      console.log(newlist);
//   }
 
//   const handleEdit=(id)=>{
//     const value=items.find((item)=>item.id==id);
//     inputRef.current.value=value.label;
//     setIsEditing(true);
//     setCurrentId(id)
//   }
//   const handleUpdateOrCreate=()=>{
//     if(isEditing){
//        let newlist=items.map((item)=>item.id==currentId?{...item,label:inputRef.current.value}:item);
//        setItems(newlist);
//        setIsEditing(false);
//        setCurrentId(null);
//     }else{
//         setItems([...items,{id:items.length+1,label:inputRef.current.value,check:false}])
//     }
//     inputRef.current.value="";
//   }

  

//   return (
//     <div
//       style={{
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//         height: "100%",
//         border: "2px solid black",
//       }}
//     >
//       <div style={{ border: "1px solid black", padding: "10px" }}>
//         <div sx={{ pb: 2 }}>
//           <input ref={inputRef} type="text" />
//           <button
//             onClick={handleUpdateOrCreate}
//           >
//            {isEditing?"Update":"Create"} 
//           </button>
//         </div>
//         <div style={{ }}>
//           {items.map((item) => (
//             <div key={item.id} style={{display:'flex',justifyContent:'space-between'}}>
//               <input type="checkbox" checked={item.check} onChange={()=>handleChange(item.id)} />
//               <p>{item?.label}</p>
//               <div>
//                 <button onClick={()=>handleEdit(item.id)}>edit</button>
//                 <button onClick={()=>handleDelete(item.id)}>delete</button>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default practise;


import React,{useState,useRef} from 'react'

const practise = () => {

    const[items,setItems]=useState([]);
    const[isEditing,setIsEditing]=useState(false);
    const[currentId,setCurrentEleId]=useState(null);

    const inputRef=useRef();

    const handleChange=(id)=>{
         const newItem=items.map((item)=>item.id==id?{...item,check:!item.check}:item);
         setItems(newItem);
         console.log(newItem);
    }

    const handleDelete=(id)=>{
       const newItem=items.filter((item)=>item.id !== id).map((item,index)=>({...item,id:index+1}));
       setItems(newItem);
       console.log(newItem)
       
    }

    const handlecreate=()=>{
        if(isEditing){
            const newList=items.map((item)=>item.id==currentId?{...item,label:inputRef.current.value}:item);
            setItems(newList);
            setIsEditing(false);
            setCurrentEleId(null);
        }else{
        setItems([...items,{id:items.length+1,label:inputRef.current.value,check:true}]);
        } 
        inputRef.current.value="";
    }

    const handleEdit=(id)=>{
      const value=items.find((item)=>item.id==id);
      inputRef.current.value=value.label;
      setIsEditing(true);
      setCurrentEleId (id)
    }

  return ( 
    <div>
        <input ref={inputRef} type="text" />
        <button onClick={handlecreate}>{isEditing?"Update":"create"}</button>

        {items.map((item)=>(
            <div key={item.id} style={{display:'flex',}}>
            <input checked={item.check} type="checkbox" onChange={()=>handleChange(item.id)} />
            <p>{item?.label}</p>
            <button onClick={()=>handleEdit(item.id)}>edit</button>
            <button onClick={()=>handleDelete(item.id)}>delete</button>
        </div>
        ))}
    </div>


  )
}

export default practise