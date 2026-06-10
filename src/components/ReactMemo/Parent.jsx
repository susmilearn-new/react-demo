import { useState } from "react"
import Child from "./subComponent/Child"

const Parent = ()=>{
    const [count, setCount] = useState(0)
    return(
        <>
        <h2>Parent component</h2>
        <button onClick={()=>setCount(count+1)}>Increase</button>
        <h3>{count}</h3>
        <Child/>
        </>
    )
}
export default Parent