
import React from "react";
import ProdSup from "./supProd";
import { Link } from "react-router-dom";
function Prod()
{
   
    var SupProducts=[
        {id:1,name:'prod1',image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRB64vSzXX5JoX6hdv-KdFbcM-3lp8T7xBX8Q&s',price:7,description:'pro'},
         {id:2,name:'prod2',image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRB64vSzXX5JoX6hdv-KdFbcM-3lp8T7xBX8Q&s',price:7,description:'pro'},
          {id:3,name:'prod3',image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRB64vSzXX5JoX6hdv-KdFbcM-3lp8T7xBX8Q&s',price:7,description:'pro'}
    ]
    return(
        <div>
         {SupProducts.map((item)=><li key={item.id}>



              <div>
                <h3>{item.name}</h3>
                <img width={200} src={item.image}/>
                <Link to='/ps' state={item}>Seemore</Link>
              </div>
         </li>)


         }

          {/* <ProdSup x={SupProducts}/> */}
        </div>


    )
}
export default Prod;