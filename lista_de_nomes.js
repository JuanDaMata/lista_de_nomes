const listaDeNomes = [];

while (true) {
    const menu = parseInt(prompt(`
        ****************************** Menu ******************************
        [0] Sair
        [1] Adicionar Nome
        [2] Filtrar todos os Nomes com a Primeira Letra Desejada
        [3] Buscar Nome Específico
        [4] Transformar todos os nomes em MAIÚSCULOS
        [5] Verificar se todos os nome tem mais de 3 Letras
        ======================================
        Escolha uma das opções:
    `));

    if (menu === 0) {
        alert("Encerrando gerenciador de nomes...");
        break;
    } else if (menu === 1) {
        const nome = prompt("Digite o nome que deseja adicionar: ");

        if (nome === "" || nome === null) {
            alert("Você precisa digitar um nome.");
        } else {
            listaDeNomes.push(nome);
            console.log(listaDeNomes);
        };
        continue;
    } else if (menu === 2) {
        const letra = prompt("Digite a primeira Letra para Filtrar todos os Nomes que Comecem com Ela: ");

        if (letra === "" || letra === null) {
            alert("Você precisa digitar uma letra.");
        } else {        
            const nomesFiltrados = listaDeNomes.filter((nome) => {
                return nome[0].toLowerCase() === letra.toLowerCase();
            });

            (nomesFiltrados.length === 0) ? alert(`
                Não foi encontrado um nome 
                que comece com a letra: ${letra}
            `) :  console.log(nomesFiltrados);
        }
        continue;
    } else if (menu === 3) {
        const nomeBuscado = prompt("Digite o nome que deseja buscar: ");

        if (nomeBuscado === "" || nomeBuscado === null) {
            alert("Você precisa digitar um nome.");
        } else {
            const resultadoDaBusca = listaDeNomes.find((nome) => {
                return nome.toLowerCase() === nomeBuscado.toLowerCase();
            });

            (resultadoDaBusca === undefined) ? alert("Nome não encontrado.") : console.log(`
                O primeiro nome encontrado de acordo com a busca foi: ${resultadoDaBusca}.
            `);
        }
        continue;
    } else if (menu === 4) {
        const tudoMaiúsculo = listaDeNomes.map((nome) => {
            return nome.toUpperCase();
        });

        (listaDeNomes.length === 0) ? alert("Adicione pelo menos um nome a lista.") 
        : alert("A transformação deu certo!");
        
        console.log(tudoMaiúsculo);
        continue;
    } else if (menu === 5) {
        const verificarTamanhoDoNome = listaDeNomes.every((nome) => {
            return nome.length > 3;
        });
        
        alert("Nome Verificado com Sucesso!");
        console.log(verificarTamanhoDoNome);
        continue;
    } else {
        alert("Opção inválida, por favor tente novamente.");
    }
};