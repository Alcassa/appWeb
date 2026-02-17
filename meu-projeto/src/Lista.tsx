import { useState } from "react"
import { InputAdd } from "./components/InputAdd";
import { TodoItem } from "./components/TodoItem";
import { List } from "./components/List";

export function Lista(){

        const [list,setList] =useState([
        {id:'1',label:'fazer cafe',complete:false},
        {id:'2',label:'fazer cafe',complete:false},
        {id:'3',label:'fazer cafe',complete:false}
    ])
       const handleAdd = (value:string) => {
        setList([
        ...list,{id:(list.length+1).toString(),label:value,complete:false}])
    }

     const handleComplete= (id:string) => {
        setList([...list.map(item=> ({
            ...item,
            complete: item.id=== id? true:item.complete
        }))])
    }
     const handleRemove= (id:string) => {
        setList([
        ...list.filter(item => item.id !== id)])
    }


    return(
        <div>
           <InputAdd onAdd={handleAdd}/>
           
            <List>
               {list.map((listItem) => (
                <TodoItem 
                id={listItem.id}
                label={listItem.label}
                complete={listItem.complete}

                onComplete={()=>handleComplete(listItem.id)}
                onRemove={()=>{handleRemove(listItem.id)}}/>
               ))}
            </List>

        </div>
    )
}
