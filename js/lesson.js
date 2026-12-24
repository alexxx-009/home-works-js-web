const todoCard = document.querySelector('.todo_card')
const todoPrev = document.querySelector('#todo-prev')
const todoNext = document.querySelector('#todo-next')

const TODO_URL = 'https://jsonplaceholder.typicode.com/todos'
const TODO_COUNT = 200
let todoId = 1

const loadTodo = async (id) => {
    try {
        const response = await fetch(`${TODO_URL}/${id}`)
        const todo = await response.json()
        todoCard.innerHTML = `
            <p>${todo.title}</p>
            <span>id: ${todo.id}</span>
            <p style="color: ${todo.completed ? 'green' : 'red'}">${todo.completed}</p>
        `
    } catch (error) {
        console.log(error)
    }
}

const changeTodo = (step) => {
    todoId = ((todoId - 1 + step + TODO_COUNT) % TODO_COUNT) + 1
    loadTodo(todoId)
}

if (todoCard) {
    todoPrev.onclick = () => changeTodo(-1)
    todoNext.onclick = () => changeTodo(1)
    loadTodo(todoId)
}
