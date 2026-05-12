# Price Tracker

Aplicação full stack para monitoramento de preços em tempo real utilizando React, Node.js e Supabase.

## Features

- Coleta automática de preços
- Histórico salvo no banco
- Dashboard com gráficos
- Filtro por período
- Múltiplos produtos monitorados

---

## Stack

### Frontend

- React
- Vite
- Recharts

### Backend

- Node.js
- Node-Cron
- Axios

### Database

- Supabase PostgreSQL

---

## Preview

![Dashboard](<./screenshots/dashboard(2).png>)
![Dashboard](<./screenshots/dashboard(1).png>)

---

## Como rodar

### Backend

```bash
npm install
node src/index.js
```

### Frontend

```bash
cd client
npm install
npm run dev
```

---

## Variáveis de ambiente

### Backend

```env
SUPABASE_URL=
SUPABASE_KEY=
```

### Frontend

```env
VITE_SUPABASE_URL=
VITE_SUPABASE_KEY=
```

---

## Melhorias futuras

- Seleção dinâmica de produtos
- Deploy completo
- Atualização em tempo real
- Alertas de preço
- Autenticação
