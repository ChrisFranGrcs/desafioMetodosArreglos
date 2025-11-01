let tasks = [];

const addTask = function(id, description)
{
	let task = {
		id: id,
		description: description,
		isDone: false
		}
		tasks.push(task);
}
const totalOut = document.querySelector("#total");
totalOut.innerText += String(tasks.length);
