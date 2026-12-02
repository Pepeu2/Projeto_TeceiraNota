// A API informa quantos reais valem um dólar ou um euro.
const calculadora = document.querySelector('#calculadora');
const resultado = document.querySelector('#resultado-conversao');

function mostrarMensagem(elemento, texto, tipo) {
  elemento.textContent = texto;
  elemento.className = 'mensagem ' + (tipo || '');
}

calculadora.addEventListener('submit', async function (evento) {
  evento.preventDefault();
  const campo = document.querySelector('#valor-doacao');
  const valor = Number(campo.value);
  const moeda = document.querySelector('#moeda').value;
  if (!campo.value || !Number.isFinite(valor) || valor <= 0 || !campo.validity.valid) {
    mostrarMensagem(resultado, 'Informe um valor em reais maior que zero, com até duas casas decimais.', 'erro');
    return;
  }

  const botao = calculadora.querySelector('button');
  botao.disabled = true;
  mostrarMensagem(resultado, 'Consultando cotação...');
  try {
    const resposta = await fetch('https://economia.awesomeapi.com.br/json/last/' + moeda + '-BRL');
    if (!resposta.ok) throw new Error('Consulta indisponível');
    const dados = await resposta.json();
    const cotacao = dados[moeda + 'BRL'];
    const taxa = Number(cotacao && cotacao.bid);
    if (!Number.isFinite(taxa) || taxa <= 0) throw new Error('Cotação inválida');
    const convertido = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: moeda }).format(valor / taxa);
    const taxaFormatada = taxa.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 4 });
    const data = cotacao.timestamp ? new Date(Number(cotacao.timestamp) * 1000) : null;
    const quando = data && !isNaN(data.getTime()) ? ' Cotação atualizada em ' + data.toLocaleString('pt-BR') + '.' : '';
    mostrarMensagem(resultado, 'Valor aproximado: ' + convertido + '. Cotação: 1 ' + moeda + ' = R$ ' + taxaFormatada + '.' + quando, 'sucesso');
  } catch (erro) {
    mostrarMensagem(resultado, 'Não foi possível consultar a cotação. Verifique a conexão e tente novamente.', 'erro');
  } finally {
    botao.disabled = false;
  }
});

const formulario = document.querySelector('#form-voluntario');
const cep = document.querySelector('#vol-cep');
const endereco = document.querySelector('#vol-endereco');
const statusCep = document.querySelector('#status-cep');
const statusFormulario = document.querySelector('#status-voluntario');
let ultimaConsulta = '';

// Consulta o ViaCEP apenas quando há oito dígitos; não substitui resposta antiga.
cep.addEventListener('input', async function () {
  const digitos = cep.value.replace(/\D/g, '');
  if (digitos.length !== 8) {
    ultimaConsulta = '';
    mostrarMensagem(statusCep, '');
    return;
  }
  if (!/^\d{5}-?\d{3}$/.test(cep.value)) {
    mostrarMensagem(statusCep, 'Use o formato 00000-000 ou oito dígitos.', 'erro');
    return;
  }
  ultimaConsulta = digitos;
  mostrarMensagem(statusCep, 'Consultando CEP...');
  try {
    const resposta = await fetch('https://viacep.com.br/ws/' + digitos + '/json/');
    if (!resposta.ok) throw new Error('Consulta indisponível');
    const dados = await resposta.json();
    if (ultimaConsulta !== digitos || cep.value.replace(/\D/g, '') !== digitos) return;
    if (dados.erro) {
      mostrarMensagem(statusCep, 'CEP não encontrado. Confira o número.', 'erro');
      return;
    }
    endereco.value = [dados.logradouro, dados.bairro, dados.localidade, dados.uf].filter(Boolean).join(', ');
    mostrarMensagem(statusCep, 'Endereço encontrado. Confira e acrescente o número.', 'sucesso');
  } catch (erro) {
    if (ultimaConsulta === digitos) mostrarMensagem(statusCep, 'Não foi possível consultar o CEP. Preencha o endereço manualmente.', 'erro');
  }
});

formulario.addEventListener('submit', function (evento) {
  evento.preventDefault();
  const campos = formulario.querySelectorAll('[required]');
  for (const campo of campos) {
    if (!campo.value.trim()) {
      mostrarMensagem(statusFormulario, 'Preencha todos os campos obrigatórios.', 'erro');
      campo.focus();
      return;
    }
  }
  const email = document.querySelector('#vol-email');
  if (!email.validity.valid || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    mostrarMensagem(statusFormulario, 'Informe um e-mail válido.', 'erro');
    email.focus();
    return;
  }
  if (!/^\d{5}-?\d{3}$/.test(cep.value)) {
    mostrarMensagem(statusFormulario, 'Informe um CEP válido com oito dígitos.', 'erro');
    cep.focus();
    return;
  }
  mostrarMensagem(statusFormulario, 'Dados validados! Esta demonstração não envia nem armazena o cadastro.', 'sucesso');
});

// Coordenadas do ponto de referência da Rua José Gomes no OpenStreetMap.
const statusMapa = document.querySelector('#status-mapa');
if (typeof L === 'undefined') {
  mostrarMensagem(statusMapa, 'Não foi possível carregar o mapa. Verifique sua conexão e atualize a página.', 'erro');
} else {
  const coordenadas = [-7.0382434, -38.3434305];
  const mapa = L.map('mapa').setView(coordenadas, 17);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(mapa);
  L.marker(coordenadas).addTo(mapa)
    .bindPopup('Guardiões da Fauna — referência na Rua José Gomes, Carrapateira/PB.');
  mostrarMensagem(statusMapa, '');
}
