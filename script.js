const todoEle = document.getElementById('todoList');
const dateEle = document.getElementById('dateList');
const addbtnEle = document.getElementById('addbtn');
const taskresultEle = document.getElementById('todo-container');


let todoArray = JSON.parse(localStorage.getItem('todoTask')) || [];

addbtnEle.addEventListener('click', function(){
  
  const taskEle = todoEle.value;
  const period = dateEle.value;
  const todoObj = {
    task: taskEle,
    datetask: period
  }

  todoArray.push(todoObj);
  console.log(todoArray);

  localStorage.setItem('todoTask', JSON.stringify(todoArray));

  createTask();
  
  todoEle.value = "";
  dateEle.value = "";
 
})

function createTask(){
  taskresultEle.innerHTML = "";
  //loop the array
  for(let i=0; i<todoArray.length; i++){
    const todoTask = todoArray[i];
    console.log(todoTask);

    //Create HTML
    const taskResult = document.createElement('div');
    const dateResult = document.createElement('div');
    const deletebtn = document.createElement('button');

    taskResult.classList.add('task');
    dateResult.classList.add('date');
    deletebtn.classList.add('deletebtn');

    deletebtn.onclick = function(){
      deleteTask(i);
    }

    taskResult.innerHTML = todoTask.task;
    dateResult.innerHTML = todoTask.datetask;
    deletebtn.innerHTML = 'Delete';

    taskresultEle.append(taskResult, dateResult, deletebtn);

     
  }
  
}
createTask();

function deleteTask(index){
  todoArray.splice(index, 1);
  
  saveRender();
  createTask();
  
}

function saveRender(){
  localStorage.setItem('todoTask', JSON.stringify(todoArray));
}
createTask();