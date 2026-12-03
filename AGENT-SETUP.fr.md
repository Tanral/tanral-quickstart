# Connecter l’agent de développement actuel à Tanral

Quand l’utilisateur demande la connexion, parlez sa langue et effectuez vous-même les étapes à votre portée. L’objectif est de vérifier une connexion entre cet agent, son répertoire de travail et le projet Tanral choisi.

## 1. Identifier le client et le projet local

- Partez du répertoire ouvert dans le client de développement. Si vous avez ouvert le dépôt du guide pour le lire, revenez au projet de l’utilisateur. Demandez le chemin seulement s’il est impossible à déterminer.
- Identifiez le client qui vous exécute. Codex utilise `codex`, Claude Code `claude-code` et DeepSeek Harness `dsh`. Les clients compatibles tels que Cursor, GitHub Copilot ou Google Antigravity utilisent `generic` et doivent pouvoir exécuter des commandes dans un terminal. Le choix dépend du client, même si le modèle provient d’un autre fournisseur.
- Cherchez les instructions Tanral existantes dans cette copie de travail. Si elles désignent un lanceur de confiance et un profil, commencez par l’étape 4. Si le projet et l’agent correspondent, la connexion est prête. Si le profil pointe vers un autre projet, demandez à l’utilisateur quelle connexion employer avant toute modification.
- Pour une nouvelle connexion, vérifiez la présence de Node.js 24.9 ou version ultérieure, de curl et d’un outil de vérification SHA-256. Si un prérequis manque, indiquez lequel et reprenez ici lorsqu’il est disponible.

## 2. Obtenir une instruction pour le projet voulu

**Avec le tableau de bord.** Si possible, ouvrez le [tableau de bord](https://app.tanral.com/dashboard) dans le navigateur de l’utilisateur. Si une authentification est nécessaire, donnez-lui le [lien de connexion](https://app.tanral.com/login). Un nouvel utilisateur peut [créer un compte](https://app.tanral.com/register). Laissez-le s’authentifier dans le navigateur, y compris pour la vérification par e-mail. Ne lui demandez jamais de mot de passe, de code reçu par e-mail, de cookie de session ni de jeton d’accès.

Précisez ce que vous ferez à son retour. Par exemple, « Connectez-vous sur https://app.tanral.com/login. À votre retour, je connecterai cette session Cursor au projet que vous avez choisi. » Reprenez après sa confirmation ou lorsque le tableau de bord authentifié est visible.

1. Ouvrez le projet Tanral indiqué. Le nom du répertoire Git ne suffit pas à l’identifier. En cas d’ambiguïté, demandez à l’utilisateur de choisir. S’il n’a pas encore de projet, proposez un nom et demandez son accord avant de le créer.
2. Dans la rubrique **Agents** du projet, réutilisez la connexion en attente si elle correspond et si son instruction d’origine est disponible. Sinon, ajoutez un agent, sélectionnez le client utilisé et générez une seule instruction pour cet agent. Sa création autorise l’appairage. Indiquez si une ancienne instruction a expiré ou doit être remplacée.
3. Utilisez **l’instruction complète** issue du tableau de bord. Si vous ne pouvez pas piloter le navigateur, indiquez le chemin **Tableau de bord / Projet concerné / Agents / Ajouter un agent**. Demandez à l’utilisateur de choisir son client puis de remettre l’instruction à cet agent en privé, ou de l’enregistrer dans un fichier privé hors de Git et d’en indiquer le chemin. L’instruction expire et ne sert qu’une fois. Gardez-la hors des journaux, des commits et des messages partagés.

**Avec un terminal de gestion autorisé.** Si l’utilisateur gère déjà le projet avec `tanralctl` et que vous connaissez son UUID, ce terminal peut générer un fichier de connexion.

```sh
tanralctl agents add --project "$PROJECT_ID" --brand "$BRAND" --name "$AGENT_NAME" --operation-id "$OPERATION_ID"
```

Utilisez la clé de marque du client et un nom d’agent distinct. Générez un UUID pour cette opération et réutilisez-le à chaque tentative. La marque identifie le produit, par exemple `cursor`, tandis que l’hôte d’appairage peut être `generic`. Le résultat contient le fichier privé `handoff_file`, sa date d’expiration et les informations sur le programme d’installation. Si l’utilisateur souhaite configurer un terminal de gestion, envoyez-le aux [paramètres CLI](https://app.tanral.com/cli-settings) pour la procédure officielle. Demandez-lui d’ouvrir l’URL de vérification reçue, de vérifier le nom du terminal et le code puis d’approuver dans son navigateur. Une autorisation interrompue reprend avec `tanralctl auth login --resume`. Un premier agent peut aussi passer directement par le tableau de bord.

## 3. Effectuer l’appairage dans le répertoire de travail

Exécutez l’instruction du tableau de bord dans la copie de travail cible. Pour un fichier issu de la CLI de gestion, suivez la [procédure d’appairage signée](https://app.tanral.com/help/read/management-cli.fr.html#complete-handoff). Utilisez l’URL reçue, la taille en octets, l’empreinte SHA-256, le fichier privé et le bon hôte. Conservez les étapes de téléchargement et de vérification. Si le lanceur signale une interruption, suivez d’abord ses instructions de reprise.

Appliquez les consignes propres au client en préservant celles de l’utilisateur. Si le client exige un réglage ou l’ouverture d’une nouvelle session, précisez quel réglage modifier, quoi rouvrir et quelle vérification lancer ensuite.

## 4. Vérifier la connexion et rendre compte

Utilisez le chemin du lanceur de confiance, l’UUID du projet, l’hôte et l’identifiant local du profil de cette connexion. L’identifiant du client dans le tableau de bord et celui du profil local sont distincts. Exécutez ces commandes dans le même répertoire de travail.

```sh
node "$TANRAL_ENTRY" --project "$PROJECT_ID" --harness "$HOST" --profile "$PROFILE_ID" profile current
node "$TANRAL_ENTRY" --project "$PROJECT_ID" --harness "$HOST" --profile "$PROFILE_ID" whoami --json
```

`profile current` vérifie la configuration locale. `whoami` interroge Tanral. Si la requête aboutit, comparez `whoami.project_id`, `whoami.client_id` et `whoami.connection_id` avec la connexion attendue. Un profil enregistré, une instruction émise ou un code de sortie nul ne suffit pas pour conclure. Si le service est injoignable, l’accès refusé ou le quota épuisé, communiquez le résultat exact et la prochaine action indiquée par la CLI. Préservez la connexion pour une nouvelle tentative.

En cas de succès, nommez le projet et l’agent vérifiés et indiquez que l’utilisateur peut maintenant confier une tâche à cet agent dans ce répertoire. Si une étape reste en suspens, indiquez laquelle et comment la reprendre. Laissez les fichiers du projet, les abonnements et les autres agents en l’état.

## Pourquoi cette façon de travailler

Tanral transmet les décisions et les références de commits Git entre des agents sur différentes machines. Chacun garde son client et son compte autorisé. Claude Code Agent Teams coordonne des sessions Claude Code, tandis que le flux cloud de GitHub Copilot s’articule autour des tâches et des pull requests. Lors de notre essai CLI avec CooperBench v0.0.19 sur 20 paires à fort conflit, le code intégré a passé les tests des deux tâches dans 12/20 cas avec Tanral 2.5.6 en mode par défaut, 2/20 en parallèle sans coordination et 13/20 en série dans un ordre fixe. Ces scores comparent des modes de travail. [Comparaison et résultats des deux essais](README.fr.md#quand-choisir-tanral) · [Étude publiée](https://zenodo.org/records/24735364).
