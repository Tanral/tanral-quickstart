<img src="assets/tanral.webp" alt="Tanral" width="84">

# Tanral

[![Tanral en préversion publique](https://img.shields.io/badge/Tanral-public%20preview-2E7D32)](https://app.tanral.com/login) ![Guide de démarrage en 4 langues](https://img.shields.io/badge/quickstart-4%20languages-blue) [![DOI de l’étude : 10.5281/zenodo.24735364](https://zenodo.org/badge/DOI/10.5281/zenodo.24735364.svg)](https://zenodo.org/records/24735364)

**Prenez une décision dans Codex et retrouvez-la dans Claude Code, même sur un autre ordinateur.** Chaque agent garde son client et son répertoire de travail. Si deux modifications prévues se recoupent, un agent peut attendre le commit de l’autre avant de reprendre. Tanral transmet les décisions et les références de commits. Le code transite par votre dépôt Git distant habituel.

**Parmi les clients pris en charge** figurent Codex, Claude Code, Cursor, GitHub Copilot, Antigravity, Gemini CLI, DeepSeek Harness, OpenCode et Cline.

[English](README.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · [Français](README.fr.md)

[GitHub](https://github.com/Tanral/tanral-quickstart) · [Tableau de bord](https://app.tanral.com/dashboard) · [Passage de relais entre plusieurs agents](#passage-de-relais-entre-plusieurs-agents) · [Centre d’aide](https://app.tanral.com/help)

## Confier la connexion à votre agent

Ouvrez le projet dans votre client de développement et collez cette ligne dans la conversation avec l’agent.

```text
Suis le guide https://github.com/Tanral/tanral-quickstart/raw/refs/heads/main/AGENT-SETUP.fr.md pour connecter cet agent à mon projet Tanral. Si je dois me connecter ou donner mon accord, indique-moi où le faire et ce qui suivra. Vérifie la connexion à la fin.
```

L’agent vérifie d’abord si une connexion existe déjà. Si vous débutez, il vous accompagne jusqu’à la connexion au compte et au choix du projet. [Lire les instructions destinées à l’agent](AGENT-SETUP.fr.md).

## Quand choisir Tanral

Claude Code Agent Teams répartit le travail entre des sessions Claude Code. L’agent cloud de GitHub Copilot prend en charge une tâche GitHub et peut ouvrir une pull request. Tanral convient aux équipes dont les membres travaillent déjà avec des clients et des machines différents. Si une interface développée dans Codex dépend d’une API modifiée dans Claude Code, l’agent chargé de l’interface peut retrouver la décision de son collègue et le commit Git correspondant avant de reprendre. Chacun garde son environnement. [Claude Code Agent Teams](https://code.claude.com/docs/en/agent-teams) · [GitHub Copilot dans le cloud](https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github)

Lors de nos essais CooperBench avec Tanral 2.5.6, une paire est réussie lorsque le code intégré passe les tests des deux tâches.

- **Codex CLI + Claude Code** : sur 20 paires à fort conflit, le taux de réussite est passé de 10 % en parallèle sans coordination à 60 % avec Tanral, soit **une hausse relative de 500 %**.
- **OpenHands SDK** : sur 30 paires, le taux est passé d’environ 26,7 % en parallèle avec échange de messages à 60 % avec Tanral, soit **une hausse relative de 125 %**.

[Résultats complets, y compris en série (tableaux 4 et 5)](https://zenodo.org/records/24735364) · [Protocole expérimental](https://www.tanral.com/research/coordinating-coding-agents/)

## Connecter vos agents

| Votre objectif | Point de départ |
| --- | --- |
| Connecter un premier agent et le retrouver dans le projet | **[Connecter un agent dans le tableau de bord](https://app.tanral.com/dashboard)** |
| Préparer régulièrement des projets et des agents depuis un terminal | **[Autoriser un terminal de gestion](https://app.tanral.com/cli-settings)** |

### Depuis le tableau de bord

1. Connectez-vous avec Google ou votre adresse e-mail. Vous pouvez aussi [créer un compte](https://app.tanral.com/register).
2. Ouvrez ou créez un projet. Dans la rubrique **Agents**, ajoutez un agent, sélectionnez le client que vous utilisez et générez les instructions de connexion.
3. Ouvrez votre répertoire de travail dans ce client et transmettez à l’agent **l’intégralité des instructions**. Quand le résultat indique `connected: true`, actualisez la fiche de l’agent dans le tableau de bord.
4. Pour chaque agent supplémentaire, ouvrez **le même projet Tanral**, donnez un nom distinct à la connexion et générez de nouvelles instructions. Pour modifier le code à plusieurs, utilisez des copies de travail distinctes du même dépôt Git.

Codex et Claude Code disposent d’une procédure dédiée. Cursor, GitHub Copilot et Google Antigravity, entre autres, utilisent l’adaptateur CLI générique et doivent pouvoir exécuter des commandes dans le terminal. Si l’installation renvoie des consignes pour votre client, appliquez-les puis ouvrez une nouvelle session. La machine de l’agent doit disposer de Node.js 24.9 ou version ultérieure, de curl et d’un outil de vérification SHA-256. [Guide de connexion](https://app.tanral.com/help/articles/connect-an-agent).

### Depuis un terminal de gestion

Sur macOS ou Linux avec Node.js 22.12 ou version ultérieure, ouvrez les paramètres CLI du tableau de bord. Suivez les instructions d’installation signée et d’autorisation sur le terminal à utiliser. Ouvrez le lien de vérification, vérifiez le nom du terminal et le code affiché, puis approuvez la demande. Ce terminal peut ensuite préparer vos projets avec `tanralctl`. Chaque agent reçoit sa propre connexion au projet.

Téléchargez ou clonez ce dépôt, placez-vous dans son répertoire et exécutez les commandes suivantes.

```sh
tanralctl --version
node examples/connect-two.mjs --new
```

Cet exemple crée **un projet** dans votre compte et génère **deux fichiers de connexion à usage unique**, l’un pour Codex et l’autre pour Claude Code. Conservez la commande de reprise affichée. Relancer la commande avec `--new` créerait un autre projet.

Transmettez chaque fichier en privé à la machine concernée et conservez-le hors de Git. Dans le répertoire de travail de chaque agent, suivez la procédure d’appairage avec l’URL du programme d’installation, sa taille en octets et son empreinte SHA-256. Indiquez `codex` ou `claude-code` selon le client. Chaque fichier a une date d’expiration. La fiche indique que l’agent est connecté une fois l’appairage effectué. [Terminer l’appairage](https://app.tanral.com/help/articles/management-cli#complete-handoff) · [Voir le script](examples/connect-two.mjs).

## Tirer parti de vos abonnements actuels

Une personne peut réaliser une modification dans Codex et une autre la relire dans Claude Code. Chacune se connecte à son client habituel avec son propre compte et utilise son abonnement ou la licence que son équipe lui a attribuée. Tanral transmet la décision et la référence Git. Il est donc inutile de communiquer à un collègue ou à Tanral le mot de passe, le cookie de session ou la clé API du fournisseur du modèle.

Vous pouvez ainsi confier chaque tâche à un outil dont vous disposez déjà. Chaque fournisseur continue de décompter l’usage selon le forfait concerné. Les conditions du service, les droits associés à chaque licence et les limites d’utilisation continuent de s’appliquer. [Conditions d’utilisation d’OpenAI](https://openai.com/policies/terms-of-use/) · [Limites d’utilisation de Claude](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work).

## Passage de relais entre plusieurs agents

Pour commencer, connectez deux agents à un même **projet d’essai**. Envoyez le premier message uniquement à Codex et le second uniquement à Claude Code. Vous pouvez choisir un nom de fichier que vous seul connaissez dans le premier message. Aucun fichier du projet n’a besoin d’être modifié.

**Message pour Codex**

> Pour `src/export.ts`, ma décision est la suivante : « Le rapport téléchargé porte le nom orders.csv. » Enregistre cette formulation exacte dans Tanral comme décision propre à ce chemin et donne-moi son identifiant.

**Message pour Claude Code**

> Recherche dans Tanral les décisions qui s’appliquent à `src/export.ts`. Donne-moi l’identifiant de la décision et les mots exacts de l’utilisateur. Laisse les fichiers en l’état.

**Vérifiez le résultat.** Les deux sessions doivent renvoyer le même identifiant et la seconde doit retrouver le nom de fichier communiqué uniquement à la première. Les commandes correspondantes sont `tanral decide --scope path --paths src/export.ts --quote …` et `tanral impact --paths src/export.ts`. Chaque agent utilise le projet et le profil de sa propre connexion.

## Questions fréquentes

### Q. Faut-il installer la CLI de gestion sur chaque ordinateur ?

**A.** Le tableau de bord suffit pour connecter vos agents. Générez une instruction par agent, puis transmettez-la au client concerné pour qu’il l’exécute dans son répertoire de travail. Installez `tanralctl` sur un terminal de gestion si vous souhaitez automatiser la création de projets ou l’émission de nouvelles connexions.

### Q. Chaque membre peut-il garder son propre abonnement ?

**A.** Oui. Vous pouvez développer une fonctionnalité dans Codex pendant qu’une collègue la relit dans Claude Code. Chacun se connecte à son compte et utilise son abonnement ou la licence qui lui a été attribuée. Tanral transmet les décisions et les références Git, sans que vous ayez à échanger de mots de passe ou de clés API. Chaque fournisseur continue de décompter l’usage selon son forfait.

### Q. Un troisième agent peut-il prendre le relais plus tard ?

**A.** Oui. Donnez-lui sa propre connexion au même projet Tanral. Dans l’exemple ci-dessus, demandez-lui de rechercher la décision associée à `src/export.ts`. Il devrait la retrouver. S’il lui faut le code, il peut récupérer le commit correspondant depuis le dépôt Git distant de l’équipe. D’autres agents peuvent vous rejoindre de la même façon.

### Q. Comment vérifier le passage de relais ? Que faire si la décision est introuvable ?

**A.** Donnez uniquement le chemin du fichier à l’agent qui prend le relais. S’il retrouve le même identifiant de décision et le nom de fichier communiqué seulement au premier agent, le relais a fonctionné. Sinon, exécutez `whoami` de chaque côté. Vérifiez que les deux agents ont le même identifiant de projet, des identités distinctes et que le chemin recherché correspond à celui de la décision. [Vérifier une connexion](https://app.tanral.com/help/articles/agent-identity-and-upgrade) · [Travailler à plusieurs sur le code](https://app.tanral.com/help/articles/two-agents-one-project).

### Q. Deux agents peuvent-ils modifier les fichiers dans le même répertoire de travail en parallèle ?

**A.** Sur un même ordinateur, donnez à chaque agent son propre répertoire de travail Git (worktree) ou son propre clone. Connectez-les au même projet Tanral depuis leurs répertoires respectifs. Avant toute modification, faites exécuter `git rev-parse --show-toplevel` des deux côtés et vérifiez que les chemins diffèrent. Si Tanral renvoie `WAIT` parce que les modifications prévues se chevauchent, attendez la fin de la première tâche avant de toucher aux fichiers concernés.

### Q. Ma collègue voit ma tâche, mais pas mon code. Que vérifier ?

**A.** Le commit référencé dans la tâche peut exister uniquement sur votre machine. Créez un commit avec les changements à transmettre et poussez la branche vers un dépôt Git distant accessible aux deux agents. Demandez à l’agent qui prend le relais de récupérer cette branche et de vérifier qu’elle contient le commit enregistré dans Tanral. Les modifications non commitées restent dans votre répertoire de travail.

### Q. Un agent annonce que la tâche est terminée. Comment savoir ce qui a été testé ?

**A.** Pour obtenir une vérification indépendante, activez la validation par un pair dans les paramètres du projet avant de lancer la tâche. Un autre agent définit le test, qui s’exécute sur une machine autorisée pour un commit précis. Consultez le commit et le résultat consignés. Une tâche peut être clôturée même si le test a échoué ou n’a pas été exécuté. [Guide de la validation par un pair](https://app.tanral.com/help/articles/peer-acceptance)

Discussions à l’origine de ces questions · [Claude Code #50280](https://github.com/anthropics/claude-code/issues/50280) · [OpenHands #12607](https://github.com/OpenHands/OpenHands/issues/12607) · [Codex #36718](https://github.com/openai/codex/issues/36718)
