
import { useState } from "react";
import Form from "./Components/Form";
import ListGroup from "./Components/ListGroup";
import Navbar from "./Components/Navbar";

const App = () => {
  
  const [data ,setData] = useState([
    {
      id: 1,
      text: " some task 1",
    },
    {         
      id: 2,
      text: "some task 2",
    },
    {
      id: 3,
      text: "some task 3",
    },
    {
      id: 4,
      text: "some task 4",
    },
  ]
);

const[edit , setEdit] = useState({
  data : {},
  isedit : false,
})




  // edit todo
  const editTodo = (data)=>{
    setEdit({
      data : data,
      isedit : true,
    })
  }

  // remove todo
  const RemoveTodo = (id)=>{
  setData(data.filter(item =>{
    if(item.id !== id){
      return item;
    }
  }))
  }

  // add todo
  const addTodo = (text)=>{
    setData([{id : crypto.randomUUID() ,text}, ...data])
  }


  const [count , setCount] = useState(0)
  const IncreseCount = () =>{
    
    if(count>=10){
      setCount(0)
    }
    else{
     setCount(count + 1)
    }
  }
  const DecreseCount = ()=>{
    if(count<=0){
      setCount(10)
    }
    else{
   setCount(count-1)
    }
  }

  // update todo
  const updateTodo = (updatedTodo)=>{
   setData(data.map(item =>{
    if(item.id === updatedTodo.id){
      return updatedTodo
    }
    else{
      return item
    }
   }))

   setEdit({
    data : {},
  isedit : false,
})
  }

  const [theme,setTheme] = useState(false)

  const ChangeTheme = ()=>{
    if (theme) {
      setTheme(false)
    } else {
      setTheme(true)
    } 
  }

  return (
    <>
      <Navbar />
      <div style={{backgroundColor : theme? "gray": "white"}} className="container">
        <h1>{count}</h1>
        <button onClick={()=>{IncreseCount()}}>increse</button>
        <button onClick={()=>{DecreseCount()}}>Decrese</button>
        <button onClick={()=>{ChangeTheme()}}>Change Theme</button>
        <Form addTodo = {addTodo}  edit= {edit} updateTodo = {updateTodo}/>
        <ListGroup data = {data} RemoveTodo={RemoveTodo} editTodo = {editTodo} />
      </div>
    </>
  );
};

export default App;
