import { createSlice, nanoid } from "@reduxjs/toolkit"; // nanoid generates a unique ID 

const initialState = {
    todos: []
}

export const todoSlice = createSlice({ // Step 2 Create Reducer
    name: 'todos',
    initialState,
    reducers: { // add functions to perform tasks
        addTodo: (state, action) => {
            const todo = {
                id: nanoid(),
                text: action.payload
            }
            state.todos.push(todo)
        },
        removeTodo: (state, action) => {
            state.todos = state.todos.filter((todo)=> todo.id !== action.payload)  //(todo) store objects
            // filter use to overwrite the objects 
        }
    }
})


export const {addTodo, removeTodo} = todoSlice.actions //  Export the functionality of reducer

export default todoSlice.reducer // Export reducer for store