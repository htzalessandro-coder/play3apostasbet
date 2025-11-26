// Lista onde as apostas serão armazenadas
let apostas = [];

// Função para registrar aposta
function registrarAposta() {
    const nome = document.getElementById("nome").value.trim();
    const placar = document.getElementById("placar").value.trim();

    if (!nome || !placar) {
        alert("Preencha nome e placar!");
        return;
    }

    // Salva no array
    apostas.push({ nome, placar });

    // Atualiza a lista na tela
    atualizarLista();

    // Limpa campos
    document.getElementById("nome").value = "";
    document.getElementById("placar").value = "";
}

// Atualiza a lista de apostas na tela
function atualizarLista() {
    const lista = document.getElementById("lista");
    lista.innerHTML = ""; 

    apostas.forEach
     }

function finalizar() {
    try {
        const resultado = document.getElementById("resultado").value.trim();

        if (!resultado) {
            alert("Digite o resultado oficial!");
            return;
        }

        const ganhadores = apostas.filter(a => a.placar === resultado);

        const titulo = document.getElementById("ganhadorTitulo");
        const texto = document.getElementById("ganhador");

        if (!titulo || !texto) {
            alert("ERRO: IDs ganhadorTitulo ou ganhador não existem no HTML!");
            return;
        }

        if (ganhadores.length === 0) {
            titulo.textContent = "Nenhum ganhador!";
            texto.textContent = "";
        } else {
            titulo.textContent = "Ganhador(es):";
            texto.textContent = ganhadores.map(g => g.nome).join(", ");
        }

    } catch (e) {
        alert("Erro ao finalizar: " + e.message);
    }
}