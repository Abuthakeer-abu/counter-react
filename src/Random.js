import { useState } from "react";

function Random()
{
    const [count,setmycount] = useState(0)

    const generateRandom=()=>
    {
        const randomNum = Math.floor(Math.random()*100)+1
        setmycount(randomNum)
    }
    return(
    <div>
        <h1>Generete Random Number</h1>
        <h1 style={{paddingLeft:"80px"}}>{count}</h1>
        <button style={{backgroundColor:"skyblue", borderRadius:"10px"}} onClick={generateRandom}>Generate Random Number</button>
    </div>)
}
export default Random