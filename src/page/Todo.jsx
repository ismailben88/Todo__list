import { useReducer, useState } from "react"
import { ReducerFunction } from "../hooks/ReducerFunction" 
import { MdDelete } from "react-icons/md"; 
import { MdEdit } from "react-icons/md";
const intialState = {
 todo : []   
}
export const Todo = () => { 
    const [todos ,dispatch]=useReducer(ReducerFunction,intialState)
    const [todo, setTodo] = useState(""); 
    const [edit, setEdit] = useState({ edi: false ,id:""});
    const handeleAction = () => { 
        if (!todo.trim()) return;  
        if (!edit.edi){

            dispatch({
              type: "ADD_TODO",
              payload: {
                id:
                  todos.todo.length > 0
                    ? todos.todo[todos.todo.length - 1].id + 1
                    : 0,
                text: todo,
                completed: false,
              },
            }); 
        } else {  
           dispatch({
               type: "EDIT_TODO", payload: {
                   id:edit.id,
                   text: todo,
                   
               }
                })
        }
        
        // console.log(todo) 
        // console.log(todos) 
        setTodo(""); 
        setEdit({ edi: false, id: "" });
    } 
    const editTodo = (id) => {
        // console.log(id) 
const todoToEdit = todos.todo.find((t) => t.id === id);
setTodo(todoToEdit.text);
setEdit({ edi: true, id: todoToEdit.id });
  
   }
    
    return (
      <div className="container">
        <div className="todo-list">
          <h1>Todo List</h1>

          <div className="Todo">
            <input
                        type="text"
                        value={todo}
              onChange={(e) => setTodo(e.target.value)}
              placeholder=" Add Todo ..."
            />
                    <button onClick={handeleAction}>{(edit.edi)?"Edit":"Add"}</button>
                </div> 
                <div className="card-todos">

                    {
                        todos.todo.map(todo => {
                            
                            return (
                              <div
                                key={todo.id}
                                className="todo"
                                style={{
                                  opacity: todo.completed ? "0.5" : "1",
                                }}
                              >
                                <input
                                  type="checkbox"
                                  onChange={() =>
                                    dispatch({
                                      type: "TOGGLE_TODO",
                                      payload: { id: todo.id },
                                    })
                                  }
                                />
                                <p>{todo.text}</p>
                                <button
                                  onClick={() =>
                                    dispatch({
                                      type: "DELETE_TODO",
                                      payload: todo.id,
                                    })
                                  }
                                  className="delete"
                                >
                                  <MdDelete />
                                </button>
                                <button onClick={() => editTodo(todo.id)}>
                                  <MdEdit />
                                </button>
                              </div>
                            );
                        })
                   }

                </div>
        </div>
      </div>
    );
}