import { useEffect, useState } from "react";

const Form = ({addTodo,edit,updateTodo})=>{

  const [text,setText] = useState("")

    const handleSubmit = (e)=>{
      e.preventDefault();
      if (!edit.isedit) {
        addTodo(text)
      } else {
        updateTodo({
          id : edit.data.id,
          text : text
        })
      }
      setText("")
    }

    useEffect(()=>{
     setText(edit.data.text)
    },[edit])
    

    
    return(
         <form onSubmit={(e)=>handleSubmit(e)}>
        <input value={text} onChange={(e)=> setText(e.target.value)} type="text" required placeholder="Enter Your text" />
        <button >Save</button>
      </form>
    );
};

export default Form