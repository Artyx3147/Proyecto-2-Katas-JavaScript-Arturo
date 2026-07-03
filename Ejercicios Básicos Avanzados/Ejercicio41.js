function tirarDados(lados) {
  return Math.floor(Math.random() * lados) + 1;
}

console.log(rollDice(9))