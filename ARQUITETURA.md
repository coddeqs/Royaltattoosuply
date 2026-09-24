# 🏛️ Arquitetura do Sistema — Royal Tattoo Supply & Studio

Documentação técnica oficial da arquitetura, fluxo de dados, padrões de projeto e diretrizes de engenharia implementadas para a **Royal Tattoo Supply** (e **Royal Arte e Joias**), localizada no **Shopping Liberty Mall (Brasília - DF)**.

---

## 1. Visão Geral & Filosofia de Arquitetura

O projeto foi concebido seguindo a arquitetura em camadas de alto refinamento consolidada no projeto **IV-Relojoalheria**:
1. **Camada de Apresentação (UI / Components)**: Componentes React funcionais, desacoplados, com design system dark luxury editorial, responsivos (mobile-first), livres de arquétipos artificiais ("IA sparkles" ou badges arredondados genéricos).
2. **Camada de Estado & Serviços (Observable Services Pattern)**: Serviços desacoplados (`productsService`, `ordersService`, `authService`) que implementam padrão Publisher-Subscriber com persistência reativa em `localStorage`.
3. **Camada de Domínio / Tipagem (Types & Contracts)**: Tipos rígidos em TypeScript garantindo integridade de produtos, pedidos, clientes e autenticação.

```mermaid
flowchart TD
    subgraph UI ["Camada de Apresentação (React 19 + Tailwind v4)"]
        Header["Header (Smart Scroll IVRelojoaria)"]
        Hero["HeroBanner (Parallax Wix)"]
        Showcase["WixShowcaseSection (50/50 Strips)"]
        Catalog["Catálogo & ProductCard"]
        Coworking["StudioCoworkingSection"]
        Footer["Footer Editorial (4 Colunas)"]
        Modals["AuthModal / ProductModal / CheckoutModal / CartDrawer"]
        AdminView["AdminPanel (Cockpit de Gestão)"]
        DashboardView["CustomerDashboard (Rastreio)"]
    end

    subgraph StateServices ["Camada de Serviços & Estado (Observable Pattern)"]
        AuthSvc["authService (Usuários, Sessão, Roles)"]
        ProdSvc["productsService (Catálogo, Estoque, HomeConfig)"]
        OrdSvc["ordersService (Pedidos, Rastreio, Status)"]
    end

    subgraph Storage ["Persistência de Dados"]
        LS_Auth[("localStorage: royal_registered_users_v1 & active_user")]
        LS_Prod[("localStorage: royal_products_data_v2 & home_config")]
        LS_Ord[("localStorage: royal_orders_v1")]
        LS_Cart[("localStorage: royal_cart")]
    end

    UI --> StateServices
    StateServices --> Storage
```

---

## 2. Estrutura de Pastas

```
Royaltattoosuply/
├── public/
│   ├── hero_tattoo_bg.jpg             # Background hero full-bleed (Wix)
│   ├── royal_logo.png / royal_logo.jpg# Logo oficial com crista dourada
│   ├── showcase/                      # Imagens editoriais Wix (Tatuagem, Piercing, Cursos)
│   └── products/                      # 32 imagens reais de produtos categorizados
├── src/
│   ├── components/
│   │   ├── AdminPanel.tsx             # Painel administrativo completo
│   │   ├── AuthModal.tsx              # Modal de login, cadastro e atalhos demo
│   │   ├── BenefitsBar.tsx            # Faixa minimalista de benefícios
│   │   ├── CartDrawer.tsx             # Gaveta lateral de sacola
│   │   ├── CheckoutModal.tsx          # Finalização de compras (PIX, Cartão, Motoboy)
│   │   ├── CookieBanner.tsx           # Consentimento LGPD
│   │   ├── CustomerDashboard.tsx      # Rastreio de encomendas e histórico
│   │   ├── Footer.tsx                 # Rodapé de 4 colunas equilibradas
│   │   ├── Header.tsx                 # Header com smart scroll (IVRelojoaria)
│   │   ├── HeroBanner.tsx             # Banner parallax com copy do Wix
│   │   ├── ProductCard.tsx            # Card minimalista de produto
│   │   ├── ProductModal.tsx           # Modal técnico com Anvisa e parcelamento
│   │   ├── RoyalLogo.tsx              # Componente renderizador do emblema
│   │   ├── SitePreloader.tsx          # Preloader editorial de entrada
│   │   ├── StudioCoworkingSection.tsx # Strip de bancadas e locação
│   │   ├── WhatsAppFloat.tsx          # Botão flutuante de suporte
│   │   └── WixShowcaseSection.tsx     # Strips 50/50 do estúdio físico
│   ├── data/
│   │   └── products.ts                # Base inicial de produtos certificados
│   ├── services/
│   │   ├── authService.ts             # Serviço de autenticação e contas
│   │   ├── brandsService.ts           # Serviço de marcas oficiais e fornecedores
│   │   ├── categoriesService.ts       # Serviço de categorias e seções temáticas
│   │   ├── couponsService.ts          # Serviço de cupons de desconto e campanhas
│   │   ├── mediaService.ts            # Serviço de biblioteca de fotos e assets
│   │   ├── ordersService.ts           # Serviço de pedidos, DANFE e rastreio
│   │   └── productsService.ts         # Serviço de inventário e config
│   ├── types.ts                       # Tipagem TypeScript centralizada
│   ├── App.tsx                        # Orquestrador central e roteamento de views
│   ├── index.css                      # Tailwind v4 e tipografia Cinzel
│   └── main.tsx                       # Ponto de entrada React
├── ARQUITETURA.md                     # Este documento técnico
├── PAINEL_ADMIN.md                    # Manual do administrador (11 módulos)
├── GUIA_ESTILO_LUXO.md                # Diretrizes de design e identidade visual
└── README.md                          # Visão geral do repositório
```

---

## 3. Comportamento do Cabeçalho (Smart Scroll)

O `Header.tsx` reproduz a física de rolagem do projeto **IV-Relojoalheria**:
- **Padrão Estático do Topo (`window.scrollY < 90`)**:
  - Exibe a barra de avisos com endereço no Shopping Liberty Mall, horários e canais de contato.
  - Exibe a navegação completa.
- **Rolagem para Baixo (`diff > 6 && scrollY > 100`)**:
  - O cabeçalho flutuante é recolhido com `-translate-y-full opacity-0 pointer-events-none` para dar foco total ao conteúdo visual e produtos.
- **Rolagem para Cima (`diff < -4`)**:
  - O cabeçalho flutuante desliza suavemente (`translate-y-0 opacity-100 pointer-events-auto`) com a logo, barra de busca rápida, botão de conta/admin e sacola.
- **Foco na Busca**:
  - Caso o usuário foque no input de busca, o cabeçalho é travado na tela para evitar fechamento involuntário durante a digitação.

---

## 4. Gestão de Estado & Serviços Reativos

Cada serviço opera com o padrão Publisher-Subscriber de forma desacoplada:

1. **`authService.ts`**: Sessão de usuário em `royal_active_user_v1`, contas registradas em `royal_registered_users_v1`, permissões de `admin` e `customer`.
2. **`ordersService.ts`**: Pedidos e histórico em `royal_orders_v1`, status (`pending`, `paid`, `preparing`, `shipped`, `delivered`, `cancelled`), código de rastreamento Sedex e emissão de espelho DANFE (NF-e).
3. **`productsService.ts`**: Catálogo de itens certificados em `royal_products_data_v2`, controle de estoque, especificações ANVISA e configurações da vitrine.
4. **`brandsService.ts`**: Cadastro e curadoria de marcas internacionais em `royal_brands_v1` (Dynamic, Cheyenne, Electric Ink, Iron Works, etc.).
5. **`categoriesService.ts`**: Estrutura dos departamentos e seções em `royal_categories_v1`.
6. **`couponsService.ts`**: Regras de desconto e campanhas promocionais em `royal_coupons_v1`.
7. **`mediaService.ts`**: Banco de fotografias de produtos, tatuagens e estúdio em `royal_media_assets_v1`.


### `authService.ts`
- **Sessão do Usuário**: Persistida em `royal_active_user_v1`.
- **Contas Cadastradas**: Persistidas em `royal_registered_users_v1`.
- **Roles**: `'admin' | 'customer'`.
- **Métodos**: `login()`, `register()`, `logout()`, `getAllUsers()`, `toggleUserRole()`, `loginAsDemoAdmin()`, `loginAsDemoCustomer()`, `subscribe()`.

### `ordersService.ts`
- **Pedidos**: Persistidos em `royal_orders_v1`.
- **Status Permitidos**: `pending` | `paid` | `preparing` | `shipped` | `delivered` | `cancelled`.
- **Métodos**: `createOrder()`, `updateStatus()`, `updateTrackingCode()`, `deleteOrder()`, `getByEmail()`, `subscribe()`.

### `productsService.ts`
- **Catálogo & Estoque**: Persistido em `royal_products_data_v2`.
- **Configurações da Loja**: Persistidas em `royal_home_config_v2`.
- **Métodos**: `getAll()`, `add()`, `update()`, `delete()`, `updateHomePageConfig()`, `subscribe()`.

---

## 5. Responsividade & Layout Mobile

- **Grid de Produtos**: `grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4`.
- **Seções Strips 50/50**: Empilham suavemente em coluna única no mobile (`grid-cols-1 lg:grid-cols-2`) com altura de imagem otimizada para toque.
- **Menu Drawer Mobile**: Aberto pelo botão hambúrguer, com navegação rápida, status da conta conectada, atalho admin e informações de contato.
- **Rodapé Proporcional**: 4 colunas no desktop (`lg:col-span-4`, `3`, `2`, `3`) que se adaptam em 2 colunas no tablet e 1 coluna no mobile, sem duplicações de blocos de endereço.
