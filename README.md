# Hotel Bordo — site institucional (versão inicial)

HTML, CSS e JavaScript puro, sem frameworks nem build. Abra `index.html` no navegador.

## Estrutura
- `index.html` — páginas e seções (hero, o hotel, quartos, experiências, localização, reserva, rodapé)
- `css/style.css` — estilos; paleta e fontes nas variáveis do topo (`--vinho`, `--bordo`, `--creme`...)
- `js/main.js` — interações e conteúdo repetido (quartos, experiências, comodidades, arredores) em arrays no topo do arquivo
- `img/` — fotos de exemplo (Unsplash), para trocar pelas fotos do hotel

## Trocar pela logo
No `index.html`, dentro de `<a class="logo">`, troque `<span class="logo-txt">Hotel Bordo</span>`
por `<img src="img/logo.svg" alt="Hotel Bordo" class="logo-img">`. Faça o mesmo no rodapé.

## Pendências
- Textos, números, preços, telefones e e-mail são de exemplo.
- O formulário de reserva só valida e mostra a confirmação na tela; falta ligar a um back-end ou serviço de e-mail.
