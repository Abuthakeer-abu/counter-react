import { useState } from "react";

function Counter()
{
    const [count,setcount] = useState(0)
    const increment=()=>
    {
        setcount(count+1)
    }
    const decrement=()=>
    {
        setcount(count-1)
    }
    return(
    <>
    <h1>Count Inc & Dec</h1>
    <h1 style={{paddingLeft:"32px"}}>{count}</h1>
    <button style={{backgroundColor:"greenyellow", borderRadius:"10px"}} onClick={increment}>INC</button>
    <button style={{backgroundColor:"red", borderRadius:"10px",}} onClick={decrement}>DEC</button>
    </>)
}
export default Counter