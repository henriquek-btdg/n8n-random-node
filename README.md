# n8n Random Number Generator Node

Um custom node para n8n que gera números verdadeiramente aleatórios utilizando a API do Random.org.

_______________________________________________________________________________________________

## SOBRE O PROJETO

Este projeto foi desenvolvido como parte do teste técnico da Onfly. O node "Random" permite gerar números aleatórios através de uma interface visual intuitiva no n8n, utilizando a API do Random.org para garantir números verdadeiramente aleatórios.

_______________________________________________________________________________________________

## FUNCIONALIDADES

- **Interface visual amigável** com campos Min e Max
- **Integração com Random.org** para números verdadeiramente aleatórios
- **Validação de entrada** (Min não pode ser maior que Max)
- **Tratamento de erros** robusto
- **Saída estruturada** com timestamp e metadados

_______________________________________________________________________________________________


## TECNOLOGIAS UTILIZADAS

- **Node.js 22 (LTS)** - Runtime JavaScript
- **TypeScript** - Linguagem principal
- **n8n** - Plataforma de automação
- **Docker & Docker Compose** - Containerização
- **PostgreSQL** - Banco de dados do n8n
- **Random.org API** - Geração de números aleatórios


_______________________________________________________________________________________________


## INSTALAÇÃO E CONFIGURAÇÃO

### Pré-requisitos

- Node.js 22 (LTS)
- Docker e Docker Compose (Já incluso no Docker Desktop)
- Git

### 1. Clonar o repositório

```bash
git clone https://github.com/henriquek-btdg/n8n-random-node
cd onfly-n8n-test
```

### 2. Instalar dependências do custom node

```bash
cd n8n-custom-nodes
npm install
```

### 3. Compilar o custom node

```bash
npm run build
# ou
npx tsc
```

### 4. Subir o ambiente com Docker

```bash
cd ..
docker-compose up -d
```

### 5. Verificar se os serviços estão rodando

```bash
docker-compose ps
```

Você deve ver os serviços `n8n` e `postgres` com status "running".

_______________________________________________________________________________________________

## COMO USAR

1. **Acesse o n8n** em http://localhost:5678
2. **Crie um novo workflow**
3. **Adicione o node "Random"** (procure por "Random" na lista de nodes)
4. **Configure os parâmetros:**
   - **Min:** Valor mínimo (inclusivo)
   - **Max:** Valor máximo (inclusivo)
5. **Execute o workflow**

### Exemplo de Saída

```json
{
  "randomNumber": 42,
  "min": 1,
  "max": 100,
  "source": "Random.org",
  "timestamp": "2024-09-21T20:30:45.123Z"
}
```

_______________________________________________________________________________________________

## TESTANDO

### Teste manual no n8n:

1. Crie um workflow com o node Random
2. Configure Min=1, Max=10
3. Execute e verifique se retorna um número entre 1 e 10
4. Teste casos extremos (Min=Max, valores negativos)

### Estrutura do projeto:

```
onfly-n8n-test/
├── docker-compose.yml          # Configuração Docker
├── n8n-custom-nodes/           # Custom node
│   ├── package.json           # Configuração npm
│   ├── tsconfig.json          # Configuração TypeScript
│   ├── nodes/
│   │   └── Random/
│   │       ├── Random.node.ts # Código principal do node
│   │       └── dices.svg      # Ícone para o node  
│   └── dist/                  # Arquivos compilados
└── README.md                  # Este arquivo
```

_______________________________________________________________________________________________

## DESENVOLVIMENTO

### Fazer alterações no código:

1. Edite o arquivo `n8n-custom-nodes/nodes/Random/Random.node.ts`
2. Recompile: `cd n8n-custom-nodes && npx tsc`
3. Reinicie o n8n: `docker-compose restart n8n`

### Logs para debug:

```bash
# Ver logs do n8n
docker-compose logs n8n

# Ver logs do PostgreSQL
docker-compose logs postgres
```

_______________________________________________________________________________________________

## ARQUITETURA

O projeto utiliza a seguinte arquitetura:

- **Docker Compose** orquestra os serviços
- **PostgreSQL** armazena dados do n8n (workflows, execuções, etc.)
- **n8n** executa na porta 5678
- **Custom node** é carregado via volume mount (`./n8n-custom-nodes:/home/node/.n8n/custom`)
- **Random.org API** fornece números verdadeiramente aleatórios

_______________________________________________________________________________________________

## TRATAMENTO DE ERROS

O node implementa tratamento robusto de erros:

- **Validação de entrada:** Min ≤ Max
- **Falhas de rede:** Retry automático do n8n
- **Resposta inválida:** Conversão segura para número
- **Modo continue-on-fail:** Não interrompe workflows em caso de erro

_______________________________________________________________________________________________

## DECISÕES TÉCNICAS

### Por que Random.org?
- Números verdadeiramente aleatórios (baseados em ruído atmosférico)
- API simples e confiável
- Não requer autenticação
- Amplamente utilizada na indústria

### Por que PostgreSQL?
- Requisito do teste técnico
- Melhor performance que SQLite para múltiplos usuários
- Suporte completo do n8n

### Por que TypeScript?
- Type safety reduz bugs
- Melhor experiência de desenvolvimento
- Padrão na comunidade n8n

_______________________________________________________________________________________________

## LIMITAÇÕES CONHECIDAS

- **Rate limiting:** Random.org limita requisições por IP
- **Dependência de rede:** Requer conexão com internet
- **Valores grandes:** API do Random.org tem limites de range

### Ícone Personalizado
- Implementação técnica do ícone SVG está correta conforme documentação n8n
- Arquivo `dices.svg` presente na estrutura de projeto
- Versão atual do n8n em Docker apresentou incompatibilidades com carregamento de ícones customizados
- Funcionalidade principal não é afetada

_______________________________________________________________________________________________

## CONTRIBUIÇÃO

Este projeto foi desenvolvido como teste técnico. Para qualquer contribuição ou melhoria:

1. Fork o projeto
2. Crie uma branch: `git checkout -b feature/nova-funcionalidade`
3. Commit: `git commit -m 'Adiciona nova funcionalidade'`
4. Push: `git push origin feature/nova-funcionalidade`
5. Abra um Pull Request

_______________________________________________________________________________________________

## LICENÇA

MIT License - veja arquivo LICENSE para detalhes.

_______________________________________________________________________________________________

## AUTOR

**Henrique Karez**
- Email: henriquekarez@gmail.com
- GitHub: henriquek-btdg

_________________________________________________________________________________________________________________________________

*Desenvolvido para o processo seletivo da Onfly*
