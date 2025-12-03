const inputTodo = document.getElementById('inputTodo')
const listTodo = document.getElementById('listTodo')
const btnTambah = document.getElementById('btnTambah')


btnTambah.addEventListener("click", () => {
    const inputValue = inputTodo.value.trim()


    const list = document.createElement("li")
    list.textContent = inputValue

    if(!inputValue) {
        alert("todo tidak kosong")
        return null;
    }


    listTodo.appendChild(list)
    inputTodo.value = ""
})
