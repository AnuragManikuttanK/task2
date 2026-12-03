import { useSelector,useDispatch } from "react-redux";
import {addtodo,edittodo,deletetodo} from './todo';
import { useState } from "react";

function App(){
    const dispatch=useDispatch();
    const todo=useSelector((state)=>state.todo.todo);

    const [note,setNote]=useState("");
    const [edit,setEdit]=useState(null);

    const handle=()=>{
        if(note.trim()==="") return;
        if(edit!==null){
            dispatch(edittodo({
                id:edit,
                title:note
            }))
        }else{
            dispatch(addtodo({
                id:Date.now(),
                title:note
            }))
        }
        setNote("");
        setEdit(null);
    }

    return(
        <>
        <input
        type="text"
        placeholder="Type anything"
        value={note}
        onChange={(e)=>setNote(e.target.value)}
        />
        <button onClick={handle}>{edit!==null ? "Update" : "Add"}</button>
        {todo.map((item)=>(
            <div key={item.id}>
                <span>{item.title}</span>
                <button onClick={()=>{setEdit(item.id); setNote(item.title)}}>Edit</button>
                <button onClick={()=>dispatch(deletetodo(item.id))}>Delete</button>
            </div>
        ))}
        </>
    )
}

export default App;