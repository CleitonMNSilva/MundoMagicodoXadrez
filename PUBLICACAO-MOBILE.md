# Instalação em celulares e publicação nas lojas

## 1. O que esta atualização já entrega

O projeto passa a ser um **PWA (Progressive Web App)**: usa manifesto, ícones, service worker, cache dos arquivos do jogo e layout ajustado para telas pequenas. Com o site publicado em HTTPS, pode ser instalado na tela inicial de Android e iPhone.

## 2. Instalar sem loja (mais simples)

### Android
1. Publique a atualização no GitHub Pages e confirme que a página abre por HTTPS.
2. Abra o endereço no Chrome do Android.
3. Toque em `Instalar aplicativo` quando o botão aparecer; se não aparecer, abra `⋮` → `Instalar app` ou `Adicionar à tela inicial`.

### iPhone/iPad
1. Abra o endereço no Safari (não em um navegador embutido dentro de outro aplicativo).
2. Toque em `Compartilhar`.
3. Selecione `Adicionar à Tela de Início` e confirme em `Adicionar`.
4. O ícone do jogo ficará na tela inicial e abrirá em modo de aplicativo web.

A opção de tela inicial não coloca o jogo na App Store.

## 3. Google Play Store (Android)

Uma opção técnica é empacotar o PWA como **Trusted Web Activity (TWA)** com Bubblewrap. O app Android abre o site em tela cheia; para validar a associação, a Google exige Digital Asset Links (`assetlinks.json`) ligado à assinatura do app. Consulte o guia oficial do Chrome: https://developer.chrome.com/docs/android/trusted-web-activity/quick-start e https://developer.android.com/training/app-links/verify-applinks.

Resumo do processo técnico (em computador com Node.js e Android SDK):

```bash
npm install -g @bubblewrap/cli
bubblewrap init --manifest=https://cleitonmnsilva.github.io/MundoMagicodoXadrez/manifest.webmanifest
bubblewrap build
```

O assistente gera um projeto Android e os artefatos de compilação. Antes de publicar, será preciso configurar o pacote, criar e manter a chave de assinatura, hospedar o `assetlinks.json` no caminho exigido para o domínio e testar o app em dispositivos reais. **Não publique chaves privadas nem arquivos de assinatura no GitHub.**

A conta de desenvolvedor Google Play tem taxa de cadastro única de US$ 25. Para contas pessoais criadas depois de 13/11/2023, o Google exige teste fechado com pelo menos 12 participantes inscritos por 14 dias consecutivos antes de solicitar acesso à produção. Consulte os requisitos vigentes: https://support.google.com/googleplay/android-developer/answer/14151465?hl=pt-BR.

## 4. Apple App Store (iPhone/iPad)

O PWA já pode ser adicionado à Tela de Início pelo Safari. Para listá-lo na **App Store**, é necessário criar e assinar um aplicativo iOS, normalmente usando Xcode em um Mac (ou serviço de build macOS), testar em aparelhos, preencher os dados de privacidade e enviar para revisão da Apple. Uma solução técnica comum para criar o invólucro iOS é Capacitor, mas a Apple pode rejeitar apps que sejam apenas um site reempacotado: a diretriz 4.2 exige funcionalidade e experiência suficientes para parecer um app.

A inscrição no Apple Developer Program custa US$ 99 por ano (ou o valor local indicado pela Apple). Fontes oficiais: https://developer.apple.com/programs/ e https://developer.apple.com/app-store/review/guidelines/ (seção 4.2).

## 5. O que ainda depende do responsável pelo projeto

- Confirmar o nome público, identidade visual final, idade/classificação indicativa e textos de privacidade.
- Confirmar direitos de uso de todas as imagens, sons e fontes.
- Criar/usar as contas de desenvolvedor Google e Apple e pagar as taxas aplicáveis.
- Testar em aparelhos Android e iPhone reais, inclusive funcionamento offline, rotação e acessibilidade.
- Fornecer os dados de assinatura/identidade necessários ao processo de loja. Esses dados são pessoais e não devem ser enviados em conversas ou arquivos públicos.

**Importante:** esta atualização prepara o site para instalação móvel e uso offline; ela não cria, por si só, os arquivos finais `.aab`/`.ipa`, não abre contas de desenvolvedor e não envia o app às lojas. A aprovação final depende da Google e da Apple.
