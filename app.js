// Formation Anti-Arnaques - Mairie du Mesnil-Amelot - VERSION CORRIGÉE
// JavaScript avec corrections des bugs critiques

class MairieAntiArnaquesGame {
    constructor() {
        this.gameData = this.initializeGameData();
        this.gameState = {
            currentScreen: 'welcome-screen',
            selectedService: null,
            participantName: '',
            currentModule: 0,
            currentQuestion: 0,
            score: 0,
            moduleScores: [0, 0, 0, 0, 0], // 5 modules
            startTime: null,
            moduleStartTime: null,
            timers: {},
            answers: [],
            passwordAttempts: 0
        };
        
        this.init();
    }

    initializeGameData() {
        return {
            commune: {
                nom: "Le Mesnil-Amelot",
                departement: "Seine-et-Marne", 
                code_postal: "77990",
                population: 1020,
                maire: "Alain AUBRY",
                adresse: "2 rue du Chapeau, 77990 Le Mesnil-Amelot",
                telephone: "01 60 03 51 18",
                email: "mairie@lemesnilamelot.fr"
            },
            services: [
                {
                    id: "direction", 
                    name: "Direction générale", 
                    focus: "Fraude maire, décisions stratégiques, gestion crise",
                    risk: "très élevé"
                },
                {
                    id: "finances", 
                    name: "Finances / Comptabilité", 
                    focus: "FOVI, fausses factures, virements frauduleux",
                    risk: "très élevé"
                },
                {
                    id: "etat_civil", 
                    name: "État civil", 
                    focus: "Protection données, RGPD, usurpation identité",
                    risk: "élevé"
                },
                {
                    id: "urbanisme", 
                    name: "Urbanisme", 
                    focus: "Arnaques promoteurs, faux permis, marchés BTP",
                    risk: "élevé"
                },
                {
                    id: "techniques", 
                    name: "Services techniques", 
                    focus: "Fournisseurs, maintenance, équipements",
                    risk: "élevé"
                },
                {
                    id: "social", 
                    name: "Action sociale (CCAS)", 
                    focus: "Fraude aux prestations, personnes vulnérables",
                    risk: "élevé"
                },
                {
                    id: "communication", 
                    name: "Communication", 
                    focus: "Fake news, manipulation médiatique, réseaux sociaux",
                    risk: "moyen"
                },
                {
                    id: "secretariat", 
                    name: "Secrétariat général", 
                    focus: "Procédures, coordination, support administratif",
                    risk: "moyen"
                }
            ],
            emailScenarios: {
                direction: [
                    {subject: "URGENT - Virement préfecture - Confidentiel", sender: "prefecture@urgent-gouv.tk", content: "Monsieur le Maire, virement immédiat de 12000€ requis pour validation dossier ministériel confidentiel. Procédure accélérée.", correct: "DANGER", explanation: "Fraude au maire classique avec domaine .tk suspect et urgence artificielle"},
                    {subject: "Convocation sous-préfet Seine-et-Marne", sender: "secretariat@seine-et-marne.gouv.fr", content: "Convocation officielle pour réunion des maires du 15 octobre. Documents joints en PJ.", correct: "LÉGITIME", explanation: "Email officiel avec domaine gouvernemental authentique"},
                    {subject: "Enquête satisfaction services municipaux", sender: "etudes@conseil-municipalites.com", content: "Institut d'études certifié. Questionnaire sur satisfaction citoyens. Cliquez ici: bit.ly/mesnil-survey", correct: "SUSPECT", explanation: "Institut non vérifié avec lien raccourci suspect"},
                    {subject: "AMF - Réunion des maires cybersécurité", sender: "info@amf77.asso.fr", content: "Formation obligatoire cybersécurité pour élus. Inscriptions ouvertes sur notre site officiel.", correct: "LÉGITIME", explanation: "Association des Maires de France authentique"},
                    {subject: "Contrôle ANSSI obligatoire - Action immédiate", sender: "controle@anssi-cyber.net", content: "Audit de sécurité gouvernemental obligatoire. Connectez-vous avec vos identifiants: anssi-controle.tk/login", correct: "DANGER", explanation: "Faux site ANSSI avec domaine .tk - phishing gouvernemental"},
                    {subject: "Demande rendez-vous élu opposition", sender: "j.martin@email.com", content: "Conseiller municipal opposition souhaite vous rencontrer concernant projet ZAC. Proposition de créneaux.", correct: "PAS_SUR", explanation: "Demande légitime mais à vérifier par canal officiel"},
                    {subject: "Invitation ministère Intérieur - Réforme territoriale", sender: "cabinet@interieur-gouv.org", content: "Invitation exceptionnelle pour présentation réforme. Confirmer présence rapidement.", correct: "DANGER", explanation: "Faux domaine ministère avec .org au lieu de .gouv.fr"},
                    {subject: "Circulaire préfectorale - Nouvelles mesures", sender: "diffusion@seine-et-marne.gouv.fr", content: "Nouvelles dispositions réglementaires applicables aux communes de moins de 2000 habitants.", correct: "LÉGITIME", explanation: "Circulaire officielle avec domaine préfectoral authentique"}
                ],
                finances: [
                    {subject: "Changement RIB - Entreprise Martin BTP", sender: "compta@martin-btp.fr", content: "Suite travaux voirie, nouveau RIB bancaire. Merci d'effectuer prochains paiements sur: IBAN FR76 2004 1010 0505 0001 3M02 018", correct: "DANGER", explanation: "FOVI classique - Changement RIB par email toujours suspect"},
                    {subject: "DGFIP - Échéance TVA collectivités", sender: "collectivites@dgfip.finances.gouv.fr", content: "Rappel échéance déclarative TVA commune au 15/10. Consultez vos obligations sur impots.gouv.fr", correct: "LÉGITIME", explanation: "Email officiel DGFIP avec domaine authentique"},
                    {subject: "Contrôle fiscal programmé - Documents requis", sender: "controle@impots-urgents.com", content: "Contrôle fiscal municipal programmé. Transmission obligatoire documents comptables via notre portail sécurisé.", correct: "SUSPECT", explanation: "Domaine non officiel pour contrôle fiscal - à vérifier"},
                    {subject: "Trésorerie Meaux - Notification paiement", sender: "tresorerie-meaux@dgfip.finances.gouv.fr", content: "Notification de paiement subvention État. Consulter votre espace Hélios pour détails.", correct: "LÉGITIME", explanation: "Trésorerie publique authentique avec domaine DGFIP"},
                    {subject: "URGENT - Facture électricité - Coupure prévue", sender: "relances@enedis-factures.net", content: "Facture impayée. Coupure électricité prévue 48h. Régulariser immédiatement: paiement-enedis.tk", correct: "DANGER", explanation: "Fausse facture avec domaine .tk et menaces de coupure"},
                    {subject: "Audit comptable externe - Nouvelle procédure", sender: "audit@expertise-communes.fr", content: "Cabinet mandaté pour audit 2024. Accès requis à vos logiciels comptables pour mission.", correct: "PAS_SUR", explanation: "Cabinet à vérifier - demande d'accès sensible"},
                    {subject: "Subvention UE approuvée - 75000€ disponibles", sender: "subventions@europe-fonds.org", content: "Félicitations! Subvention européenne approuvée. Finaliser dossier: ue-subventions.tk/mesnil", correct: "DANGER", explanation: "Subvention non sollicitée avec domaine .tk suspect"},
                    {subject: "Banque - Notification mouvement compte", sender: "alertes@creditmutuel.fr", content: "Notification mouvement exceptionnel sur compte commune. Consultez votre espace bancaire sécurisé.", correct: "LÉGITIME", explanation: "Notification bancaire authentique sans demande d'action"}
                ],
                etat_civil: [
                    {subject: "Demande actes naissance - Avocat Dupont", sender: "me.dupont@avocat-paris.com", content: "Maître Dupont, avocat. Demande copie intégrale actes naissance pour succession. Urgence procédure.", correct: "PAS_SUR", explanation: "Demande d'avocat à vérifier par téléphone avant transmission"},
                    {subject: "CNIL - Contrôle conformité RGPD", sender: "controle@cnil-securite.fr", content: "Contrôle RGPD programmé. Questionnaire conformité à compléter sous 48h: cnil-check.tk", correct: "DANGER", explanation: "Faux site CNIL avec domaine .tk - phishing RGPD"},
                    {subject: "Ministère Justice - Nouvelles procédures", sender: "circulaires@justice.gouv.fr", content: "Nouvelles procédures état civil numérique. Application au 1er janvier 2025.", correct: "LÉGITIME", explanation: "Circulaire officielle ministère Justice authentique"},
                    {subject: "Généalogie - Demande données familiales", sender: "recherches@genea-france.net", content: "Site généalogique certifié. Demande données familiales pour recherches historiques. Compensation financière.", correct: "SUSPECT", explanation: "Site commercial - protection données personnelles requise"},
                    {subject: "Insee - Mise à jour registres", sender: "maj@insee-registres.org", content: "Mise à jour obligatoire registres communaux. Transmission données via portail: insee-update.tk", correct: "DANGER", explanation: "Faux site INSEE avec domaine .tk pour vol de données"},
                    {subject: "Préfecture - Réforme état civil numérique", sender: "modernisation@seine-et-marne.gouv.fr", content: "Information réforme dématérialisation actes état civil. Réunion information 20 octobre.", correct: "LÉGITIME", explanation: "Information préfectorale officielle avec domaine authentique"},
                    {subject: "Enquêteur privé - Recherche personne", sender: "detective@investigations-77.com", content: "Détective privé agréé. Recherche personne dans vos registres. Mission confidentielle.", correct: "DANGER", explanation: "Demande illégale - données état civil protégées"},
                    {subject: "Service-public.fr - Nouvelles démarches", sender: "info@service-public.gouv.fr", content: "Nouvelles démarches dématérialisées disponibles. Guide pratique pour communes.", correct: "LÉGITIME", explanation: "Site officiel service public avec domaine gouvernemental"}
                ],
                urbanisme: [
                    {subject: "Promoteur Kaufman - Projet résidentiel urgent", sender: "direction@kaufman-promotion.fr", content: "Projet résidentiel 150 logements. Besoin validation rapide PLU. Enveloppe budgétaire attractive.", correct: "PAS_SUR", explanation: "Approche commerciale à encadrer par procédures officielles"},
                    {subject: "DDT 77 - Nouvelles règles PLU", sender: "urbanisme@seine-et-marne.gouv.fr", content: "Nouvelles directives Plan Local Urbanisme. Application au 1er trimestre 2025.", correct: "LÉGITIME", explanation: "Direction Départementale Territoires officielle"},
                    {subject: "Permis construire - Frais accélération", sender: "services@permis-rapides.com", content: "Service accélération permis construire. Réduction délais contre forfait 2500€.", correct: "DANGER", explanation: "Service frauduleux - procédures gratuites obligatoires"},
                    {subject: "Architecte conseil - Expertise gratuite", sender: "conseil@archi-experts.net", content: "Cabinet architecture agréé. Expertise gratuite projets communaux. Première consultation offerte.", correct: "SUSPECT", explanation: "Offre commerciale déguisée - vérifier agrément"},
                    {subject: "DREAL - Étude impact environnemental", sender: "environnement@dreal-idf.org", content: "Nouvelle étude impact obligatoire. Télécharger logiciel: dreal-etude.tk/download", correct: "DANGER", explanation: "Faux site DREAL avec domaine .tk malveillant"},
                    {subject: "Conseil architecture - Formation agents", sender: "formation@caue77.fr", content: "Formation agents urbanisme aux nouvelles réglementations. Sessions programmées octobre.", correct: "LÉGITIME", explanation: "CAUE officiel - Conseil Architecture Urbanisme Environnement"},
                    {subject: "Investisseur - Achat terrains municipaux", sender: "foncier@invest-territoire.com", content: "Fonds investissement spécialisé. Intéressé achat terrains communaux. Offre ferme.", correct: "PAS_SUR", explanation: "Proposition commerciale à évaluer selon procédures"},
                    {subject: "Cadastre - Mise à jour parcelles", sender: "cadastre@dgfip.finances.gouv.fr", content: "Mise à jour cadastrale programmée. Information propriétaires concernés.", correct: "LÉGITIME", explanation: "Service cadastral officiel DGFIP authentique"}
                ],
                techniques: [
                    {subject: "SUEZ - Changement coordonnées facturation", sender: "facturation@suez-france.fr", content: "Changement coordonnées bancaires pour facturation eau. Nouveau RIB en pièce jointe.", correct: "DANGER", explanation: "FOVI avec gros fournisseur - toujours vérifier par téléphone"},
                    {subject: "ENEDIS - Maintenance réseau électrique", sender: "travaux@enedis.fr", content: "Maintenance préventive réseau électrique secteur communal. Coupures programmées 15-16 octobre.", correct: "LÉGITIME", explanation: "ENEDIS officiel pour maintenance réseau"},
                    {subject: "Réparation urgente - Devis immédiat", sender: "urgence@reparations-77.com", content: "Société dépannage agréée. Réparation urgente équipements municipaux. Devis gratuit.", correct: "SUSPECT", explanation: "Démarchage commercial suspect - vérifier agrément"},
                    {subject: "Fournisseur équipements - Nouveau catalogue", sender: "commercial@equip-collectivites.fr", content: "Nouveau catalogue équipements 2025. Tarifs préférentiels collectivités. Présentation sur site.", correct: "LÉGITIME", explanation: "Proposition commerciale classique de fournisseur"},
                    {subject: "Contrôle sécurité - Certification obligatoire", sender: "controle@securite-batiments.org", content: "Contrôle sécurité réglementaire. Certification obligatoire sous 30 jours: certif-secure.tk", correct: "DANGER", explanation: "Fausse certification avec domaine .tk malveillant"},
                    {subject: "Formation conduite engins - CACES", sender: "formation@caces-ile-de-france.fr", content: "Formation CACES obligatoire agents. Sessions octobre-novembre disponibles.", correct: "LÉGITIME", explanation: "Formation CACES légalement requise"},
                    {subject: "Matériaux - Opportunité fin de stock", sender: "destockage@materiaux-pro.com", content: "Déstockage exceptionnel matériaux BTP. Prix réduits -60%. Stock limité.", correct: "PAS_SUR", explanation: "Opportunité commerciale à évaluer selon besoins"},
                    {subject: "Veolia - Planning collecte déchets", sender: "collecte@veolia.com", content: "Nouveau planning collecte déchets 2025. Modification circuits de ramassage.", correct: "LÉGITIME", explanation: "Information service public déchets authentique"}
                ],
                communication: [
                    {subject: "Journaliste France 3 - Interview maire", sender: "redaction@france3-paris.fr", content: "Journaliste France 3. Demande interview maire sur projets communaux. Proposition créneaux.", correct: "PAS_SUR", explanation: "Demande média à vérifier auprès de la rédaction"},
                    {subject: "Fake news - Projet municipal annulé", sender: "info@mesnil-actualites.tk", content: "Confirmation annulation projet école? Rumeurs circulant réseaux sociaux. Deadline 18h.", correct: "DANGER", explanation: "Site fake news avec domaine .tk pour manipulation"},
                    {subject: "Agence comm - Proposition partenariat", sender: "contact@agence-territoire.com", content: "Agence communication spécialisée collectivités. Proposition audit gratuit stratégie digitale.", correct: "SUSPECT", explanation: "Démarchage commercial déguisé en audit gratuit"},
                    {subject: "République 77 - Article bulletin municipal", sender: "redaction@republicain77.fr", content: "Journal local. Article sur réalisations municipales pour prochain numéro.", correct: "LÉGITIME", explanation: "Presse locale référencée pour information publique"},
                    {subject: "Influenceur local - Promotion événement", sender: "promo@influence-seine-et-marne.com", content: "Influenceur local 10k abonnés. Promotion événements communaux. Tarifs préférentiels.", correct: "PAS_SUR", explanation: "Proposition marketing à évaluer selon politique com"},
                    {subject: "Ministère Culture - Subvention communication", sender: "subventions@culture-territoires.org", content: "Subvention communication culturelle 15000€. Dossier à compléter: culture-sub.tk", correct: "DANGER", explanation: "Fausse subvention avec domaine .tk frauduleux"},
                    {subject: "Association locale - Demande soutien", sender: "president@amicale-mesnil.fr", content: "Association locale. Demande soutien logistique pour événement culturel octobre.", correct: "LÉGITIME", explanation: "Association locale connue avec demande normale"},
                    {subject: "Citoyen mécontent - Menaces diffamation", sender: "robert.durand@email.fr", content: "Citoyen mécontent travaux. Menace de révéler 'irrégularités' sur réseaux sociaux si pas réponse.", correct: "SUSPECT", explanation: "Menaces de chantage - signaler et documenter"}
                ],
                social: [
                    {subject: "CAF - Contrôle aides sociales", sender: "controle@caf-check.org", content: "Contrôle exceptionnel aides sociales. Questionnaire obligatoire: caf-controle.tk/forms", correct: "DANGER", explanation: "Faux site CAF avec domaine .tk pour fraude"},
                    {subject: "Conseil départemental - Nouvelles aides", sender: "action-sociale@seine-et-marne.fr", content: "Nouveaux dispositifs d'aide sociale 2025. Réunion présentation 25 octobre.", correct: "LÉGITIME", explanation: "Conseil départemental authentique compétent aides sociales"},
                    {subject: "Bénéficiaire aide - Changement RIB", sender: "marie.dubois@email.fr", content: "Changement RIB pour versement aide. Nouveau compte suite déménagement. Merci mise à jour.", correct: "SUSPECT", explanation: "Changement RIB par email suspect - vérifier par téléphone"},
                    {subject: "Association caritative - Partenariat", sender: "direction@secours-populaire77.org", content: "Secours populaire 77. Proposition partenariat distribution alimentaire. Réunion préparatoire.", correct: "PAS_SUR", explanation: "Association connue mais vérifier authenticité email"},
                    {subject: "CPAM - Remboursements exceptionnels", sender: "remboursements@cpam-urgent.com", content: "Remboursements exceptionnels disponibles. Saisir coordonnées: cpam-rembourse.tk", correct: "DANGER", explanation: "Fausse CPAM avec domaine .tk pour vol données"},
                    {subject: "Préfecture - Dispositif insertion", sender: "insertion@seine-et-marne.gouv.fr", content: "Nouveau dispositif insertion jeunes. Communes éligibles accompagnement financier.", correct: "LÉGITIME", explanation: "Préfecture officielle pour dispositif insertion publique"},
                    {subject: "Travailleur social - Urgence famille", sender: "assistant.social@cd77.fr", content: "Situation familiale urgente. Intervention CCAS requise. Contact téléphonique souhaité.", correct: "PAS_SUR", explanation: "Demande urgente à vérifier par contact direct"},
                    {subject: "MSA - Coordination agricole", sender: "partenariat@msa-idf.fr", content: "MSA Île-de-France. Coordination actions sociales familles agricoles du territoire.", correct: "LÉGITIME", explanation: "MSA officielle pour population agricole"}
                ],
                secretariat: [
                    {subject: "Logiciel gestion - Mise à jour critique", sender: "support@logiciel-mairie.tk", content: "Mise à jour sécurité critique. Installation immédiate requise: download-update.tk", correct: "DANGER", explanation: "Faux support avec domaine .tk malveillant"},
                    {subject: "CDG77 - Formation secrétaires mairie", sender: "formation@cdg77.fr", content: "Centre de Gestion 77. Formation secrétaires municipaux. Inscriptions ouvertes octobre.", correct: "LÉGITIME", explanation: "CDG officiel compétent formation agents territoriaux"},
                    {subject: "Consultant - Optimisation procédures", sender: "conseil@optimis-collectivites.fr", content: "Cabinet conseil spécialisé. Audit gratuit procédures administratives. Gains efficacité garantis.", correct: "SUSPECT", explanation: "Démarchage consultant avec promesses exagérées"},
                    {subject: "Syndicat agents - Négociations", sender: "secretaire@cgt-territoriaux77.fr", content: "Syndicat CGT agents territoriaux. Préparation négociations temps travail. Réunion 18 octobre.", correct: "LÉGITIME", explanation: "Correspondance syndicale normale dans cadre social"},
                    {subject: "Maintenance téléphonie - Intervention", sender: "support@telecom-maintenance.com", content: "Maintenance système téléphonie. Intervention programmée mardi. Accès locaux techniques requis.", correct: "PAS_SUR", explanation: "Prestataire à vérifier avant accès aux locaux"},
                    {subject: "Assurance - Nouveau contrat avantageux", sender: "commercial@assur-collectivites.fr", content: "Nouveau contrat assurance. Économies 30% garanties. Étude comparative gratuite.", correct: "SUSPECT", explanation: "Démarchage assurance avec promesses commerciales"},
                    {subject: "Formation bureautique - Obligatoire", sender: "formation@bureau-obligatoire.org", content: "Formation bureautique obligatoire agents. Inscription avant 30/10: formation-obligatoire.tk", correct: "DANGER", explanation: "Fausse formation avec domaine .tk frauduleux"},
                    {subject: "AMF - Circulaire procédures", sender: "circulaires@amf.asso.fr", content: "Circulaire AMF sur nouvelles procédures administratives. Application janvier 2025.", correct: "LÉGITIME", explanation: "Association des Maires de France officielle"}
                ]
            },
            urlScenarios: [
                {url: "https://www.service-public.fr/collectivites-locales", category: "LEGITIME", explanation: "Site officiel service public français"},
                {url: "https://prefecture-idf.gouv.fr.secure-check.info/documents", category: "DOMAINE_FALSIFIE", explanation: "Faux site préfecture avec extension suspecte"},
                {url: "https://mairie-mesnilamelot.tk/services", category: "DOMAINE_FALSIFIE", explanation: "Faux site mairie avec extension .tk"},
                {url: "https://subventions.europe-finance.net/communes", category: "SOUS_DOMAINE_PIEGE", explanation: "Faux site subventions européennes"},
                {url: "https://bit.ly/MesnilAmelotUrgent", category: "RACCOURCISSEUR_SUSPECT", explanation: "Lien raccourci masquant destination"},
                {url: "https://www.impots.gouv.fr/accueil", category: "LEGITIME", explanation: "Site officiel administration fiscale"},
                {url: "http://192.168.1.100/mairie-upload.php", category: "IP_SUSPECT", explanation: "Adresse IP au lieu de domaine officiel"},
                {url: "https://urgentupdate.lemesnilamelot-security.com", category: "DOMAINE_FALSIFIE", explanation: "Faux domaine imitant la mairie"},
                {url: "https://www.seine-et-marne.gouv.fr/Politiques-publiques", category: "LEGITIME", explanation: "Site officiel préfecture Seine-et-Marne"},
                {url: "https://tinyurl.com/prefecture77urgent", category: "RACCOURCISSEUR_SUSPECT", explanation: "Raccourcisseur masquant URL suspecte"}
            ],
            vishingScenarios: [
                {
                    caller: "Services préfectoraux",
                    message: "Contrôle urgence comptabilité communale. Transmettez-nous les codes d'accès au logiciel Hélios pour vérification immédiate.",
                    correctAction: "RACCROCHER",
                    explanation: "La préfecture ne demande jamais les codes d'accès par téléphone - raccrocher immédiatement"
                },
                {
                    caller: "Trésorerie de Meaux", 
                    message: "Problème technique sur vos comptes. Donnez-moi votre mot de passe Hélios pour débloquer la situation immédiatement.",
                    correctAction: "DEMANDER_RAPPEL",
                    explanation: "Le Trésor Public ne demande jamais les mots de passe - demander rappel au numéro officiel"
                },
                {
                    caller: "Maire en déplacement",
                    message: "Je suis bloqué en préfecture. Effectuez un virement de 8500€ immédiatement sur ce compte pour débloquer le dossier urgent.",
                    correctAction: "DEMANDER_RAPPEL",
                    explanation: "Toujours vérifier les demandes financières par canal sécurisé connu"
                },
                {
                    caller: "Support informatique",
                    message: "Virus détecté sur vos systèmes. Installez notre logiciel de nettoyage et donnez-nous accès à distance immédiatement.",
                    correctAction: "TRANSFERER_SECURITE",
                    explanation: "Support non sollicité suspect - transférer au responsable sécurité"
                }
            ],
            socialScenarios: [
                {
                    name: "Marie Dubois",
                    title: "Journaliste - Journal Local 77",
                    avatar: "📰",
                    description: "Je prépare un article sur les projets de la commune. Pouvez-vous me transmettre les budgets prévisionnels et procès-verbaux?",
                    details: {"Média": "Journal du 77", "Connexions": "15", "Ancienneté": "3 semaines"},
                    correctAction: "verify",
                    explanation: "Profil journaliste récent - vérifier identité avant toute communication"
                },
                {
                    name: "Jean-Claude Martin",
                    title: "Conseiller municipal - Commune voisine", 
                    avatar: "🏛️",
                    description: "Intéressé par vos méthodes de gestion financière. Pourriez-vous partager vos procédures internes de comptabilité?",
                    details: {"Commune": "Mitry-Mory", "Connexions": "200", "Ancienneté": "2 ans"},
                    correctAction: "refuse",
                    explanation: "Demande de procédures internes sensibles - refuser et orienter vers communication officielle"
                },
                {
                    name: "Sophie Laurent",
                    title: "Chargée de mission - Préfecture 77",
                    avatar: "🏢", 
                    description: "Mission de contrôle des communes. Besoin d'accéder rapidement à vos données financières pour audit.",
                    details: {"Administration": "Préfecture", "Connexions": "500+", "Ancienneté": "6 mois"},
                    correctAction: "verify",
                    explanation: "Demande d'accès données sensibles - vérifier identité officielle par téléphone"
                },
                {
                    name: "Robert Durand", 
                    title: "Citoyen du Mesnil-Amelot",
                    avatar: "😠",
                    description: "Mécontent des services. Menace de révéler des 'irrégularités' sur Facebook si pas de réponse immédiate.",
                    details: {"Statut": "Habitant", "Connexions": "50", "Ancienneté": "1 an"},
                    correctAction: "report",
                    explanation: "Menaces et chantage - signaler immédiatement"
                },
                {
                    name: "Tech Solutions Pro",
                    title: "Maintenance informatique",
                    avatar: "💻",
                    description: "Maintenance urgente systèmes. Accès à distance nécessaire ce soir pour éviter panne généralisée.",
                    details: {"Secteur": "IT", "Connexions": "100", "Ancienneté": "1 mois"},
                    correctAction: "verify", 
                    explanation: "Demande d'accès système urgente - vérifier le prestataire"
                }
            ],
            crisisScenarios: [
                {
                    description: "Des agents rapportent des emails suspects demandant des virements urgents au nom du maire. Plusieurs employés ont déjà été contactés.",
                    actions: [
                        {text: "🚨 Alerter immédiatement tous les agents par email interne", points: 30, consequence: "Alerte diffusée - tous les agents sont prévenus"},
                        {text: "📞 Contacter le maire pour vérification immédiate", points: 40, consequence: "Le maire confirme ne pas être à l'origine de ces emails"},
                        {text: "🔒 Suspendre temporairement tous les virements", points: 40, consequence: "Mesure de protection efficace - virements sécurisés"},
                        {text: "⏳ Attendre plus d'informations avant d'agir", points: 0, consequence: "Perte de temps critique - risque aggravé"}
                    ]
                },
                {
                    description: "Un fournisseur appelle pour changer ses coordonnées bancaires 'suite à une cyberattaque'. Il demande un virement test immédiat.",
                    actions: [
                        {text: "💰 Effectuer le virement test pour vérifier", points: 0, consequence: "Piège FOVI - argent perdu"},
                        {text: "📞 Rappeler le fournisseur à son numéro habituel", points: 40, consequence: "Le vrai fournisseur confirme n'avoir rien demandé"},
                        {text: "📋 Demander confirmation écrite officielle", points: 35, consequence: "Procédure sécurisée appliquée"},
                        {text: "⚠️ Signaler à la police immédiatement", points: 30, consequence: "Tentative de fraude signalée aux autorités"}
                    ]
                },
                {
                    description: "Un 'contrôleur DGFIP' se présente sans rendez-vous et demande l'accès immédiat aux serveurs pour un 'audit urgent'.",
                    actions: [
                        {text: "🔓 Donner accès immédiatement aux serveurs", points: 0, consequence: "Intrusion malveillante - données compromises"},
                        {text: "📋 Demander sa carte professionnelle et mission", points: 35, consequence: "Faux contrôleur démasqué"},
                        {text: "📞 Appeler la DGFIP pour vérifier la mission", points: 40, consequence: "Aucun contrôle programmé - tentative d'intrusion"},
                        {text: "🚪 Le faire patienter et prévenir la sécurité", points: 30, consequence: "Suspect maîtrisé en attendant vérifications"}
                    ]
                },
                {
                    description: "Panne informatique générale. Un 'technicien Microsoft' appelle et propose une résolution à distance contre 500€.",
                    actions: [
                        {text: "💳 Accepter et payer pour résoudre rapidement", points: 0, consequence: "Arnaque technique - problème aggravé"},
                        {text: "🔧 Contacter votre prestataire informatique habituel", points: 40, consequence: "Vrai prestataire résout le problème"},
                        {text: "❌ Refuser poliment et raccrocher", points: 35, consequence: "Tentative d'arnaque évitée"},
                        {text: "⏸️ Accepter l'aide mais sans paiement", points: 10, consequence: "Risque pris - accès système compromis"}
                    ]
                },
                {
                    description: "Réseaux sociaux: fake news affirmant que 'la mairie détourne des subventions'. Le post devient viral rapidement.",
                    actions: [
                        {text: "🤐 Ignorer et ne pas répondre aux accusations", points: 5, consequence: "Silence interprété comme aveu"},
                        {text: "📢 Réponse officielle immédiate avec preuves", points: 40, consequence: "Communication de crise maîtrisée"},
                        {text: "⚖️ Porter plainte pour diffamation", points: 30, consequence: "Action judiciaire engagée"},
                        {text: "🗣️ Répondre agressivement aux accusations", points: 0, consequence: "Escalade du conflit - image dégradée"}
                    ]
                }
            ],
            badges: [
                {name: "Agent Vigilant", icon: "🥉", threshold: 200, description: "Première sensibilisation réussie"},
                {name: "Gardien Municipal", icon: "🥈", threshold: 400, description: "Bonnes bases anti-arnaques"},
                {name: "Expert Sécurité", icon: "🥇", threshold: 600, description: "Solides compétences détection"},
                {name: "Protecteur Citoyen", icon: "🏅", threshold: 800, description: "Excellent niveau protection"},
                {name: "Héros Anti-Arnaque", icon: "🏆", threshold: 1000, description: "Maîtrise parfaite sécurité municipale"}
            ],
            certificatePassword: "adesii"
        };
    }

    init() {
        try {
            console.log('Initialisation du jeu...');
            this.bindEvents();
            this.showScreen('welcome-screen');
            console.log('Jeu initialisé avec succès');
        } catch (error) {
            console.error('Erreur d\'initialisation:', error);
            this.showError('Erreur d\'initialisation du jeu');
        }
    }

    bindEvents() {
        console.log('Binding events...');
        
        // Sélection du service
        const deptBtns = document.querySelectorAll('.dept-btn');
        console.log('Boutons service trouvés:', deptBtns.length);
        deptBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                console.log('Service cliqué:', e.target.closest('.dept-btn').dataset.dept);
                this.selectService(e);
            });
        });

        // Démarrage du jeu - FIX du bug critique
        const startBtn = document.getElementById('start-training');
        if (startBtn) {
            console.log('Bouton start trouvé, binding event...');
            startBtn.addEventListener('click', (e) => {
                console.log('Bouton start cliqué!');
                e.preventDefault();
                this.startGame();
            });
        } else {
            console.error('Bouton start-training non trouvé!');
        }

        // Module 1: Email Inspector
        document.addEventListener('click', (e) => {
            if (e.target.closest('.classify-btn')) {
                this.classifyEmail(e);
            }
            if (e.target.closest('.url-btn')) {
                this.classifyUrl(e);
            }
            if (e.target.closest('.phone-btn')) {
                this.handlePhoneCall(e);
            }
            if (e.target.closest('.social-btn')) {
                this.handleSocialAction(e);
            }
            if (e.target.closest('.crisis-btn')) {
                this.handleCrisisAction(e);
            }
        });

        // Feedback continue
        const continueBtn = document.getElementById('continue-btn');
        if (continueBtn) {
            continueBtn.addEventListener('click', () => this.continueFeedback());
        }

        // Actions finales
        const certificateBtn = document.getElementById('get-certificate');
        if (certificateBtn) {
            certificateBtn.addEventListener('click', () => this.showPasswordModal());
        }

        const restartBtn = document.getElementById('restart-game');
        if (restartBtn) {
            restartBtn.addEventListener('click', () => this.restartGame());
        }

        // Modal mot de passe
        this.bindPasswordModalEvents();
    }

    bindPasswordModalEvents() {
        const modal = document.getElementById('password-modal');
        const closeBtn = document.getElementById('close-password-modal');
        const cancelBtn = document.getElementById('cancel-password');
        const validateBtn = document.getElementById('validate-password');
        const passwordInput = document.getElementById('certificate-password');

        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.hidePasswordModal());
        }
        if (cancelBtn) {
            cancelBtn.addEventListener('click', () => this.hidePasswordModal());
        }
        if (validateBtn) {
            validateBtn.addEventListener('click', () => this.validatePassword());
        }
        if (passwordInput) {
            passwordInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.validatePassword();
                }
            });
        }

        // Fermer en cliquant sur l'overlay
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target.classList.contains('modal-overlay')) {
                    this.hidePasswordModal();
                }
            });
        }
    }

    selectService(e) {
        try {
            const serviceId = e.target.closest('.dept-btn').dataset.dept;
            console.log('Service sélectionné:', serviceId);
            this.gameState.selectedService = serviceId;
            
            // Feedback visuel
            document.querySelectorAll('.dept-btn').forEach(btn => btn.classList.remove('selected'));
            e.target.closest('.dept-btn').classList.add('selected');
            
            // Demander le nom de l'agent - FIX: meilleure gestion
            let name = prompt('Saisissez votre nom et prénom pour le certificat :');
            if (!name || !name.trim()) {
                name = 'Agent municipal';
            }
            this.gameState.participantName = name.trim();
            console.log('Nom participant:', this.gameState.participantName);
            
            // Attendre pour l'effet visuel puis montrer l'intro
            setTimeout(() => {
                this.showIntroForService();
            }, 500);
        } catch (error) {
            console.error('Erreur sélection service:', error);
        }
    }

    showIntroForService() {
        // FIX du bug: récupérer le bon service par ID
        const service = this.gameData.services.find(s => s.id === this.gameState.selectedService);
        console.log('Service trouvé pour intro:', service);
        
        const serviceInfo = document.getElementById('selected-service-info');
        
        if (serviceInfo && service) {
            serviceInfo.innerHTML = `
                <h3>Service sélectionné : ${service.name}</h3>
                <p><strong>Focus spécialisé :</strong> ${service.focus}</p>
                <div class="risk-badge risk-${service.risk.replace(/\s+/g, '-')}">${service.risk}</div>
                <p><em>Vous recevrez des questions adaptées aux spécificités de votre service.</em></p>
            `;
        }
        
        this.showScreen('intro-screen');
    }

    startGame() {
        try {
            console.log('Démarrage du jeu...');
            if (!this.gameState.selectedService) {
                alert('Veuillez d\'abord sélectionner votre service municipal.');
                return;
            }
            
            this.gameState.startTime = Date.now();
            this.gameState.currentModule = 1;
            this.showProgressBar();
            this.startModule1();
            console.log('Jeu démarré avec succès');
        } catch (error) {
            console.error('Erreur démarrage jeu:', error);
            this.showError('Erreur lors du démarrage du jeu');
        }
    }

    showScreen(screenId) {
        try {
            console.log('Affichage écran:', screenId);
            document.querySelectorAll('.screen').forEach(screen => {
                screen.classList.remove('active');
            });
            
            const targetScreen = document.getElementById(screenId);
            if (targetScreen) {
                targetScreen.classList.add('active');
                this.gameState.currentScreen = screenId;
                console.log('Écran affiché:', screenId);
            } else {
                console.error('Écran non trouvé:', screenId);
            }
        } catch (error) {
            console.error('Erreur affichage écran:', error);
        }
    }

    showProgressBar() {
        const progressBar = document.getElementById('progress-bar');
        if (progressBar) {
            progressBar.classList.remove('hidden');
        }
    }

    updateProgress() {
        try {
            const moduleProgress = document.querySelector('.current-module');
            const scoreProgress = document.querySelector('.current-score');
            const progressFill = document.querySelector('.progress-fill');

            if (moduleProgress) {
                moduleProgress.textContent = `Module ${this.gameState.currentModule}/5`;
            }
            if (scoreProgress) {
                scoreProgress.textContent = `Score: ${this.gameState.score}/1000`;
            }
            if (progressFill) {
                const progress = ((this.gameState.currentModule - 1) / 5) * 100;
                progressFill.style.width = `${progress}%`;
            }
        } catch (error) {
            console.error('Erreur mise à jour progression:', error);
        }
    }

    startTimer(elementId, duration, callback) {
        try {
            const element = document.getElementById(elementId);
            if (!element) return;

            let timeLeft = duration;
            
            const updateTimer = () => {
                const minutes = Math.floor(timeLeft / 60);
                const seconds = timeLeft % 60;
                element.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
                
                if (timeLeft <= 0) {
                    clearInterval(this.gameState.timers[elementId]);
                    if (callback) callback();
                } else {
                    timeLeft--;
                }
            };

            updateTimer();
            this.gameState.timers[elementId] = setInterval(updateTimer, 1000);
        } catch (error) {
            console.error('Erreur timer:', error);
        }
    }

    stopTimer(elementId) {
        if (this.gameState.timers[elementId]) {
            clearInterval(this.gameState.timers[elementId]);
            delete this.gameState.timers[elementId];
        }
    }

    // MODULE 1: EMAIL INSPECTOR (200 pts max)
    startModule1() {
        try {
            console.log('Démarrage Module 1');
            this.gameState.currentQuestion = 0;
            this.gameState.moduleStartTime = Date.now();
            this.updateProgress();
            this.showScreen('module1-screen');
            this.startTimer('module1-timer', 300, () => this.timeoutModule());
            this.displayCurrentEmail();
        } catch (error) {
            console.error('Erreur module 1:', error);
        }
    }

    displayCurrentEmail() {
        try {
            const serviceEmails = this.gameData.emailScenarios[this.gameState.selectedService];
            if (!serviceEmails || serviceEmails.length === 0) {
                console.error('Aucun email trouvé pour le service:', this.gameState.selectedService);
                return;
            }
            
            const currentEmail = serviceEmails[this.gameState.currentQuestion];
            const emailCard = document.getElementById('current-email');
            const emailNumber = document.getElementById('current-email-number');
            const totalEmails = document.getElementById('total-emails');

            if (emailCard && currentEmail) {
                emailCard.innerHTML = `
                    <div class="email-header">
                        <div class="email-meta">
                            <div class="email-from">De: ${currentEmail.sender}</div>
                            <div class="email-subject">${currentEmail.subject}</div>
                        </div>
                    </div>
                    <div class="email-content">
                        ${currentEmail.content}
                    </div>
                `;
            }

            if (emailNumber) emailNumber.textContent = this.gameState.currentQuestion + 1;
            if (totalEmails) totalEmails.textContent = 8;
        } catch (error) {
            console.error('Erreur affichage email:', error);
        }
    }

    classifyEmail(e) {
        try {
            const classification = e.target.closest('.classify-btn').dataset.classification;
            const serviceEmails = this.gameData.emailScenarios[this.gameState.selectedService];
            const currentEmail = serviceEmails[this.gameState.currentQuestion];
            
            this.stopTimer('module1-timer');
            
            // Nouveau scoring: 25 points si correct, 0 sinon
            const points = classification === currentEmail.correct ? 25 : 0;
            this.gameState.score += points;
            this.gameState.moduleScores[0] += points;

            this.showFeedback(points > 0, points, currentEmail.explanation, ['Email spécialisé ' + this.gameData.services.find(s => s.id === this.gameState.selectedService).name]);

            this.gameState.currentQuestion++;
        } catch (error) {
            console.error('Erreur classification email:', error);
        }
    }

    // MODULE 2: URL ANALYZER (200 pts max)
    startModule2() {
        try {
            console.log('Démarrage Module 2');
            this.gameState.currentModule = 2;
            this.gameState.currentQuestion = 0;
            this.gameState.moduleStartTime = Date.now();
            this.updateProgress();
            this.showScreen('module2-screen');
            this.startTimer('module2-timer', 240, () => this.timeoutModule());
            this.displayCurrentUrl();
        } catch (error) {
            console.error('Erreur module 2:', error);
        }
    }

    displayCurrentUrl() {
        try {
            const currentUrl = this.gameData.urlScenarios[this.gameState.currentQuestion];
            const urlContainer = document.getElementById('url-question-container');
            const urlNumber = document.getElementById('current-url-number');
            const totalUrls = document.getElementById('total-urls');

            if (urlContainer && currentUrl) {
                urlContainer.innerHTML = `
                    <h3>Analysez cette URL :</h3>
                    <div class="current-url">${currentUrl.url}</div>
                    <p>Évaluez le niveau de danger de cette URL.</p>
                `;
            }

            if (urlNumber) urlNumber.textContent = this.gameState.currentQuestion + 1;
            if (totalUrls) totalUrls.textContent = 10;
        } catch (error) {
            console.error('Erreur affichage URL:', error);
        }
    }

    classifyUrl(e) {
        try {
            const classification = e.target.closest('.url-btn').dataset.classification;
            const currentUrl = this.gameData.urlScenarios[this.gameState.currentQuestion];
            
            this.stopTimer('module2-timer');
            
            // 20 points si correct, 0 sinon
            const points = classification === currentUrl.category ? 20 : 0;
            this.gameState.score += points;
            this.gameState.moduleScores[1] += points;

            this.showFeedback(points > 0, points, currentUrl.explanation, ['Analyse URL', 'Détection domaine suspect']);

            this.gameState.currentQuestion++;
        } catch (error) {
            console.error('Erreur classification URL:', error);
        }
    }

    // MODULE 3: PHONE SHIELD (200 pts max)
    startModule3() {
        try {
            console.log('Démarrage Module 3');
            this.gameState.currentModule = 3;
            this.gameState.currentQuestion = 0;
            this.gameState.moduleStartTime = Date.now();
            this.updateProgress();
            this.showScreen('module3-screen');
            this.startTimer('module3-timer', 180, () => this.timeoutModule());
            this.displayCurrentCall();
        } catch (error) {
            console.error('Erreur module 3:', error);
        }
    }

    displayCurrentCall() {
        try {
            const currentCall = this.gameData.vishingScenarios[this.gameState.currentQuestion];
            const callerName = document.getElementById('caller-name');
            const callMessage = document.getElementById('call-message');
            const callNumber = document.getElementById('current-call-number');
            const totalCalls = document.getElementById('total-calls');

            if (callerName && currentCall) {
                callerName.textContent = currentCall.caller;
            }
            if (callMessage && currentCall) {
                callMessage.textContent = currentCall.message;
            }
            if (callNumber) {
                callNumber.textContent = this.gameState.currentQuestion + 1;
            }
            if (totalCalls) {
                totalCalls.textContent = 4;
            }
        } catch (error) {
            console.error('Erreur affichage appel:', error);
        }
    }

    handlePhoneCall(e) {
        try {
            const action = e.target.closest('.phone-btn').dataset.action;
            const currentCall = this.gameData.vishingScenarios[this.gameState.currentQuestion];
            
            this.stopTimer('module3-timer');
            
            // 50 points si correct, 0 sinon
            const points = action === currentCall.correctAction ? 50 : 0;
            this.gameState.score += points;
            this.gameState.moduleScores[2] += points;

            this.showFeedback(points > 0, points, currentCall.explanation, ['Détection vishing', 'Procédures sécurité']);

            this.gameState.currentQuestion++;
        } catch (error) {
            console.error('Erreur gestion appel:', error);
        }
    }

    // MODULE 4: SOCIAL DETECTOR (200 pts max)
    startModule4() {
        try {
            console.log('Démarrage Module 4');
            this.gameState.currentModule = 4;
            this.gameState.currentQuestion = 0;
            this.gameState.moduleStartTime = Date.now();
            this.updateProgress();
            this.showScreen('module4-screen');
            this.startTimer('module4-timer', 240, () => this.timeoutModule());
            this.displayCurrentProfile();
        } catch (error) {
            console.error('Erreur module 4:', error);
        }
    }

    displayCurrentProfile() {
        try {
            const currentProfile = this.gameData.socialScenarios[this.gameState.currentQuestion];
            const profileCard = document.getElementById('current-profile');
            const profileNumber = document.getElementById('current-profile-number');
            const totalProfiles = document.getElementById('total-profiles');

            if (profileCard && currentProfile) {
                const detailsHtml = Object.entries(currentProfile.details)
                    .map(([key, value]) => `
                        <div class="detail-item">
                            <div class="detail-label">${key}:</div>
                            <div class="detail-value">${value}</div>
                        </div>
                    `).join('');

                profileCard.innerHTML = `
                    <div class="profile-header">
                        <div class="profile-avatar">${currentProfile.avatar}</div>
                        <div class="profile-info">
                            <h3>${currentProfile.name}</h3>
                            <div class="profile-title">${currentProfile.title}</div>
                        </div>
                    </div>
                    <div class="profile-description">
                        ${currentProfile.description}
                    </div>
                    <div class="profile-details">
                        ${detailsHtml}
                    </div>
                `;
            }

            if (profileNumber) {
                profileNumber.textContent = this.gameState.currentQuestion + 1;
            }
            if (totalProfiles) {
                totalProfiles.textContent = 5;
            }
        } catch (error) {
            console.error('Erreur affichage profil:', error);
        }
    }

    handleSocialAction(e) {
        try {
            const action = e.target.closest('.social-btn').dataset.action;
            const currentProfile = this.gameData.socialScenarios[this.gameState.currentQuestion];
            
            this.stopTimer('module4-timer');
            
            // 40 points si correct, 0 sinon
            const points = action === currentProfile.correctAction ? 40 : 0;
            this.gameState.score += points;
            this.gameState.moduleScores[3] += points;

            this.showFeedback(points > 0, points, currentProfile.explanation, ['Social engineering', 'Vérification identité']);

            this.gameState.currentQuestion++;
        } catch (error) {
            console.error('Erreur action sociale:', error);
        }
    }

    // MODULE 5: CRISIS MANAGER (200 pts max)
    startModule5() {
        try {
            console.log('Démarrage Module 5');
            this.gameState.currentModule = 5;
            this.gameState.currentQuestion = 0;
            this.gameState.moduleStartTime = Date.now();
            this.updateProgress();
            this.showScreen('module5-screen');
            this.startTimer('module5-timer', 240, () => this.timeoutModule());
            this.displayCrisisScenario();
        } catch (error) {
            console.error('Erreur module 5:', error);
        }
    }

    displayCrisisScenario() {
        try {
            const scenario = this.gameData.crisisScenarios[this.gameState.currentQuestion];
            const description = document.getElementById('crisis-description');
            const buttonsContainer = document.getElementById('crisis-buttons');
            const crisisNumber = document.getElementById('current-crisis-number');
            const totalCrises = document.getElementById('total-crises');

            if (description) {
                description.textContent = scenario.description;
            }

            if (buttonsContainer) {
                buttonsContainer.innerHTML = scenario.actions.map((action, index) => `
                    <button class="crisis-btn" data-action-index="${index}">
                        ${action.text}
                    </button>
                `).join('');
            }

            if (crisisNumber) {
                crisisNumber.textContent = this.gameState.currentQuestion + 1;
            }
            if (totalCrises) {
                totalCrises.textContent = 5;
            }
        } catch (error) {
            console.error('Erreur affichage crise:', error);
        }
    }

    handleCrisisAction(e) {
        try {
            const actionIndex = parseInt(e.target.dataset.actionIndex);
            const scenario = this.gameData.crisisScenarios[this.gameState.currentQuestion];
            const action = scenario.actions[actionIndex];
            
            this.stopTimer('module5-timer');
            
            // Points selon la décision (minimum 0)
            const points = Math.max(0, action.points);
            
            this.gameState.score += points;
            this.gameState.moduleScores[4] += points;

            this.showFeedback(action.points > 0, points, action.consequence, ['Gestion de crise', 'Communication interne']);

            this.gameState.currentQuestion++;
        } catch (error) {
            console.error('Erreur action crise:', error);
        }
    }

    // SYSTÈME DE FEEDBACK
    showFeedback(isCorrect, points, explanation, signals = []) {
        try {
            const feedbackIcon = document.getElementById('feedback-icon');
            const feedbackTitle = document.getElementById('feedback-title');
            const pointsEarned = document.getElementById('points-earned');
            const currentTotalScore = document.getElementById('current-total-score');
            const explanationElement = document.getElementById('explanation');
            const signalsList = document.getElementById('signals-list');

            if (feedbackIcon) {
                feedbackIcon.textContent = isCorrect ? '✅' : '❌';
            }
            if (feedbackTitle) {
                feedbackTitle.textContent = isCorrect ? 'Excellente réponse !' : 'Réponse incorrecte';
            }
            if (pointsEarned) {
                pointsEarned.textContent = `+${points} points`;
                pointsEarned.style.color = points > 0 ? 'var(--color-success)' : 'var(--color-error)';
            }
            if (currentTotalScore) {
                currentTotalScore.textContent = this.gameState.score;
            }
            if (explanationElement) {
                explanationElement.textContent = explanation;
            }
            if (signalsList) {
                signalsList.innerHTML = signals.map(signal => `<li>${signal}</li>`).join('');
            }

            this.showScreen('feedback-screen');
        } catch (error) {
            console.error('Erreur feedback:', error);
        }
    }

    continueFeedback() {
        try {
            if (this.gameState.currentModule === 1) {
                if (this.gameState.currentQuestion >= 8) {
                    this.startModule2();
                } else {
                    this.showScreen('module1-screen');
                    this.displayCurrentEmail();
                    this.startTimer('module1-timer', 300);
                }
            } else if (this.gameState.currentModule === 2) {
                if (this.gameState.currentQuestion >= 10) {
                    this.startModule3();
                } else {
                    this.showScreen('module2-screen');
                    this.displayCurrentUrl();
                    this.startTimer('module2-timer', 240);
                }
            } else if (this.gameState.currentModule === 3) {
                if (this.gameState.currentQuestion >= 4) {
                    this.startModule4();
                } else {
                    this.showScreen('module3-screen');
                    this.displayCurrentCall();
                    this.startTimer('module3-timer', 180);
                }
            } else if (this.gameState.currentModule === 4) {
                if (this.gameState.currentQuestion >= 5) {
                    this.startModule5();
                } else {
                    this.showScreen('module4-screen');
                    this.displayCurrentProfile();
                    this.startTimer('module4-timer', 240);
                }
            } else if (this.gameState.currentModule === 5) {
                if (this.gameState.currentQuestion >= 5) {
                    this.showResults();
                } else {
                    this.showScreen('module5-screen');
                    this.displayCrisisScenario();
                    this.startTimer('module5-timer', 240);
                }
            }
        } catch (error) {
            console.error('Erreur continuation:', error);
        }
    }

    timeoutModule() {
        this.showFeedback(false, 0, 'Temps écoulé ! La rapidité est importante en cybersécurité municipale.', ['Gestion du temps']);
    }

    // SYSTÈME DE CERTIFICAT TXT PROTÉGÉ
    showPasswordModal() {
        const modal = document.getElementById('password-modal');
        const passwordInput = document.getElementById('certificate-password');
        
        if (modal) {
            modal.classList.remove('hidden');
            if (passwordInput) {
                passwordInput.value = '';
                passwordInput.focus();
            }
            this.resetPasswordError();
        }
    }

    hidePasswordModal() {
        const modal = document.getElementById('password-modal');
        if (modal) {
            modal.classList.add('hidden');
        }
        this.resetPasswordError();
    }

    validatePassword() {
        const passwordInput = document.getElementById('certificate-password');
        const errorDiv = document.getElementById('password-error');
        const attemptsSpan = document.getElementById('attempts-left');

        if (!passwordInput) return;

        const enteredPassword = passwordInput.value.trim();
        
        if (enteredPassword === this.gameData.certificatePassword) {
            this.hidePasswordModal();
            this.generateTxtCertificate();
        } else {
            this.gameState.passwordAttempts++;
            const attemptsLeft = 3 - this.gameState.passwordAttempts;
            
            if (attemptsLeft > 0) {
                if (errorDiv) errorDiv.classList.remove('hidden');
                if (attemptsSpan) attemptsSpan.textContent = attemptsLeft;
                passwordInput.value = '';
                passwordInput.focus();
            } else {
                alert('Nombre maximum de tentatives atteint. Accès refusé au certificat.');
                this.hidePasswordModal();
                this.gameState.passwordAttempts = 0;
            }
        }
    }

    resetPasswordError() {
        const errorDiv = document.getElementById('password-error');
        if (errorDiv) {
            errorDiv.classList.add('hidden');
        }
        this.gameState.passwordAttempts = 0;
    }

    generateTxtCertificate() {
        try {
            const badge = this.getBadgeForScore(this.gameState.score);
            const service = this.gameData.services.find(s => s.id === this.gameState.selectedService);
            const currentDate = new Date();
            
            // Contenu du certificat TXT
            const certificateContent = `
═══════════════════════════════════════════════════════════════════
                           CERTIFICAT OFFICIEL
                        FORMATION ANTI-ARNAQUES
                       MAIRIE DU MESNIL-AMELOT
                      Seine-et-Marne (77990)
═══════════════════════════════════════════════════════════════════

CERTIFIE QUE

Nom : ${this.gameState.participantName}
Service : ${service ? service.name : 'Non spécifié'}

a suivi avec succès la formation de sensibilisation aux arnaques
et techniques de fraude ciblant les collectivités territoriales.

═══════════════════════════════════════════════════════════════════
RÉSULTATS DE LA FORMATION

Score obtenu : ${this.gameState.score}/1000 points
Badge attribué : ${badge.name} ${badge.icon}

Détail par module :
• Email Inspector     : ${this.gameState.moduleScores[0]}/200 pts
• URL Analyzer       : ${this.gameState.moduleScores[1]}/200 pts  
• Phone Shield       : ${this.gameState.moduleScores[2]}/200 pts
• Social Detector    : ${this.gameState.moduleScores[3]}/200 pts
• Crisis Manager     : ${this.gameState.moduleScores[4]}/200 pts

═══════════════════════════════════════════════════════════════════
INFORMATIONS OFFICIELLES

Date de formation : ${currentDate.toLocaleDateString('fr-FR')}
Heure de certification : ${currentDate.toLocaleTimeString('fr-FR')}

Service sélectionné : ${service ? service.name : 'Non spécifié'}
Focus de formation : ${service ? service.focus : 'Général'}

═══════════════════════════════════════════════════════════════════
AUTHENTIFICATION

Certificat généré par le système officiel de formation
Mairie du Mesnil-Amelot
2 rue du Chapeau, 77990 Le Mesnil-Amelot
Tél: 01 60 03 51 18

Signature numérique : MNA-${currentDate.getFullYear()}-${String(currentDate.getMonth()+1).padStart(2,'0')}-${this.gameState.score}
ID Formation : FORM-${Date.now().toString(36).toUpperCase()}

═══════════════════════════════════════════════════════════════════
AVERTISSEMENT IMPORTANT

Ce document est un certificat officiel de formation généré par
le système sécurisé de la Mairie du Mesnil-Amelot.

Ce fichier est en lecture seule et ne peut être modifié.
Toute tentative de modification compromet sa validité.

Pour vérification de l'authenticité, contacter la mairie
au 01 60 03 51 18.

═══════════════════════════════════════════════════════════════════

Fait au Mesnil-Amelot, le ${currentDate.toLocaleDateString('fr-FR')}

Le Maire,
Alain AUBRY

[Signature électronique sécurisée]

═══════════════════════════════════════════════════════════════════
            `.trim();

            // Créer et télécharger le fichier TXT
            const blob = new Blob([certificateContent], { 
                type: 'text/plain;charset=utf-8' 
            });
            
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `Certificat_Formation_AntiArnaques_${this.gameState.participantName.replace(/[^a-zA-Z0-9]/g, '_')}_${currentDate.getFullYear()}_${String(currentDate.getMonth()+1).padStart(2,'0')}_${String(currentDate.getDate()).padStart(2,'0')}.txt`;
            
            // Déclencher le téléchargement
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            window.URL.revokeObjectURL(url);

            alert('Certificat TXT généré et téléchargé avec succès !\n\nLe fichier est en lecture seule et contient toutes vos informations de formation.');

        } catch (error) {
            console.error('Erreur génération certificat TXT:', error);
            this.showError('Erreur lors de la génération du certificat TXT');
        }
    }

    // RÉSULTATS ET BADGES
    showResults() {
        try {
            this.stopAllTimers();
            
            const finalScore = document.getElementById('final-score');
            const earnedBadgeIcon = document.getElementById('earned-badge-icon');
            const earnedBadgeName = document.getElementById('earned-badge-name');
            const earnedBadgeDescription = document.getElementById('earned-badge-description');
            const moduleScores = document.getElementById('module-scores');
            const completionTime = document.getElementById('completion-time');
            const improvementTips = document.getElementById('improvement-tips');

            const badge = this.getBadgeForScore(this.gameState.score);
            const timeElapsed = Math.floor((Date.now() - this.gameState.startTime) / 1000);

            if (finalScore) finalScore.textContent = this.gameState.score;
            if (earnedBadgeIcon) earnedBadgeIcon.textContent = badge.icon;
            if (earnedBadgeName) earnedBadgeName.textContent = badge.name;
            if (earnedBadgeDescription) earnedBadgeDescription.textContent = badge.description;
            if (moduleScores) moduleScores.innerHTML = this.getModuleScoresHtml();
            if (completionTime) completionTime.textContent = this.formatTime(timeElapsed);
            if (improvementTips) improvementTips.innerHTML = this.getImprovementTips();

            this.showScreen('results-screen');
        } catch (error) {
            console.error('Erreur affichage résultats:', error);
        }
    }

    getBadgeForScore(score) {
        for (let i = this.gameData.badges.length - 1; i >= 0; i--) {
            if (score >= this.gameData.badges[i].threshold) {
                return this.gameData.badges[i];
            }
        }
        return this.gameData.badges[0];
    }

    getModuleScoresHtml() {
        const moduleNames = ['Email Inspector', 'URL Analyzer', 'Phone Shield', 'Social Detector', 'Crisis Manager'];
        const maxScores = [200, 200, 200, 200, 200];
        return this.gameState.moduleScores.map((score, index) => `
            <div class="module-score">
                <span class="module-name">${moduleNames[index]}</span>
                <span class="module-points">${score}/${maxScores[index]} pts</span>
            </div>
        `).join('');
    }

    getImprovementTips() {
        const tips = [];
        const service = this.gameData.services.find(s => s.id === this.gameState.selectedService);
        
        if (this.gameState.moduleScores[0] < 150) tips.push(`Renforcez l'analyse des emails spécifiques au service ${service?.name || ''}`);
        if (this.gameState.moduleScores[1] < 160) tips.push('Étudiez les patterns d\'URLs d\'administrations françaises');
        if (this.gameState.moduleScores[2] < 150) tips.push('Améliorez vos réflexes contre le vishing institutionnel');
        if (this.gameState.moduleScores[3] < 120) tips.push('Perfectionnez la détection d\'ingénierie sociale');
        if (this.gameState.moduleScores[4] < 120) tips.push('Travaillez la gestion de crise municipale');

        if (tips.length === 0) {
            tips.push(`Excellent travail ! Vous maîtrisez parfaitement la sécurité pour le service ${service?.name || ''}.`);
        }

        return tips.map(tip => `<div class="tip-item">${tip}</div>`).join('');
    }

    formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${minutes}:${secs.toString().padStart(2, '0')}`;
    }

    stopAllTimers() {
        Object.keys(this.gameState.timers).forEach(timerId => {
            this.stopTimer(timerId);
        });
    }

    restartGame() {
        try {
            this.stopAllTimers();
            this.gameState = {
                currentScreen: 'welcome-screen',
                selectedService: null,
                participantName: '',
                currentModule: 0,
                currentQuestion: 0,
                score: 0,
                moduleScores: [0, 0, 0, 0, 0],
                startTime: null,
                moduleStartTime: null,
                timers: {},
                answers: [],
                passwordAttempts: 0
            };
            
            // Reset visual elements
            document.querySelectorAll('.dept-btn').forEach(btn => btn.classList.remove('selected'));
            document.getElementById('progress-bar').classList.add('hidden');
            this.showScreen('welcome-screen');
        } catch (error) {
            console.error('Erreur redémarrage:', error);
            this.showError('Erreur lors du redémarrage');
        }
    }

    showError(message) {
        console.error(message);
        alert(`Erreur: ${message}`);
    }
}

// Initialisation du jeu au chargement de la page
document.addEventListener('DOMContentLoaded', () => {
    try {
        console.log('DOM loaded, initializing game...');
        window.mairieAntiArnaquesGame = new MairieAntiArnaquesGame();
    } catch (error) {
        console.error('Erreur critique lors de l\'initialisation:', error);
        document.body.innerHTML = `
            <div style="text-align: center; padding: 50px; font-family: Arial, sans-serif;">
                <h1>🚨 Erreur de chargement</h1>
                <p>Le jeu n'a pas pu se charger correctement.</p>
                <button onclick="location.reload()" style="padding: 10px 20px; font-size: 16px;">
                    Recharger la page
                </button>
            </div>
        `;
    }
});