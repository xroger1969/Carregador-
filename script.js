function atualizarPotenciaCustom() {
  const select = document.getElementById('potencia');
  const linhaCustom = document.getElementById('linhaCustom');
  if (select.value === 'custom') {
    linhaCustom.style.display = 'block';
  } else {
    linhaCustom.style.display = 'none';
  }
}

function calcular() {
  const capacidade = parseFloat(document.getElementById('bateria').value);
  const socInicial = parseFloat(document.getElementById('socInicial').value);
  const socFinal = parseFloat(document.getElementById('socFinal').value);
  const selectPot = document.getElementById('potencia').value;

  let potencia;
  if (selectPot === 'custom') {
    potencia = parseFloat(document.getElementById('potenciaCustom').value);
  } else {
    potencia = parseFloat(selectPot);
  }

  const resultadoDiv = document.getElementById('resultado');

  // Validações básicas
  if (isNaN(capacidade) || capacidade < 40 || capacidade > 80) {
    resultadoDiv.textContent = 'Verifica a capacidade da bateria (40–80 kWh).';
    return;
  }
  if (
    isNaN(socInicial) ||
    isNaN(socFinal) ||
    socInicial < 0 ||
    socFinal > 100 ||
    socFinal <= socInicial
  ) {
    resultadoDiv.textContent =
      'Verifica os valores de percentagem (o alvo deve ser maior que o valor atual).';
    return;
  }
  if (isNaN(potencia) || potencia <= 0) {
    resultadoDiv.textContent = 'Verifica a potência de carga (kW).';
    return;
  }

  // Energia necessária em kWh
  const deltaPercent = (socFinal - socInicial) / 100.0;
  const energiaNecessaria = capacidade * deltaPercent; // kWh

  // Tempo em horas
  const tempoHoras = energiaNecessaria / potencia;

  // Converter para horas e minutos sem gerar casos como "1 h 60 min"
  const minutosTotais = Math.round(tempoHoras * 60);
  const horasInteiras = Math.floor(minutosTotais / 60);
  const minutos = minutosTotais % 60;

  const tempoHorasArredondado = tempoHoras.toFixed(2);

  resultadoDiv.innerHTML =
    '<strong>Resultados:</strong><br>' +
    'Energia necessária: <strong>' +
    energiaNecessaria.toFixed(2) +
    ' kWh</strong><br>' +
    'Potência de carga: <strong>' +
    potencia.toFixed(2) +
    ' kW</strong><br>' +
    'Tempo estimado: <strong>' +
    tempoHorasArredondado +
    ' horas</strong><br>' +
    'Ou aproximadamente: <strong>' +
    horasInteiras +
    ' h ' +
    (minutos < 10 ? '0' + minutos : minutos) +
    ' min</strong><br>' +
    '<small>(Valor teórico; na prática pode ser um pouco mais devido a perdas e gestão da bateria.)</small>';
}

// Ligar eventos quando a página carregar
window.addEventListener('DOMContentLoaded', () => {
  const selectPotencia = document.getElementById('potencia');
  const btnCalcular = document.getElementById('btnCalcular');

  selectPotencia.addEventListener('change', atualizarPotenciaCustom);
  btnCalcular.addEventListener('click', calcular);
});
