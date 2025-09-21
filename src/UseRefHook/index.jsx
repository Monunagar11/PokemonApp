import { useRef } from "react";

function UseRefHook(){
    const username= useRef(null);
    const password= useRef(null);
    console.log(username,password);

    const handleSubmitForm = (e)=>{
        e.preventDefault();
        console.log(username.current.value, password.current.value);
        
    }
    return(
        <>
        <form onSubmit={handleSubmitForm}>
            <input type="text" id="username" ref={username}/>
            <br />
            <input type="text" id="password" ref={password}/>
            <br/>
            <button>Submit</button>

        </form>
        </>
    )
}

export default UseRefHook;