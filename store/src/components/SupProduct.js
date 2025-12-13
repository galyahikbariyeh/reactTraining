// import supproduct list as props

import React from "react";
import { useLocation } from "react-router-dom";

export default function SupProduct(props){
    const location=useLocation()
    const [SupProduct,setSupProduct]=React.useState(location.state)
    return(
        <>
        <h1>SupProduct</h1>
        <h3>{SupProduct.name}</h3>
        <img width={200} src={SupProduct.image}/>
        <p>Price:{SupProduct.price}</p>
          <p>DEs:{SupProduct.description}</p>
        </>
    )
}