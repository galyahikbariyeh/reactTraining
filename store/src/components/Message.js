import { Link } from 'react-router-dom';
import React from 'react';
function Message(){
    var [message,setamaessage]=React.useState('');
    return(
        <div>
            <h1> {message}</h1>
            <button onClick={()=>{
                setamaessage("Welcome to React!")

            }}>Show</button>
           
        </div>
    )
}
export default Message;