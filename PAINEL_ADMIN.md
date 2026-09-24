# 🛡️ Manual do Painel Administrativo — Royal Tattoo Supply

Guia operacional para a gestão de catálogo, controle de estoque, despacho de pedidos e parametrização do site **Royal Tattoo Supply & Studio**.

---

## 1. Como Acessar o Painel Administrativo

### Credenciais Padrão Pré-Configuradas:
| Papel | E-mail | Senha | Nome de Exibição |
| :--- | :--- | :--- | :--- |
| **Administrador Geral** | `admin@royaltattoo.com.br` | `admin123` | Diretoria Royal |
| **Gestão Tattoo & Supply** | `tattooesupply@gmail.com` | `admin123` | Gestão Tattoo & Supply |
| **Cliente de Teste** | `gabriel.tatuador@gmail.com` | `123456` | Gabriel Silveira (Tatuador) |

> [!TIP]
> **Atalho para Demonstração Rápida:** No modal de autenticação (botão "Conta" no cabeçalho), clique diretamente no botão **"Entrar como Admin"** para obter acesso imediato sem precisar digitar.

---

## 2. Módulos do Painel

### 2.1 Visão Geral (Dashboard)
- **Faturamento Total**: Valor acumulado de todos os pedidos finalizados e aprovados via PIX ou Cartão.
- **Pedidos Registrados**: Total de transações ativas, com destaque para as pendentes de despacho ou retirada.
- **Produtos Ativos**: Contagem em tempo real de itens disponíveis nas 6 categorias oficiais.
- **Alerta de Reposição**: Sinaliza automaticamente qualquer produto com quantidade em estoque menor ou igual a 3 unidades ou marcado como "Esgotado".
- **Últimos Pedidos**: Tabela com os 5 pedidos mais recentes para conferência rápida.

---

### 2.2 Catálogo & Estoque
Neste módulo, o administrador tem controle total sobre o inventário:
1. **Busca Rápida**: Filtre produtos por nome ou marca em tempo real.
2. **Filtro por Categoria**:
   - Tintas & Pigmentos
   - Cartuchos Cirúrgicos
   - Biossegurança & EPIs
   - Cuidados & Transfers
   - Acessórios & Treino
   - Bancadas & Espaço (Coworking)
3. **Alternância de Disponibilidade (Ativo / Esgotado)**: Clique no botão da coluna para pausar a venda de um item sem excluí-lo do catálogo.
4. **Editar Produto**: Abre o formulário pré-preenchido com todas as especificações técnicas (ANVISA, volume, calibre).
5. **Remover Produto**: Exclui o item do catálogo com confirmação de segurança.

---

### 2.3 Cadastrar / Editar Produto
Formulário completo com campos essenciais para o mercado profissional de tatuagem:
- **Nome do Produto**: Exemplo: `Tinta Dynamic Triple Black 240ml (8oz)`.
- **Marca / Fabricante**: Exemplo: `Dynamic Ink USA`, `Cheyenne Professional`, `Electric Ink`.
- **Categoria**: Seleção para direcionamento correto nos filtros da loja.
- **Preço de Venda (R$)** e **Preço Original (R$)** (gera selo automático de desconto).
- **Quantidade em Estoque**: Controle numérico.
- **URL da Imagem**: Caminho da foto em alta definição.
- **Registro ANVISA / Laudo Técnico**: Indispensável para fiscalização e confiança do profissional.
- **Volume / Apresentação**: Exemplo: `240ml`, `Caixa com 20 unidades`, `500g`.
- **Destaque na Página Inicial**: Ativação para exibição no topo do catálogo.

---

### 2.4 Pedidos & Logística
Controle de entregas e despacho:
1. **Status do Pedido**:
   - `Pendente`: Aguardando confirmação do pagamento.
   - `Pago`: Pagamento via PIX ou cartão confirmado.
   - `Em Preparo`: Pedido sendo separado na expedição do Shopping Liberty Mall.
   - `Enviado`: Objeto despachado via Motoboy Express DF ou postado nos Correios Sedex.
   - `Entregue`: Retirado no balcão do estúdio ou entregue no endereço de destino.
   - `Cancelado`: Pedido estornado ou cancelado pelo cliente.
2. **Inserção de Código de Rastreamento Sedex**:
   - Digite o código dos Correios (ex: `NL189472651BR`) e clique em **Salvar**.
   - O código passa a ser exibido imediatamente no painel **Meus Pedidos** do cliente para acompanhamento.
3. **Modalidades de Entrega Suportadas**:
   - *Retirada no Shopping Liberty Mall (Asa Norte)* — R$ 0,00.
   - *Motoboy Express DF* (Entrega mesmo dia útil) — R$ 20,00.
   - *Sedex Brasil* (Envio nacional) — R$ 35,00.

---

### 2.5 Configurações da Loja
Permite que o lojista altere os dados institucionais sem alterar código:
- **Aviso Superior**: Texto que aparece na barra dourada do topo do site.
- **WhatsApp Oficial**: Número com DDD para recepção dos links de checkout e pedidos.
- **Endereço da Sede**: SCN Q 2 Bloco D, Shopping Liberty Mall, Royal Tattoo - Asa Norte.
- **Horários de Atendimento**: Atualize escalas de feriados e domingos.

---

### 2.6 Gestão de Acessos & Usuários
- Lista todas as contas cadastradas na plataforma.
- Permite promover ou rebaixar contas entre **Cliente** e **Admin** com um clique.
