import { useState } from "react"
import { InputAdd } from "./components/InputAdd";

export function Lista(){
    const [list,setList]=useState([
{id:'1', label:'fazer café',complete:false},   
{id:'2', label:'fazer café',complete:false},   
{id:'3', label:'fazer almoço',complete:false},    
{id:'4', label:'fazer janta',complete:false}    
]);
    return(
        <div>
           <InputAdd 
            onAdd={(value)=>setList([
                ...list,{id:(list.length+1).toString(),label:value,complete:false}
            ])}
           />
           
            <ol>
               {list.map((listItem) => (
                <li key={listItem.id}>
                    {listItem.label}

                    {listItem.complete?' concluido':''}

                    <button onClick={
                        ()=>setList([
                            ...list.map(item=>  ({
                                ...item,
                                complete:item.id===listItem.id?true:item.complete}))
                                ])}>
                        concluido
                    </button>
                    <button onClick={()=>setList([...list.filter(item=>item.id !==listItem.id)])}>
                        Remover
                    </button>
                </li>
               ))}
            </ol>

        </div>
    )
}