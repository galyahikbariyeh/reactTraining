
import React from "react";
import SupProduct from "./SupProduct";
import { Link } from "react-router-dom";
function Product()
{
    const [image,setImage]=React.useState('no');
    // const handlclick=()=>{
    //    setImage(!image)
    // }
    const handlclick=()=>{
        if(image == 'no'){
            setImage('yes')
        }
        else{
            setImage('no')
        }
       
    }
    var SupProducts=[
        {id:1,name:'prod1',image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRB64vSzXX5JoX6hdv-KdFbcM-3lp8T7xBX8Q&s',price:7,description:'pro'},
         {id:2,name:'prod2',image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRB64vSzXX5JoX6hdv-KdFbcM-3lp8T7xBX8Q&s',price:7,description:'pro'},
          {id:3,name:'prod3',image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRB64vSzXX5JoX6hdv-KdFbcM-3lp8T7xBX8Q&s',price:7,description:'pro'}
    ]
    return(
        <div>
           <p>show imge</p>
           <button onClick={handlclick}>showImge</button>
          
           {
            image == 'yes' && 
                       <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRB64vSzXX5JoX6hdv-KdFbcM-3lp8T7xBX8Q&s"/>

           }
           <div>
              <h2>main product</h2>
              <ul>
                {SupProducts.map((item)=><li key={item.id}>
                    <div>
                        <h3>{item.name}</h3>
                        
                        <img width={200} src={item.image}/>
                        {/* نفسالي تحت و لكن هون بعتتها على شكل رابط */}
                        <Link to='/Sprod' state={item} >Seemore</Link>

                    </div>
                </li>)}
              </ul>
           </div>
           {/* SupProducts name of props  */}
           {/* استدعيت الكومبونينت SupProduct و بهتلها قيمه عبى شكل بروبس */}
           {/* <SupProduct SupProduct={SupProducts}/> */}
        </div>

    )
}
export default Product;