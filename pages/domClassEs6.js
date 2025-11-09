function Course(name, instructor, course, level){
    this.name = name;
    this.instructor = instructor;
    this.course = course;
    this.level = level;
};

// Constructor for the UI
function UI(){};

UI.prototype.refreshInput = function () {
    document.getElementById('fname').value = '';
    document.getElementById('instructor').value = '';
    document.getElementById('course').value= ''; 
    document.getElementById('level').value = '';    
}

// UI prototype to create course
UI.prototype.addCourse = function(course){
    // console.log(course);

    // Select the table body from the DOM
    const info = document.getElementById('tBody');

    // Create DOM elements
    const tr = document.createElement('tr')

    tr.innerHTML = `
        <td>${course.name}</td>
        <td>${course.instructor}</td>
        <td class="wrap-nowrap">${course.course}</td>
        <td>${course.level}</td>
        <td><button class="bg-info btnEdit">Edit</button></td>
        <td><button class="bg-danger btnDelete">del</button></td>
    `

    info.appendChild(tr)
}

// LOCAL STORAGE
function GetSaveBoxLocal() {};

GetSaveBoxLocal.prototype.getFromLocal = function (task) {
    let cTasks;
    if (localStorage.getItem('courses') === null) {
        cTasks = []
    } else {
        cTasks = JSON.parse(localStorage.getItem('courses'))
    }

    return cTasks;
}


GetSaveBoxLocal.prototype.addToLocal = function (task) {
    const cTasks = new GetSaveBoxLocal();
    const frontView = cTasks.getFromLocal();

    frontView.push(task);
    // console.log(frontView)      

    localStorage.setItem('courses', JSON.stringify(frontView))   
}


GetSaveBoxLocal.prototype.showFromLocal = function () {
    const saveCourses = new GetSaveBoxLocal();
    const dSaveCouses = saveCourses.getFromLocal();

    dSaveCouses.forEach(task =>{
        const frontView = new UI;
        frontView.addCourse(task)

    })
}

//  DELETE FROM LOCAL STORAGE
GetSaveBoxLocal.prototype.removeFromLocal = function (target) {
    const newRemov = new GetSaveBoxLocal();
    const dRemove = newRemov.getFromLocal()

    console.log(target.previousElementSibling.previousElementSibling.textContent)
    

    dRemove.forEach((item, index) =>{
        // let mainTarget = target.parentElement.parentElement;
        
        // console.log(mainTarget)
        // console.log(target)

        let tagetInput_1 = target.previousElementSibling.previousElementSibling.textContent;

        // console.log(tagetInput_1)
        let tagetInput_2 = target.previousElementSibling.previousElementSibling.previousElementSibling.textContent;
        // console.log(tagetInput_2)

        let tagetInput_3 = target.previousElementSibling.previousElementSibling.previousElementSibling.previousElementSibling.textContent;
        // console.log(tagetInput_3)

        let tagetInput_4 = target.previousElementSibling.previousElementSibling.previousElementSibling.previousElementSibling.previousElementSibling.textContent;

        // console.log(tagetInput_4)

        
        if (item.name === tagetInput_4 && item.instructor === tagetInput_3 && item.course ===  tagetInput_2 && item.level === tagetInput_1) {
            dRemove.splice(index, 1)
        }
    })

    localStorage.setItem('courses', JSON.stringify(dRemove))

}

//CLEAR ALL

UI.prototype.clearAll = function (targetAll) {
    if (targetAll.id === 'clear-all' ) {
        let allTds = document.querySelectorAll('td');
        allTds.forEach(allTd => {
            allTd.parentElement.remove()
        });
    }
}


//DOM CONTENT LOADER
const LOADcONTENT = new GetSaveBoxLocal()
document.addEventListener('DOMContentLoaded', LOADcONTENT.showFromLocal)
// LOADcONTENT.showFromLocal()



//delete
UI.prototype.delItem = function (target) {

    // const deleteLocal = new GetSaveBoxLocal();
    // const dRemove = deleteLocal.getFromLocal()

    if (target.classList.contains('btnDelete')) {
        target.parentElement.parentElement.remove()
    }

}

// Event listener for adding a course
document.getElementById('myForm').addEventListener('submit', function(e){
    const fname = document.getElementById('fname').value,
        instructor = document.getElementById('instructor').value,
        courses = document.getElementById('course').value,
        level = document.getElementById('level').value;

    if (fname === "" || instructor === '' || courses === '' || level === '') {
        alert('please enter an input field')
        
    } else {
        // instantiate the course object
        const course = new Course(fname, instructor, courses, level)
        // console.log(course)

        // Instantiate the UI object to create courses
        const ui = new UI();
        // console.log(ui)

        // The UI prototype call to create course
        ui.addCourse(course);

        // The UI prototype called to refresh inputBOx
        ui.refreshInput()

        // setStorage(course)
        const addlocal = new GetSaveBoxLocal()
        addlocal.addToLocal(course)
    }
    e.preventDefault()
    // console.log("Form");
      
});


// DELETE BUTTON EVENT LISTENER
document.querySelector('#tBody').addEventListener('click', (e)=>{
    
    // Remove from LS
    const removeONeLocal = new GetSaveBoxLocal()
    removeONeLocal.removeFromLocal(e.target.parentElement)
    console.log(e.target.parentElement)
    
    const revMov = new UI()
    revMov.delItem(e.target)
    
    e.preventDefault();
  });

  document.querySelector('#delegate').addEventListener('click', (e)=>{
    const revMovAll = new UI()
    
    revMovAll.clearAll(e.target)
    
    e.preventDefault();
  });
