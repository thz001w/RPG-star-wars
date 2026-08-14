# 🚀 Guia de Deploy em GitHub Pages

Este guia explica como fazer deploy do Star Wars RPG 3D em GitHub Pages.

## 📋 Pré-requisitos

- Conta no GitHub
- Git instalado no seu computador
- Repositório GitHub criado (já existe: `thz001w/RPG-star-wars`)

## 🔧 Configuração do GitHub Pages

### Opção 1: Deploy Automático com GitHub Pages (Recomendado)

#### Passo 1: Fazer Push do Código
```bash
# Na pasta do projeto
git add .
git commit -m "feat: Initial Star Wars RPG 3D game setup"
git push origin main
```

#### Passo 2: Ativar GitHub Pages
1. Vá para: `https://github.com/thz001w/RPG-star-wars/settings`
2. Procure pela seção **"Pages"** no menu lateral esquerdo
3. Em "Source", selecione:
   - **Branch**: `main`
   - **Folder**: `/root` ou `/docs` (se colocar arquivos em /docs)
4. Clique em **Save**
5. Aguarde 1-2 minutos

#### Passo 3: Acessar o Jogo
Seu jogo estará disponível em:
- **URL Principal**: `https://thz001w.github.io/RPG-star-wars/`

### Opção 2: Usar Domínio Customizado

Se você tem um domínio customizado como `starwarsrpg.github`:

1. Crie um arquivo chamado `CNAME` na raiz do repositório com o conteúdo:
```
starwarsrpg.github
```

2. Configure o DNS do seu domínio para apontar para GitHub Pages
3. Aguarde propagação (pode levar até 24 horas)

## 📝 Estrutura de Arquivos para Deploy

```
RPG-star-wars/
├── index.html          ← Página principal
├── style.css           ← Estilos
├── game.js            ← Lógica do jogo
├── README.md          ← Documentação
├── .gitignore         ← Arquivos a ignorar
├── DEPLOY.md          ← Este arquivo
└── .github/
    └── workflows/
        └── static.yml ← (Opcional) Deploy automático
```

## ✅ Verificar se o Deploy Funcionou

1. Acesse: `https://thz001w.github.io/RPG-star-wars/`
2. Você deve ver o menu inicial do jogo
3. Clique em "Iniciar Jogo" para testar

## 🔄 Atualizações Futuras

Toda vez que você fazer push para a branch `main`:
```bash
git add .
git commit -m "Sua mensagem de commit"
git push origin main
```

O GitHub Pages será atualizado automaticamente em alguns minutos.

## 🆘 Troubleshooting

### Jogo não carrega
- Verifique se todos os arquivos (`.html`, `.css`, `.js`) estão na raiz
- Limpe o cache do navegador (Ctrl+Shift+Del)
- Aguarde 5 minutos após o push

### CSS ou JS não aparecem
- Verifique os caminhos dos arquivos (devem ser relativos)
- Verifique o console do navegador (F12) para erros

### Domínio não funciona
- Aguarde propagação DNS (pode levar até 24 horas)
- Verifique se o arquivo CNAME está correto
- Valide as configurações de DNS no seu provedor

## 📚 Links Úteis

- [GitHub Pages Documentation](https://pages.github.com/)
- [Configurar GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages)
- [Custom Domains com GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)

## 🎉 Pronto!

Seu jogo Star Wars RPG 3D agora está online e acessível para o mundo todo! 🌍

---

**Status do Deploy**: 
- ✅ Código pronto
- ⏳ Aguardando: Push e ativação do GitHub Pages
