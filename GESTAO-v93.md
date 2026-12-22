# Central de gestão v93

A versão publicada contém interface responsiva e painel de gestão com conexão pública configurada; a coleta de jogadores permanece **desativada**. O acesso administrativo ainda requer teste real de autenticação TOTP e das permissões. Não há coleta online nem pagamentos integrados neste lançamento. O relatório pedagógico de exportação/importação existente segue funcionando sem servidor.

## Ativação (administrador)
1. Conectar/criar um projeto Supabase, confirmar custo e região antes de provisionar. Aplicar `gestao-banco.sql` em projeto de teste. Não executar em produção antes dos testes de permissão.
2. Desativar inscrições abertas; criar uma conta administrativa privada no Supabase Auth com senha forte e configurar MFA antes de produção. Inserir somente o UUID dessa conta em `mmx_management.admins`. As funções de leitura e lançamentos validam a lista no banco e exigem AAL2 (TOTP). Em bancos instalados antes da revisão MFA, aplicar primeiro `gestao-mfa.sql`. A tela de gestão aceita apenas a chave publicável `sb_publishable_`, e permite configurar o autenticador via chave secreta manual; nunca compartilhá-la. Nomes de usuário e senhas não vão para o GitHub.
3. Colocar apenas URL e chave publicável (ou anon) em `gestao-config.js`. A CSP de `central-gestao.html` permite apenas o domínio HTTPS configurado em connect-src além da própria origem. Não abrir a CSP de `index.html` nem páginas de jogadores antes de validação e autorização para coleta. Não usar service_role.
4. Antes de habilitar, revisar privacidade infantil, transparência, retenção, contatos para direitos e processo verificável para responsáveis. O checkbox é apenas uma preferência local do piloto, não comprovação de responsabilidade. Fazer testes de autorização, entradas inválidas, repetição, concorrência, limites de tráfego/abuso e custos. Agendar a rotina cleanup a cada dez minutos e verificar efetivamente retenção e logs do provedor. A função de agregação não aceita textos livres, identificadores reais ou perfil da criança. A plataforma pode processar dados técnicos.
5. Habilitar configuração somente após aprovação e validar coleta com adultos convidados. Ativar o banco primeiro (`collection_enabled`) e depois `analyticsEnabled`. Revogar a coleta desligando ambas.
6. O cliente já está incluído nas páginas Arena, Jornada, Escolinha Guiada e Passaporte. Atualizar a CSP dessas páginas para permitir apenas o domínio HTTPS do projeto e o cache a cada nova configuração. 
7. A Central de gestão (link na área Pais e professores) exige autenticação e exibe somente dados consultados no banco. O token fica apenas em memória da aba, sem armazenamento persistente; a tela não exibe relatórios até a verificação TOTP e a autorização do banco. O livro caixa recebe lançamentos manuais e mostra receitas menos despesas no período. Correções contábeis e integração com provedor de pagamento ficam para uma etapa separada.
   
## Definições de métricas
- Sessões: sessões temporárias por aba com atividade autorizada; não são pessoas únicas.
- Online: presença nos últimos 5 minutos, somente entre participantes; não é número exato de pessoas.
- Instalações detectadas: evento `appinstalled` com autorização; não é total de downloads/Google Play/App Store nem histórico anterior. Disponibilidade depende de navegador.
- Opiniões: nota de 1 a 5, área e escolha de melhoria, no máximo uma por sessão. Sem texto livre.
- Retenção: sessões temporárias de 30 min e agregados diários de até 90 dias, com limpeza agendada necessária. Contagens são aproximadas: chamadas públicas podem ser manipuladas; antes de abrir a coleta em produção instalar rate limiting de borda e quotas de custo.
- Financeiro: livro caixa manual em centavos, não previsão/ganho garantido e não conciliação com provedor. Não há venda nem cobrança implementada. Permitir pagamentos somente para responsáveis em nova etapa.
