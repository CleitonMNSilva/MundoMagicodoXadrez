# V104 candidata — estabilidade inicial (26/12/2026)
Base: V103, commit 7343efa3e06c90917a2ddc39af62afbd95735c43.
O site estável continua em main; esta revisão não publica uma atualização.

## Correção real
- Arena, Escolinha guiada, Jornada e Passaporte referenciavam audio91.js?v=97 enquanto o precache da V103 armazenava apenas ?v=100. As quatro páginas passaram a usar a referência atual; o cache preserva também a referência antiga para abas abertas na atualização.
- Cache e metadados da página versionados como V104.
- Nenhum arquivo de mídia, voz, personagens, lógica pedagógica, credencial ou configuração da coleta de métricas alterado.

## Validação local
Executar na raiz do repositório, com Node.js, npm, FFmpeg/ffprobe disponíveis:
```sh
npm ci --ignore-scripts
npm test
```
A dependência PGlite é fixada no lockfile. O banco é local e descartável; nenhum acesso ao Supabase real. O teste de voz usa um simulador, sem chamadas pagas.

Resultado em 26/12/2026: **20/20 rotinas aprovadas**.
- Cache: seis páginas, recursos estáticos referenciados, 12 peças, navegação simulada offline, ranges de mídia 206/416, trailer em streaming.
- Áudio: simulador de APIs reais, desbloqueio, troca de faixa, persistência e controles independentes.
- Vídeos: 18 MP4 com decodificação, codec, duração e streams de áudio comparados; nenhuma aprovação visual de sincronia labial inferida.
- Gestão: configuração válida/ausente/inválida, rejeição de chave secreta, nenhuma coleta sem autorização, MFA simulado.
- Jornada: 1000 fases cadastradas em PGlite fictício, sequência, resposta, XP sem duplicação (50 mil), ranking opcional, negação de acesso de navegador e exclusão em cascata.
- Demais testes de motor, ensino, robô, quiz, progressão, mobile, atualização, biblioteca e voz local aprovados.

## Ainda necessário antes de publicar
Homologação em navegador e aparelhos reais, inclusive instalação PWA, abertura offline das quatro telas e atualização sem perda de progresso; teste de UX pedagógica com as falhas reportadas; revisão independente de segurança e direitos de conteúdo. O teste de banco local não certifica o ambiente Supabase. Créditos de audiovisual não foram consumidos.
