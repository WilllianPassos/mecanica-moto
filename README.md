# RW Motos — Landing page (primeiro esboço)

## Estrutura
- `index.html`: conteúdo e estrutura semântica.
- `css/styles.css`: identidade visual, componentes, hover e responsividade.
- `js/main.js`: menu mobile, animações de entrada, máscara de telefone e validação do endpoint.
- `assets/video/`: coloque aqui o vídeo de fundo.

## Como visualizar
Abra `index.html` no navegador. Para desenvolvimento, recomenda-se usar a extensão Live Server do VS Code.

## Vídeo de fundo
Coloque seu vídeo em `assets/video/fundo-oficina.mp4`. O elemento `<video>` já está preparado com `autoplay`, `muted`, `loop` e `playsinline`. A camada `.backdrop-overlay` controla o escurecimento e o degradê. Ajuste `opacity` em `.background-video` para controlar a transparência.

## Formcarry — obrigatório configurar antes de publicar
1. Crie/abra o formulário no Formcarry.
2. Copie o endpoint gerado.
3. Substitua `https://formcarry.com/s/SEU_ENDPOINT` no atributo `action` do formulário em `index.html`.
4. Faça um envio real de teste antes de divulgar o site.

O JavaScript impede que o formulário de demonstração finja ter enviado uma mensagem enquanto o endpoint ainda for o placeholder.

## WhatsApp e dados comerciais
O número e o endereço foram preenchidos conforme o folder enviado. Confirme com o cliente antes de publicar.
Os quatro cards de serviço são sugestões de conteúdo e precisam ser validados pela oficina.

## Observações
- Layout responsivo para desktop, tablet e celular.
- Navegação mobile acessível por botão.
- Links externos do WhatsApp abrem em nova aba com `rel="noopener"`.
- Efeitos de movimento respeitam `prefers-reduced-motion`.
- A imagem da seção "A oficina" usa uma imagem remota do Unsplash como placeholder visual. Troque por foto autorizada da oficina.
- O vídeo de fundo é opcional; sem o arquivo, o fundo escuro continua funcionando.
