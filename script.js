function start(e){
    e.dataTransfer.effectAllowed = "move"
    e.dataTransfer.setData("text", e.target.id)
}

function over(e){
    e.preventDefault()
}

function drop(e){

    e.preventDefault()

    let id = e.dataTransfer.getData("text")
    let element = document.getElementById(id)

    e.currentTarget.appendChild(element)

    saveBoard()
}


function saveBoard(){

    let board = []

    document.querySelectorAll(".class1").forEach(col => {

        let columnData = []

        col.querySelectorAll("p").forEach(task => {

            columnData.push({
                id: task.id,
                text: task.textContent
            })

        })

        board.push(columnData)

    })

    localStorage.setItem("board", JSON.stringify(board))
}


function compteurId(){

    let compteur = localStorage.getItem("mon_compteur")

    if(!compteur){
        return 1
    }

    return Number(compteur) + 1
}

let addTask = document.querySelector("form")
let contentTask = document.querySelector(".cl")

if(addTask){

addTask.addEventListener("submit",(event)=>{

    event.preventDefault()

    let taskEnter = document.querySelector("#task").value

    let lineAdd = document.createElement("p")

    let id = compteurId()

    lineAdd.id = id
    lineAdd.textContent = taskEnter

    lineAdd.draggable = true
    lineAdd.addEventListener("dragstart", start)

    contentTask.appendChild(lineAdd)

    localStorage.setItem("mon_compteur", id)

    saveBoard()

})

}


window.addEventListener("load",()=>{

    let board = JSON.parse(localStorage.getItem("board"))

    if(!board){
        return
    } 

    let columns = document.querySelectorAll(".class1")

    board.forEach((columnData,index)=>{

        columnData.forEach(task=>{

            let p = document.createElement("p")

            p.id = task.id
            p.textContent = task.text

            p.draggable = true
            p.addEventListener("dragstart", start)

            columns[index].appendChild(p)

        })

    })

})