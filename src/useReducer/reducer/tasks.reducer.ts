
interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

interface TaskState {
    todos : Todo[];
    length : number;
    completed : number;
    pending : number
}

export type TaskAction = 
| { type: 'ADD_TODO', payload : string }
| { type: 'TOGGLE_TODO', payload : number }
| { type: 'DELETE_TODO', payload : number };

export const getTasksInicialState = (): TaskState => {

    const localStorageState = localStorage.getItem('task-state')

    if(!localStorageState){
        return {
            todos : [],
            length : 0,
            completed : 0,
            pending : 0
        }
    }

    // ! El objeto puedo haber sido modificado
    return JSON.parse(localStorageState);

}

export const taskReducer = (
    state : TaskState,
    action: TaskAction
):TaskState => {

    switch(action.type){

        case 'ADD_TODO':{
            const newTodo : Todo = {
                id: Date.now(),
                text: action.payload,
                completed : false
            }

            // ! No se debe de hacer
            //state.todos.push(newTodo)

            return {
                ...state,
                todos: [...state.todos, newTodo],
                length : state.todos.length +1,
                pending : state.pending + 1
            };
        }
            
        case 'TOGGLE_TODO':{
            const updatedTodos = state.todos.map( todo => {
                if(todo.id === action.payload){
                    return {...todo, completed: !todo.completed}
                }
                return todo;
            });

            const completedUpdatedTodos = updatedTodos.filter((todo) => todo.completed).length;
            const pendingUpdatedTodos = updatedTodos.length - completedUpdatedTodos;

            return {
                ...state,
                todos: updatedTodos,
                completed: completedUpdatedTodos,
                pending : pendingUpdatedTodos
            };
        }

        case 'DELETE_TODO':{
            const currentTodos = state.todos.filter((todo) => todo.id != action.payload);
            const completedTodos = currentTodos.filter((todo) => todo.completed).length;
            const pendingTodos = currentTodos.length - completedTodos;

            return {
                ...state,
                todos : currentTodos,
                length : currentTodos.length,
                completed: completedTodos,
                pending : pendingTodos
            };
        }
        default:
            return state;
    }

}