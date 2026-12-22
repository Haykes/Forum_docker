# Un forum réparti entre deux services

Dans ce TP Docker Swarm, un service Node.js reçoit les messages et un second affiche le fil de discussion. Les deux utilisent la même base MySQL.

## Ce que j’ai appris

J’ai appris à relier les conteneurs par leur nom de service sur un réseau partagé et à conserver les messages dans un volume indépendant des conteneurs.

## Parcours d’un message

1. [sender](sender/sender.js) reçoit le pseudo et le texte sur `POST /messages`, puis enregistre le message.
2. [thread](thread/thread.js) lit les messages avec `GET /messages`.
3. [Le fichier Compose](docker-compose.yml) relie les deux services à `db` via le réseau `overlay` de Swarm.

## Préparer l’exercice

```sh
docker build -t haykes/sender:latest sender
docker build -t haykes/thread:latest thread
```

Renseigner séparément `DB_PASSWORD` et `MYSQL_ROOT_PASSWORD` dans l’environnement de test. Le modèle [.env.example](.env.example) indique les noms attendus. Pour Swarm, exporter ces variables dans le shell avant d’utiliser la configuration. Les applications utilisent le compte `forum`. Le compte administrateur reste réservé à MySQL.

Le [script SQL](init-db/01-init.sql) crée la table des messages sur une base de test. Le fil utilise le port 80 et l’envoi le port 8080. Cet exercice sans authentification est prévu pour un réseau de laboratoire isolé.

## Déploiement du TP

Le déploiement se déclenche manuellement depuis GitHub Actions sur `main`. Il nécessite un serveur de test et sa clé d’hôte vérifiée dans `SSH_KNOWN_HOSTS`. Les variables de la base doivent être présentes dans `~/forum.env` sur le gestionnaire Swarm.
