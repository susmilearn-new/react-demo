import React from "react";

const Child = React.memo(()=>{
    console.log("child render");

    return(
        <>
        <h2>Child component</h2>
        </>
    )
})
export default Child