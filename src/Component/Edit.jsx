import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
function Edit(){
    const{id}=useParams();
    console.log(id);
    const navigate=useNavigate();

    const[record,setrecord]=useState({});
    async function getsingledata(){
        const d=await axios.get('https://686f60ff91e85fac42a0c0c7.mockapi.io/table/'+id);
        console.log(d.data);
        setrecord(d.data);
       

    }
    useEffect(()=>{
        getsingledata();
    },[])
    async function handlerupdate(){
        const r=await axios.put('https://686f60ff91e85fac42a0c0c7.mockapi.io/table/'+id,record);
        console.log(r);
        navigate('/fetch');


    }
    return(
       <div>
        <table cellPadding={10}>
            <tr>
                <td>Title</td>
                <td><input type="text" value={record.title} onChange={(e)=>setrecord({...record,title:e.target.value})} /></td>
            </tr>
            <tr>
                <td>Price</td>
                <td><input type="text" value={record.price}  onChange={(e)=>setrecord({...record,price:e.target.value})}/></td>
            </tr>
            <tr>
                <td>Description</td>
                <td><input type="text" value={record.description}  onChange={(e)=>setrecord({...record,description:e.target.value})} /></td>
            </tr>
            <tr>
                <td>Quantity</td>
                <td><input type="text" value={record.quantity} onChange={(e)=>setrecord({...record,quantity:e.target.value})} /></td>
            </tr>
            <tr>
                <td><button onClick={handlerupdate}>update</button></td>
            </tr>
        </table>
       </div>
    )
}
export default Edit;