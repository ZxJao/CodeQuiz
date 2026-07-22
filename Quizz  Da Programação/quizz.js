function verificarResposta() {
    const pergunta1 = document.querySelector('input[name="r1"]:checked');
    const pergunta2 = document.querySelector('input[name="r2"]:checked');
    const pergunta3 = document.querySelector('input[name="r3"]:checked');
    const pergunta4 = document.querySelector('input[name="r4"]:checked');
    const pergunta5 = document.querySelector('input[name="r5"]:checked');
    
    if (!pergunta1 || !pergunta2 || !pergunta3 || !pergunta4 || !pergunta5) {
        alert("Por favor, responda todas as perguntas antes de finalizar!");
        return;
    }

    let acertos = 0;

    if (pergunta1.value === "c") acertos++;
    if (pergunta2.value === "b") acertos++;
    if (pergunta3.value === "a") acertos++;
    if (pergunta4.value === "b") acertos++;
    if (pergunta5.value === "c") acertos++;

    const divResultado = document.getElementById("resultado");
    const divMensagem = document.getElementById("mensagem");

    divResultado.innerHTML = `Você acertou ${acertos} de 5 perguntas!`;

    if (acertos === 5) {
        divMensagem.innerHTML = "Parabéns! Você acertou todas as perguntas! PERFEITO!";
    } else if (acertos === 4) {
        divMensagem.innerHTML = "Parabéns! Você acertou 4 perguntas! MUITO BOM!"; 
    } else if (acertos === 3) {
        divMensagem.innerHTML = "Você acertou 3 perguntas! Você se esforçou!";
    } else {
        divMensagem.innerHTML = "Continue estudando! Faça o teste novamente para melhorar sua pontuação!";
    }

    document.getElementById("reiniciar").style.display = "block";
}

function reiniciarQuiz() {
    const respostas = document.querySelectorAll('input[type="radio"]');
    respostas.forEach(radio => radio.checked = false);

    document.getElementById("resultado").innerHTML = "";
    document.getElementById("mensagem").innerHTML = "";

    document.getElementById("reiniciar").style.display = "none";
}
