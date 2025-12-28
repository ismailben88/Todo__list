import { Todo } from "../page/Todo";

export const ReducerFunction = (state, action) => {
    switch(action.type){
           case "ADD_TODO" : 
        return ({ ...state,todo:[...state.todo,action.payload]}); 
      case "DELETE_TODO":
        return {...state , todo :state.todo.filter((todo) => todo.id != action.payload)};    
      case "EDIT_TODO": 
        return {
          ...state,
          todo: state.todo.map(t => 
            (t.id === action.payload.id) ? 
            {...t ,text:action.payload.text} :t  
          )
        };  
      case "TOGGLE_TODO":  
        return {
          ...state,
          todo: state.todo.map((t) =>
            t.id === action.payload.id ? { ...t, completed: !t.completed } : t
          ),
        }; 
      default:
        return state;  
    } 


}