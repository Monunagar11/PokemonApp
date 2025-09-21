import { forwardRef, useId, useRef } from "react";

function ForwardRef(){
    const username = useRef(null);
    const password = useRef(null);

    const handleFormSubmit= (e)=>{
        e.preventDefault();
        console.log(username.current.value,password.current.value);
    }
    return(
        <>
        <form onSubmit={handleFormSubmit}>
            <BeforeReact19 lable="username" ref={username} />
            <BeforeReact19 lable="password" ref={password} />
            <button>submit</button> 
        </form>
        </>
    );
}

const BeforeReact19 = forwardRef((props,ref)=>{
    const id = useId();
    return(
        <div>
        <label htmlFor={id}>{props.label}</label>
        <input type="text" ref={ref} />
        </div>
    )
});


//after react 19 we don't need to use forwardRef 
// const BeforeReact19 = (props)=>{
//     const id = useId();
//     return(
//         <div>
//         <label htmlFor={id}>{props.label}</label>
//         <input type="text" ref={props.ref} />
//         </div>
//     )
// };


export default ForwardRef;