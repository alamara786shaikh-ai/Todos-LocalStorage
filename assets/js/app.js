const cl = console.log

const todoForm = document.getElementById('todoForm')
const todoItemControl = document.getElementById('todoItem')
const todoList = document.getElementById('todoList')
const addTodoBtn = document.getElementById('addTodoBtn')
const updateTodoBtn = document.getElementById('updateTodoBtn')


function snackBar(msg) {
    Swal.fire({
        title: msg,
        icon: 'success',
        timer: 3000
    })
}


let todosArr = []

if (!!localStorage.getItem('todosArr')) {
    todosArr = JSON.parse(localStorage.getItem('todosArr'))
}


const uuid = () => {
    return String('xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx').replace(
        /[xy]/g,
        character => {
            const random = (Math.random() * 16) | 0
            const value = character === 'x' ? random : (random & 0x3) | 0x8
            return value.toString(16)
        }
    )
}



function onEdit(ele) {

    let EDIT_ID = ele.closest('li').id
    localStorage.setItem('EDIT_ID', EDIT_ID)

    let editObj = todosArr.find(t => {
        return t.todoId === EDIT_ID
    })

    todoItemControl.value = editObj.todoItem

    addTodoBtn.classList.add('d-none')
    updateTodoBtn.classList.remove('d-none')
}


function onRemove(ele) {

    Swal.fire({
        title: "Are you sure, you want to remove todo item?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, remove it!"

    }).then((result) => {

        if (result.isConfirmed) {

            // REMOVE_ID
            let REMOVE_ID = ele.closest('li').id
            cl(REMOVE_ID)

            // GET_INDEX
            let GET_INDEX = todosArr.findIndex(t => t.todoId === REMOVE_ID)
            cl(GET_INDEX)

            // REMOVE OBJECT FROM ARRAY
            let removeObj = todosArr.splice(GET_INDEX, 1)
            cl(todosArr)

            // UPDATE ARR IN DB(LS)
            localStorage.setItem('todosArr', JSON.stringify(todosArr))

            // REMOVE LI FROM UI
            ele.closest('li').remove()

            snackBar(
                `The Todo Item ${removeObj[0].todoItem} is removed successfully !!!`
            )
        }
    })
}


function tempalating(arr) {

    let result = ''

    arr.forEach(obj => {

        result += `
                    <li class="list-group-item d-flex justify-content-between" id='${obj.todoId}'>

                        <strong>${obj.todoItem}</strong>

                        <div>
                            <i class="fa-solid fa-pen-to-square fa-2x text-primary editTodoBtn" role="button" onclick="onEdit(this)"></i>

                            <i class="fa-solid fa-trash fa-2x text-danger" role="button" onclick="onRemove(this)"></i>
                        </div>

                    </li>
                  `
    })

    todoList.innerHTML = result
}

tempalating(todosArr)


function onTodoAdd(eve) {

    eve.preventDefault()
    cl('submit working')
    if (todoItemControl.value.length > 0) {

        let NEW_TODO_ITEM = {
            todoItem: todoItemControl.value,
            todoId: uuid()
        }

        todoForm.reset()

        // PUSH NEW_TODO_ITEM IN TODO_ARR
        todosArr.push(NEW_TODO_ITEM)

        // UPDATE ARRAY IN LS
        localStorage.setItem('todosArr', JSON.stringify(todosArr))

        // CREATE NEW LI IN UI
        let li = document.createElement('li')

        li.className = 'list-group-item d-flex justify-content-between'

        li.id = NEW_TODO_ITEM.todoId

        li.innerHTML = `
                        <strong>${NEW_TODO_ITEM.todoItem}</strong>

                        <div>
                            <i class="fa-solid fa-pen-to-square fa-2x text-primary editTodoBtn" role="button" onclick="onEdit(this)"></i>

                            <i class="fa-solid fa-trash-can fa-2x text-danger" role="button" onclick="onRemove(this)"></i>
                        </div>
                       `

        todoList.append(li)

        snackBar(`The new Todo Item ${NEW_TODO_ITEM.todoItem} added successfully`)
    }
}


function onTodoUpdate() {

    // UPDATE_ID
    let UPDATE_ID = localStorage.getItem('EDIT_ID')

    // UPDATED_OBJ
    let UPDATED_OBJ = {
        todoItem: todoItemControl.value,
        todoId: UPDATE_ID
    }
    cl(UPDATED_OBJ)
    todoForm.reset()

    // UPDATE IN TODOSARR
    let getIndex = todosArr.findIndex(t => {
        return t.todoId === UPDATE_ID
    })

    todosArr[getIndex] = UPDATED_OBJ

    // UPDATE IN DB(LOCALSTORAGE)
    localStorage.setItem('todosArr', JSON.stringify(todosArr))

    // UPDATE IN UI
    let li = document.getElementById(UPDATE_ID).firstElementChild

    li.innerText = UPDATED_OBJ.todoItem

    addTodoBtn.classList.remove('d-none')
    updateTodoBtn.classList.add('d-none')

    snackBar(`The todo item ${UPDATED_OBJ.todoItem} is updated successfully !!!`)
}


todoForm.addEventListener('submit', onTodoAdd)

updateTodoBtn.addEventListener('click', onTodoUpdate)

// todosArr == 10
// todosArr == 9























/*
const cl = console.log

const todoForm = document.getElementById('todoForm')
const todoItemControl = document.getElementById('todoItem')
const todoList = document.getElementById('todoList')
const addTodoBtn = document.getElementById('addTodoBtn')
const updateTodoBtn = document.getElementById('updateTodoBtn')

function snackBar (msg){
    Swal.fire({
        title: msg ,
        icon: 'success',
        timer: 3000
    })
}

let todosArr = []

if (!!localStorage.getItem('todosArr')) {
    todosArr = JSON.parse(localStorage.getItem('todosArr'))
}


const uuid = () => {
  return String('xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx').replace(
    /[xy]/g,
    character => {
      const random = (Math.random() * 16) | 0
      const value = character === 'x' ? random : (random & 0x3) | 0x8
      return value.toString(16)
    }
  )
}


function onEdit () {}
function onRemove (ele) {

    Swal.fire({
        title: "Are you sure, you want to remove todo item?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, remove it!"
        
    }).then((result) => {

        if (result.isConfirmed) {

            // REMOVE_ID
            let REMOVE_ID = ele.closest('li').id
            cl(REMOVE_ID)

            // GET_INDEX
            let GET_INDEX = todosArr.findIndex(t => t.todoId === REMOVE_ID)
            cl(GET_INDEX)

            // REMOVE OBJECT FROM ARRAY
            let removeObj = todosArr.splice(GET_INDEX, 1)
            cl(todosArr)

            // UPDATE ARR IN DB(LS)
            localStorage.setItem('todosArr', JSON.stringify(todosArr))

            // REMOVE LI FROM UI
            ele.closest('li').remove()

            snackBar(
                `The Todo Item ${removeObj[0].todoItem} is removed successfully !!!`
            )
        }
    })
}

function tempalating (arr){
    let result = '';
    arr.forEach(obj => {
        result += `
                    <li class="list-group-item d-flex justify-content-between" id='${obj.todoId}'>

                        <strong>${obj.todoItem}</strong>

                        <div>
                            <i class="fa-solid fa-pen-to-square fa-2x text-primary editTodoBtn" role="button" onclick="onEdit(this)"></i>
                            <i class="fa-solid fa-trash fa-2x text-danger"role="button" onclick="onRemove(this)"></i>
                        </div>
                   </li>`;
    });

    todoList.innerHTML = result;
}

tempalating(todosArr)

function onTodoAdd (eve) {
    eve.preventDefault()

    if (todoItemControl.value.length > 0){
    let NEW_TODO_ITEM = {
        todoItem : todoItemControl.value,
        todoId : uuid()
    }
     todoForm.reset()
    // PUSH NEW_TODO_ITEM IN TODO_ARR
    todosArr.push(NEW_TODO_ITEM)
    // UPDATE IN ARRAY IN LS
    localStorage.setItem('todosArr', JSON.stringify(todosArr))
    // CREATE NEW LI IN UI
    let li = document.createElement('li');
    li.className = 'list-group-item d-flex justify-content-between'
    li.id = NEW_TODO_ITEM.todoId
    li.innerHTML = `
                    <strong>${NEW_TODO_ITEM.todoItem}</strong>
                    <div>
                        <i class="fa-solid fa-pen-to-square fa-2x text-primary editTodoBtn" role="button"></i>

                        <i class="fa-solid fa-trash-can fa-2x text-danger" role="button" onclick="onRemove(this)"></i>
                    </div>
                    `
    todoList.append(li)

    snackBar(`The new Todo Item ${NEW_TODO_ITEM.todoItem} added successfully`)
}
}

function onTodoUpdate () {

    // UPDATE_ID
    let UPDATE_ID = localStorage.getItem('EDIT_ID')

    // UPDATED_OBJ
    let UPDATED_OBJ = {
        todoItem: todoItemControl.value,
        todoId: UPDATE_ID
    }

    cl(UPDATED_OBJ)

    todoForm.reset()

    // Update in todosArr
    let getIndex = todosArr.findIndex(t => {
        return t.todoId === UPDATE_ID
    })

    todosArr[getIndex] = UPDATED_OBJ

    // Update in DB(LocalStorage)
    localStorage.setItem('todosArr', JSON.stringify(todosArr))

    // update in UI
    let li = document.getElementById(UPDATE_ID).firstElementChild
    li.innerText = UPDATED_OBJ.todoItem

    addTodoBtn.classList.remove('d-none')
    updateTodoBtn.classList.add('d-none')

    snackBar(`The todo item ${UPDATED_OBJ.todoItem} is updated successfully !!!`)
}


todoForm.addEventListener('submit', onTodoAdd)
updateTodoBtn.addEventListener('click', onTodoUpdate)

// todosArr == 10
// todosArr == 9


*/