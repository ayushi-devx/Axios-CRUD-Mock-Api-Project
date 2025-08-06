import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Service(){
    const[title,settitle]=useState('');
    const[price,setprice]=useState('');
    const[description,setdescription]=useState('');
    const[qty,setqty]=useState('');
    const navigate=useNavigate();
    async function handlerAddNewRecord(){
        const product={title,price,description,qty};
        console.log(product);
        const r=axios.post('https://686f60ff91e85fac42a0c0c7.mockapi.io/table',product);
        r.then((arg)=>{
            console.log(arg);
            navigate('/fetch');
        }).catch(err=>{
            console.log(err);
        })
    }
    return(
      <div>
        <h1>
            Add new record
            </h1>
            Title: <input type="text"  onChange={(e)=>settitle(e.target.value)} /><br></br>
            Price: <input type="text" onChange={(e)=>setprice(e.target.value)} /><br></br>
            Description:  <input type="text" onChange={(e)=>setdescription(e.target.value)} /><br></br>
            Quantity: <input type="text"  onChange={(e)=>setqty(e.target.value)} /><br></br>
            <button onClick={handlerAddNewRecord}>Add new record</button>
        
      </div>
    )
}
export default Service;