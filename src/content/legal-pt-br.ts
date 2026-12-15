import type { LegalCopy } from "./legal-types";

export const legalPtBr: LegalCopy = {
  eyebrow: "ESTHER CHO JOURNAL",
  nav: { privacy: "Política de Privacidade", terms: "Termos de Uso", "data-deletion": "Como solicitar a exclusão de dados" },
  privacy: {
    title: "Política de Privacidade",
    description: "Como o site de Esther Cho e a conexão com o Instagram tratam informações.",
    effective: "Em vigor desde 14 de dezembro de 2026",
    updated: "Última atualização: 15 de dezembro de 2026",
    intro: ["Esther Cho Journal é uma seção do site oficial da autora Esther Cho, administrada por Emma Kwon em nome dela. O site apresenta textos, livros e publicações públicas da autora nas redes sociais. Esta política explica como o site e a conexão opcional com uma conta do Instagram tratam informações."],
    sections: [
      { heading: "1. Informações que tratamos", paragraphs: [
        "Para disponibilizar as páginas públicas, o site e seu provedor de hospedagem, Cloudflare, podem tratar dados técnicos comuns, como endereços IP, informações do navegador e registros de solicitações. Se a pessoa responsável pela conta profissional do Instagram @unniestable autorizar expressamente a conexão, a integração poderá tratar o ID da conta, o nome de usuário, as mídias públicas autorizadas e os dados das publicações (incluindo links de imagens e vídeos, legendas, datas e links permanentes), um token de acesso e a data da conexão.",
        "Não solicitamos nem armazenamos senhas do Instagram ou códigos de verificação. Embora a configuração da Meta possa exibir uma permissão relacionada a mensagens, a integração atual do Journal não acessa, exibe, envia nem armazena mensagens privadas do Instagram."
      ]},
      { heading: "2. Finalidade e uso", paragraphs: [
        "Usamos as informações da conta para confirmar que a conta autorizada é @unniestable e, quando a função estiver habilitada, obter suas publicações públicas para exibição no Journal. Essa integração não é usada para publicar conteúdos, gerenciar anúncios, excluir publicações do Instagram ou enviar mensagens. Os visitantes não têm acesso às credenciais do Instagram. Não vendemos dados pessoais.",
        "Conectar a conta, por si só, não garante a sincronização automática das publicações do Instagram nem uma galeria de imagens deslizante dentro do site. Esses recursos dependem da implementação e das permissões da plataforma."
      ]},
      { heading: "3. Armazenamento, prestadores de serviço e segurança", paragraphs: [
        "O site é hospedado no Cloudflare Pages. Se a conexão com o Instagram for concluída, o token de acesso e os dados relacionados à conta serão criptografados antes de serem armazenados em um namespace privado do Cloudflare KV; o segredo do aplicativo ficará apenas no servidor. A Cloudflare poderá tratar dados técnicos de hospedagem conforme suas políticas. A Meta e o Instagram tratam a autorização e os dados da conta de acordo com as políticas de cada serviço. O token não é disponibilizado aos visitantes."
      ]},
      { heading: "4. Retenção e exclusão", paragraphs: [
        "As informações de conexão são mantidas enquanto forem necessárias à integração autorizada, a menos que a pessoa responsável pela conta revogue a autorização ou solicite a exclusão antes disso. O acesso do aplicativo pode ser revogado nas configurações da Meta ou do Instagram. Para solicitar a exclusão de registros de conexão e dados relacionados sob nosso controle, envie um e-mail para emmaestro123@gmail.com. Verificaremos a solicitação e excluiremos os dados pertinentes, observadas as obrigações legais aplicáveis. Consulte também Como solicitar a exclusão de dados."
      ]},
      { heading: "5. Links externos e atualizações", paragraphs: [
        "Os links para Instagram, YouTube e Amazon levam a serviços de terceiros, sujeitos aos respectivos termos e políticas de privacidade. Poderemos atualizar este aviso caso o site ou a integração sejam modificados, indicando nesta página a data da atualização."
      ]},
      { heading: "6. Contato", paragraphs: [
        "Emma Kwon administra o site e a conexão com o Instagram em nome de Esther Cho. E-mail para contato: emmaestro123@gmail.com."
      ]}
    ]
  },
  terms: {
    title: "Termos de Uso",
    description: "Termos de uso do site oficial da autora Esther Cho e do Journal.",
    effective: "Em vigor desde 14 de dezembro de 2026",
    intro: ["Este site apresenta as obras e as atividades criativas públicas da autora Esther Cho. Emma Kwon administra o site e a integração com o Journal em nome da autora."],
    sections: [
      { heading: "Conteúdo do site", paragraphs: [
        "Os textos, as imagens e os materiais gráficos originais são disponibilizados para leitura e consulta pessoal. Os direitos autorais permanecem com seus respectivos autores e titulares. Conteúdos protegidos não podem ser reproduzidos nem redistribuídos comercialmente sem autorização de quem detém os direitos."
      ]},
      { heading: "Conexões com redes sociais", paragraphs: [
        "Links para conteúdos públicos do Instagram e do YouTube levam a serviços de terceiros. A conexão de uma conta profissional do Instagram é opcional e depende de autorização do titular, que pode revogá-la nas configurações da Meta ou do Instagram. Visitar o Journal ou autorizar a conexão não concede, por si só, permissão ao site para publicar ou editar conteúdos no Instagram."
      ]},
      { heading: "Compra de livros e serviços externos", paragraphs: [
        "As compras realizadas pela Amazon ou por outras lojas seguem os termos e as políticas de cada vendedor. Este site da autora não processa esses pagamentos nem controla preços, disponibilidade, entrega ou reembolsos dos vendedores."
      ]},
      { heading: "Alterações e contato", paragraphs: [
        "Estes termos poderão ser atualizados quando as funcionalidades do site mudarem. Dúvidas podem ser enviadas para emmaestro123@gmail.com. Veja também a Política de Privacidade e as instruções sobre Como solicitar a exclusão de dados."
      ]}
    ]
  },
  "data-deletion": {
    title: "Como solicitar a exclusão de dados",
    description: "Como revogar o acesso ao Instagram e pedir a exclusão dos dados de conexão do Journal.",
    intro: [
      "Se você autorizou a conexão da conta profissional do Instagram @unniestable ao Esther Cho Journal, poderá revogar esse acesso a qualquer momento nas configurações da Meta ou do Instagram, em “Aplicativos e sites” ou nas integrações comerciais, quando essas opções estiverem disponíveis.",
      "Para solicitar a exclusão de tokens de acesso, identificadores da conta ou outros dados de conexão armazenados neste site, escreva para emmaestro123@gmail.com com o assunto “Esther Cho Journal data deletion”. Informe o nome de usuário do Instagram, mas não envie senhas, códigos de verificação ou tokens de acesso. Verificaremos a titularidade da conta e excluiremos as informações sob nosso controle, respeitando as obrigações legais aplicáveis.",
      "Excluir dados armazenados neste site não exclui a conta do Instagram nem suas publicações. Para remover publicações, use os recursos da própria plataforma."
    ],
    sections: []
  }
};
