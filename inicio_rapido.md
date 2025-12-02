# 🚀 Início Rápido - Kroma Autoatendimento

## ⚡ Deploy em 5 Minutos

### **Opção 1: Netlify (Recomendado - Mais Fácil)**

1. **Acesse:** https://www.netlify.com
2. **Crie conta** (gratuito - use GitHub/Email)
3. **Arraste a pasta do projeto** para o Netlify Drop
4. **Aguarde 30 segundos** (deploy automático)
5. **✅ Pronto!** Seu site está no ar

**URL gerada:** `kroma-autoatendimento-XXXX.netlify.app`

---

### **Opção 2: Vercel**

1. **Acesse:** https://vercel.com
2. **Crie conta** com GitHub
3. **Import Project** → Upload dos arquivos
4. **Deploy** automático
5. **✅ Online!**

---

### **Opção 3: GitHub Pages**

```bash
# 1. Criar repositório no GitHub
# 2. Fazer upload dos arquivos

git init
git add .
git commit -m "Kroma Autoatendimento - Initial commit"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/kroma-auto.git
git push -u origin main

# 3. Ativar GitHub Pages
# Settings > Pages > Source: main branch

# URL: https://SEU_USUARIO.github.io/kroma-auto/
```

---

## 📁 Estrutura do Projeto

```
kroma-autoatendimento/
├── index.html                   # ← Página principal
├── css/style.css               # ← Estilos
├── js/main.js                  # ← JavaScript
├── images/                     # ← Fotos dos produtos
│   ├── kroma-parede.jpg
│   ├── kroma-torre.jpg
│   └── kroma-bancada-placeholder.svg
└── Documentação/
    ├── README.md
    ├── DEPLOYMENT.md
    ├── CHANGELOG.md
    ├── RESUMO_EXECUTIVO.md
    ├── CHECKLIST_FINAL.md
    └── INICIO_RAPIDO.md (este arquivo)
```

---

## 🔧 Personalização Básica

### **1. Alterar Número do WhatsApp**

**Arquivos a editar:**
- `index.html` (procure por `5515996923794`)
- `js/main.js` (procure por `5515996923794`)

**Substituir por:**
```
55 + SEU_DDD + SEU_NUMERO
Exemplo: 5511999999999
```

---

### **2. Trocar Foto do Kroma Bancada (quando tiver)**

**Passos:**
1. Adicionar foto em `images/kroma-bancada.jpg`
2. Editar `index.html`:

```html
<!-- Localizar esta linha: -->
<img src="images/kroma-bancada-placeholder.svg">

<!-- Substituir por: -->
<img src="images/kroma-bancada.jpg">
```

3. Deletar `kroma-bancada-placeholder.svg` (opcional)

---

### **3. Alterar Cores (se quiser)**

**Editar:** `css/style.css`

**Localizar variáveis no início:**
```css
:root {
    --purple-primary: #8B5CF6;  /* ← Sua cor roxo */
    --blue-primary: #3B82F6;    /* ← Sua cor azul */
}
```

---

### **4. Adicionar Seu Domínio**

#### **Netlify:**
1. Site Settings → Domain Management
2. Add custom domain
3. Digitar: `seudominimo.com.br`
4. Seguir instruções de DNS

#### **Configuração DNS (Registro.br, GoDaddy, etc):**
```
Tipo: A
Nome: @
Valor: [IP fornecido pelo Netlify]

Tipo: CNAME
Nome: www
Valor: seu-site.netlify.app
```

---

## 📊 Adicionar Google Analytics

**Passo 1:** Criar conta em https://analytics.google.com

**Passo 2:** Copiar ID de acompanhamento (ex: `G-XXXXXXXXXX`)

**Passo 3:** Adicionar em `index.html` antes do `</head>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

---

## 🎨 Adicionar Favicon

**Passo 1:** Criar favicon (16x16, 32x32 pixels)

**Passo 2:** Salvar como `favicon.ico` na raiz do projeto

**Passo 3:** Adicionar em `index.html` no `<head>`:

```html
<link rel="icon" type="image/x-icon" href="favicon.ico">
<link rel="icon" type="image/png" sizes="32x32" href="favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="favicon-16x16.png">
```

**Ferramenta online:** https://favicon.io

---

## 🔍 SEO Básico

### **Google Search Console**

1. Acesse: https://search.google.com/search-console
2. Adicionar propriedade → Digitar seu domínio
3. Verificar propriedade
4. Enviar sitemap

### **Criar sitemap.xml:**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://seu-dominio.com/</loc>
    <lastmod>2025-01-01</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
```

Salvar na raiz como `sitemap.xml`

---

## 📱 Testar o Site

### **Navegadores:**
- Chrome: F12 → Device Toolbar (mobile)
- Firefox: F12 → Responsive Design Mode
- Safari: Develop → Enter Responsive Design Mode

### **Dispositivos Reais:**
- Testar em celular (Android/iOS)
- Verificar WhatsApp abrindo corretamente
- Testar formulário
- Verificar menu mobile

---

## 🎯 Checklist Pré-Lançamento

- [ ] WhatsApp com número correto
- [ ] Fotos dos produtos carregando
- [ ] Formulário enviando para WhatsApp
- [ ] Botão WhatsApp flutuante funcionando
- [ ] Menu mobile abrindo/fechando
- [ ] Testado em Chrome, Firefox, Safari
- [ ] Testado em mobile
- [ ] Google Analytics configurado (opcional)
- [ ] Domínio customizado configurado (opcional)
- [ ] Favicon adicionado (opcional)

---

## 📞 Informações de Contato

**Vendas Kroma:**
- WhatsApp: (15) 99692-3794
- Link: https://wa.me/5515996923794

---

## 📚 Documentação Completa

Para mais informações, consulte:

- **README.md** → Documentação técnica completa
- **DEPLOYMENT.md** → Guia detalhado de deploy
- **RESUMO_EXECUTIVO.md** → Visão geral do projeto
- **CHANGELOG.md** → Histórico de desenvolvimento
- **CHECKLIST_FINAL.md** → Verificação completa

---

## 🆘 Problemas Comuns

### **1. Imagens não carregam**
- Verificar se arquivos estão em `images/`
- Checar caminhos: `images/kroma-parede.jpg`
- Limpar cache do navegador (Ctrl + Shift + R)

### **2. WhatsApp não abre**
- Verificar formato: `https://wa.me/5515996923794`
- Testar em mobile (desktop pode não ter WhatsApp)

### **3. Menu mobile não funciona**
- Verificar se `main.js` está carregando
- Abrir Console (F12) e verificar erros

### **4. Formulário não envia**
- Verificar conexão com internet
- Testar link do WhatsApp diretamente
- Verificar Console (F12) para erros

---

## 🎉 Parabéns!

**Seu site está pronto para vender totens! 🚀**

### **Próximos passos:**
1. ✅ Fazer deploy (Netlify/Vercel)
2. ✅ Testar em dispositivos
3. ✅ Divulgar o link
4. ✅ Começar a receber contatos!

---

## 💡 Dicas de Marketing

### **Divulgação Inicial:**
- 📱 WhatsApp Status (status do negócio)
- 📘 Facebook Business Page
- 📸 Instagram Posts + Stories
- 💼 LinkedIn (público B2B)
- 📧 Email para base de clientes

### **Investimento Pago (Sugerido):**
- Google Ads (R$ 500-1000/mês)
- Facebook/Instagram Ads (R$ 500-1000/mês)
- LinkedIn Ads (R$ 300-500/mês)

### **Palavras-chave:**
- "totem autoatendimento"
- "autoatendimento restaurante"
- "totem pedido food service"
- "self service restaurante"

---

## 📊 Acompanhar Resultados

### **Métricas Importantes:**
- Visitantes únicos/dia
- Cliques no WhatsApp
- Formulários enviados
- Taxa de conversão (%)

### **Ferramentas:**
- Google Analytics (tráfego)
- Google Search Console (SEO)
- Hotjar (gravações de sessão)

---

## 🔄 Atualizações Futuras

### **Fáceis de Fazer:**
- [ ] Adicionar mais avaliações
- [ ] Trocar fotos por novas
- [ ] Adicionar vídeos
- [ ] Criar galeria

### **Com Desenvolvimento:**
- [ ] Chat ao vivo
- [ ] Blog
- [ ] Calculadora de ROI
- [ ] Área de clientes

---

**🎯 Tudo pronto! Hora de fazer vendas! 💰**

**Desenvolvido com 💜💙 | Boas vendas! 🚀**

---

**Data:** 18/11/2025  
**Versão:** 1.0.0  
**Status:** ✅ Produção Ready