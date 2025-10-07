# Guía de Deployment en Ubuntu VM

## Opción 1: Deployment Rápido con PM2

### 1. Preparar la VM Ubuntu
\`\`\`bash
# Conectarse a la VM
ssh usuario@ip-de-tu-vm

# Clonar o subir el proyecto
# Opción A: Desde GitHub (si lo subiste)
git clone tu-repositorio.git
cd tu-repositorio

# Opción B: Subir archivos con SCP desde tu máquina local
# scp -r ./lms-server usuario@ip-de-tu-vm:/home/usuario/
\`\`\`

### 2. Ejecutar script de deployment
\`\`\`bash
chmod +x scripts/deploy.sh
./scripts/deploy.sh
\`\`\`

### 3. Verificar que está corriendo
\`\`\`bash
pm2 status
pm2 logs lms-server
\`\`\`

## Opción 2: Con Nginx (Recomendado para producción)

### 1. Instalar Nginx
\`\`\`bash
sudo apt install nginx -y
\`\`\`

### 2. Configurar Nginx
\`\`\`bash
sudo cp nginx.conf /etc/nginx/sites-available/lms-server
sudo ln -s /etc/nginx/sites-available/lms-server /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
\`\`\`

### 3. Acceder
- Local: http://localhost
- Externo: http://tu-ip-publica

## Opción 3: Acceso desde Internet con ngrok (Más fácil para compartir)

### 1. Instalar ngrok
\`\`\`bash
curl -s https://ngrok-agent.s3.amazonaws.com/ngrok.asc | sudo tee /etc/apt/trusted.gpg.d/ngrok.asc >/dev/null
echo "deb https://ngrok-agent.s3.amazonaws.com buster main" | sudo tee /etc/apt/sources.list.d/ngrok.list
sudo apt update && sudo apt install ngrok
\`\`\`

### 2. Autenticar ngrok (necesitas cuenta gratuita en ngrok.com)
\`\`\`bash
ngrok config add-authtoken TU_TOKEN_DE_NGROK
\`\`\`

### 3. Exponer el servidor
\`\`\`bash
ngrok http 3000
\`\`\`

Esto te dará una URL pública como: `https://abc123.ngrok.io`

### 4. Compartir en Discord
Copia la URL de ngrok y compártela en Discord. ¡Cualquiera con el enlace podrá acceder!

## Opción 4: Con Docker

### 1. Instalar Docker
\`\`\`bash
sudo apt install docker.io docker-compose -y
sudo systemctl start docker
sudo systemctl enable docker
sudo usermod -aG docker $USER
\`\`\`

### 2. Construir y ejecutar
\`\`\`bash
docker build -t lms-server .
docker run -d -p 3000:3000 --name lms-server lms-server
\`\`\`

## Comandos útiles de PM2

\`\`\`bash
pm2 start ecosystem.config.js    # Iniciar
pm2 stop lms-server              # Detener
pm2 restart lms-server           # Reiniciar
pm2 logs lms-server              # Ver logs
pm2 monit                        # Monitor en tiempo real
pm2 delete lms-server            # Eliminar proceso
\`\`\`

## Usuarios de prueba

Una vez desplegado, puedes iniciar sesión con:

**Estudiante:**
- Email: student@example.com
- Password: password123

**Profesor:**
- Email: teacher@example.com
- Password: password123

**Admin:**
- Email: admin@example.com
- Password: password123

## Solución de problemas

### El servidor no inicia
\`\`\`bash
pm2 logs lms-server  # Ver errores
\`\`\`

### Puerto 3000 ocupado
\`\`\`bash
sudo lsof -i :3000   # Ver qué usa el puerto
sudo kill -9 PID     # Matar el proceso
\`\`\`

### Firewall bloqueando
\`\`\`bash
sudo ufw status
sudo ufw allow 3000
