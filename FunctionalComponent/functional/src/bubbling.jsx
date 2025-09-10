// import React from 'react'

// const bubbling = () => {
//  document.getElementById('parent').addEventListener("click",()=>{console.log("capturing Parent")},true)
//  document.getElementById('child').addEventListener("click",()=>{console.log("capturing child")},true)

//   return (
//     // <div onClick={()=>console.log("outerParenrt")}>
//     //   <div onClick={()=>console.log("inner Parent")}>bubbling</div>
//     // </div>
//      <div id='parent' >
//       <div id='child'>bubbling</div>
//     </div>
//   )
// }

// export default bubbling


import React, { useEffect } from 'react';

const Bubbling = () => {
  useEffect(() => {
    const parent = document.getElementById('parent');
    const child = document.getElementById('child');

    if (parent && child) {
      parent.addEventListener("click", () => {
        console.log("capturing Parent");
      }, true);

      child.addEventListener("click", () => {
        console.log("capturing Child");
      }, true);
    }

    // cleanup
    return () => {
      if (parent && child) {
        parent.removeEventListener("click", () => {}, true);
        child.removeEventListener("click", () => {}, true);
      }
    };
  }, []);

  return (
    <div id="parent">
      <div id="child">bubbling</div>
    </div>
  );
};

export default Bubbling;
