# omath.com.br

Site do Matheus Mendes. Hoje tem uma página só: o formulário de entrada do grupo fechado do Código de Marca.

- `index.html`: manda quem abre o endereço principal para `/grupo/`.
- `grupo/index.html`: a página. É só o formulário, uma pergunta por tela.
- `grupo/config.js`: os ajustes (link do grupo, número do WhatsApp, pixel). É o único arquivo que muda no dia a dia.
- `grupo/entrar.html`: página que abre direto o convite do grupo, sem formulário.
- `grupo/matheus.jpg`: foto do Matheus. Fora de uso na página desde 28/12/2026.

As respostas do formulário ficam guardadas no Supabase, projeto `omath`, tabela `leads_grupo`.
