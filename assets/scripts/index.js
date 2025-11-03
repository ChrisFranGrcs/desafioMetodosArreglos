let tasks = [
	{id:"1",description:"Comprar té", isDone:false},
	{id:"2",description:"Sacar la basura", isDone:false},
	{id:"3",description:"Terminar tarea", isDone:false}
];

const addTask = function(id, description)
{
	let task = {
		id: id,
		description: description,
		isDone: false
		}
		tasks.push(task);
};
const makeTemplate = function(task)
{
	let template =
	`<div class='card container ${task.isDone===true?"card--done":""}'><p>${task.id} ${task.description}</p> <button class='btn btn--done'>listo</button> <button class='btn btn--remove'>X</button></div>`;
	return template;
}
const inputHandle = function()
{
	const doneBtn = document.querySelectorAll(".btn--done");
	doneBtn.forEach((chk, index)=>{
		chk.addEventListener("click",()=>{
			tasks[index].isDone = true;
			updateOut();
		});
	});

	const removeBtn = document.querySelectorAll(".btn--remove");
	removeBtn.forEach((button, index)=>{
		button.addEventListener("click",()=>{
			tasks.splice(index,1);
			updateOut();
		});
	});
}
const updateOut = function()
{
	const outTasks = document.querySelector(".out-tasks")
	let elem = ``;
	for(task of tasks)
	{
		elem += makeTemplate(task);
	}
	outTasks.innerHTML = elem;

	const totalOut = document.querySelector("#total");
	const doneOut = document.querySelector("#realizadas");
	totalOut.textContent = tasks.length;
	let sumDone = 0;
	for(task of tasks)
	{
		if(task.isDone==true)
		{
			sumDone++;
		}
	}
	doneOut.textContent = sumDone;
	inputHandle();
};

updateOut();
const addBtn = document.querySelector(".btn--add");

addBtn.addEventListener("click",()=>{
	const input = document.querySelector("#addTask");
	if ( input.value != '' )
	{
		addTask(String(tasks.length + 1), input.value);
		updateOut();
	} 
});