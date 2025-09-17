# AgroIA – Chatbot

## Passo 1 – Instalar dependências
```bash
npm install
```

> Este projeto já vem com `package.json` pronto (Express + Dotenv).

## Passo 2 – Configurar a chave (sem expor no frontend)
1. Copie o arquivo `.env.example` para `.env`
2. Edite o `.env` e coloque sua chave:
```
OPENAI_API_KEY=sua_chave_aqui
OPENAI_MODEL=gpt-4o-mini
PORT=3000
```

## Executar
```bash
npm start
```
Acesse: http://localhost:3000

---

**Atenção:** nunca compartilhe seu `.env` com a chave real.
