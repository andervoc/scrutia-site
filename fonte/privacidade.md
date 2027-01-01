---
title: Política de privacidade do Scrutia
permalink: /privacidade/
---

# Política de privacidade do Scrutia

Última atualização: 1º de janeiro de 2027.

O Scrutia é um aplicativo de estudo bíblico para celular, tablet e computador que funciona no seu aparelho, sem conta e sem servidor próprio. **Não coletamos, não vendemos e não compartilhamos dados pessoais**, e o app não tem anúncios nem ferramentas de análise ou rastreamento.

## O que fica no seu aparelho

Tudo o que você cria fica só no aparelho: estudos e as imagens neles, pedidos de oração e o diário deles, versículos para memorizar, planos de leitura, destaques e configurações. Nós não temos acesso a nada disso.

## Quando o app usa a rede no celular e no tablet (Android)

1. **Baixar versões da Bíblia.** Ao abrir a tela de versões, o app consulta uma lista e baixa os arquivos escolhidos do repositório público `andervoc/scrutia-biblias`, hospedado no GitHub. O GitHub vê o endereço de IP do aparelho, como em qualquer download. O app não envia nenhum dado seu nessas consultas.
2. **Projetar o púlpito numa TV ou projetor.** Se você usar essa função, o app procura aparelhos na sua rede local (Wi-Fi) e envia a eles as imagens dos slides, direto do aparelho, sem passar pela internet.
3. **Enviar o púlpito para um computador com o Scrutia.** Se você digitar o endereço do computador, o app se conecta a ele pela rede local e, depois que o operador aceita e você confirma o código, envia o que está no púlpito (título, texto, imagens, áudio e vídeo do estudo) e o nome do modelo do aparelho, por conexão criptografada e sem passar pela internet. O celular lembra o último endereço digitado. No computador, o recebimento começa desligado, e os arquivos recebidos ficam lá até o Scrutia ser aberto de novo, quando são apagados.

Fora isso, o app não se conecta a nada. Sem internet, a leitura, os estudos e as demais funções continuam funcionando.

## Quando o programa usa a rede no computador (Linux e Windows)

1. **Procurar atualização.** Cada vez que abre, o programa consulta no GitHub se há versão nova. Ele só baixa e instala se você tocar em "Atualizar". O GitHub vê o endereço de IP do computador, como em qualquer download. O programa não envia nenhum dado seu nessa consulta.
2. **Baixar versões da Bíblia.** Como no celular: ao abrir a tela de versões, o programa consulta a lista e baixa os arquivos escolhidos do repositório público `andervoc/scrutia-biblias`, no GitHub, que vê o endereço de IP do computador.
3. **Buscar letra de música.** Só quando você pede, o programa envia o título que você digitou ao serviço LRCLIB (lrclib.net), junto com o nome e a versão do programa. O LRCLIB vê o endereço de IP do computador e tem as próprias regras. A letra encontrada fica no computador, depois que você a revisa.
4. **Receber do celular.** Com essa opção ligada (ela começa desligada cada vez que o programa abre), o computador aceita conexões da rede local. Depois que você aceita o celular, recebe dele o que está no púlpito e o nome do modelo do aparelho, sem passar pela internet. Os arquivos recebidos são apagados quando o programa é aberto de novo.

Fora isso, o programa não se conecta à internet. Sem internet, ele continua funcionando.

## Este site

O site scrutia.com.br é hospedado no GitHub Pages, que registra o endereço de IP de quem o acessa, como qualquer site. Nós não usamos cookies, análise de acesso, anúncios nem formulários. Se você tocar em "Quero testar", você sai do site e a conversa acontece pelo WhatsApp ou pelo e-mail, que seguem as próprias políticas; só guardamos o que você mesmo nos escrever, para combinar o teste.

## Arquivos que você exporta ou importa

Você pode exportar seus estudos para um arquivo `.estudo`, gerar um PDF ou ativar o backup automático para uma pasta que você escolhe. Esses arquivos podem conter suas anotações e pedidos de oração. Quem os recebe, e onde ficam guardados, é decisão sua.

Ao importar o texto de uma Bíblia a partir de um arquivo seu, o arquivo é lido e guardado só no aparelho. Você declara que tem o direito de usá-lo.

## Cópia de segurança do Android

Se você ativou a cópia de segurança do Android, o sistema guarda na sua conta Google o banco do app, com seus estudos, pedidos de oração, versículos para memorizar e planos de leitura, para você recuperá-los ao trocar de aparelho. As versões da Bíblia e os anexos de áudio e vídeo não entram nessa cópia. Isso é uma função do sistema, controlada nas configurações do Android e protegida pela sua conta Google, e não chega até nós. Para não ter cópia, desligue o backup do aparelho nas configurações do Android. No computador não há essa cópia automática.

## Crianças

O Scrutia não é dirigido a crianças e não coleta dados de ninguém.

## Seus direitos

Como não coletamos dados pessoais, não há dados seus conosco para acessar, corrigir ou apagar. Para apagar o que está no aparelho, apague os estudos no app ou desinstale-o. No computador, desinstalar o programa pode não apagar os dados: apague também a pasta `br.com.scrutia.desktop` (no Linux, em `~/.local/share`; no Windows, em `%APPDATA%`).

## Mudanças nesta política

Se o app passar a tratar dados de forma diferente, esta página será atualizada antes e a data acima mudará.

## Contato

Responsável: Anderson Barbosa de Souza (Tudo Sob Controle Tecnologia Ltda, CNPJ 55.343.183/0001-30)
E-mail: andervoc@gmail.com
