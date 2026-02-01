import { useState } from "react"

export function RenderCondicional(){
    const [count,setConut]=useState(0)
    const[hide, setHide]=useState(false)
    return(
        <div>
            {hide && <p>Teste</p>}
            {!hide && <p>Teste2</p>}
            {hide
            ?<p>Teste1</p>
            :<p>Teste2</p>
            }
            <button onClick={()=>setConut(count+1)}>
                {count}
            </button>
             <button onClick={()=>setHide(!hide)}>
                alternar
            </button>
        </div>
    )
}