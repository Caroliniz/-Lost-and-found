import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

{/*Essa função é responsável por criar e configurar o roteador da aplicação.

  Ela faz três coisas principais:
  1. Cria um cliente para gerenciamento de dados.
  2. Configura o sistema de rotas.
  3. Retorna o roteador configurado para ser utilizado pela aplicação. */}
export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    // Aqui é criado um QueryClient, que pertence à biblioteca TanStack Query. Ele é responsável por gerenciar os dados buscados pela aplicação, com Armazenamento temporário de dados (cache) e Controle de requisições.
    defaultPreloadStaleTime: 0,
  });

  return router;
};
