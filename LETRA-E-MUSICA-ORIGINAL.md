# No Reino do Xadrez — canção original

**Projeto:** Mundo Mágico do Xadrez  
**Idealizador do projeto:** Cleiton M N Silva  
**Criação da letra e desenvolvimento do tema instrumental:** composição inédita preparada com assistência de ChatGPT (OpenAI), para este projeto.  
**Andamento:** 108 BPM · **Compasso:** 4/4 · **Tom:** Dó maior (C) · **Duração aproximada:** 55 segundos.

## Letra

### Verso 1
No reino encantado, vamos brincar,  
No tabuleiro, aprender e pensar.  
Rei dá um passo, a torre vai reto,  
Cavalo pula — que jeito esperto!

### Refrão
Xadrez, xadrez, vem jogar!  
Pensa com carinho antes de mexer.  
Peão vai em frente, rainha faz magia,  
Juntos no tabuleiro, que alegria!

### Ponte
Bispo passeia na diagonal,  
Cuide do rei, isso é essencial.  
Ganha ou aprende, tudo bem,  
No reino do xadrez cabe todo mundo também!

### Refrão final
Xadrez, xadrez, vem jogar!  
Pensa com carinho antes de mexer.  
Peão vai em frente, rainha faz magia,  
Juntos no tabuleiro, que alegria!

## Sobre o áudio incluído

O arquivo `musica-mundo-magico.mp3` é uma faixa **instrumental** original, com melodia e acompanhamento sintetizados especialmente para o jogo. A versão incluída não contém voz cantada. A letra acima está preparada para crianças e adultos cantarem junto.

A faixa usa timbres sintetizados de sinos/marimba, acordes leves e baixo. Não foram usados samples, gravações comerciais ou melodias de músicas de terceiros.

## Créditos e direitos

Criação musical assistida por IA: ChatGPT (OpenAI). Idealização, direção e aprovação da inclusão no jogo: Cleiton M N Silva.

A composição foi criada do zero para este projeto e não foi copiada intencionalmente de uma obra preexistente. Esta indicação de crédito não é uma garantia de exclusividade ou de titularidade jurídica automática: a proteção autoral de conteúdo gerado com IA pode depender da legislação aplicável e da contribuição criativa humana. Para uma exploração comercial ou registro formal, recomenda-se revisão jurídica e documentação das alterações humanas feitas à letra, melodia e arranjo.

## Como utilizar

Mantenha `musica-mundo-magico.mp3` na mesma pasta de `index.html`. O player da página já referencia esse nome. A reprodução só começa quando o visitante toca no botão; o volume pode ser ajustado e a música pausa quando a aba fica oculta.


## Diagnóstico do player no GitHub Pages

Para tocar corretamente no GitHub Pages, quatro condições precisam ser atendidas:

1. `musica-mundo-magico.mp3` deve estar na raiz do repositório, no mesmo nível de `index.html`.
2. `index.html` deve conter a seção de música e o elemento de áudio com `id="audio-tema"`.
3. A política CSP da página precisa permitir mídia do próprio site por `media-src 'self'`.
4. O service worker deve incluir o MP3 no cache offline e usar um nome de cache novo quando a lista de arquivos mudar.

O player não começa automaticamente: o visitante deve tocar em “Ouvir a música”, conforme as regras de reprodução dos navegadores.


## Letra acompanhada na página

A página exibe a letra e destaca linhas em tempos aproximados da faixa instrumental. Não é sincronização vocal e a versão atual não tem voz cantada. Autoplay pode ser bloqueado pelo navegador.
