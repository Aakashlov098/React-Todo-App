const Listitem = ({data ,RemoveTodo,editTodo} )=>{
    return(
        <li className="list-group-item">
         <div>
          <p>{data.id}</p>
          <h2>{data.text}</h2>
         </div>
         <div>
          <button className="edt-btn" onClick={()=>editTodo(data)}> Edit</button>
          <button className="del-btn" onClick={()=>RemoveTodo(data.id)}>Delete</button>
         </div>
        </li>
    )
}

export default Listitem 