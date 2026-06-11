// Aguarda o carregamento completo do DOM para evitar erros de execução
document.addEventListener("DOMContentLoaded", () => {
    
    // Referências dos elementos HTML para manipulação
    const form = document.getElementById("form-irrigacao");
    const resultadoDiv = document.getElementById("resultado");
    const mensagemStatus = document.getElementById("mensagem-status");
    const btnTema = document.getElementById("btn-tema");

    // 1. Função para Alternar o Modo Escuro (Melhoria de UX / Acessibilidade)
    btnTema.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
    });

    // 2. Lógica de Processamento dos Dados do Formulário
    form.addEventListener("submit", (evento) => {
        evento.preventDefault(); // Impede o recarregamento da página

        // Captura e converte os valores dos inputs
        const umidade = parseInt(document.getElementById("umidade").value);
        const clima = document.getElementById("clima").value;

        // Processamento lógico para tomada de decisão sustentável
        let mensagem = "";
        let corIndicador = "";

        if (clima === "chuva") {
            // Economia inteligente de água baseada na previsão do tempo
            mensagem = "Irrigação SUSPENSA automática. Há previsão de chuva forte para amanhã, evitando desperdício!";
            corIndicador = "#2980b9"; // Azul
        } else if (umidade < 40) {
            // Dados vindos dos sensores de umidade simulados
            mensagem = `Irrigação ATIVADA. Solo seco (${umidade}% de umidade). Água aplicada de forma localizada através de mapas de drones.`;
            corIndicador = "#27ae60"; // Verde (Corrigido: Aspas adicionadas)
        } else {
            mensagem = `Irrigação DESLIGADA. Solo já se encontra com umidade ideal (${umidade}%).`;
            corIndicador = "#f1c40f"; // Amarelo
        }

        // 3. Atualização e manipulação do DOM em tempo real
        mensagemStatus.textContent = mensagem;
        
        // Remove a classe oculto para exibir o feedback visual instantâneo
        resultadoDiv.classList.remove("oculto");
        
        // Aplica o feedback de cor diretamente no estilo do elemento
        const indicador = document.getElementById("indicador-visual");
        if (indicador) {
            indicador.style.backgroundColor = corIndicador;
            indicador.className = "indicador-visual"; 
        }
    });
});