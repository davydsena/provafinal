# Central de Suporte

Referência para estudo desenvolvida com IA. A avaliação do IFMA proíbe o uso de IA no desenvolvimento. Não apresente esta implementação como trabalho autoral.

## Como executar

Use Node.js 24, npm e Docker com Compose v2. Inicie o Docker e deixe as portas 3020 e 5446 livres. Em uma pasta com permissão de escrita, execute

```sh
npm ci
npm run setup
npm run dev
```

Abra http://localhost:3020, clique em **Criar conta** e escolha o perfil. A conta recebe imediatamente as permissões de Solicitante, Técnico ou Administrador. Use apenas em demonstrações locais com dados fictícios, pois qualquer pessoa pode se cadastrar como administrador. Para promover uma conta já existente, use o comando opcional abaixo.

```sh
npm run admin -- seu@email.com
```

Recarregue o painel. Cadastre outras contas pelo formulário e use **Usuários** na conta administradora para mudar perfis ou desativar acessos. Ao remover um técnico da função, seus chamados perdem o responsável.

## Teste manual

1. Entre como solicitante e crie um chamado. Uma segunda conta solicitante não deve vê-lo.
2. Entre como administrador, filtre pelo título, abra o chamado e selecione um técnico. Salve.
3. Entre como técnico e atualize o status para Em andamento e depois Concluído. Apenas chamados atribuídos a essa conta devem aparecer.
4. Confira o resultado com a conta original. Só o administrador pode excluir, mediante confirmação.

## Banco e execução

O Next.js roda no computador. O serviço db no compose.yaml executa PostgreSQL 17 em Docker e grava os dados no volume dados. O comando npm run setup cria o .env com credenciais aleatórias na primeira execução, aguarda o banco ficar pronto, gera o Prisma Client e aplica as migrações. Guarde o .env em local seguro e não o publique. O arquivo contém a senha do volume existente.

- Para parar o banco, execute `docker compose stop`.
- Para retomar, execute `docker compose up -d --wait` e depois `npm run dev`.
- Para consultar os dados, execute `npm run studio`.
- Para alterar o esquema, edite prisma/schema.prisma e execute `npx prisma migrate dev --name descricao`.
- Para conferir os tipos, execute `npm test`. Para testar a compilação, pare o servidor Next e execute `npm run build` e `npm start`.

## Organização

- `src/app` define as rotas do Next.js, incluindo /chamados/novo, /chamados/[id], /usuarios e /usuarios/[id].
- `src/modulos` separa as telas de acesso, chamados e usuários.
- `src/servidor/autenticacao.ts` conecta Better Auth e Prisma. O arquivo atendimento.ts valida permissões, consulta e altera os registros.
- `src/dominio` reúne tipos e valores de perfis, prioridades e status.
- `src/interface` contém a navegação, os formulários compartilhados e o botão do shadcn/ui.
- `src/estilos/central.css` define as cores, o espaçamento e a adaptação para celular.

## Atualizar a Central Simples

Pare o servidor da versão anterior. Guarde uma cópia da pasta src antiga fora do projeto e substitua a pasta src inteira pela nova. Preserve o .env, o nome da pasta do projeto e o volume do Docker para continuar usando o mesmo banco. Não mescle as duas pastas src, pois a rota antiga [...rota] foi removida. Reinicie com npm run dev.
