# Cavas Fibra Telecom — site

Site institucional da Cavas Fibra Telecom, criado a partir do protótipo no Figma.

## Rodar no computador

```bash
npm install
npm run dev      # abre em http://localhost:5173
npm run build    # gera a versão final em dist/
```

## O que ajustar antes de publicar

- `src/App.tsx`: número de WhatsApp (`WHATSAPP`), preços e itens dos planos (`plans`).
- Consulta de CEP: hoje só valida o formato e manda para o WhatsApp. Pode ser ligada a uma lista real de CEPs atendidos.

## Publicar no Render

O arquivo `render.yaml` já tem tudo configurado (site estático, build `npm ci && npm run build`, pasta `dist`, Node 22).

1. Em https://dashboard.render.com clique em **New > Blueprint**.
2. Conecte o GitHub e escolha este repositório. O Render lê o `render.yaml` sozinho.
3. Clique em **Apply**. Em 1 ou 2 minutos o site fica no ar em `https://cavas-site.onrender.com` (ou nome parecido).
4. Cada `git push` na branch `main` publica de novo automaticamente.

## Domínio próprio

No Render: serviço `cavas-site` > **Settings > Custom Domains > Add**. Depois, no painel onde o domínio foi comprado:

| Tipo  | Nome/Host | Valor                         |
|-------|-----------|-------------------------------|
| A     | @         | 216.24.57.1                   |
| CNAME | www       | cavas-site.onrender.com (o endereço do seu serviço) |

Apague registros AAAA e qualquer "redirecionamento"/"site padrão" do registrador. Volte ao Render e clique em **Verify**. O HTTPS (cadeado) é criado automaticamente.
