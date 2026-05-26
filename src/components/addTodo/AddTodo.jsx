import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import{Row,Col, Button, FormControl}from 'react-bootstrap';
import s from './AddTodo.module.css'


const AddTodo = ({todo, setTodo}) => {

  const [value, setValue] = useState('');  
  console.log(value)

  function saveTodo() {

  if (value.trim() === '') {
    alert('Type your Text Please!');
    return;
  }

  setTodo([
    ...todo,
    {
      id: uuidv4(),
      title: value,
      status: true
    }
  ]);

  setValue('');
}
  return (
    <Row>
      <Col className={s.addTodoForm}>
       <FormControl type="text" placeholder="Type your Task for Today!"
       value={value} onChange={ (e)=>setValue(e.target.value)}/>
       <Button onClick={saveTodo} className={s.btn}>Save</Button>
       </Col>
    </Row>
  )
}

export default AddTodo;
