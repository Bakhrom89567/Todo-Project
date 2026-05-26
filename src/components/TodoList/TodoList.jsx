
import { useState } from "react";
import{ Button} from 'react-bootstrap';
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  FaTrash,
  FaEdit,
  FaSave,
  FaLock,
  FaLockOpen
} from "react-icons/fa";

// import {
//   faSave,
//   faTrash,
//   faEdit,
//   faLock,
//   faLockOpen
// } from "@fortawesome/free-solid-svg-icons";
import s from './TodoList.module.css'

const TodoList = ({ todo, setTodo }) => {

const [edit, setEdit] = useState(null);
const [value, setValue] =useState('')

  console.log(todo);
  function deleteTodo(id){
      let newTodo = [...todo].filter(item=>item.id!=id)
      setTodo(newTodo)
  }

  function statusTodo(id){
      let newTodo = [...todo].filter(item=>{
        if(item.id ==id){
            item.status = !item.status
        }
        return item
      })
      setTodo(newTodo)
  }
  
  function editTodo(id, title){
    setEdit(id)
    setValue(title)
  }
  function saveTodo(id){
    let newTodo = [...todo].map(item=>{
        if(item.id ==id){
            item.title= value;
        }
        return item;
    })
    setTodo(newTodo)
    setEdit(null)
  }

  return (
    <div>
      {todo.map(item => (
        <div key={item.id} className={s.listItems}>
            {
                edit == item.id ? 
                <div>   
                  <input type="text" value={value} 
                  onChange={(e)=>setValue(e.target.value)}/>
                    
                </div> :
                  <div className={!item.status ? s.close : ''}>{item.title}</div>
            }
            {
                edit == item.id ?
                <div> 
                    <Button onClick={()=>{saveTodo(item.id)}} size="sm">< FaSave/></Button>
                </div> :
                <div>
                    <Button onClick={()=>deleteTodo(item.id)} size="sm"  disabled={!item.status}><FaTrash /></Button>
                    <Button onClick={()=>editTodo(item.id, item.title)} className={s.btn} size="sm"   disabled={!item.status}><FaEdit/></Button>
                    <Button onClick={()=>statusTodo(item.id)} className={s.btn} size="sm">
                      {
                        item.status ? <FaLockOpen/>  :  <FaLock/>
                      }
                    </Button>
                </div>
            }
        
         
        </div>
      ))}
    </div>
  );
};

export default TodoList;