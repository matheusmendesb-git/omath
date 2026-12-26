/* ---------------------------------------------------------------
   AJUSTES. É só aqui que você mexe antes de subir a página.
   --------------------------------------------------------------- */
var CONFIG = {
  // Link de convite do grupo (WhatsApp > grupo > Convidar via link). Ex.: "https://chat.whatsapp.com/AbCdEf..."
  // Vazio: quem passa no filtro vê um botão para te chamar no WhatsApp, e você coloca a pessoa no grupo à mão.
  groupLink: "https://chat.whatsapp.com/Cqc8Xcfq7T4Fz4HFj8oZu9",
  // Opcional: número para o botão "Chamar no WhatsApp", só usado se o link do grupo estiver vazio. Só dígitos, com 55 na frente.
  // O número não aparece escrito em lugar nenhum da página.
  whatsapp: "",
  // Supabase: onde as respostas ficam guardadas. Endereço do projeto e chave pública (publishable ou anon).
  // A chave pública só consegue acrescentar linhas na tabela; não lê, não altera e não apaga.
  supabaseUrl: "https://vdwvnrzelnjqjjsqzfiu.supabase.co",
  supabaseKey: "sb_publishable_RX3KgJ1HuKwTxjkiv7nlfQ_7q3lxFY4",
  supabaseTable: "leads_grupo",
  // Opcional: endereço de um webhook (Make, por exemplo) que também recebe as respostas.
  endpoint: "",
  // Opcional: ID do pixel da Meta. Vazio: nenhum pixel é carregado.
  metaPixelId: "2576244832786902",
  instagram: "https://www.instagram.com/matheusmendesb1/"
};
