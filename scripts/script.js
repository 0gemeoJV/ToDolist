function adicionarTarefa(){
    let input = document.querySelector("input").value;
    let li = document.createElement("li");

    if (input === "") { 
        alert("Por favor, digite uma tarefa antes de adicionar."); 
        
    }else{
        li.innerHTML ='<button onclick="concluiuTarefa(this)" class="concluido button-list"><i class="fa-solid fa-check"></i></button>'+ '<p>'+ input + '</p>' + '<button onclick="apagarTarefa(this)" class="apagar button-list"><i class="fa-solid fa-trash"></i></button>';
        li.classList.add('fade-in');
        document.querySelector("ul").appendChild(li);
        document.querySelector("input").value = "";

        setTimeout(() => {
            li.classList.add('show');
        }, 10); 
    }
    
}

function apagarTarefa(li){
    li.parentElement.remove();
}

function concluiuTarefa(buttonElement){
    let listItem = buttonElement.parentElement;
    let paragraphElement = listItem.querySelector("p");
    paragraphElement.style.textDecoration = "line-through";
}

document.querySelector("input").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        adicionarTarefa();
    }
});