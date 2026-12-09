import React from 'react'

function Map1() {
    const name = ["selvi","amudha","vazeema","paithra","madhee"];
  return (
    <div>
        {name.map((item,index)=>{
            return  <p key={index}>{index}{item}</p>
        })}
    </div>
  )
}
export default Map1;
