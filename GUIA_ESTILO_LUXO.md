# ⚜️ Guia de Estilo & Identidade Visual — Royal Tattoo Supply & Studio

Diretrizes de direção de arte, tipografia, paleta cromática e arquitetura visual para manter a sofisticação da marca **Royal Arte e Joias** e **Royal Tattoo Supply**.

---

## 1. Filosofia de Design: *Dark Luxury Realism*

A marca **Royal** carrega no próprio nome a nobreza e a elegância. O público-alvo são tatuadores profissionais de alto nível, clientes exigentes em busca de artes realistas e joalheria corporal de titânio cirúrgico.

### Princípios Irrevogáveis:
1. **Eliminação de Vícios Visuais de IA**:
   - 🚫 **Proibido o uso de "Sparkles" (ícones de estrelinhas reluzentes ✨)** ou efeitos mágicos artificiais.
   - 🚫 **Proibido o uso de badges em formato de pílula arredondada fluorescente** com gradientes roxos/azuis.
   - 🚫 **Proibido o alinhamento de blocos soltos no centro da página sem grid estruturado**.
2. **Estética Editorial Inspirada no Wix Original**:
   - Faixas em tela cheia com proporção 50/50 (uma coluna para fotografia em alta resolução e uma coluna para tipografia limpa e espaçada).
   - Linhas divisórias extremamente finas (*hairline dividers* com 1px e opacidade controlada).
   - Respiro visual generoso com foco na arte corporal e nas embalagens originais dos produtos.

---

## 2. Paleta Cromática Oficial

| Nome da Cor | Hex | Aplicação Principal |
| :--- | :--- | :--- |
| **Royal Obsidian** | `#08090c` | Fundo principal da página e cabeçalhos |
| **Studio Dark** | `#050608` | Fundo do rodapé e barras utilitárias |
| **Surface Elevada** | `#0e1017` | Cards do painel admin e superfícies de modais |
| **Royal Gold (Acento)** | `#c59b27` | Linhas de destaque, acentos finos, preços e crista |
| **Gold Glow** | `#d4af37` | Hover states e links selecionados |
| **Pure White** | `#ffffff` | Títulos principais em Cinzel e botões de alta prioridade |
| **Muted Zinc** | `#a1a1aa` | Textos de apoio e descrições com leitura confortável |
| **Dark Border** | `rgba(255,255,255,0.1)` | Delimitação sutil de blocos editoriais |

---

## 3. Tipografia

- **Títulos e Logotipo**: `Cinzel` (Google Fonts)
  - Tracking amplo: `tracking-[0.15em]` a `tracking-[0.2em]`.
  - Peso: `font-normal` ou `font-semibold` (evitar negritos pesados que poluem o visual clássico).
  - Caixa: `uppercase`.
- **Corpo e Navegação**: `Plus Jakarta Sans` / `Inter`
  - Pesos: `font-light` (300) para parágrafos longos, `font-medium` (500) para rótulos de navegação.
  - Tracking: `tracking-[0.05em]` a `tracking-[0.1em]`.
- **Dados Numéricos, SKUs e Códigos de Rastreio**: `font-mono`
  - Utilizado em preços (`R$ 450,00`), números de pedido (`ROYAL-882194`) e registros ANVISA.

---

## 4. Proporção & Grid Estrutural

- **Largura Máxima do Conteúdo**: `max-w-[1440px]` centralizado para visual cinematográfico.
- **Cabeçalho**:
  - Altura elegante: 64px a 68px.
  - Desaparece suavemente na rolagem para baixo (`diff > 6`) e ressurge na rolagem para cima (`diff < -4`).
- **Rodapé Editorial**:
  - Dividido em 4 colunas estritas:
    1. Marca & Manifesto Royal (4 colunas)
    2. Departamentos da Loja (3 colunas)
    3. Procedência & Laudos Sanitários (2 colunas)
    4. Sede Liberty Mall & Atendimento (3 colunas)
  - Faixa inferior unificada com selos de pagamento, SSL e identificação jurídica (CNPJ e endereço).
