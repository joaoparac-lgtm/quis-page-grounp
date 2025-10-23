const questions = [
  {
    question: "1. O que caracteriza a arquitetura cliente x servidor e quais são as principais funções de cada um?",
    options: ["Cliente requisita, servidor processa", "Servidor requisita, cliente processa", "Cliente envia tudo, servidor ignora", "Servidor e cliente não se comunicam"],
    answer: "Cliente requisita, servidor processa"
  },
  {
    question: "2. Quais são as vantagens do modelo de quatro camadas em relação aos modelos anteriores?",
    options: ["Mais flexibilidade e escalabilidade", "Menor segurança", "Maior lentidão", "Maior complexidade sem benefício"],
    answer: "Mais flexibilidade e escalabilidade"
  },
  {
    question: "3. O que é o ciclo de requisição e resposta no ambiente web?",
    options: ["Cliente envia pedido, servidor responde", "Servidor envia pedido, cliente ignora", "Cliente processa tudo sozinho", "Servidor responde sem pedido"],
    answer: "Cliente envia pedido, servidor responde"
  },
  {
    question: "4. Qual é a principal função do protocolo HTTP na comunicação entre cliente e servidor?",
    options: ["Permitir troca de informações", "Armazenar dados localmente", "Processar imagens", "Gerar energia"],
    answer: "Permitir troca de informações"
  },
  {
    question: "5. O que são serviços PUSH e como eles diferem do modelo tradicional de requisição e resposta?",
    options: ["Servidor envia dados sem pedido", "Cliente envia dados sem servidor", "Dados são ignorados", "Push e Pull são iguais"],
    answer: "Servidor envia dados sem pedido"
  },
  {
    question: "6. O que é interface de usuário e qual sua importância para a usabilidade de sistemas?",
    options: ["Permite interação com o sistema", "É apenas decorativa", "Serve para processamento interno", "Não tem importância"],
    answer: "Permite interação com o sistema"
  },
  {
    question: "7. Qual é a diferença entre design responsivo e design adaptativo?",
    options: ["Responsivo se ajusta automaticamente", "Adaptativo nunca muda", "Responsivo é fixo", "Adaptativo sempre falha"],
    answer: "Responsivo se ajusta automaticamente"
  },
  {
    question: "8. O que significa o conceito mobile first e qual sua principal vantagem no desenvolvimento web?",
    options: ["Priorizar dispositivos móveis", "Priorizar desktops", "Ignorar celulares", "Focar em tablets apenas"],
    answer: "Priorizar dispositivos móveis"
  },
  {
    question: "9. O que é uma media query e como ela é usada no CSS?",
    options: ["Define regras para diferentes tamanhos de tela", "Muda o HTML", "Muda o JS automaticamente", "Não tem função prática"],
    answer: "Define regras para diferentes tamanhos de tela"
  },
  {
    question: "10. Explique a diferença entre layout fixo e layout fluido.",
    options: ["Fixo tem largura determinada, fluido se ajusta", "Fixo se ajusta, fluido é fixo", "Ambos são iguais", "Fluido nunca se ajusta"],
    answer: "Fixo tem largura determinada, fluido se ajusta"
  },
  {
    question: "11. Qual é a função principal da linguagem HTML no desenvolvimento web?",
    options: ["Estruturar conteúdo", "Estilizar páginas", "Programar lógica", "Gerar gráficos"],
    answer: "Estruturar conteúdo"
  },
  {
    question: "12. Para que serve o CSS e qual a diferença entre CSS interno, externo e inline?",
    options: ["Estilizar páginas com diferentes métodos", "Programar funções", "Gerar imagens", "Processar dados"],
    answer: "Estilizar páginas com diferentes métodos"
  },
  {
    question: "13. Qual é o papel do JavaScript nas páginas web e o que ele permite fazer que o HTML e o CSS não fazem?",
    options: ["Adicionar interatividade e lógica", "Estilizar páginas", "Estruturar conteúdo", "Criar imagens estáticas"],
    answer: "Adicionar interatividade e lógica"
  },
  {
    question: "14. O que é o PHP e como ele atua no lado servidor?",
    options: ["Processa dados e gera páginas dinâmicas", "Estiliza páginas", "Cria gráficos", "Não tem função"],
    answer: "Processa dados e gera páginas dinâmicas"
  },
  {
    question: "15. Qual é a principal diferença entre páginas estáticas e páginas dinâmicas na web?",
    options: ["Dinâmicas mudam conteúdo, estáticas não", "Estáticas mudam conteúdo", "Ambas são iguais", "Dinâmicas nunca mudam"],
    answer: "Dinâmicas mudam conteúdo, estáticas não"
  }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsForm = document.getElementById("options-form");
const nextBtn = document.getElementById("next-btn");
const resultEl = document.getElementById("result");
const progressEl = document.getElementById("progress");
const chartEl = document.getElementById("chart");

function loadQuestion() {
  const q = questions[currentQuestion];
  questionEl.textContent = q.question;
  optionsForm.innerHTML = "";
  
  q.options.forEach(opt => {
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "option";
    input.value = opt;
    label.appendChild(input);
    label.appendChild(document.createTextNode(opt));
    optionsForm.appendChild(label);
  });

  progressEl.textContent = `${currentQuestion + 1} de ${questions.length}`;
}

nextBtn.addEventListener("click", () => {
  const selected = document.querySelector("input[name='option']:checked");
  if (!selected) return alert("Por favor, selecione uma opção!");

  if (selected.value === questions[currentQuestion].answer) score++;

  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showFinalResult();
  }
});

function showFinalResult() {
  questionEl.classList.add("hidden");
  optionsForm.classList.add("hidden");
  nextBtn.classList.add("hidden");
  progressEl.classList.add("hidden");
  resultEl.classList.remove("hidden");

  const percentage = Math.round((score / questions.length) * 100);
  let message = "";
  if (percentage >= 80) message = "Excelente!";
  else if (percentage >= 50) message = "Bom desempenho!";
  else message = "Precisa melhorar.";

  resultEl.innerHTML = `<p>Você acertou ${score} de ${questions.length} perguntas (${percentage}%).</p><p>${message}</p>`;

  chartEl.classList.remove("hidden");
  new Chart(chartEl, {
    type: 'bar',
    data: {
      labels: ['Acertos', 'Erros'],
      datasets: [{
        label: 'Desempenho',
        data: [score, questions.length - score],
        backgroundColor: ['#00c853', '#f44336']
      }]
    },
    options: {
      scales: { y: { beginAtZero: true, precision:0 } }
    }
  });
}

loadQuestion();