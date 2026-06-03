# RitsFire Landing Page

Landing page responsiva desenvolvida para a **RitsFire**, uma empresa de seguranca contra incendio e prevencao localizada no Rio de Janeiro.

O objetivo do projeto foi criar uma pagina institucional moderna, profissional e confiavel, com foco em apresentacao de servicos, contato rapido, navegacao fluida e uma experiencia visual mais forte, usando uma identidade baseada em branco, cinza e vermelho.

## Preview

Projeto de pagina unica com:

- Hero com efeito parallax
- Menu fixo com faixa institucional e contatos
- Secao de servicos em cards
- Area de depoimentos
- Chamada para projetos e orcamento
- Secao sobre a empresa
- Formulario de contato com validacao
- Botao flutuante do WhatsApp
- Layout responsivo para mobile, tablet e desktop

## Tecnologias Utilizadas

Neste projeto eu utilizei:

- **HTML5** para a estrutura semantica da pagina
- **CSS3** para a identidade visual, responsividade, animacoes e componentes
- **JavaScript Vanilla** para interacoes, menu mobile, animacoes, contadores e formulario
- **ES Modules** para organizar melhor os arquivos JavaScript
- **Bootstrap 5** para apoio no grid responsivo
- **Tailwind CSS** para utilitarios pontuais de layout e espacamento
- **Google Fonts** com a fonte Inter

## Estrutura do Projeto

```txt
ritsfire-landing-page/
|
├── index.html
├── README.md
|
├── assets/
|   ├── images/
|   |   └── hero-bg.jpg
|   |
|   ├── icons/
|   |   └── whatsapp.svg
|   |
|   └── favicon/
|       └── favicon.ico
|
├── css/
|   ├── variables.css
|   ├── base.css
|   ├── layout.css
|   ├── components.css
|   ├── animations.css
|   ├── responsive.css
|   └── main.css
|
└── js/
    ├── constants.js
    ├── utils.js
    ├── navbar.js
    ├── animations.js
    ├── counters.js
    ├── form.js
    ├── whatsapp.js
    └── main.js
```

Separei os arquivos para deixar o projeto mais organizado, facil de manter e mais proximo de uma estrutura usada em projetos profissionais.

## Funcionalidades

- Navegacao por ancora com scroll suave
- Navbar fixa com mudanca visual ao rolar a pagina
- Menu responsivo para telas menores
- Efeito parallax no hero e em secoes de destaque
- Animacoes de entrada com Intersection Observer
- Contadores animados na secao sobre
- Formulario com validacao no front-end
- Honeypot anti-spam
- Simulacao de rate limit no envio do formulario
- Botao do WhatsApp com abertura segura em nova aba
- Layout adaptado para diferentes tamanhos de tela

## Boas Praticas e Seguranca

Mesmo sendo um projeto estatico, eu implementei algumas boas praticas importantes:

- CSP definida no HTML
- SRI nos arquivos externos carregados por CDN
- Sem JavaScript inline
- Sem CSS inline
- Sem uso de `eval`, `document.write` ou execucao dinamica de codigo
- Eventos adicionados com `addEventListener`
- Sanitizacao dos dados do formulario antes de qualquer uso no DOM
- Uso de `textContent` para evitar injecao de HTML
- Honeypot para reduzir spam em formularios
- Throttle com `requestAnimationFrame` em eventos de scroll
- Links externos abertos com `noopener,noreferrer`

## O que eu aprendi

Durante esse projeto eu pratiquei bastante a organizacao de um front-end sem depender de frameworks pesados.

Alguns pontos que aprendi e reforcei:

- Como estruturar melhor um projeto HTML, CSS e JavaScript em varios arquivos
- Como separar responsabilidades entre layout, componentes, animacoes e responsividade
- Como usar ES Modules no JavaScript
- Como criar interacoes com JavaScript puro
- Como usar Intersection Observer para animacoes ao rolar a pagina
- Como aplicar um efeito parallax de forma leve
- Como pensar em seguranca mesmo em paginas estaticas
- Como melhorar acessibilidade com labels, aria attributes e estados de foco
- Como combinar Bootstrap, Tailwind e CSS customizado sem perder organizacao
- Como deixar uma landing page mais profissional e apresentavel

## Como Rodar o Projeto

Voce pode abrir o arquivo `index.html` diretamente no navegador.

Tambem pode rodar com um servidor local:

```bash
python -m http.server 8080
```

Depois acesse:

```txt
http://localhost:8080
```

## Responsividade

O layout foi pensado para funcionar bem em:

- Celulares
- Tablets
- Notebooks
- Desktops

As secoes se adaptam ao tamanho da tela, os cards reorganizam as colunas e o menu vira hamburger em telas menores.

## Status

Projeto finalizado como landing page institucional, com estrutura preparada para futuras melhorias, como:

- Integracao real do formulario com backend
- Deploy em hospedagem estatica
- Otimizacao de imagens
- Inclusao de novas secoes ou paginas internas

## Autor

Desenvolvido por mim como projeto front-end para praticar criacao de landing pages profissionais, organizacao de codigo, responsividade, interacoes com JavaScript e boas praticas de seguranca.
