#!/bin/bash
# Script para fazer deploy rápido em GitHub Pages

echo "🚀 Iniciando deploy do Star Wars RPG 3D em GitHub Pages..."
echo ""

# Verificar se está em um repositório git
if [ ! -d .git ]; then
    echo "❌ Erro: Não está em um repositório Git"
    echo "Execute: git init"
    exit 1
fi

# Configurar usuário git (se necessário)
if [ -z "$(git config user.name)" ]; then
    echo "📝 Configurando usuário Git..."
    read -p "Nome de usuário: " gitname
    read -p "Email: " gitemail
    git config user.name "$gitname"
    git config user.email "$gitemail"
fi

# Fazer commit de todos os arquivos
echo "📦 Adicionando arquivos..."
git add .

echo "💾 Fazendo commit..."
git commit -m "feat: Star Wars RPG 3D - Deploy inicial em GitHub Pages"

# Fazer push para a branch main
echo "📤 Fazendo push para GitHub..."
git push origin main

echo ""
echo "✅ Deploy concluído com sucesso!"
echo ""
echo "🌐 Próximos passos:"
echo "1. Acesse: https://github.com/thz001w/RPG-star-wars/settings/pages"
echo "2. Em 'Source', selecione: Branch 'main' → Folder '/ (root)'"
echo "3. Clique em 'Save'"
echo ""
echo "🎮 Seu jogo estará disponível em:"
echo "https://thz001w.github.io/RPG-star-wars/"
echo ""
echo "⏳ Aguarde 1-2 minutos para o site ser publicado."
