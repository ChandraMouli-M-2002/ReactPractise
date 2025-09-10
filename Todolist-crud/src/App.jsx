
import React, { useState } from 'react' 
import './App.css'
import {Box, Button} from '@mui/material'


const App = () => {
  const[items,setItems]=useState([
   {id:1, text:'HTML&CSS', checked:true},
   {id:2, text:'JavaScript', checked:false},
   {id:3, text:'React Js', checked:true},
  ]);
  const [newItem, setNewItem]=useState("");
  const [isEditing, setIsEditing]=useState(false);
  const [currentEleId, setCurrentEleId]=useState(null);

  function handleChange(e){
    setNewItem(e.target.value)
  }

  function handleCheck(id){
   let newItemlist=items.map((item)=> item.id === id ? { ...item, checked: !item.checked } : item)
   setItems(newItemlist);
  }

  function handledelete(id){
    let newItemlist=items.filter((item)=>{return item.id !== id}).map((items,index)=>{return {...items,id:index+1}})
    setItems(newItemlist)
  }
    
  function handleisedit(id){
    let sample=items.find((item)=>item.id==id)
    setNewItem(sample.text)
    setCurrentEleId(id);
    setIsEditing(true);
  }

  let handleaddorupdated=()=>{
    if(isEditing){
       let newitems=items.map((item)=>item.id==currentEleId?{...item,text:newItem}:item)
       setItems(newitems);
       setNewItem("");
       setIsEditing(false);
    }else{
      setItems([...items,{id:items.length+1,text:newItem,checked:false}])
      setNewItem("")
    }
  }

  return (
    <Box sx={{height:'100%',border:'5px solid green ',padding:'100px'}}>
    <Box sx={{display:'flex',alignItems:'center',justifyContent:'center',border:'1px solid black',height:'100%',margin:'10px',flexDirection:'column'}}>
      <Box>
      <input type="text" value={newItem} onChange={(e)=>{handleChange(e)}}/>
      <Button onClick={handleaddorupdated}>{isEditing?'save':'Add'}</Button>
      </Box>
        <ul >
          {items.map((item)=>(
            <li key={item.id} >
              <input type='checkbox' checked={item.checked} onChange={()=>handleCheck(item.id)}/>
              <div>{item.text}</div>
              <button onClick={()=>handleisedit(item.id)}>edit</button>
              <button onClick={()=>handledelete(item.id)}>delete</button>
            </li>
          ))}     
        </ul>
    </Box>
    </Box>
  )
}

export default App
