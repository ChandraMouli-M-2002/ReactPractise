import React, { useState, memo } from 'react';

const TodoItem = memo(({ item, onCheckChange, onEdit, onDelete }) => {
  console.log("Rendering:", item.label); // For checking re-renders
  console.log('Parent Component')


  return (
    <li style={{display:'flex',gap:'10px',height:'30px',padding:'10px 30px',fontSize:'25px'}}>
      <input 
        type="checkbox" 
        checked={item.checked} 
        onChange={() => onCheckChange(item.id)} 
      />
      <div style={{flexGrow:1}}>{item.label}</div>
      <div style={{display:'flex',gap:'10px'}}>
        <button style={{padding:'3px'}} onClick={() => onEdit(item.id)}>edit</button>
        <button style={{padding:'3px'}} onClick={() => onDelete(item.id)}>delete</button>
      </div>
    </li>
  );
});

export default TodoItem;
