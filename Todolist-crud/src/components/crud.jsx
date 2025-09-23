// import React,{useState} from 'react'

// const crud = () => {

//   const[items,setItems]=useState([
//      {id:1, label:'HTML&CSS', checked:true},
//      {id:2, label:'JavaScript', checked:false},
//      {id:3, label:'React Js', checked:true},
//     ]);
   
//     const[newItem, setNewItem]=useState("");
//     const[isEditing, setIsEditing]=useState(false);
//     const[currentEleId,setCurrentEleId]=useState(null);

//     let handleChange=(e)=>{
//       console.log('dddd')
//          setNewItem(e.target.value)
//     }
    
//     let handlecheckchange=(id)=>{
//       let newlistitem= items.map((item)=>item.id===id?{...item,checked:!item.checked}:item);
//       setItems(newlistitem);
//     }

//     let handleEdit=(id)=>{
//       let newelement=items.find((item)=>item.id==id);
//       setNewItem(newelement.label);
//       setCurrentEleId(id);
//       setIsEditing(true);
//     }
//     let handledelete=(id)=>{
//       let newItemList=items.filter((item)=>item.id !== id).map((item,index)=>{return{...item,id:index+1}})
//       setItems(newItemList);
//     }
//     let handleaddorupdate=()=>{
//       if(isEditing){
//         let newItemlist=items.map((item)=>item.id==currentEleId?{...item,label:newItem}:item);
//         setItems(newItemlist);
//         setNewItem("");
//         setIsEditing(false);

//       }else{
//         if(newItem.length>0){
//          setItems([...items,{id:items.length+1,label:newItem,checked:false}]);
//          setNewItem("");}
//       }
//     }

//   return (
//     <div style={{height:'90vh',display:'flex',alignItems:'center',justifyContent:'center',padding:'40px'}}>
//       <div style={{border:'1px solid grey',width:'50%',height:'100%',display:'flex',flexDirection:'column'}}>
//         <header style={{backgroundColor:'blue',height:'50px',color:'white',fontSize:'25px',fontWeight:'bold',display:'flex',alignItems:'center',justifyContent:'center'}}>TodoList</header>
//         <main style={{flexGrow:1,display:'flex',justifyContent:'center',padding:'20px'}}>
//           <div style={{width:'50%',display:'flex',gap:'20px',flexDirection:'column'}}>
//             <div style={{display:'flex',gap:'10px',height:'50px'}}>
//               <input style={{flexGrow:2, fontSize: '25px' }} type="text" value={newItem} onChange={(e)=> handleChange(e) } />
//               <button style={{flexGrow:1}} onClick={handleaddorupdate} >{isEditing?"Save":"Add"}</button>
//             </div>
//             <div>
//               <ul >
//                 {
//                   items.map((item,index)=>(
//                     <li key={index} style={{display:'flex',gap:'10px',height:'30px',padding:'10px 30px',fontSize:'25px'}}>
//                       <input type="checkbox" checked={item.checked} onChange={()=>handlecheckchange(item.id)} />
//                       <div style={{flexGrow:1}}>{item.label}</div>
//                       <div style={{display:'flex',gap:'10px',}}>
//                       <button style={{padding:'3px'}} onClick={()=>{handleEdit(item.id)}}>edit</button>
//                       <button style={{padding:'3px'}} onClick={()=>{handledelete(item.id)}}>delete</button>
//                       </div>
//                     </li>
//                   ))
//                 }
//               </ul>
//             </div>
//           </div>
//         </main>
//         <footer  style={{backgroundColor:'blue',height:'50px',color:'white',fontSize:'25px',fontWeight:'bold',display:'flex',alignItems:'center',justifyContent:'center'}}>@|CopyRight</footer>
//       </div>
//     </div>
//   )
// }

// export default crud



import React, { useState, useRef } from 'react';

const Crud = () => {
  const [items, setItems] = useState([
    { id: 1, label: 'HTML&CSS', checked: true },
    { id: 2, label: 'JavaScript', checked: false },
    { id: 3, label: 'React Js', checked: true },
  ]);

  const [isEditing, setIsEditing] = useState(false);
  const [currentEleId, setCurrentEleId] = useState(null);

  const inputRef = useRef(); // 🔑 reference to the input

  const handleCheckChange = (id) => {
    let newlistitem = items.map((item) =>
      item.id === id ? { ...item, checked: !item.checked } : item
    );
    setItems(newlistitem);
  };

  const handleEdit = (id) => {
    let element = items.find((item) => item.id === id);
    inputRef.current.value = element.label; // 👈 set input value directly
    setCurrentEleId(id);
    setIsEditing(true);
  };

  const handleDelete = (id) => {
    let newItemList = items
      .filter((item) => item.id !== id)
      .map((item, index) => {
        return { ...item, id: index + 1 };
      });
    setItems(newItemList);
  };

  const handleAddOrUpdate = () => {
    const value = inputRef.current.value.trim(); // 👈 read value only on submit
    if (!value) return;

    if (isEditing) {
      let updatedItems = items.map((item) =>
        item.id === currentEleId ? { ...item, label: value } : item
      );
      setItems(updatedItems);
      setIsEditing(false);
      setCurrentEleId(null);
    } else {
      setItems([
        ...items,
        { id: items.length + 1, label: value, checked: false },
      ]);
    }

    inputRef.current.value = ""; // clear input after add/save
  };

  console.log('padfadf')

  return (
    <div
      style={{
        height: '90vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px',
      }}
    >
      <div
        style={{
          border: '1px solid grey',
          width: '50%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <header
          style={{
            backgroundColor: 'blue',
            height: '50px',
            color: 'white',
            fontSize: '25px',
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          TodoList
        </header>
        <main
          style={{
            flexGrow: 1,
            display: 'flex',
            justifyContent: 'center',
            padding: '20px',
          }}
        >
          <div
            style={{
              width: '50%',
              display: 'flex',
              gap: '20px',
              flexDirection: 'column',
            }}
          >
            <div style={{ display: 'flex', gap: '10px', height: '50px' }}>
              <input
                ref={inputRef} // 👈 unmanaged input
                style={{ flexGrow: 2, fontSize: '25px' }}
                type="text"
                placeholder="Enter task"
              />
              <button style={{ flexGrow: 1 }} onClick={handleAddOrUpdate}>
                {isEditing ? 'Save' : 'Add'}
              </button>
            </div>
            <div>
              <ul>
                {items.map((item) => (
                  <li
                    key={item.id}
                    style={{
                      display: 'flex',
                      gap: '10px',
                      height: '30px',
                      padding: '10px 30px',
                      fontSize: '25px',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={item.checked}
                      onChange={() => handleCheckChange(item.id)}
                    />
                    <div style={{ flexGrow: 1 }}>{item.label}</div>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <button
                        style={{ padding: '3px' }}
                        onClick={() => {
                          handleEdit(item.id);
                        }}
                      >
                        edit
                      </button>
                      <button
                        style={{ padding: '3px' }}
                        onClick={() => {
                          handleDelete(item.id);
                        }}
                      >
                        delete
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </main>
        <footer
          style={{
            backgroundColor: 'blue',
            height: '50px',
            color: 'white',
            fontSize: '25px',
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          @|CopyRight
        </footer>
      </div>
    </div>
  );
};

export default Crud;
