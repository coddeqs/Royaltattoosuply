# 🛡️ Manual do Painel Administrativo — Royal Tattoo Supply

Guia operacional para a gestão de catálogo, controle de estoque, despacho de pedidos, emissão de DANFE (NF-e) e parametrização completa do site **Royal Tattoo Supply & Studio** (inspirado na arquitetura da **IV-Relojoalheria**).

---

## 1. Como Acessar o Painel Administrativo

### Credenciais Padrão Pré-Configuradas:
| Papel | E-mail | Senha | Nome de Exibição |
| :--- | :--- | :--- | :--- |
| **Administrador Geral** | `admin@royaltattoo.com.br` | `admin123` | Diretoria Royal |
| **Gestão Tattoo & Supply** | `tattooesupply@gmail.com` | `admin123` | Gestão Tattoo & Supply |
| **Cliente de Teste** | `gabriel.tatuador@gmail.com` | `123456` | Gabriel Silveira (Tatuador) |

> [!TIP]
> **Atalho para Demonstração Rápida:** No modal de autenticação (botão "Conta" no cabeçalho), clique diretamente no botão **"Entrar como Admin"** para obter acesso imediato ao cockpit completo sem precisar digitar.

---

## 2. Os 11 Módulos Administrativos

### 2.1 Visão Geral & Métricas (Dashboard)
- **Faturamento Total**: Valor acumulado de todos os pedidos finalizados e aprovados via PIX ou Cartão.
- **Pedidos Registrados**: Total de transações ativas, com destaque para as pendentes de despacho ou retirada.
- **Produtos Ativos**: Contagem em tempo real de itens disponíveis no catálogo.
- **Alerta de Reposição**: Sinaliza automaticamente qualquer produto com quantidade em estoque menor ou igual a 3 unidades ou marcado como "Esgotado".
- **Últimos Pedidos Recebidos**: Tabela com os últimos pedidos para conferência rápida de clientes e valores.
- **Status da Operação**: Visão imediata do Checkout Online, Chave Pix, Marcas e Cupons.

---

### 2.2 Catálogo & Estoque
Neste módulo, o administrador tem controle total sobre o inventário:
1. **Busca Rápida**: Filtre produtos por nome ou marca em tempo real.
2. **Filtro por Categoria**: Filtre por Tintas, Cartuchos, Biossegurança, Cuidados, Acessórios ou Coworking.
3. **Controle Rápido de Quantidade (+ / -)**: Botões rápidos para somar ou subtrair unidades do estoque sem precisar abrir a tela de edição.
4. **Alternância de Disponibilidade (Ativo / Esgotado)**: Clique no botão da coluna para pausar a venda de um item sem excluí-lo do catálogo.
5. **Editar Produto**: Abre o formulário pré-preenchido com todas as especificações técnicas (ANVISA, volume, calibre).
6. **Remover Produto**: Exclui o item do catálogo com confirmação de segurança.

---

### 2.3 Cadastrar / Editar Produto
Formulário completo com campos essenciais para o mercado profissional de tatuagem:
- **Nome do Produto**: Exemplo: `Tinta Dynamic Triple Black 240ml (8oz)`.
- **Marca / Fabricante**: Exemplo: `Dynamic Ink USA`, `Cheyenne Professional`, `Electric Ink`.
- **Categoria**: Seleção para direcionamento correto nos filtros da loja.
- **Preço de Venda (R$)** e **Preço Original (R$)** (gera selo automático de desconto De/Por).
- **Quantidade em Estoque**: Controle numérico com atualização em tempo real.
- **URL da Imagem**: Caminho da foto em alta definição.
- **Registro ANVISA / Laudo Técnico**: Indispensável para fiscalização e conformidade sanitária.
- **Volume / Apresentação**: Exemplo: `240ml`, `Caixa com 20 unidades`, `500g`.
- **Destaque na Vitrine Inicial**: Ativação para exibição em destaque no topo.

---

### 2.4 Departamentos & Seções da Loja (Categorias)
- Gerenciamento das seções temáticas da loja (Tintas & Pigmentos, Cartuchos Cirúrgicos, Biossegurança & EPIs, Cuidados & Transfers, Acessórios & Treino, Bancadas & Coworking).
- Controle de visibilidade das categorias (Visível / Oculta).
- Configuração de descrições e ícones editoriais.

---

### 2.5 Marcas Oficiais & Fabricantes
- Cadastro e curadoria de marcas internacionais e nacionais (Dynamic Ink, Cheyenne, Electric Ink, Iron Works, Reilly Tattoo, Electrum, WJX, Tropical Derm).
- Configuração de país de origem, website oficial e descrição técnica.
- Botão de alternar destaque da marca no catálogo.

---

### 2.6 Gerenciador da Página Inicial (Home Manager)
Permite que o lojista altere os dados institucionais e a vitrine sem alterar código:
- **Hero Banner Principal**: Edição do título, subtítulo editorial, badge superior e texto do botão de ação (CTA).
- **Barra de Avisos Promocionais**: Texto que aparece na faixa superior do site.
- **Chave Mestre de Checkout Online**: Permite pausar compras online instantaneamente caso o estúdio entre em recesso ou manutenção.
- **Canais Oficiais & WhatsApp**: Número puro com DDD e versão formatada.
- **Endereço da Sede no Liberty Mall**: Atualização da localização e horários de atendimento.
- **Botão Restaurar Padrões de Fábrica**: Retorna todas as chamadas para a configuração original.

---

### 2.7 Pedidos, Despacho & Emissão de DANFE (NF-e)
Controle completo de vendas e logística:
1. **Status do Pedido**:
   - `Pendente`: Aguardando confirmação do pagamento.
   - `Pago`: Pagamento via PIX ou cartão confirmado.
   - `Em Preparo`: Pedido sendo separado na expedição do Shopping Liberty Mall.
   - `Enviado`: Objeto despachado via Motoboy Express DF ou postado nos Correios Sedex.
   - `Entregue`: Retirado no balcão do estúdio ou entregue no endereço de destino.
   - `Cancelado`: Pedido estornado ou cancelado pelo cliente.
2. **Inserção de Código de Rastreamento Sedex**:
   - Digite o código dos Correios (ex: `NL189472651BR`) e clique em **Salvar**.
   - O código passa a ser exibido imediatamente no painel **Meus Pedidos** do cliente.
3. **Espelho DANFE (NF-e) Integrado**:
   - Modal com formatação oficial da Nota Fiscal Eletrônica.
   - Chave de acesso de 44 dígitos gerada automaticamente.
   - Dados do emitente (CNPJ 54.128.930/0001-44, Brasília/DF), dados do cliente, tabela de itens com NCM e valores.
   - Botão **Imprimir / Salvar PDF** nativo formatado para impressão.
4. **Botão Notificar no WhatsApp**:
   - Abre o WhatsApp Web com mensagem pré-formatada com o nome do cliente, número do pedido, status e código de rastreamento.

---

### 2.8 Cupons & Campanhas Promocionais
- Criação e ativação de cupons de desconto (ex: `ROYAL10`, `TATTOO5`, `LIBERTY50`).
- Suporte a desconto percentual (%) ou valor fixo em reais (R$).
- Definição de valor mínimo de compra para validação do cupom.
- Controle de quantidade de usos e status Ativo/Pausado.

---

### 2.9 Biblioteca de Mídias & Fotografias
- Banco de assets categorizado: Produtos & Embalagens, Tatuagens Realistas, Piercings & Titânio, Estúdio & Bancadas, Banners & Logotipos.
- Upload de novas fotos e imagens para uso imediato no catálogo.
- Botão **Copiar URL** com 1 clique para colagem rápida no cadastro de produtos.

---

### 2.10 Integrações, Pagamentos & PIX
- Configuração da chave PIX oficial da empresa (Chave, Titular da Conta, Desconto à vista configurável).
- Painel de monitoramento do status de conexões: PIX Instantâneo, Correios/Sedex e WhatsApp Business API.

---

### 2.11 Gestão de Usuários & Controle de Acessos
- Lista todas as contas cadastradas na plataforma.
- Permite promover ou rebaixar contas entre **Cliente** e **Admin** com um clique.
- Exibição de e-mail, telefone e data de registro.
