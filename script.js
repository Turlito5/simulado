var tarefas = ["Tarefa1", "Tarefa2", "Tarefa3", "Tarefa4"];
var header = document.getElementById("header");
for (var i=0; i < tarefas.length; i++){
let item = document.createElement("div");
item.classList.add("tarefas");
item.textContent = tarefas[i];
header.appendChild(item);

}