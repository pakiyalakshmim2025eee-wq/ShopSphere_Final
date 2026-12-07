import React, { useReducer } from 'react'
import { Button } from "@/components/ui/button"
const reducer = (state,action)=>{
      switch(action.type){
        case "INC":
            return {count : state.count+1};
        case "DEC":
            return {count : state.count-1};
        case "RESET":
            return {count : 0};
        default:
            return state;
        

      }
}
const Reducer = () => {
    const [state,dispatch] = useReducer(reducer,{count:0});

  return (
    <div>
        <h1>Count : {state.count}</h1>
        <Button  variant ="destructive" onClick = {()=>dispatch({type:"INC"})}>+ INCREMENT</Button>
        <tb ></tb>
        <Button  variant = "secondary" onClick = {()=>dispatch({type:"RESET"})}>0️⃣ RESET</Button>
        <tb></tb>
        <Button  variant = "ghost" onClick = {()=>dispatch({type:"DEC"})}>- DECREMENT</Button>
    </div>
  )
}

export default Reducer