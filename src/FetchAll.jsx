import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function FetchAll(){
    const[ok,setok]=useState(true);
    const[data,setdata]=useState([]);
    const navigate=useNavigate();
    async function getdata(){
        const d= await axios.get('https://686f60ff91e85fac42a0c0c7.mockapi.io/table');
        console.log(d);
        setdata(d.data);
       


    }
    useEffect(()=>{
        getdata();
    },[ok])


    async function handlerdelete(id){
        const r=await axios.delete('https://686f60ff91e85fac42a0c0c7.mockapi.io/table/'+id)
        console.log(r);
        setok(!ok);


    }
    return(
        <>
        <button onClick={()=>navigate('/service')}>Add new list</button>
        <table border={1} cellPadding={10}>
            <thead>
                <tr>
                    <td>Id</td>
                    <td>Title</td>
                    <td>Price</td>
                    <td>Desciption</td>
                    <td>Qty</td>
                    <td>E</td>
                    <td>D</td>
                </tr>
            </thead>
            <tbody>
                {
                    data.map(item=>(
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.title}</td>
                            <td>{item.price}</td>
                            <td>{item.description}</td>
                            <td>{item.quantity}</td>
                            <td><button onClick={()=>navigate('/edit/'+item.id)}>Edit</button></td>
                            <td><button onClick={()=>handlerdelete(item.id)}>Delete</button></td>
                        </tr>
                    ))
                }
            </tbody>
        </table>
        </>
    )
}
export default FetchAll;