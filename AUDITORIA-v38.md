# Auditoria v38
- Banco da Academia: 1.000 enunciados únicos, três opções distintas e índice válido, verificados em Node. A distribuição ainda privilegia geometria; não é certificação pedagógica nem progressão completa.
- A revisão reinicia a posição da Academia, preservando o valor anterior em academyPosPrevious. Demais dados locais não são apagados.
- Cache: alinhados os caminhos do script e incluídos números e mercado.
- Recompensas: persistência da última composição visual corrigida; são 50 composições de emoji, não 50 ilustrações independentes. Áudio ainda não ouvido.
- Servidor: protótipo Node 22 separado, desligado por padrão. Não publicar chave. Configurar SITE_ORIGIN, AI_ENDPOINT (HTTPS, compatível com chat completions), AI_MODEL e AI_KEY em ambiente privado. Hospedar atrás de proxy HTTPS com limites globais e autenticação de responsáveis. CORS não é autenticação. Filtros simples não garantem segurança infantil. Exigir revisão LGPD, política do fornecedor, moderação independente de entrada e saída e testes adversariais antes de ativar ENABLE_AI. Interface continua local; integração pública não ativada.

- Testes HTTP locais: origem não autorizada (403), pergunta vazia (400), filtro de senha (200), IA desligada (503).
- Teste dos sorteios: 50 símbolos distintos e 50 identificadores sonoros distintos por ciclo. Não verifica áudio audível nem animação no navegador.
