# Utiliser l'image officielle Node.js comme image de base
FROM node:24

# Définir le répertoire de travail dans le conteneur
WORKDIR /usr/src/app

# Copier les fichiers package.json et package-lock.json
COPY package*.json ./

# Installer les dépendances du projet
RUN npm ci --omit=dev

# Copier tous les fichiers du projet dans le conteneur
COPY . .

# Exposer le port 8080 pour le service sender
EXPOSE 8080

# Commande pour démarrer l'application sender
ENV NODE_ENV=production
USER node
CMD ["node", "sender.js"]
