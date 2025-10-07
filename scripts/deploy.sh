#!/bin/bash

echo "🚀 Iniciando deployment del LMS Server..."

# Actualizar sistema
echo "📦 Actualizando sistema..."
sudo apt update && sudo apt upgrade -y

# Instalar Node.js 20
echo "📦 Instalando Node.js..."
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Instalar PM2
echo "📦 Instalando PM2..."
sudo npm install -g pm2

# Instalar dependencias del proyecto
echo "📦 Instalando dependencias..."
npm install

# Construir el proyecto
echo "🔨 Construyendo proyecto..."
npm run build

# Iniciar con PM2
echo "🚀 Iniciando servidor con PM2..."
pm2 start ecosystem.config.js
pm2 save
pm2 startup

# Configurar firewall
echo "🔥 Configurando firewall..."
sudo ufw allow 3000
sudo ufw allow 80
sudo ufw allow 443
sudo ufw --force enable

echo "✅ Deployment completado!"
echo "🌐 El servidor está corriendo en http://localhost:3000"
echo "💡 Para acceder desde internet, configura nginx o usa ngrok"
