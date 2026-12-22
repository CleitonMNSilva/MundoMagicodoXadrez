# Cinema do Reino · piloto

Cena original de sete segundos, "O despertar do peão". Demonstra a promoção branca a dama na posição a7 (peão), f6 (rei branco), h8 (rei preto). O vídeo é uma ilustração; a Arena mantém todas as quatro escolhas. Sem trechos de terceiros, sem geração paga, sem fala sintética. A trilha instrumental é composta por síntese de frequências, e a geometria é construída por código.

## Reprodução da produção
Blender 4.3 com Cycles, Python/NumPy e FFmpeg. Execute `blender -b --python render-promocao.py` e `python trilha-promocao.py`. Defina MMX_CINEMA_OUTPUT para escolher a pasta de trabalho (padrão /tmp/mmx-cinema). Os 56 quadros foram renderizados a 8 fps, com resolução 576x324 e composição em 24 fps, suavização e títulos no FFmpeg. MP4 final H.264/AAC. O visual ainda é um protótipo, não uma animação cinematográfica acabada.
