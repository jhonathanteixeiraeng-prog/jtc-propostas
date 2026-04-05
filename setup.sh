#!/bin/bash

# Script de instalação e configuração do JTC Engenharia – Gerador de Propostas
# Execute: bash setup.sh

set -e

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
echo "📁 Diretório do projeto: $PROJECT_DIR"

# Detectar npm
NPM_PATH=""
for path in \
  "$(which npm 2>/dev/null)" \
  "$HOME/.nvm/versions/node/$(ls $HOME/.nvm/versions/node/ 2>/dev/null | tail -1)/bin/npm" \
  "/usr/local/bin/npm" \
  "/opt/homebrew/bin/npm"; do
  if [ -f "$path" ] || command -v npm &>/dev/null; then
    NPM_PATH="${path:-npm}"
    break
  fi
done

if [ -z "$NPM_PATH" ]; then
  echo "❌ npm não encontrado. Instale o Node.js em https://nodejs.org"
  exit 1
fi

echo "✅ npm encontrado: $NPM_PATH"

cd "$PROJECT_DIR"

echo ""
echo "📦 Instalando dependências..."
npm install

echo ""
echo "🗄️  Configurando banco de dados..."
npx prisma db push

echo ""
echo "🌱 Populando banco com dados de demonstração..."
npm run db:seed

echo ""
echo "🎉 Instalação concluída com sucesso!"
echo ""
echo "Para iniciar o servidor de desenvolvimento:"
echo "  npm run dev"
echo ""
echo "Acesse: http://localhost:3000"
