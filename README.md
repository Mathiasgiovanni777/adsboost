# 🚀 AdsBoost — Marketplace de Tráfego Pago

Plataforma de anúncios com algoritmo de impulsionamento por investimento.

## 🌐 Deploy no GitHub Pages (grátis, hoje mesmo)

### Passo 1 — Criar repositório
1. Acesse [github.com/new](https://github.com/new)
2. Nome do repo: `adsboost` (ou qualquer nome)
3. Deixe **Público**
4. Clique em **Create repository**

### Passo 2 — Subir os arquivos
**Opção A (sem instalar nada) — Upload direto:**
1. No repositório, clique em **Add file → Upload files**
2. Arraste TODOS os arquivos e pastas desta pasta
3. Clique em **Commit changes**

**Opção B (com Git instalado):**
```bash
git init
git add .
git commit -m "primeiro commit"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/adsboost.git
git push -u origin main
```

### Passo 3 — Ativar GitHub Pages
1. No repositório, vá em **Settings → Pages**
2. Em "Source", selecione **Deploy from a branch**
3. Branch: **main** / Folder: **/ (root)**
4. Clique em **Save**
5. Aguarde ~2 minutos

### ✅ Pronto!
Seu site estará no ar em:
`https://SEU_USUARIO.github.io/adsboost/`

---

## 📁 Estrutura de arquivos

```
/
├── index.html          ← Homepage
├── css/
│   ├── main.css        ← Estilos gerais
│   └── dashboard.css   ← Estilos do dashboard
├── js/
│   ├── main.js         ← JS da homepage
│   └── dashboard.js    ← JS do dashboard (charts)
└── pages/
    ├── marketplace.html ← Listagem de anúncios
    ├── anunciar.html    ← Formulário de anúncio (4 passos)
    └── dashboard.html  ← Painel interativo
```

---

## 🔧 Backend (Próxima Fase)

O frontend está pronto. Para integrar backend real:

### Python (FastAPI) — recomendado
```bash
pip install fastapi uvicorn sqlalchemy
uvicorn main:app --reload
```
Endpoints esperados:
- `POST /api/ads` — criar anúncio
- `GET /api/ads` — listar anúncios
- `POST /api/payments` — processar pagamento
- `GET /api/dashboard` — dados do dashboard

### Java (Spring Boot)
```xml
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-web</artifactId>
</dependency>
```
Use `@RestController` com os mesmos endpoints.

Deploy do backend: [Railway](https://railway.app) ou [Render](https://render.com) — **grátis para começar**

---

## 💰 Modelo de Negócio

| Plano | Preço | Alcance |
|-------|-------|---------|
| Starter | R$ 9 | ~2.000 pessoas |
| Boost | R$ 29 | ~8.000 pessoas |
| Pro | R$ 79 | ~25.000 pessoas |
| Elite | R$ 199 | ~80.000 pessoas |
| Personalizado | Qualquer valor ≥ R$ 9 | Proporcional |

---

## 🎨 Tecnologias usadas

- **HTML5 / CSS3 / JavaScript** — sem frameworks, carrega rápido
- **Chart.js** — gráficos interativos no dashboard
- **Google Fonts** — Syne + DM Sans
- **GitHub Pages** — hospedagem gratuita

---

Feito com ❤️ para anunciantes brasileiros.
