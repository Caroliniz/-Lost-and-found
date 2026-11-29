import { StrictMode } from 'react' {/*Ajuda a identificar possíveis problemas durante o desenvolvimento React. */}
import { createRoot } from 'react-dom/client' {/*Permite inicializar a aplicação React dentro do HTML. */}
import { BrowserRouter } from 'react-router-dom' {/*Gerencia a navegação entre as páginas sem precisar recarregar o site inteiro. */}
import { SWRConfig } from 'swr' {/*Configura o comportamento do SWR, biblioteca utilizada para buscar e atualizar dados. */}
import App from './App.jsx' {/* É o componente principal da aplicação, onde fica a estrutura geral do sistema.*/}
import { ToastProvider } from './components/ui.jsx' {/*Disponibiliza notificações temporárias para informar ações ao usuário. */}
import { AuthProvider } from './auth/AuthProvider.jsx' {/*Gerencia e disponibiliza informações relacionadas à autenticação do usuário */}
import { isSupabaseConfigured } from './lib/supabase.js' {/*Verifica se o Supabase está configurado corretamente. */}
import './index.css' {/*Importa os estilos globais da aplicação.*/}

function MissingConfig() { {/*A função dele é exibir uma mensagem de erro caso o projeto não tenha as configurações necessárias para se conectar ao Supabase. */}
  return (
    <main className="mx-auto flex min-h-screen max-w-lg flex-col justify-center px-6 text-center">
      <h1 className="text-2xl font-extrabold text-navy-900">Configuração pendente</h1>
      <p className="mt-2 text-muted">
        Defina <code>VITE_SUPABASE_URL</code> e <code>VITE_SUPABASE_ANON_KEY</code> (ou as variáveis <code>NEXT_PUBLIC_SUPABASE_*</code>) para conectar o banco de dados.
        {/*VITE_SUPABASE_URL: endereço do projeto no Supabase.
          VITE_SUPABASE_ANON_KEY: chave pública utilizada pelo aplicativo para acessar o Supabase conforme as permissões configuradas. */}
      </p>
    </main>
  )
}

createRoot(document.getElementById('root')).render( {/*Aqui acontece a inicialização do React. */}
  <StrictMode>
    {isSupabaseConfigured ? (
      <BrowserRouter>
        <SWRConfig value={{ revalidateOnFocus: false, shouldRetryOnError: false }}>
          <ToastProvider>
            <AuthProvider>
              <App />
            </AuthProvider>
          </ToastProvider>
        </SWRConfig>
      </BrowserRouter>
    ) : <MissingConfig />}
  </StrictMode>,
)
