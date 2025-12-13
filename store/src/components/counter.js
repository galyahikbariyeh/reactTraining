import React from "react";
export default function Counter(){
    // ما بين الاقواس هو القيمه الابتدائية
    // cls command :clear the whole terminal
    var [count, setCount]=React.useState(0);
    return(
        <>
     <p>this is count = {count}</p>
     <button onClick={()=>{
        setCount(count+1)
     }}>click</button>
     
        </>
    )
}