function calcularSaldoRankeada(vitorias, derrotas) {
  let saldoRankeada = vitorias - derrotas;
  let nivelRankeada;

  if (vitorias < 10) {
    nivelRankeada = "Ferro";
  } else if (vitorias >= 11 && vitorias <= 20) {
    nivelRankeada = "Bronze";
  } else if (vitorias >= 21 && vitorias <= 50) {
    nivelRankeada = "Prata";
  } else if (vitorias >= 51 && vitorias <= 80) {
    nivelRankeada = "Ouro";
  } else if (vitorias >= 81 && vitorias <= 90) {
    nivelRankeada = "Diamante";
  } else if (vitorias >= 91 && vitorias <= 100) {
    nivelRankeada = "Lendário";
  } else {
    nivelRankeada = "Imortal";
  }

  console.log(
    `O Herói tem de saldo de ${saldoRankeada} está no nível de ${nivelRankeada}`
  );
}

calcularSaldoRankeada(75, 20);
