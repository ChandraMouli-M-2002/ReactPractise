import React,{useState} from "react";
import TodoItem from "./todoItem";

const Crud = () => {
  const [items, setItems] = useState([
    { id: 1, label: 'HTML&CSS', checked: true },
    { id: 2, label: 'JavaScript', checked: false },
    { id: 3, label: 'React Js', checked: true },
  ]);
  const [newItem, setNewItem] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [currentEleId, setCurrentEleId] = useState(null);

  const handleChange = (e) => setNewItem(e.target.value);
  console.log('Parent Component')
  const handleCheckChange = React.useCallback((id) => {
    setItems((prev) =>
      prev.map((item) => item.id === id ? { ...item, checked: !item.checked } : item)
    );
  }, []);

  const handleEdit = React.useCallback((id) => {
    let newelement = items.find((item) => item.id === id);
    setNewItem(newelement.label);
    setCurrentEleId(id);
    setIsEditing(true);
  }, [items]);

  const handleDelete = React.useCallback((id) => {
    setItems((prev) => prev.filter((item) => item.id !== id).map((item, index) => ({ ...item, id: index + 1 })));
  }, []);

  const handleAddOrUpdate = () => {
    if (isEditing) {
      setItems((prev) =>
        prev.map((item) => item.id === currentEleId ? { ...item, label: newItem } : item)
      );
      setNewItem("");
      setIsEditing(false);
    } else {
      if (newItem.length > 0) {
        setItems((prev) => [...prev, { id: prev.length + 1, label: newItem, checked: false }]);
        setNewItem("");
      }
    }
  };

  return (
    <div style={{height:'90vh',display:'flex',alignItems:'center',justifyContent:'center',padding:'40px'}}>
      <div style={{border:'1px solid grey',width:'50%',height:'100%',display:'flex',flexDirection:'column'}}>
        <header style={{backgroundColor:'blue',height:'50px',color:'white',fontSize:'25px',fontWeight:'bold',display:'flex',alignItems:'center',justifyContent:'center'}}>TodoList</header>
        <main style={{flexGrow:1,display:'flex',justifyContent:'center',padding:'20px'}}>
          <div style={{width:'50%',display:'flex',gap:'20px',flexDirection:'column'}}>
            <div style={{display:'flex',gap:'10px',height:'50px'}}>
              <input style={{flexGrow:2, fontSize: '25px' }} type="text" value={newItem} onChange={handleChange} />
              <button style={{flexGrow:1}} onClick={handleAddOrUpdate}>{isEditing ? "Save" : "Add"}</button>
            </div>
            <div>
              <ul>
                {items.map((item) => (
                  <TodoItem 
                    key={item.id} 
                    item={item} 
                    onCheckChange={handleCheckChange} 
                    onEdit={handleEdit} 
                    onDelete={handleDelete} 
                  />
                ))}
              </ul>
            </div>
          </div>
        </main>
        <footer  style={{backgroundColor:'blue',height:'50px',color:'white',fontSize:'25px',fontWeight:'bold',display:'flex',alignItems:'center',justifyContent:'center'}}>@|CopyRight</footer>
      </div>
    </div>
  );
};

export default Crud;
