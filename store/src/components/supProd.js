import React from "react";
import SupProduct from "./SupProduct";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";
function ProdSup(props)
{ const location=useLocation()
    const [supProd,setSupprd]=React.useState(location.state)
   
   
    return(
        <div>

            <h1>sup prod</h1>
              <h3>{supProd.name}</h3>
        <img width={200} src={supProd.image}/>
        <p>Price:{supProd.price}</p>
          <p>DEs:{supProd.description}</p>
          
        </div>

    )
}
export default ProdSup;