import { useState } from "react"

//const [number, setNumber]=useState(0) 

// Componente react funcional  (agente criou Letra maiuscula)
const Test =()=>{
  return(
    <h1>Teste</h1>
  );
}

export function App() {
  return (
  <div>
    <button>aperte</button>
    <Test />
  </div>
  )
}

// função ts
const teste =()=>{
return 1+1;
}

//react hook
const useTeste=()=>{
  const [value] = useState(0)
  return value;
}
// Função que retorna html react 
const test =()=>{
  return(
    <div>Teste</div>
  );
}

