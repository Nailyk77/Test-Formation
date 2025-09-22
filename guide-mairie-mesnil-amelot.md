# Formation Anti-Arnaques - Mairie du Mesnil-Amelot
## Guide d'Implémentation et Manuel Technique

### Présentation du Projet

Ce document présente la solution de formation anti-arnaques spécialement développée pour la **Mairie du Mesnil-Amelot** (Seine-et-Marne), adaptation de notre plateforme Scam Detective pour le secteur public territorial.

---

## 1. Contexte Mairie du Mesnil-Amelot

### Informations Générales
- **Commune** : Le Mesnil-Amelot
- **Département** : Seine-et-Marne (77)
- **Code postal** : 77990
- **Population** : 1 020 habitants
- **Maire** : Alain AUBRY
- **Adresse** : 2 rue du Chapeau, 77990 Le Mesnil-Amelot
- **Téléphone** : 01 60 03 51 18
- **Email** : mairie@lemesnilamelot.fr

### Caractéristiques Locales
Le Mesnil-Amelot est une commune de taille moyenne située à proximité de l'aéroport Roissy-Charles de Gaulle, ce qui lui confère un dynamisme économique particulier avec une population passant de 1 020 habitants à plus de 12 500 personnes en semaine.

---

## 2. Architecture de Formation Adaptée

### Services Municipaux Ciblés

| Service | Description | Niveau de Risque | Justification |
|---------|-------------|------------------|---------------|
| Direction générale | Maire et DGS | **Très élevé** | Cible privilégiée fraude au maire |
| État civil / Affaires générales | Actes et formalités | **Élevé** | Accès données personnelles |
| Urbanisme / Aménagement | Permis et développement | **Élevé** | Montants financiers importants |
| Finances / Comptabilité | Budget municipal | **Très élevé** | Gestion des fonds publics |
| Services techniques | Infrastructure | **Élevé** | Factures fournisseurs |
| Communication | Relations publiques | **Moyen** | Gestion image/réputation |
| Action sociale (CCAS) | Aide aux citoyens | **Élevé** | Données sensibles |
| Secrétariat général | Support administratif | **Moyen** | Coordination générale |

### Modules de Formation Spécialisés

**Module 1 - Email Inspector (5 minutes)**
- 8 scénarios d'emails adaptés aux collectivités
- Classification étendue : LÉGITIME / SUSPECT / DANGER / PAS SÛR
- Scoring : +15 correct, +10 prudent, +5 neutre, -10 erreur

**Module 2 - URL Analyzer (4 minutes)**
- 12 URLs à classer par glisser-déposer
- Catégories : Légitime, IP Suspect, Domaine Falsifié, Sous-domaine Piégé, Raccourcisseur
- Points : +10 correct, -5 erreur

**Module 3 - Phone Shield (3 minutes)**
- 4 scénarios de vishing ciblant les mairies
- Actions : Raccrocher / Demander Rappel / Transférer Sécurité / Continuer
- Scoring adaptatif selon pertinence de l'action

**Module 4 - Social Detector (4 minutes)**
- 6 cas de social engineering municipal
- Évaluation des demandes de connexion et approches suspectes
- Formation à la vigilance sur les réseaux professionnels

**Module 5 - Crisis Manager (4 minutes)**
- 3 scénarios de gestion de crise cybersécurité
- Décisions multiples avec conséquences
- Formation au leadership sous pression

---

## 3. Scénarios d'Arnaques Municipales

### 3.1 FOVI (Faux Ordres de Virement International)

**Problématique** : 150 collectivités victimes en 2021, préjudice de plusieurs millions d'euros.

**Scénario intégré** :
```
Expéditeur : contact@entreprise-martin-btp.fr
Objet : URGENT - Changement coordonnées bancaires - Travaux rue du Chapeau
Contenu : Suite aux travaux de voirie, changement de RIB...
```

**Signaux d'alarme** :
- Urgence artificielle dans l'objet
- Changement RIB par email simple
- Domaine fournisseur non vérifié
- Absence de procédure de validation

### 3.2 Fraude au Maire (CEO Fraud)

**Problématique** : Usurpation d'identité de l'autorité territoriale.

**Scénario intégré** :
```
Expéditeur : a.aubry@lemesnilamelot.fr (faux domaine)
Objet : Confidentiel - Virement urgent à effectuer
Contenu : En déplacement préfecture, virement 8500€ urgent...
```

**Signaux d'alarme** :
- Demande financière par email
- Urgence et confidentialité suspectes
- Contournement des procédures

### 3.3 Phishing Subventions Européennes

**Problématique** : Exploitation de l'attrait des financements publics.

**Scénario intégré** :
```
Expéditeur : subventions@europe-developpement.org
Objet : 🇪🇺 Subvention européenne approuvée - 45 000€
Contenu : Commune sélectionnée, cliquer pour finaliser...
```

**Signaux d'alarme** :
- Subvention non sollicitée
- Domaine .tk suspect pour l'UE
- Lien de finalisation immédiate

### 3.4 Arnaques aux Formations CNFPT

**Problématique** : Exploitation des obligations de formation.

**Scénario intégré** :
```
Expéditeur : formation@cnfpt-formation.com (faux)
Objet : Nouvelle obligation formation cybersécurité
Contenu : 590€ par agent, inscription urgente...
```

**Signaux d'alarme** :
- Domaine non officiel CNFPT
- Paiement avant formation
- Création d'urgence artificielle

---

## 4. Système de Certificat Sécurisé

### 4.1 Protection par Mot de Passe

**Mot de passe requis** : `adesii`

**Sécurité implémentée** :
- 3 tentatives maximum
- Verrouillage après échec
- Message d'erreur progressif
- Recommandation contact responsable

### 4.2 Contenu du Certificat

Le certificat généré automatiquement contient :

```
CERTIFICAT DE FORMATION
Sensibilisation Anti-Arnaques

RÉPUBLIQUE FRANÇAISE
Liberté • Égalité • Fraternité

Certifie que [NOM DU PARTICIPANT]
Service : [SERVICE SÉLECTIONNÉ]

a suivi avec succès la formation de sensibilisation 
aux arnaques ciblant les collectivités territoriales

MAIRIE DU MESNIL-AMELOT
Seine-et-Marne (77990)
2 rue du Chapeau • 01 60 03 51 18

Score obtenu : [SCORE]/1000 points
Niveau atteint : [BADGE]
Date de formation : [DATE]

Le Maire du Mesnil-Amelot
Alain AUBRY
Signature électronique
```

### 4.3 Fonctionnalités du Certificat

- **Génération automatique** après validation mot de passe
- **Fenêtre dédiée** pour impression
- **Design officiel** avec charte République française
- **Informations personnalisées** par service et score
- **Bouton d'impression** intégré
- **Format A4** optimisé pour archivage

---

## 5. Adaptations Techniques Spécifiques

### 5.1 Charte Graphique Institutionnelle

- **Couleurs République** : Bleu #003087, Rouge Marianne, Vert #00A04F
- **Symbole Marianne** : 🇫🇷 intégré dans l'interface
- **Typographie** : Police Arial institucionnelle
- **Design sobre** respectant les codes administratifs

### 5.2 Références Authentiques Collectivités

**Organismes officiels intégrés** :
- DGFIP (Direction Générale des Finances Publiques)
- DREAL (Direction Régionale de l'Environnement)
- Préfecture de Seine-et-Marne
- ANSSI (Agence Nationale de Sécurité des Systèmes d'Information)
- CNIL (Commission Nationale Informatique et Libertés)
- AMF (Association des Maires de France)
- CNFPT (Centre National de la Fonction Publique Territoriale)

**Fournisseurs municipaux types** :
- SUEZ (gestion eau)
- ENEDIS (électricité)
- Orange Business Services
- La Poste Solutions Business

### 5.3 Optimisations Performance

- **Chargement** : < 3 secondes
- **Mémoire** : < 50 MB RAM
- **Compatibilité** : Tous navigateurs modernes
- **Responsive** : Desktop, tablette, mobile
- **Offline** : Fonctionnement sans connexion après chargement initial

---

## 6. Système de Badges Municipaux

| Badge | Score | Icône | Description |
|-------|-------|-------|-------------|
| Agent Vigilant | 0-200 | 🥉 | Première sensibilisation réussie |
| Gardien Municipal | 201-400 | 🥈 | Bonnes bases anti-arnaques |
| Expert Sécurité | 401-600 | 🥇 | Solides compétences de détection |
| Protecteur Citoyen | 601-800 | 🏅 | Excellent niveau de protection |
| Héros Anti-Arnaque | 801-1000 | 🏆 | Maîtrise parfaite de la sécurité |

---

## 7. Déploiement Mairie du Mesnil-Amelot

### 7.1 Plan de Déploiement Recommandé

**Phase 1 - Pilote (Semaine 1)**
- Formation Direction générale et Secrétariat (Maire + DGS + assistants)
- Validation fonctionnelle et ajustements
- Collecte premiers retours

**Phase 2 - Services à Risque (Semaine 2)**
- Déploiement Finances/Comptabilité, Urbanisme
- Formation agents sur poste de travail
- Support technique dédié

**Phase 3 - Généralisation (Semaine 3)**
- Tous services municipaux
- Session collective optionnelle
- Documentation utilisateur

### 7.2 Métriques de Suivi Spécifiques

**KPI Collectivités** :
- Taux de détection FOVI : objectif > 85%
- Temps réaction incidents : < 5 minutes
- Signalements préventifs : +200%
- Satisfaction formation : > 90%

### 7.3 Support et Maintenance

**Mise à jour semestrielle** :
- Nouveaux scénarios selon actualité menaces
- Adaptation réglementaire (RGPD, etc.)
- Évolution interface utilisateur

**Support technique** :
- Hotline dédiée collectivités
- Documentation en ligne
- Formation administrateurs internes

---

## 8. ROI et Bénéfices Collectivité

### 8.1 Calcul ROI Spécifique

```
Investissement formation : 8 000€
Coût moyen incident FOVI collectivité : 150 000€
Probabilité incident sans formation : 15%
Probabilité incident avec formation : 3%

Réduction risque = 15% - 3% = 12%
Coût évité = 150 000€ × 12% = 18 000€
ROI = (18 000€ - 8 000€) / 8 000€ = 125%
```

### 8.2 Bénéfices Qualitatifs

- **Protection mission de service public** : Continuité des services aux citoyens
- **Préservation confiance citoyens** : Évitement scandales financiers
- **Compliance réglementaire** : Respect obligations cybersécurité ANSSI
- **Formation équipes** : Montée en compétences pérenne
- **Résilience organisationnelle** : Capacité de réaction aux crises

---

## 9. Conclusion et Prochaines Étapes

La solution Formation Anti-Arnaques pour la Mairie du Mesnil-Amelot représente une adaptation parfaite de notre technologie éprouvée aux spécificités du secteur public territorial. 

**Points clés de réussite** :
- ✅ Architecture technique stable et éprouvée
- ✅ Scénarios 100% adaptés aux collectivités
- ✅ Système de certificat sécurisé (mot de passe "adesii")
- ✅ Contextualisation locale complète
- ✅ ROI démontrable pour les finances publiques

**Prochaines étapes recommandées** :
1. Validation finale par le Maire Alain AUBRY
2. Formation des administrateurs municipaux
3. Déploiement pilote sur 3 agents
4. Généralisation à l'ensemble des services
5. Évaluation d'impact à 6 mois

Cette solution positionne Le Mesnil-Amelot comme commune pilote en matière de cybersécurité municipale, contribuant à la protection de l'administration locale et des services aux citoyens.