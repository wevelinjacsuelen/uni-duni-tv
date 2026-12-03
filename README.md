# Uni Duni TV

App pessoal e gratuito para quem não sabe o que assistir. Recomenda filmes e séries pelo seu gosto, sem IA paga e sem assinatura. Funciona no celular como aplicativo (PWA) e usa os dados do TMDB.

Acesso: https://wevelinjacsuelen.github.io/uni-duni-tv

## O que o app faz

**Início (arrastar cartões).** Cada cartão é um filme ou série. Arraste para a direita se quer ver, para a esquerda se não gosta, para cima se já assistiu. Ao marcar "já assisti", o app pergunta se gostou, não gostou ou desistiu no meio (com o motivo). O botão Pular some com o título para sempre, sem mexer no seu gosto. De cada cinco cartões, um é "fora da sua bolha", de um gênero que você ainda não explorou.

**Aprende o seu gosto.** Cada avaliação soma ou tira pontos dos gêneros e temas do título. Os cartões seguintes combinam com o que você curte e evitam o que você rejeita. Não usa IA paga: é uma conta feita no próprio celular.

**Hoje.** Um filme e uma série sugeridos por dia. De segunda a quinta, sugestões mais curtas e no seu estilo. De sexta a domingo, algo mais ousado. As sugestões que você perdeu ficam em "Dias anteriores". A variação por dia da semana pode ser desligada no Perfil.

**Episódios por temporada.** Em cada série, marque a temporada inteira com um toque ou expanda e marque episódio por episódio. Episódios que ainda não saíram ficam travados. A série vira "Assistindo" sozinha e, ao terminar uma série encerrada, o app pergunta se gostou.

**Assistindo e Continue de onde parou.** Lista das séries em andamento, com o progresso e o próximo episódio. O botão "Vi T2E4" marca o próximo com um toque.

**Lançamentos.** Aba com o que saiu nos últimos 45 dias e o que estreia nos próximos 120, separado em filmes e séries. Mostra em qual streaming está no Brasil (dados do JustWatch via TMDB) e permite filtrar por serviço. Esconde o que você já marcou como não gostei ou pulou.

**Importar lista.** Em Listas, aba Quero ver: cole vários títulos, um por linha, e o app procura cada um e adiciona todos em Quero ver. Dá para trocar o título achado e desmarcar os errados.

**Novidades.** Quando o app atualiza para uma versão nova, abre um banner com o que mudou. Ele só fecha quando você toca no X. Quem usa o app pela primeira vez não vê o banner.

**Retrospectiva.** Resumo do ano em telas de história: horas assistidas, filmes e séries, gênero do ano, mês campeão, maior maratona, dia e horário favoritos, maior sequência, os que mais prenderam e os favoritos. Só conta o que for assistido a partir de 1º de janeiro de 2027 (usa o Histórico, então itens sem data não entram). Cada tela tem o botão Compartilhar, que gera uma imagem 1080x1920 (formato Story) para Instagram, WhatsApp ou galeria. Fica em Perfil e, de 15 de dezembro a janeiro, também aparece em Hoje.

**Calendário.** Próximos episódios das séries que você acompanha e estreias dos filmes em "Quero ver".

**Sequência de dias.** Conta os dias seguidos em que você marcou "assisti agora". Registrar histórico antigo não conta.

**Buscar.** Procure por título, por pessoa (ator, diretor ou autor, com a filmografia separada em Atuou, Dirigiu e Escreveu e botão para marcar o que já assistiu) ou por tema escrito do seu jeito (os resultados de tema escondem o que você já avaliou e têm "Ver mais") (por exemplo "natal", "viagem no tempo"). Ao marcar um título da busca como "quero ver" ou "já assisti", aparece uma faixa "Parecidos com...". Também mostra os filmes e séries em alta da semana e permite criar atalhos pessoais, como "Domingo chuvoso", com gêneros, tema e duração.

**Histórico.** Em Listas, linha do tempo do que você assistiu, por dia, com o episódio e o nome. Ao marcar algo como assistido o app pergunta "Foi agora?": Sim registra hoje e conta na sequência de dias, Não guarda sem data. O que não tem data fica em "Sem data" e você toca para colocar a data certa. Nos episódios dá para escolher registrar "Agora" ou "Sem data".

**Listas.** Quero ver, Assistindo (só séries), Assistidos, Desisti e Não gostei, com Filmes e Séries separados como no Início.

**Perfil.** Estatísticas do mês, do ano e total (episódios, séries, filmes e tempo), Favoritos, Tempo de tela (últimos 7 dias e horários de pico) e Histórico em linhas horizontais, seus gêneros favoritos, os que você evita e por que você desiste. A engrenagem no topo abre as Configurações: backup (exportar e importar), chave do TMDB, variar a sugestão do dia, avaliar mais títulos e apagar avaliações.

## Privacidade

Tudo fica salvo só no seu celular. Não existe servidor nem conta. A chave do TMDB fica apenas no aparelho e nunca entra no backup. Não envie seu arquivo de backup para este repositório, ele contém as suas avaliações.

## Como usar

1. Abra o endereço acima no Chrome do celular e use "Adicionar à tela inicial".
2. Crie uma chave gratuita da API do TMDB e cole na primeira tela.
3. Avalie alguns títulos populares e comece a arrastar.

## Créditos

Dados e imagens do TMDB. Este app usa a API do TMDB, mas não é endossado nem certificado pelo TMDB.

**Início (v1.15.0).** O app abre no Início, no estilo do Trakt, com linhas que rolam para o lado: Continuar assistindo (com episódios restantes e botão de marcar), Calendário (filtros Estreia e Final), Sugestão de hoje, Começar a assistir e Histórico. Filtro Tudo, Séries ou Filmes no topo. Os cartões de arrastar agora ficam na aba Descobrir.

**Em alta (v1.16.0).** A antiga aba Lançamentos virou Em alta, com linhas horizontais (Em alta esta semana, Já saiu, Mais aguardados, Novas temporadas, Populares) e filtro Tudo, Séries ou Filmes. Tocar no título de Já saiu, Mais aguardados ou Novas temporadas abre a lista completa com streaming no Brasil. A Buscar ficou só com busca, temas e pessoas.

**Listas (v1.17.0).** A aba Listas abre com linhas horizontais (Quero ver, Assistindo, Assistidos, Desisti, Não gostei, Histórico) e filtro Tudo, Séries ou Filmes. Tocar no título da linha abre a lista completa de antes, com botão para voltar.
