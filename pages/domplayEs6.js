class Play{
    constructor(Daily_tasks){
        this.Daily_tasks = Daily_tasks;
    }

    createData(incomingTasks){
        const tbody = document.querySelector('tbody');
        const tr = document.createElement('tr')
        tr.innerHTML = `<td>${incomingTasks.Daily_tasks}</td>
                    <td><button type="button">Edit</button></td>
                    <td><button type="button" class='delbtn'>Delete</button></td>`
        tbody.appendChild(tr)
    }

    refreshNum(){
    document.querySelector('.numberinput').value = "";
    }   
}

class SaveMode{

   getDitemInLocalStorage(){
    let tasks2Saved;
    if (localStorage.getItem('tasksINlocal') === null) {
        tasks2Saved = [];
    }else{
        tasks2Saved = JSON.parse(localStorage.getItem('tasksINlocal')); 
    }
    return tasks2Saved;
   }


   setDitemstoLocalStorage(receivedIncomingNumbers){
    const mySavedMode = new SaveMode();
    const numToBeDisplayedInUI = mySavedMode.getDitemInLocalStorage();
    numToBeDisplayedInUI.push(receivedIncomingNumbers);

    localStorage.setItem('tasksINlocal', JSON.stringify(numToBeDisplayedInUI))
   }

   showInUIview(){
    const tasksInDlocal = new SaveMode()
    const taskToShowInUI = tasksInDlocal.getDitemInLocalStorage() ;

    taskToShowInUI.forEach(taskDaily => {
        const frontUIview = new Play();
        frontUIview.createData(taskDaily)
    });
   }
}

// DOM LOADING

const loadContentFromDOM = new SaveMode()
document.addEventListener('DOMContentLoaded', loadContentFromDOM.showInUIview);

class DeleteBox{
    // DELETING FROM UI METHOD BUILT
    oneDel(tagetToDel){
        if(tagetToDel.classList.contains('delbtn')){
            tagetToDel.parentElement.parentElement.remove()
        }
       }

    //    DELETING FROM LOCALSTORAGE METHOD BUILT
    flingFromLOcal(targetLocal) {
        const pickItemFromStorageMode = new SaveMode();
        const eachItemPicked = pickItemFromStorageMode.getDitemInLocalStorage();

        eachItemPicked.forEach((eachItems, index) =>{
            const MyTarget = targetLocal.parentElement.previousElementSibling.previousElementSibling.textContent;

            if (MyTarget === eachItems.Daily_tasks ) {
            eachItemPicked.splice(index, 1);    
            }
        })
        localStorage.setItem('tasksINlocal', JSON.stringify(eachItemPicked));
    } 

    // CLEARNING ALL FROM LOCALsTORAGE METHOD BUILT
    clearEveryThing(allTargeted){
        if(allTargeted.classList.contains('clearAll')){
            const allTableTds = document.querySelectorAll('td');
        allTableTds.forEach(eachTableinOneTd =>{
            eachTableinOneTd.parentElement.remove();
            
            localStorage.clear()
        })
        }  
    }
}

document.querySelector('.clearSection').addEventListener('click', (e)=>{
    const clearBtn = new DeleteBox ();
    clearBtn.clearEveryThing(e.target);
    e.preventDefault()
})

// DELETING ONE ELEMENT AT A TIME 

document.querySelector('tbody').addEventListener('click', (e)=>{
    const removeFromLocal = new DeleteBox();
    removeFromLocal.flingFromLOcal(e.target)

    const dedDe1 = new DeleteBox()
    dedDe1.oneDel(e.target)
    // console.log(e.target)

e.preventDefault()
})

const formBtn = document.querySelector('form')
formBtn.addEventListener('submit', formFunction);

function formFunction(e){
    const numberinput = document.querySelector('.numberinput').value;

    const playConstructor = new Play(numberinput);

    playConstructor.createData(playConstructor);

    const mySaveMode = new SaveMode()
    mySaveMode.setDitemstoLocalStorage(playConstructor)

    playConstructor.refreshNum();

    e.preventDefault()
}