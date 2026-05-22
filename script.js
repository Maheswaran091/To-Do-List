let button = document.getElementById("add")
let input = document.getElementById("input")
let todolist = document.getElementById("todolist")
let to=document.getElementById("to")

let arr = []
// Show the 
window.onload = () => {
    let todos = JSON.parse(localStorage.getItem('Todos'))
    console.log(todos)
    todos.forEach(todo => addtodo(todo))
}

// This is ADD Button
button.addEventListener('click', () => {
    arr.push(input.value)
    addtodo(input.value)
    localStorage.setItem('Todos', JSON.stringify(arr))
    input.value = ''
    console.log(arr)
    

})

// This is Enter Key
input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        arr.push(input.value)
        addtodo(input.value)
        localStorage.setItem('Todos', JSON.stringify(arr))
        input.value = ''
        console.log(arr)
        event.preventDefault();
        to.style.display="block"
    }
});

function addtodo(todo) {
    let para = document.createElement('p')
    para.innerText = todo;
    todolist.appendChild(para)
    para.addEventListener('click', () => {
        para.style.textDecoration = 'line-through'
        para.style.cursor = 'pointer'
        para.className = 'para'
        remove(todo)
    })
    para.addEventListener('dblclick', () => {
        todolist.removeChild(para)
        para.style.cursor = 'pointer'
        remove(todo)
    })
}
function remove(todo) {
    let index = arr.indexOf(todo)
    if (index > -1) {
        arr.splice(index, 1)
    }
    localStorage.setItem('Todos', JSON.stringify(arr))
}


