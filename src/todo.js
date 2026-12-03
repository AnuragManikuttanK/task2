import { createSlice } from "@reduxjs/toolkit";

const todoSlice=createSlice({
    name:"todo",
    initialState:{
        todo:[]
    },
    reducers:{
        addtodo:(state,action)=>{
            state.todo.push(action.payload);
        },
        edittodo:(state,action)=>{
            const item=state.todo.find((item)=>item.id===action.payload.id);
            if(item){
                item.title=action.payload.title;
            }
        },
        deletetodo:(state,action)=>{
           state.todo=state.todo.filter((item)=>item.id!==action.payload);
        }
    }
})

export const {addtodo,edittodo,deletetodo}=todoSlice.actions;
export default todoSlice.reducer;