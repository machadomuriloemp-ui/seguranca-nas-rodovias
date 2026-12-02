var formulario = document.getElementById("formulario");
var mensagem = document.getElementById("mensagem_confirmacao");

formulario.addEventListener("submit", function(evento) {
    evento.preventDefault();

    var nivelRisco = document.getElementById("nivel_risco").value;
    var problemas = document.querySelectorAll('input[name="problema"]:checked');

    if (nivelRisco === "") {
        mensagem.textContent = "Selecione o nível de risco do local.";
        mensagem.style.color = "red";
        return;
    }

    if (problemas.length === 0) {
        mensagem.textContent = "Selecione pelo menos um problema encontrado.";
        mensagem.style.color = "red";
        return;
    }

    mensagem.textContent = "Relato preenchido com sucesso!";
    mensagem.style.color = "green";
});
formulario.addEventListener("reset", function() {
    mensagem.textContent = "";
});