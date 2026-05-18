import React, { useState } from 'react'

const TodoList = () => {
  const [Todos,setTodos] = useState([])
  const [Todo,setTodo] = useState("")

  function SubmitHandler(e){
    e.preventDefault()
    setTodos([...Todos,Todo])
    setTodo("")
  }

  function ChangeHandler(e){
    const data = e.target.value
    if (data) {
      setTodo(data)
    }
  }

  return (
    <div>
      <form onSubmit={SubmitHandler}>
        <label htmlFor='todo'>Enter Todo</label>
        <input id='todo' value={Todo} name='todo' placeholder='Enter The Todo' onChange={ChangeHandler}></input>
        <button type='submit'>Add Todo</button>
      </form>
      <div>
        <h1>Todo</h1>
        <div>{
          Todos.map((t)=>(
            <h1>{t}</h1>
          ))
          }</div>
      </div>
    </div>
  )
}

export default TodoList