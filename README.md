# Agenda Cultural Comunitária

Página de agenda e divulgação de um **grupo cultural de ação social comunitária** de Taguatinga/DF, que oferece musicalização, contação de histórias e teatro a crianças e jovens.
O nome do grupo e da instituição foi omitido nesta versão pública até a autorização formal da coordenação.
Desenvolvida no **Projeto de Extensão I – CST em DevOps** (Programa de Ação e Difusão Cultural).

## O problema
Na reunião com a coordenação do grupo, foram apontadas estas dificuldades:
- marcar e lembrar os ensaios do teatro e das bandas;
- manter os voluntários comprometidos com os dias combinados;
- fazer a comunidade conhecer as atividades e os serviços oferecidos.

## A solução
Uma página leve, adaptada ao celular, com:
- **agenda** de ensaios, apresentações e eventos, em ordem de data, com cores por tipo (teatro, música, evento);
- apresentação das atividades culturais (musicalização, contação de histórias e teatro, show de talentos);
- serviços oferecidos pelo projeto social;
- chamada para novos voluntários e orientação de contato.

A equipe **não precisa programar**: a agenda é lida de uma planilha do Google publicada em CSV.
Atividades com data passada saem da agenda sozinhas.

## Como ver a demonstração
- Página publicada: https://estevameduardo-sketch.github.io/agenda-cultural-comunitaria/
- Área da equipe: https://estevameduardo-sketch.github.io/agenda-cultural-comunitaria/#equipe (role até o topo da página). Preencha uma linha da planilha e a agenda muda na hora.
  Os dados digitados ficam só no navegador de quem testa.

## Como ligar à planilha real
1. Crie uma planilha com as colunas `data, hora, atividade, local, valor, link` (veja `planilha-modelo.csv`).
2. No Google Planilhas: **Arquivo > Compartilhar > Publicar na Web > formato CSV**.
3. Cole o endereço gerado na constante `PLANILHA`, no início de `agenda.js`.

## Tecnologias e práticas
- HTML, CSS e JavaScript puros, sem dependências nem custo de hospedagem.
- Controle de versão com Git e publicação pelo GitHub Pages.
- Interface pensada para celular e para usuários leigos (Interação Homem-Computador).
- Dados em planilha estruturada (noções de Bancos de Dados); nenhum dado pessoal é publicado.

## Arquivos
| Arquivo | Para que serve |
|---|---|
| `index.html` | Página e área da equipe |
| `estilo.css` | Visual |
| `agenda.js` | Leitura da planilha e montagem da agenda |
| `planilha-modelo.csv` | Modelo de planilha |

As atividades exibidas nesta versão são exemplos.
