import { useReducer } from "react"

function ReduserComp(){

    const reduser = (state,action)=>{
        if(action.type === "INCREMENT"){
            return state + 1;
        }
        if(action.type === "DECREMENT"){
            return state - 1;
        }
        if(action.type === "RESET"){
            return state = 0;
        }

    }
    const [count, dispatch] = useReducer(reduser,0);
    return (
        <>
        <h1>{count}</h1>
        <button onClick={()=>{dispatch({type:"INCREMENT"})}}>INCREAMENT</button>
        <button onClick={()=>{dispatch({type:"DECREMENT"})}}>DECREMENT</button>
        <button onClick={()=>{dispatch({type:"RESET"})}}>RESET</button>
        
        </>
    )
}

export default ReduserComp;