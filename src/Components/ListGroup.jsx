import Listitem from "./Listitem";

const ListGroup = ({ data,RemoveTodo,editTodo}) => {
  return (
    <ul className="list-group">
      {data.map((item) => {
        return <Listitem key={item.id} data={item}  RemoveTodo = {RemoveTodo} editTodo= {editTodo}/>;
      })}
    </ul>
  );
};

export default ListGroup;
