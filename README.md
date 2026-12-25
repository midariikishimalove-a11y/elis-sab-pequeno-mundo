# Elis & Sab — Nosso pequeno mundo ❤️💜

Quarto interativo em miniatura, com estética gótica romântica. [Abra o site](https://midariikishimalove-a11y.github.io/elis-sab-pequeno-mundo/).

## Abrir
Baixe o [ZIP atualizado do repositório](https://github.com/midariikishimalove-a11y/elis-sab-pequeno-mundo/archive/refs/heads/main.zip), extraia e abra `index.html` em um navegador moderno. As imagens existentes estão incorporadas em `assets-data.js`. Não usa servidor, conta, chave ou localização do visitante.

## Novidades
- Janela com horário de Barra Mansa, RJ (America/Sao_Paulo). O cálculo de posição solar usa coordenadas fixas da cidade e troca entre céu diurno, crepúsculo e noite conforme a data. O interruptor de luz original permanece independente.
- Cinco gavetas 3D que abrem e fecham: duas no criado-mudo, três na mesa. Toque no móvel ou use o menu Gavetas. Apenas uma fica aberta por vez. Em modo de movimento reduzido ou renderização por CPU, a transição é imediata.
- Movimento suave do recorte 2D existente em WebGL, respeitando redução de movimento. O relógio já reserva seis momentos: dormir, acordar, café, jogar, ler e aconchegar.
- As seis ilustrações novas de Elis & Sab estão planejadas para a próxima atualização. Mantida a arte aprovada em vez de substituir por desenhos provisórios diferentes. A integração aceita os seis arquivos WebP transparentes referenciados em `ROOM_ASSETS`, sob `assets/poses/{sleep,stretch,coffee,play,read,cuddle}.webp`.

Conservados: as galerias de HQs, fotos e vinis, os pôsteres, a TV de tubo, os consoles Nintendo 64 e PS2, a decoração original e as canecas sem ação de clique. Guarda-roupa, pet e alterações de iluminação seguem fora do escopo.

O arquivo `elis-sab-projeto-completo.zip` preserva a versão modular anterior; para a versão vigente, use o ZIP do repositório acima.

## Testes
Sintaxe JavaScript e transições solares verificadas; Chromium headless em 1360×900, 390×844 e 844×390: seleção e fechamento da gaveta, galerias, zoom/reset e ausência de erros JavaScript. Em 390×844, as cinco gavetas, pinça, arraste e céu noturno também passaram em WebGL e renderização por CPU. As dimensões menores são simulações, não um teste real no Safari do iPhone.

As artes, capas e referências pertencem aos respectivos criadores. Os links de Drive já existentes continuam sujeitos às suas próprias permissões.
