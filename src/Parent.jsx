import { useCallback, useState } from "react"
import Child from "./SubFolder/Child"


const Parent = ()=>{
    const [count, setCount] = useState(0)

    const clickHandler = useCallback(()=>{
    console.log('Click me button clicked');
}, []);

    return(
        <>
        <h2>ParentNew component</h2>
        <button onClick={()=>setCount(count+1)}>Increase</button>
        <h3>{count}</h3>
        <Child handleClick={clickHandler}/>
        </>
    )
}
export default Parent