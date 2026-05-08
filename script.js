const form = document.getElementById("formAluno");
const tabela = document.getElementById("tabela");

const btnAtualizar = document.getElementById("btnAtualizar");
const btnLimpar = document.getElementById("btnLimpar");

let alunos = [];
let contadorId = 1;

const ctx = document.getElementById("grafico");

const grafico = new Chart(ctx, {

    type: "bar",

    data: {
        labels: [],

        datasets: [{
            label: "Média dos Alunos",
            data: [],
            backgroundColor: [],
            borderWidth: 1
        }]
    },

    options: {
        scales: {
            y: {
                beginAtZero: true,
                max: 10
            }
        }
    }
});

form.addEventListener("submit", function(event){

    event.preventDefault();

    const nome = document.getElementById("nome").value;

    const nota1 = Number(document.getElementById("nota1").value);

    const nota2 = Number(document.getElementById("nota2").value);

    const nota3 = Number(document.getElementById("nota3").value);

    const media = ((nota1 + nota2 + nota3) / 3).toFixed(1);

    let situacao = "";
    let cor = "";

    if(media >= 7){
        situacao = "Aprovado";
        cor = "green";
    }

    else if(media >= 5){
        situacao = "Recuperação";
        cor = "orange";
    }

    else{
        situacao = "Reprovado";
        cor = "red";
    }

    const aluno = {
        id: contadorId++,
        nome,
        nota1,
        nota2,
        nota3,
        media,
        situacao,
        cor
    };

    alunos.push(aluno);

    atualizarTabela();
    atualizarGrafico();

    form.reset();

});

function atualizarTabela(){

    tabela.innerHTML = "";

    alunos.forEach(aluno => {

        tabela.innerHTML += `
            <tr>
                <td>${aluno.id}</td>
                <td>${aluno.nome}</td>
                <td>${aluno.nota1}</td>
                <td>${aluno.nota2}</td>
                <td>${aluno.nota3}</td>
                <td>${aluno.media}</td>
                <td>${aluno.situacao}</td>

                <td>
                    <button onclick="editarAluno(${aluno.id})">
                        Editar
                    </button>
                </td>
            </tr>
        `;
    });
}

function atualizarGrafico(){

    grafico.data.labels = alunos.map(aluno => aluno.nome);

    grafico.data.datasets[0].data =
        alunos.map(aluno => aluno.media);

    grafico.data.datasets[0].backgroundColor =
        alunos.map(aluno => aluno.cor);

    grafico.update();
}

function editarAluno(id){

    const aluno = alunos.find(aluno => aluno.id === id);

    if(!aluno){
        alert("Aluno não encontrado");
        return;
    }

    const novoNome = prompt("Novo nome:", aluno.nome);

    const novaNota1 = Number(
        prompt("Nova Nota 1:", aluno.nota1)
    );

    const novaNota2 = Number(
        prompt("Nova Nota 2:", aluno.nota2)
    );

    const novaNota3 = Number(
        prompt("Nova Nota 3:", aluno.nota3)
    );

    const novaMedia =
        ((novaNota1 + novaNota2 + novaNota3) / 3).toFixed(1);

    let novaSituacao = "";
    let novaCor = "";

    if(novaMedia >= 7){
        novaSituacao = "Aprovado";
        novaCor = "green";
    }

    else if(novaMedia >= 5){
        novaSituacao = "Recuperação";
        novaCor = "orange";
    }

    else{
        novaSituacao = "Reprovado";
        novaCor = "red";
    }

    aluno.nome = novoNome;
    aluno.nota1 = novaNota1;
    aluno.nota2 = novaNota2;
    aluno.nota3 = novaNota3;
    aluno.media = novaMedia;
    aluno.situacao = novaSituacao;
    aluno.cor = novaCor;

    atualizarTabela();
    atualizarGrafico();
}

btnAtualizar.addEventListener("click", function(){

    atualizarTabela();
    atualizarGrafico();

});

btnLimpar.addEventListener("click", function(){

    tabela.innerHTML = "";

    alunos = [];

    grafico.data.labels = [];
    grafico.data.datasets[0].data = [];
    grafico.data.datasets[0].backgroundColor = [];

    grafico.update();

    form.reset();

});