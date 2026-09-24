# ⚜️ Royal Tattoo Supply & Studio

Protótipo funcional de alta performance e design editorial de luxo desenvolvido para a **Royal Tattoo Supply** e **Royal Arte e Joias**, localizada no **Shopping Liberty Mall (Asa Norte, Brasília - DF)**.

Inspirado na arquitetura e refinamento do projeto **IV-Relojoalheria**, combinando o universo escuro e sofisticado da tatuagem realista, joalheria corporal em titânio e suprimentos cirúrgicos de precisão com acentos em ouro metálico (`#c59b27`).

---

## 📚 Documentação Técnica Completa

Para aprofundamento em arquitetura, operação e identidade visual, consulte os documentos no repositório:
- 🏛️ [ARQUITETURA.md](./ARQUITETURA.md) — Camadas de apresentação, serviços reativos (`Observable Pattern`), persistência e física do Smart Scroll.
- 🛡️ [PAINEL_ADMIN.md](./PAINEL_ADMIN.md) — Manual operacional do administrador, credenciais padrão, gestão de produtos, pedidos e estoque.
- ⚜️ [GUIA_ESTILO_LUXO.md](./GUIA_ESTILO_LUXO.md) — Diretrizes de arte sênior, eliminação de vícios de IA, paleta cromática e tipografia.

---

## ⚡ Principais Módulos do Sistema

### 1. Cabeçalho Inteligente (Smart Scroll — Estilo IVRelojoaria)
- **Modo Estático do Topo**: Barra de contatos, horários de atendimento e localização no Shopping Liberty Mall.
- **Física de Rolagem**: Oculta-se ao rolar a página para baixo e reaparece instantaneamente e de forma suave ao rolar para cima.
- **Identificação do Usuário**: Exibe o status da conta conectada. Para administradores, disponibiliza o botão destacado **Admin** que dá acesso direto ao cockpit de gestão.

### 2. Painel Administrativo Completo
- **Dashboard com Métricas em Tempo Real**: Faturamento acumulado, contagem de pedidos, produtos ativos e alerta automático de estoque baixo.
- **Gestão de Catálogo**: Cadastro completo de produtos com laudo ANVISA, especificações técnicas, edição e exclusão.
- **Gestão de Pedidos e Rastreio Sedex**: Atualização de status (`Pendente`, `Pago`, `Em Preparo`, `Enviado`, `Entregue`) e inserção de código de rastreamento para consulta pelo cliente.
- **Configurações da Loja**: Edição de textos da barra superior, telefones de suporte e horários de funcionamento.
- **Gestão de Acessos**: Visualização de usuários cadastrados e controle de permissões.

### 3. Autenticação & Gestão de Contas
- Modal dark luxury com abas de **Entrar** e **Cadastrar**.
- Botões de acesso rápido com 1 clique para testes de avaliação:
  - *Entrar como Admin*: `admin@royaltattoo.com.br` / `admin123`
  - *Entrar como Cliente*: `gabriel.tatuador@gmail.com` / `123456`

### 4. Rodapé Editorial de 4 Colunas
- Layout balanceado sem duplicações de informações.
- Faixas de segurança SSL, alvará sanitário e modalidades de pagamento (PIX 5% OFF, Cartões e Parcelamento).
- Identificação corporativa de acordo com o Decreto 7.962/2013 e Código de Defesa do Consumidor.

### 5. Catálogo de Suprimentos & Coworking
- 32 produtos reais em 6 categorias oficiais: Tintas & Pigmentos, Cartuchos Cirúrgicos, Biossegurança, Cuidados & Transfers, Acessórios e Bancadas de Coworking.
- Modal de produto com cálculo de parcelamento, registros sanitários e compra rápida pelo WhatsApp.
- Carrinho de compras lateral (Drawer) sincronizado no `localStorage` com cálculo de frete para Brasília (DF Express) e Correios Sedex.

---

## 🛠️ Stack Tecnológica

- **Framework**: React 19 + TypeScript
- **Bundler**: Vite 6
- **Estilização**: Tailwind CSS v4 + Google Fonts Cinzel & Plus Jakarta Sans
- **Ícones**: Lucide React
- **Arquitetura**: Observable Services com persistência em LocalStorage

---

## 🚀 Como Executar Localmente

```bash
# 1. Instalar as dependências do projeto
npm install

# 2. Executar o servidor de desenvolvimento
npm run dev

# 3. Compilar para produção
npm run build
```

---

## 📍 Localização da Loja & Estúdio
- **Endereço:** SCN Quadra 2 Bloco D, Shopping Liberty Mall, Royal Tattoo - Asa Norte, Brasília - DF, CEP 70077-900.
- **Telefone / WhatsApp:** (61) 99664-9937
- **E-mail:** tattooesupply@gmail.com
- **Instagram Estúdio:** [@royaltattoo.studio](https://instagram.com/royaltattoo.studio)
- **Instagram Supply:** [@royaltattoo.supply](https://instagram.com/royaltattoo.supply)
