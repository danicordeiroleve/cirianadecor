# Ciriana Decor — App de Composição com IA

Aplicativo web para vendedoras da Loja Ciriana gerarem composições decorativas e fotos profissionais de produtos usando IA.

## Funcionalidades

- **Composição para Cliente** — envia foto do ambiente + produtos e gera uma imagem mostrando os produtos no espaço da cliente, junto com mensagem pronta para WhatsApp.
- **Foto de Divulgação** — transforma foto simples de produto em foto profissional para Site (e-commerce) ou Instagram (editorial).

## Pré-requisitos

- [Node.js](https://nodejs.org/) versão 18 ou superior
- Chave de API da OpenAI com acesso a `gpt-image-1` e `gpt-4o`

## Como rodar

### 1. Instalar dependências

```bash
cd ciriana-decor
npm install
```

### 2. Configurar a chave de API

Copie o arquivo de exemplo:

```bash
cp .env.example .env
```

Abra o arquivo `.env` e substitua o valor:

```
VITE_OPENAI_API_KEY=sk-proj-SUA_CHAVE_REAL_AQUI
```

> A chave começa com `sk-proj-` e pode ser obtida em https://platform.openai.com/api-keys

### 3. Rodar em desenvolvimento

```bash
npm run dev
```

O app abrirá em `http://localhost:5173`

### 4. Gerar build de produção

```bash
npm run build
npm run preview
```

## Avisos importantes

- A chave de API fica no navegador (app client-side). Use somente em redes internas ou com acesso restrito.
- Cada geração de imagem consome créditos da OpenAI. Monitore o uso em https://platform.openai.com/usage
- Imagens são comprimidas para 1024px antes do envio para reduzir consumo.
