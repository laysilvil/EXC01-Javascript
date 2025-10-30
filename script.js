const exercicios = [
    
  "1️⃣ Soma de dois números",
  "2️⃣ Subtração (primeiro - segundo)",
  "3️⃣ Multiplicação",
  "4️⃣ Divisão",
  "5️⃣ Par ou Ímpar",
  "6️⃣ Positivo, Negativo ou Zero",
  "7️⃣ Saudação com nome",
  "8️⃣ Maior ou menor de idade",
  "9️⃣ Maior entre dois números",
  "🔟 Iguais ou diferentes"
];

// Cria os botões automaticamente
const menu = document.getElementById("menu");
exercicios.forEach((texto, i) => {
  const btn = document.createElement("button");
  btn.textContent = texto;
  btn.onclick = () => executarExercicio(i + 1);
  menu.appendChild(btn);
});

function executarExercicio(num) {
  switch (num) {
    case 1:
      let n1 = Number(prompt("Digite o primeiro número:"));
      let n2 = Number(prompt("Digite o segundo número:"));
      alert("A soma é: " + (n1 + n2));
      break;

    case 2:
      let s1 = Number(prompt("Digite o primeiro número:"));
      let s2 = Number(prompt("Digite o segundo número:"));
      alert("A subtração é: " + (s1 - s2));
      break;

    case 3:
      let m1 = Number(prompt("Digite o primeiro número:"));
      let m2 = Number(prompt("Digite o segundo número:"));
      alert("O resultado da multiplicação é: " + (m1 * m2));
      break;

    case 4:
      let d1 = Number(prompt("Digite o primeiro número:"));
      let d2 = Number(prompt("Digite o segundo número:"));
      if (d2 === 0) {
        alert("Erro: divisão por zero não é permitida!");
      } else {
        alert("O resultado da divisão é: " + (d1 / d2));
      }
      break;

    case 5:
      let num = Number(prompt("Digite um número:"));
      alert(num % 2 === 0 ? "O número é par." : "O número é ímpar.");
      break;

    case 6:
      let valor = Number(prompt("Digite um número:"));
      if (valor > 0) alert("O número é positivo.");
      else if (valor < 0) alert("O número é negativo.");
      else alert("O número é zero.");
      break;

    case 7:
      let nome = prompt("Digite seu nome:");
      alert("Olá, " + nome + "!");
      break;

    case 8:
      let idade = Number(prompt("Digite sua idade:"));
      alert(idade >= 18 ? "Você é maior de idade." : "Você é menor de idade.");
      break;

    case 9:
      let a = Number(prompt("Digite o primeiro número:"));
      let b = Number(prompt("Digite o segundo número:"));
      if (a > b) alert("O maior número é: " + a);
      else if (b > a) alert("O maior número é: " + b);
      else alert("Os números são iguais.");
      break;

    case 10:
      let v1 = Number(prompt("Digite o primeiro número:"));
      let v2 = Number(prompt("Digite o segundo número:"));
      alert(v1 === v2 ? "Os números são iguais." : "Os números são diferentes.");
      break;
  }
}