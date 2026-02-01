import { useState } from "react"


export function UsesA(){
    const[number,setNumber]=useState(0)

    return(
        <div>
            <button onClick={()=>setNumber(number+1)}>{number}</button>
        </div>
    )

}