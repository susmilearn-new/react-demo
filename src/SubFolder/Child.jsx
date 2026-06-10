import React from "react";

const Child = ({ handleClick })=> {
    console.log("child render");

    return(
        <>
        <h2>ChildNew component</h2>
        <button onClick={handleClick}>Click Me</button>
        </>
    )
}
export default Child