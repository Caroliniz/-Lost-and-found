# Achados e Perdidos

[English](README.md) · **Português (Brasil)**

Este documento apresenta o projeto Achados e Perdidos, desenvolvido como parte do Curso Técnico em Desenvolvimento de Sistemas no Senac. A documentação será mantida em português e em inglês, mantendo ambas as versões atualizadas conforme o projeto evolui.

# DEMO ao vivo: https://lost-found-senac.lovable.app/

## Equipe

- **Turma:** TDS — turmas mistas 6570, 6756 e 6863
- **Tech Lead:** Carolini Rodrigues
- **Apresentação do Projeto:** Gabriel Lopes
- **Membros da Equipe:**
  - Carolini Rodrigues — [GitHub](https://github.com/Caroliniz)
  - Felipe (6756) — GitHub a confirmar
  - Gabriel Lopes — GitHub a confirmar
  - Davi (V Marins) — GitHub a confirmar

## Tema / Área

Achados e perdidos — vida no campus e comunidade.

## Problema

Em ambientes acadêmicos, estudantes, professores e funcionários costumam perder ou encontrar pertences pessoais durante suas rotinas diárias. As pessoas que encontram itens perdidos muitas vezes não sabem como localizar seus donos, enquanto quem perdeu algo carece de uma forma centralizada para verificar se alguém o encontrou. A ausência de uma plataforma organizada para compartilhar informações sobre esses itens dificulta a comunicação e a recuperação dos pertences.

## Solução

O Achados e Perdidos é uma aplicação projetada para facilitar a identificação e a recuperação de itens perdidos em ambientes acadêmicos. A aplicação permitirá que pessoas que encontrarem objetos perdidos façam o upload de fotografias. Inteligência artificial será utilizada para analisar a imagem e gerar uma sugestão de descrição do item. Após o registro, a imagem será exibida na página principal da aplicação, permitindo que outros usuários naveguem pelos itens encontrados e reconheçam seus pertences.

### Principais Funcionalidades

- Registro de itens encontrados por meio de fotografias.
- Uso de inteligência artificial para gerar descrições de itens com base em imagens.
- Exibição dos itens encontrados na página principal.
- Navegação pelos itens publicados para ajudar os donos a reconhecerem seus pertences.

Funcionalidades adicionais poderão ser documentadas à medida que forem implementadas.

## Stack Tecnológica

### Linguagens e Tecnologias

- **React:** desenvolvimento back-end.
- **JavaScript:** desenvolvimento das funcionalidades da aplicação.
- **React:** desenvolvimento da interface do usuário.
- **TypeScript:** desenvolvimento front-end com tipagem estática.
- **PL/pgSQL:** linguagem procedural utilizada com Supabase/Lovable.

**Banco de Dados:** Supabase/Lovable.

_Os frameworks, bibliotecas e versões específicas serão detalhados assim que a configuração do projeto for confirmada._

## Estrutura de Pastas

O projeto será organizado para separar o back-end do front-end, facilitando a organização, manutenção e desenvolvimento das diferentes partes da aplicação. A estrutura exata de diretórios será documentada de acordo com a organização efetivamente utilizada no repositório.

```text
/
├── README.md
├── README.pt-BR.md
├── DECISIONS.md
├── DECISIONS.pt-BR.md
├── AI_LOG.md
├── AI_LOG.pt-BR.md
├── .lovable/
├── drizzle/
├── public/
├── src/
└── supabase/
```

_Esta estrutura é uma referência inicial e deve ser ajustada para corresponder às pastas reais no repositório._

## Como Executar

### Pré-requisitos

- React.
- Node.js e npm.
- PostgreSQL.
- Git.

### Back-end

O back-end do projeto utiliza o _Supabase/Lovable Cloud_ como plataforma. O Supabase fornece os seguintes serviços:

- _Supabase/Lovable:_ gerenciamento de banco de dados e armazenamento de dados.
- _Autenticação:_ autenticação de usuários.
- _Storage:_ armazenamento de arquivos e imagens.
- _Funções RPC:_ execução de funções no banco de dados.

A aplicação se comunica diretamente com o Supabase por meio do cliente JavaScript do Supabase, realizando operações em tabelas como `items`, `claims`, `lost_reports` e `profiles`. O projeto também utiliza _funções de servidor do TanStack Start_, incluindo funcionalidades para análise de fotos. O esquema do banco de dados é definido em `schema.sql`.

### Front-end

O front-end do projeto é desenvolvido utilizando _React 19 e TypeScript_, com TanStack Start e TanStack Router para estruturação e roteamento da aplicação. As principais tecnologias e ferramentas utilizadas são:

- _React:_ construção da interface do usuário e componentes.
- _TypeScript:_ tipagem estática e maior segurança no desenvolvimento.
- _Tailwind CSS:_ estilização da interface.
- _Vite:_ ambiente de desenvolvimento e builds de produção.
- _TanStack Start:_ framework da aplicação e funções de servidor.
- _TanStack Router:_ roteamento da aplicação.
- _ESLint:_ análise estática de código e identificação de possíveis problemas.
- _Prettier:_ formatação consistente de código.
- _Vitest:_ testes automatizados.

_Instalando dependências:_
```bash
npm install
```

_Executando o ambiente de desenvolvimento:_
```bash
npm run dev
```

_Gerando build para produção:_
```bash
npm run build
```

## CI/CD

O projeto utiliza o _GitHub Actions_ para automatizar os processos de Integração Contínua (CI). O fluxo de trabalho (workflow) é executado automaticamente quando:

- É feito um push na branch `main`.
- Um Pull Request direcionado à branch `main` é aberto ou atualizado.

As seguintes etapas são realizadas durante a execução:

- _Instalação de dependências:_ instala os pacotes necessários usando `npm ci`.
- _Lint:_ verifica possíveis problemas e inconsistências no código usando `npm run lint`.
- _Testes automatizados:_ executa os testes utilizando o Vitest.
- _Build:_ verifica se a aplicação pode ser compilada para produção usando `npm run build`.

O arquivo de configuração da automação está localizado em `.github/workflows/ci.yml`.
