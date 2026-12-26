# omath.com.br

Site do Matheus Mendes. Hoje tem uma página só: o formulário de entrada do grupo fechado do Código de Marca.

- `index.html`: manda quem abre o endereço principal para `/grupo/`.
- `grupo/index.html`: a página.
- `grupo/config.js`: os ajustes (link do grupo, número do WhatsApp, pixel). É o único arquivo que muda no dia a dia.
- `grupo/matheus.jpg`: a foto do topo.

As respostas do formulário ficam guardadas no Supabase, projeto `omath`, tabela `leads_grupo`.
