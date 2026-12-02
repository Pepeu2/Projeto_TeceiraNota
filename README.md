# Guardiões da Fauna — atualização da terceira nota

Projeto fictício acadêmico que transforma parte do site institucional em uma experiência interativa com JavaScript, preservando o conteúdo e a identidade visual originais.

## Funcionalidades

- **Calculadora de doações:** informe um valor positivo em reais e escolha dólar ou euro. A [AwesomeAPI](https://docs.awesomeapi.com.br/api-de-moedas) fornece a cotação de compra da moeda em reais. O site divide o valor informado por essa cotação e mostra o resultado aproximado e a data da cotação quando disponível. É uma simulação, não uma transferência; cotações sem chave podem ter cache de um minuto.
- **Seja um Voluntário:** verifica preenchimento, formato do e-mail e CEP com oito dígitos. Ao digitar um CEP válido, o [ViaCEP](https://viacep.com.br/) procura o endereço; confira o resultado e acrescente o número. Se a consulta falhar, o endereço pode ser preenchido manualmente. O cadastro é uma demonstração: não envia nem armazena dados.
- **Mapa interativo:** o [Leaflet](https://leafletjs.com/) e o [OpenStreetMap](https://www.openstreetmap.org/) exibem a Rua José Gomes, em Carrapateira/PB. O marcador indica um ponto de referência da rua, pois a ONG é fictícia e nenhum número foi informado. Use os botões para aproximar ou afastar e arraste para explorar o mapa. O carregamento depende de conexão com a internet.

## Como executar e testar

Abra `guardioes-da-fauna/index.html` em um navegador moderno, com conexão à internet para consultar as APIs. Também é possível iniciar um servidor na pasta do projeto com `python -m http.server 8000` e acessar `http://localhost:8000/guardioes-da-fauna/`.

1. Em **Como Doar**, informe um valor e escolha USD ou EUR; use também valor vazio ou zero para testar a validação. Desconecte a internet para testar o erro da API.
2. Em **Seja um Voluntário**, teste o CEP `01001-000` e confira o preenchimento; complete o endereço com o número. Tente enviar campos vazios, e-mail inválido ou CEP incompleto. Com os campos válidos, a mensagem confirma apenas a validação no navegador.
3. Em **Contato**, confira o mapa, clique no marcador e experimente movimentar e alterar o zoom. Teste em telas de computador e celular. As imagens e folhas de estilo estão na pasta original do site.

O formulário de contato original permanece no projeto; ele não possui backend de envio.
