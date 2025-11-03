#!/bin/bash

# Script para iniciar el servidor de desarrollo con la versión correcta de Node

echo "🔧 Configurando entorno..."

# Cargar nvm
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

# Usar Node 20
echo "📦 Usando Node.js 20..."
nvm use 20

# Verificar versión
echo "✅ Node version: $(node --version)"
echo "✅ npm version: $(npm --version)"

# Iniciar servidor
echo "🚀 Iniciando servidor de desarrollo..."
pnpm dev
