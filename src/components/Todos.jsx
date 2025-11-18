import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeTodo } from '../features/todoSlice'
import './Todos.css'

const Todos = () => {
    const todos = useSelector(state => state.todos) // useSelector is used to access 
    const dispatch = useDispatch() //useDispatch is use to dispatch something
  return (
    <>
    <div className="container">
        <div className='HandleTodos'>Todos</div>
          {todos.map((todo) => (
            <ul>
            <li key={todo.id}>
              {todo.text}
              <button onClick={() => dispatch(removeTodo(todo.id))}>X</button>
            </li>
            </ul>
          ))}

        </div>
    </>
  )
}

export default Todos