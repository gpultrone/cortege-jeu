// src/engine/regles.ts
/**
* « Droit devant », version course (20 décembre, demande de Guigz : un seul héros, caméra derrière lui,
* ralenti façon bullet time). Unités : mètres et secondes. Voir docs/conception.md §23.
*/
var REGLES_COURSE = {
	/** Pas fixe du moteur (secondes de temps réel). */
	pas: 1 / 30,
	/** Trois couloirs : −1 (gauche), 0, +1 (droite), larges de largeurCouloir. */
	largeurCouloir: 2.4,
	/** Temps pour passer d'un couloir au voisin (temps réel : le ralenti ne le gêne pas). */
	dureeChangement: .16,
	/** Vitesse de course : de vitesseDepart à vitesseMax en distanceVitesseMax mètres. */
	vitesseDepart: 10,
	vitesseMax: 25,
	distanceVitesseMax: 2200,
	/** Saut (passe les barrières) et glissade (passe sous les pianos et les remorques, renverse les plots), en temps réel. */
	dureeSaut: .62,
	hauteurSaut: 1.35,
	/** Hauteur minimale au-dessus de la barrière pour la franchir. */
	hauteurBarriere: .55,
	dureeGlissade: .72,
	/** Le héros occupe ±demiProfondeur autour de sa position. */
	demiProfondeur: .45,
	/** Ralenti (objet « sablier ») : le monde avance à facteurRalenti pendant dureeRalenti secondes réelles. */
	dureeRalenti: 4.5,
	/** Le sablier se garde en réserve, se cumule jusqu'à sabliersMax et se déclenche quand le joueur veut (demande de Guigz,
	* 22 décembre). Il est rare : le premier vers premierSablier mètres, puis un tous les ecartSablier mètres, plus un
	* hasard d'au plus hasardSablier mètres. */
	/** Trouvailles (demande de Guigz, 23 décembre) : un carton posé dans la rue cache un objet à porter. Le premier après
	* premiereTrouvaille mètres au moins, puis un tous les ecartTrouvaille mètres, plus un hasard. Leur tirage est à part :
	* il ne change ni les obstacles ni les bonus. */
	premiereTrouvaille: 250,
	ecartTrouvaille: 900,
	hasardTrouvaille: 1e3,
	/** Part des cartons posés sur un trottoir, à aller chercher. */
	partTrouvailleTrottoir: .35,
	sabliersMax: 5,
	premierSablier: 200,
	ecartSablier: 550,
	hasardSablier: 400,
	facteurRalenti: .35,
	/** Frôlement : obstacle évité de justesse (changement de couloir moins de delaiFrolement secondes avant, ou
	* saut / glissade par-dessus ou par-dessous) : court ralenti automatique, points en plus. */
	delaiFrolement: .45,
	dureeFrolement: .32,
	facteurFrolement: .3,
	pointsFrolement: 10,
	/** Bulle : traverse tout pendant dureeBulle secondes. */
	dureeBulle: 6,
	/** Pancartes : une par ramassage (max), lancées à portee mètres dans le couloir du héros. */
	pancartesMax: 3,
	/** Liasses de prospectus (besace) : semées derrière soi, elles font glisser le Chef Ronchon qui poursuit
	* après un trébuchement ; le danger de se faire rattraper est effacé. */
	prospectusMax: 2,
	/** Barrière heurtée sans sauter : le héros s'arrête et pousse ; il faut tapoter coupsBarriere fois
	* en dureePoussee secondes pour la renverser, sinon c'est un choc. */
	coupsBarriere: 7,
	dureePoussee: 1.6,
	/** Coup d'épaule : un agent seul, dans le couloir, à moins de porteeEpaule mètres, est écarté. */
	porteeEpaule: 7,
	/** Points par barrière renversée ou agent écarté. */
	pointsExploit: 15,
	/** Jauge de foule : se remplit (tracts, frôlements, exploits) ; pleine, on appelle la foule qui
	* renverse tout ce qui est à moins de porteeFoule mètres devant pendant dureeFoule secondes. */
	fouleMax: 150,
	fouleTract: 1,
	fouleFrolement: 3,
	fouleExploit: 4,
	dureeFoule: 4,
	porteeFoule: 16,
	porteePancarte: 34,
	/** Trébucher : la course ralentit peu à peu jusqu'à facteur (main au sol, à la part creux de la durée), puis
	* reprend ; retrébucher avant fenetre = rattrapé. La durée est celle du clip « Stumble » du mannequin (2,4 s). */
	facteurTrebuche: .35,
	dureeTrebuche: 2.4,
	creuxTrebuche: .42,
	fenetreTrebuche: 8,
	/** Agents qui courent vers le héros quand il arrive à moins de porteeAgent mètres. */
	porteeAgent: 42,
	vitesseAgent: 4.5,
	/** Génération : départ libre, avance, écart entre deux rangées d'obstacles (du facile au difficile). */
	departLibre: 45,
	avanceGeneration: 170,
	oubliDerriere: 12,
	ecartFacile: 26,
	ecartDifficile: 10,
	distanceDifficulteMax: 1800,
	/** Points : un par mètre, tracts ramassés. */
	pointsTract: 5,
	/** Chances d'un bonus par rangée (sablier, bulle, pancartes). */
	chanceBonus: .16,
	/** Vagues de tension et de récupération (ticket #9, validées par Guigz le 21 décembre) : la
	* difficulté monte sur chaque vague de periodeVague mètres (de tensionDebut à tensionFin fois la difficulté
	* de base), puis les longueurRecuperation derniers mètres sont un répit (difficulté × difficulteRecuperation,
	* rangées plus espacées, bonus plus fréquents). */
	vagues: true,
	periodeVague: 420,
	longueurRecuperation: 90,
	tensionDebut: .9,
	tensionFin: 1.5,
	difficulteMaxVague: 1.3,
	ecartMinVague: 8,
	difficulteRecuperation: .35,
	ecartRecuperation: 1.3,
	chanceBonusRecuperation: .45,
	/** Tutoriel court (ticket #9) : les premières rangées présentent une mécanique à la fois. */
	tutoriel: false,
	ecartTutoriel: 34,
	/** Course libre (22 décembre, conception §23.10) : plus de couloirs, la rue zigzague. Dans le jeu, c'est la course par
	* défaut (options-test.ts, `?libre=0` pour les couloirs) ; le moteur, lui, garde les couloirs. Les positions en travers restent en couloirs (1 = largeurCouloir), sans être entières. */
	libre: false,
	/** Le héros va de −bordTravers à +bordTravers ; il occupe ±demiHeros. */
	bordTravers: 1.7,
	/** Trottoirs : ouverts ou non, jusqu'où on y va, geste au-delà du bord pour y monter (couloirs). Allure réduite, et durée
	* du trébuchement contre chaque objet (part de dureeTrebuche). */
	trottoir: true,
	bordTrottoir: 2.95,
	seuilTrottoir: .55,
	allureTrottoir: .75,
	/** Passage gardé sur le trottoir au ras d'un véhicule : jeu en plus de la largeur du héros (couloirs), marge avant et après (m). */
	jeuPassage: .12,
	margePassage: 1.4,
	partTrebucheTrottoir: .7,
	demiHeros: .16,
	/** Déplacement en travers : vitesse maximale (couloirs/s), accélération (couloirs/s²), rappel vers le point visé (1/s). */
	vitesseTravers: 3.8,
	accelTravers: 34,
	rappelTravers: 10,
	/** Dans un virage, le héros glisse vers l'extérieur : part de la force centrifuge ressentie, et plafond (couloirs/s). */
	partCentrifuge: .05,
	deriveMax: .4,
	/** Demi-largeur de chaque obstacle (couloirs). */
	demiLargeurs: {
		barriere: .5,
		piano: .34,
		remorque: 2,
		cordon: .54,
		camion: .6,
		agent: .2,
		travers: 1.03,
		patrouille: .54,
		separation: .1,
		plots: .62
	},
	/** Frôlement : passer à moins de margeFrolement couloirs du bord d'un obstacle. */
	margeFrolement: .22,
	/** Course libre : plots de chantier (22 décembre, §23.12), avec la ruelle pastel (options-test.ts). Hauteur (m) à avoir pour sauter
	* par-dessus, écart entre deux rangées (m), part du trébuchement normal. */
	plots: false,
	hauteurPlots: .45,
	pasPlots: 9,
	partTrebuchePlots: .6,
	/** Glissade (22 décembre au soir) : le piano suspendu se balance de ±balancementPiano couloirs, un aller-retour en
	* periodePiano secondes ; la remorque en travers fait longueurRemorque mètres dans le sens de la course. */
	balancementPiano: .42,
	periodePiano: 3.2,
	longueurRemorque: 2.4,
	/** Rue d'essai : pianos, remorques et plots dès le départ (option de test `?glissades`). */
	essaiGlissades: false,
	/** Hauteur (m) à avoir pour passer au-dessus d'une barrière : plus que dans les couloirs, pour ne pas la traverser à l'image. */
	hauteurBarriereLibre: .8,
	/** Agents touchés : en tombant, ils sont repoussés devant le héros et sur le côté, jamais traversés (22 décembre).
	* Demi-écart des deux agents d'un cordon (couloirs), place laissée au héros (couloirs), distance gardée devant lui (m),
	* portée (m) où un agent au sol dégage le passage, vitesse sur le côté (couloirs/s), recul de la chute (m/s) et sa durée (s). */
	ecartCordon: .38,
	placeCorps: .36,
	distanceCorps: .75,
	porteeCorps: 8,
	vitesseCorps: 2.2,
	reculChute: 5,
	dureeRecul: .35,
	/** Plaquage au sol (22 décembre) : durées (s) communes aux deux personnages (attraper, plaquer, au sol, se relever ;
	* `solFin` quand la course s'arrête là), glissade commune (s), place de l'agent devant le héros (m), temps pour s'y
	* mettre (s), place gardée derrière lui (m) et portée (m) où ses collègues laissent la place.
	* `sortie` : où l'agent se retrouve debout à la fin, par rapport au héros (à sa gauche en couloirs, derrière lui en mètres),
	* calé sur la dernière image du clip Release.
	* `finit` : tout plaquage termine la course, hors tutoriel (décision de Guigz, 22 décembre) ; à faux, seulement si le chef est déjà aux trousses du héros. */
	plaquage: {
		finit: true,
		attraper: .5,
		plaquer: .9,
		sol: .5,
		solFin: .9,
		relever: 1.4,
		glisse: .8,
		devant: .79,
		approche: .1,
		place: 1.8,
		portee: 14,
		sortie: {
			x: -.38,
			z: -.65
		}
	},
	/** Grimper sur un véhicule (22 décembre) : portée du geste (m, plus un temps d'anticipation en s), durées (s) de la montée, du
	* toit, du saut et de la roulade, `hisser` : début et fin de la montée ; poursuivi, il monte de `saisie` à `prise`, jusqu'à `hauteurPrise`,
	* il est au sol à `chute`, `reculPrise` mètres en arrière, et la scène finit à `tirer`. Hauteur et largeur du véhicule, recul
	* au pied, portée du saut et de la roulade (m). `ouverture` : distance (m) où un barrage complet s'ouvre si
	* le héros est poursuivi ; `sursis` : temps (s) pour grimper après avoir buté contre le véhicule, avant l'arrivée du chef. `chanceCache` : part des véhicules qui cachent un agent, à partir de `desCache` mètres ; `chancePiege` : celle des véhicules « cache » du parcours. */
	grimpe: {
		approche: 2.2,
		anticipation: .22,
		monter: .8,
		toit: .4,
		sauter: .5,
		rouler: .6,
		hisser: [.25, .75],
		saisie: .1,
		prise: .35,
		chute: .75,
		tirer: 1,
		hauteurPrise: .9,
		reculPrise: .8,
		hauteur: 2.42,
		largeur: 2,
		recul: .6,
		portee: 2.6,
		roulade: 3.4,
		devantCache: .79,
		ouverture: 45,
		sursis: 1.5,
		chanceCache: .3,
		chancePiege: .7,
		desCache: 640,
		/** Grand saut depuis le toit (23 décembre) : durée (s), élan en plus de la chute (m), distance où il retombe (m). Sans
		* ralenti à l'arrivée (retiré à la demande de Guigz le 23 décembre, 16h05). */
		bond: {
			duree: .75,
			elan: 1,
			portee: 5.2
		}
	},
	/** Pièces difficiles (pieces.ts) : `chance` par endroit risqué, `chanceFourgon` pour un fourgon sans piège, `chanceArc` d'en avoir une seconde dans l'arc du grand saut ; `chanceTrottoir` par rangée, dont `partObjet` d'objets (bulle, pancarte, prospectus) au lieu d'une pièce ; rayon et longueur de prise (couloirs, m) ; décalage sur le
	* toit (couloirs) ; distance devant une patrouille (m). Leur valeur est dans REGLES_BOUTIQUE. */
	pieces: {
		chance: .5,
		chanceFourgon: .25,
		chanceArc: .5,
		chanceTrottoir: .08,
		partObjet: .4,
		rayon: .36,
		longueur: 1,
		ecartToit: .6,
		devantPatrouille: 6
	},
	/** Rue d'essai : véhicules, barrages complets et agents cachés dès le départ (option de test `?vehicules`). */
	essaiVehicules: false,
	/** Rue d'essai : patrouilles de un à quatre agents dès le départ (option de test `?barrages`). */
	essaiBarrages: false,
	/** Coup d'épaule : l'agent visé tombe quand il arrive à cette distance (m), au contact et non de loin. */
	contactEpaule: 1.4,
	/** Épaule lancée un peu trop tôt : elle compte encore pendant ce temps (s) si un agent arrive à portée. */
	dureeEpaule: .45,
	/** Pendant une glissade (course libre), l'agent n'attrape qu'à cette distance de lui (couloirs) : on passe sous ses bras. */
	priseGlissade: .2,
	/** Étau : place libre de chaque côté du héros dans le passage (couloirs). */
	jeuEtau: .12,
	/** Un agent qui charge se décale vers le héros (couloirs/s). */
	viseeAgent: .45,
	/** Pluie (§23.16) : part des agents qui dérapent en chargeant, et distance au héros (m) où ils tombent. */
	chanceDerapage: 0,
	distanceDerapage: 12,
	/** Patrouille : suit le héros à partir de porteePatrouille mètres, se fixe à distanceFixe (de quoi feinter). */
	porteePatrouille: 60,
	distanceFixe: 17,
	vitessePatrouille: .9,
	/** Barrages d'agents (23 décembre) : part d'agents seuls ; au-delà de deux, `base` plus `parDifficulte` fois la difficulté, jusqu'à
	* `max`. Demi-largeur d'un agent, écart entre voisins et écart minimal en courant (couloirs) ; décalage en profondeur (m).
	* Caractère de chacun : temps de réaction (s), part de la vitesse commune, retard au départ et avance à l'arrêt (m). */
	groupes: {
		actif: true,
		seul: .25,
		base: .8,
		parDifficulte: 2.2,
		max: 4,
		demi: .2,
		pas: .68,
		espaceMin: .5,
		profondeur: 1.1,
		reaction: [.1, .7],
		allure: [.75, 1.25],
		retard: 16,
		avance: 7
	},
	/** Camion en travers : son centre, côté fermé (couloirs). */
	placeCamion: .8,
	longueurFourche: 24,
	pasChicane: 24,
	/** Une nouvelle mécanique est montrée seule sur cette distance (m). */
	presentation: 30,
	/** Parcours en cinq étapes (parcours.ts) : même suite d'obstacles à chaque course. `forceEtapes` multiplie la difficulté
	* de toutes les étapes, `cranParTour` s'y ajoute à chaque tour de la dernière. */
	parcours: true,
	/** L'étape est annoncée cette distance (m) avant son premier obstacle. */
	annonceEtape: 40,
	forceEtapes: 1,
	cranParTour: .12,
	/** Temps laissé entre deux rangées (s), du facile au difficile, et plancher en mètres. */
	respirationFacile: 1.7,
	respirationDifficile: 1.2,
	ecartMinLibre: 15,
	/** Tracé : le départ est droit, puis la rue tourne (deux ondes) et ondule. Amplitudes et périodes en mètres. */
	debutVirages: 30,
	pleinVirages: 150,
	amplitudeVirage: 14,
	periodeVirage: 260,
	amplitudeZigzag: 2.6,
	periodeZigzag: 130,
	amplitudeBosse: 1.8,
	periodeBosse: 165,
	/** Recherche de chemin : grille en travers (couloirs), tranche en long (m), part de la vitesse en travers
	* utilisée (marge de sécurité), coût d'un obstacle à franchir et anticipation (s) du point visé. */
	pasGrille: .1,
	pasChemin: 1,
	partChemin: .7,
	coutFranchir: 1.5,
	/** Grimper coûte plus cher que contourner : le chemin n'y passe que s'il n'y a rien d'autre. */
	coutGrimper: 6,
	regardChemin: .3
};
/**
* Effet de chaque météo sur la course (§23.16), en facteurs des règles ci-dessus (1 = inchangé) : allure du héros,
* vitesse en travers, adhérence (accélération en travers), durée de la glissade, durée de la poursuite après un choc,
* vitesse des agents, distance où ils voient le héros, points des tracts et des frôlements. `derapage` : part des
* agents qui tombent tout seuls. Le beau temps est la référence.
*/
var BEAU_TEMPS = {
	allure: 1,
	travers: 1,
	adherence: 1,
	glissade: 1,
	poursuite: 1,
	vitesseAgents: 1,
	vueAgents: 1,
	tracts: 1,
	frolements: 1,
	derapage: 0
};
({ ...BEAU_TEMPS }), { ...BEAU_TEMPS }, { ...BEAU_TEMPS }, { ...BEAU_TEMPS };
var NIVEAUX_COURSE = {
	facile: {
		forceEtapes: .7,
		vitesseDepart: 9,
		vitesseMax: 18,
		distanceVitesseMax: 3e3,
		distanceDifficulteMax: 3600,
		difficulteMaxVague: .8,
		respirationFacile: 2.3,
		respirationDifficile: 1.8,
		ecartFacile: 32,
		ecartDifficile: 17,
		vitesseAgent: 3.4,
		viseeAgent: .25,
		fenetreTrebuche: 5,
		premierSablier: 120,
		ecartSablier: 350,
		chanceBonus: .24
	},
	normal: {},
	difficile: {
		forceEtapes: 1.25,
		vitesseDepart: 12.5,
		vitesseMax: 27,
		distanceVitesseMax: 1500,
		distanceDifficulteMax: 700,
		respirationFacile: 1.25,
		respirationDifficile: .95,
		ecartFacile: 20,
		vitesseAgent: 5.2,
		viseeAgent: .6,
		fenetreTrebuche: 10,
		ecartSablier: 700,
		chanceBonus: .12
	}
};
/** Les règles d'une course à ce niveau (REGLES_COURSE est relu à chaque course : les options de test s'y appliquent). */
var reglesNiveau = (n) => ({
	...REGLES_COURSE,
	...NIVEAUX_COURSE[n]
});
/** Tableau des scores de la course (demande de Guigz, 22 décembre). */
var REGLES_SCORES = {
	/** Nombre de lignes gardées. */
	taille: 5,
	/** Longueur maximale d'un nom. */
	longueurNom: 14
};
/**
* Classement commun à tous les joueurs (demande de Guigz, 22 décembre, §23.17). Le serveur (src/serveur) refuse les scores
* impossibles ; il ne rejoue pas la course, donc un tricheur appliqué peut encore passer.
*/
var REGLES_CLASSEMENT = {
	/** À augmenter quand les règles de la course changent assez pour que les scores ne se comparent plus : tableau neuf. */
	saison: 2,
	/** Lignes montrées. */
	taille: 5,
	/** Lignes gardées par le serveur, par saison et par niveau. */
	gardees: 100,
	/** Points au-delà des mètres : au plus `bonusDepart` + `bonusParMetre` × mètres. Le pilote expert ne dépasse pas 290 au
	* départ, puis 1,07 par mètre (heure dorée, difficile). */
	bonusDepart: 500,
	bonusParMetre: 1.8,
	/** Part du temps le plus court possible pour ces mètres, exigée entre le départ et l'arrivée. */
	margeTemps: .9,
	/** Une course se publie dans les deux heures qui suivent son départ (s). */
	dureeJeton: 7200,
	/** Demandes acceptées par minute et par adresse. */
	demandesParMinute: 30
};
/** Comptes des joueurs (demande de Guigz, 23 décembre, §23.19) : durée de connexion et limites. */
var REGLES_COMPTE = {
	/** On reste connecté tant qu'on joue au moins une fois dans ce délai (jours). */
	joursSession: 180,
	/** Taille maximale d'une sauvegarde reçue (caractères). */
	tailleSauvegarde: 2e4,
	/** Lettres et chiffres d'un pseudo, au moins ; au plus, la longueur d'un nom du tableau des scores. */
	pseudoMin: 3
};
/** Modèles 3D sous licence, servis par le serveur du classement (conception §23.35). */
var REGLES_MODELES = {
	/** Taille d'une ligne de la base (octets) ; la limite de Cloudflare est de quelques mégaoctets. */
	morceau: 1e6,
	/** Taille maximale d'un fichier envoyé (octets). */
	tailleMax: 2e7,
	/** Demandes par minute et par adresse. */
	demandesParMinute: 60
};
/** Mesure anonyme des parties, bugs et idées des joueurs (demande de Guigz, 23 décembre, §23.27). */
var REGLES_MESURES = {
	/** Durée de conservation des mesures et des idées, et du repère gardé sur l'appareil (jours) : 13 mois. */
	conserver: 395,
	/** Un bug qui ne revient plus est oublié après ce délai (jours). */
	oublierErreur: 90,
	/** Écritures par jour au plus, sur les 100 000 gratuites que se partagent le classement, les comptes et les mesures. */
	ecrituresParJour: 4e4,
	/** Lignes relues au plus pour un tableau de bord (les plus récentes), sur 5 millions de lectures gratuites par jour. */
	lignesLues: 2e4,
	/** Taille maximale d'un envoi (caractères). */
	tailleEnvoi: 12e3,
	/** Envois par minute et par adresse. */
	demandesParMinute: 40,
	/** Bugs différents gardés, et envoyés au plus par visite. */
	erreursGardees: 300,
	erreursParVisite: 5,
	/** Idées : longueur, nombre par jour et par appareil, nombre par jour en tout. */
	longueurIdee: 500,
	ideesParAppareil: 5,
	ideesParJour: 200,
	/** « Trop facile ? » est demandé à la fin de ces courses-là seulement (numéro de course du joueur). */
	avisApres: [
		3,
		8,
		20,
		50
	],
	/** Tranche de distance du tableau de bord (m), et nombre de tranches. */
	tranche: 250,
	tranches: 12,
	/** Constats du tableau de bord : nombre minimal de cas avant d'en tirer quoi que ce soit, puis seuils (à ajuster). */
	minimum: 20,
	courseCourte: 200,
	partCourtesHaute: .4,
	partCauseHaute: .35,
	partAvisHaute: .4,
	partPerduesChargement: .2,
	ipsBasse: 30,
	partLentesHaute: .2,
	retourBas: .15
};
// src/engine/course/scores.ts
/** Nom tel qu'il est gardé : sans caractères de contrôle ni espaces en trop, et court. */
function nettoyerNom(nom) {
	return [...nom.replace(/[\p{Cc}\p{Cf}]/gu, "").replace(/\s+/g, " ").trim()].slice(0, REGLES_SCORES.longueurNom).join("").trim();
}
// src/engine/compte/pseudo.ts
/** Ce qui rend deux pseudos identiques : « Zoé 1 », « zoe1 » et « ZOE-1 » sont le même. */
var clePseudo = (pseudo) => pseudo.normalize("NFKD").toLowerCase().replace(/[^a-z0-9]/g, "");
/** Lettres latines, chiffres et quelques signes : une lettre d'un autre alphabet pourrait imiter le pseudo d'un autre. */
function refusPseudo(pseudo) {
	if (!/^[\p{Script=Latin}0-9 ._'’-]*$/u.test(pseudo)) return "signes";
	return clePseudo(pseudo).length < REGLES_COMPTE.pseudoMin ? "court" : null;
}
// src/serveur/google.ts
var CLES = "https://www.googleapis.com/oauth2/v3/certs";
var EMETTEURS = ["accounts.google.com", "https://accounts.google.com"];
var gardees = {
	cles: [],
	jusqua: 0
};
async function clesGoogle() {
	if (Date.now() < gardees.jusqua) return gardees.cles;
	const r = await fetch(CLES);
	if (!r.ok) throw new Error("clés Google injoignables");
	const duree = Number(/max-age=(\d+)/.exec(r.headers.get("Cache-Control") ?? "")?.[1] ?? 300);
	gardees = {
		cles: (await r.json()).keys,
		jusqua: Date.now() + duree * 1e3
	};
	return gardees.cles;
}
var octets = (t) => Uint8Array.from(atob(t.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
var lire = (t) => JSON.parse(new TextDecoder().decode(octets(t)));
/**
* `clients` : numéros d'application acceptés. Renvoie le numéro Google de la personne, qui ne change jamais, ou null
* pour un jeton refusé ; échoue si Google est injoignable.
*/
async function verifierGoogle(jeton, clients) {
	const morceaux = jeton.split(".");
	if (morceaux.length !== 3) return null;
	let entete;
	let contenu;
	let signature;
	try {
		[entete, contenu, signature] = [
			lire(morceaux[0]),
			lire(morceaux[1]),
			octets(morceaux[2])
		];
	} catch {
		return null;
	}
	if (entete.alg !== "RS256") return null;
	const publique = (await clesGoogle()).find((c) => c.kid === entete.kid);
	if (!publique) return null;
	const algo = {
		name: "RSASSA-PKCS1-v1_5",
		hash: "SHA-256"
	};
	const cle = await crypto.subtle.importKey("jwk", {
		kty: publique.kty,
		n: publique.n,
		e: publique.e
	}, algo, false, ["verify"]);
	if (!await crypto.subtle.verify(algo.name, cle, signature, new TextEncoder().encode(`${morceaux[0]}.${morceaux[1]}`))) return null;
	const { aud, iss, exp, sub } = contenu;
	if (typeof aud !== "string" || !clients.includes(aud) || !EMETTEURS.includes(String(iss))) return null;
	if (typeof exp !== "number" || exp * 1e3 <= Date.now() || typeof sub !== "string" || !sub) return null;
	return sub;
}
// src/serveur/noms.ts
/** Refusés partout dans le nom, même collés à d'autres lettres. */
var RACINES = [
	"connard",
	"conard",
	"connasse",
	"conasse",
	"salope",
	"salaud",
	"salopard",
	"encule",
	"enculer",
	"putain",
	"niquer",
	"niketa",
	"niqueta",
	"batard",
	"pouffiasse",
	"petasse",
	"trouduc",
	"filsdepute",
	"fdp",
	"branleur",
	"couille",
	"chatte",
	"suceur",
	"suceuse",
	"merde",
	"fuck",
	"bitch",
	"asshole",
	"cunt",
	"nigger",
	"nigga",
	"negro",
	"negre",
	"bougnoul",
	"bicot",
	"youpin",
	"chinetoque",
	"tarlouze",
	"tapette",
	"faggot",
	"pedophile",
	"gouine",
	"hitler",
	"heilh",
	"siegheil",
	"nazi",
	"daesh",
	"violeur",
	"mongolien",
	"porno",
	"penis",
	"whore"
];
/** Refusés seulement en mot entier : ils se cachent dans des noms ordinaires (Constance, Hercule, Pierre-Pdt…). */
var MOTS = [
	"con",
	"conne",
	"cons",
	"cul",
	"bite",
	"bites",
	"pute",
	"putes",
	"pd",
	"pede",
	"pedes",
	"nique",
	"ntm",
	"tg",
	"viol",
	"ss",
	"kkk",
	"sexe",
	"slut",
	"dick",
	"cock",
	"fag",
	"rape",
	"zob",
	"chier",
	"raton",
	"gogol"
];
var CHIFFRES = {
	"0": "o",
	"1": "i",
	"3": "e",
	"4": "a",
	"5": "s",
	"7": "t",
	"8": "b",
	"@": "a",
	$: "s",
	"!": "i",
	"€": "e"
};
var simplifier = (nom) => nom.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase().replace(/[0134578@$!€]/g, (c) => CHIFFRES[c]);
var sansDoubles = (t) => t.replace(/(.)\1+/g, "$1");
var RACINES_COURTES = RACINES.map(sansDoubles);
function nomAcceptable(nom) {
	const simple = simplifier(nom);
	const colle = simple.replace(/[^a-z]/g, "");
	if (RACINES.some((r) => colle.includes(r)) || RACINES_COURTES.some((r) => sansDoubles(colle).includes(r))) return false;
	const mots = simple.split(/[^a-z]+/).filter(Boolean);
	const isolees = mots.every((m) => m.length === 1) ? [mots.join("")] : [];
	return ![...mots, ...isolees].some((m) => MOTS.includes(m) || MOTS.includes(m.replace(/(.)\1{2,}/g, "$1")));
}
// src/serveur/comptes.ts
var ok$1 = (corps) => ({
	corps,
	status: 200
});
var refuser$1 = (refus, status) => ({
	corps: { refus },
	status
});
var JOUR = 864e5;
var UUID$1 = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
var auHasard = () => [...crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(32))].map((x) => x.toString(16).padStart(2, "0")).join("");
var Comptes = class {
	sql;
	env;
	signer;
	constructor(sql, env, signer) {
		this.sql = sql;
		this.env = env;
		this.signer = signer;
		for (const table of [
			"compte (id TEXT PRIMARY KEY, joueur TEXT NOT NULL, cree INTEGER NOT NULL, vu INTEGER NOT NULL, version INTEGER NOT NULL, envoi TEXT NOT NULL, sauvegarde TEXT NOT NULL)",
			"identite (sorte TEXT NOT NULL, cle TEXT NOT NULL, compte TEXT NOT NULL, PRIMARY KEY (sorte, cle))",
			"pseudo (cle TEXT PRIMARY KEY, compte TEXT NOT NULL UNIQUE, nom TEXT NOT NULL)",
			"session (cle TEXT PRIMARY KEY, compte TEXT NOT NULL, expire INTEGER NOT NULL)"
		]) this.sql.exec(`CREATE TABLE IF NOT EXISTS ${table}`);
		this.sql.exec("CREATE INDEX IF NOT EXISTS identite_compte ON identite (compte)");
		this.sql.exec("CREATE INDEX IF NOT EXISTS session_compte ON session (compte)");
	}
	modes() {
		return ok$1({ google: this.clients()[0] ?? null });
	}
	async traiter(action, recu) {
		if (action === "google") return this.parGoogle(recu);
		if (![
			"lire",
			"sauver",
			"pseudo",
			"quitter",
			"supprimer"
		].includes(action)) return refuser$1("inconnu", 404);
		const cle = await this.signer(`session:${String(recu.session ?? "")}`);
		const compte = this.sql.exec("SELECT c.*, s.expire FROM session s JOIN compte c ON c.id = s.compte WHERE s.cle = ? AND s.expire > ?", cle, Date.now()).toArray()[0];
		if (!compte) return refuser$1("session", 401);
		const id = String(compte.id);
		if (action === "quitter") {
			this.sql.exec("DELETE FROM session WHERE cle = ?", cle);
			return ok$1({ fait: true });
		}
		if (action === "supprimer") {
			this.sql.exec("DELETE FROM score WHERE joueur = ?", compte.joueur);
			this.sql.exec("DELETE FROM session WHERE compte = ?", id);
			this.sql.exec("DELETE FROM identite WHERE compte = ?", id);
			this.sql.exec("DELETE FROM pseudo WHERE compte = ?", id);
			this.sql.exec("DELETE FROM compte WHERE id = ?", id);
			return ok$1({ fait: true });
		}
		if (action === "pseudo") return this.choisirPseudo(id, String(compte.joueur), recu.pseudo);
		if (action === "lire") {
			const expire = Date.now() + REGLES_COMPTE.joursSession * JOUR;
			if (expire - Number(compte.expire) > JOUR) {
				this.sql.exec("UPDATE session SET expire = ? WHERE cle = ?", expire, cle);
				this.sql.exec("UPDATE compte SET vu = ? WHERE id = ?", Date.now(), id);
			}
			return ok$1({
				version: compte.version,
				envoi: compte.envoi,
				sauvegarde: compte.sauvegarde ? JSON.parse(String(compte.sauvegarde)) : null,
				pseudo: this.pseudoDe(id)
			});
		}
		if (recu.version !== compte.version) return refuser$1("version", 409);
		if (typeof recu.envoi !== "string" || !UUID$1.test(recu.envoi) || !recu.sauvegarde || typeof recu.sauvegarde !== "object") return refuser$1("illisible", 400);
		const articles = (s) => Number(s.articles) || 0;
		if (compte.sauvegarde && articles(recu.sauvegarde) < articles(JSON.parse(String(compte.sauvegarde)))) return refuser$1("ancien", 409);
		const version = Number(compte.version) + 1;
		this.sql.exec("UPDATE compte SET sauvegarde = ?, version = ?, envoi = ?, vu = ? WHERE id = ?", JSON.stringify(recu.sauvegarde), version, recu.envoi, Date.now(), id);
		return ok$1({ version });
	}
	/** Pseudo réservé au joueur de ce numéro de classement, ou vide. */
	pseudoDuJoueur(joueur) {
		return String(this.sql.exec("SELECT p.nom FROM pseudo p JOIN compte c ON c.id = p.compte WHERE c.joueur = ?", joueur).toArray()[0]?.nom ?? "");
	}
	/** Ce nom est-il le pseudo d'un compte ? */
	pseudoPris(nom) {
		return this.sql.exec("SELECT 1 AS pris FROM pseudo WHERE cle = ?", clePseudo(nom)).toArray().length > 0;
	}
	pseudoDe(compte) {
		return String(this.sql.exec("SELECT nom FROM pseudo WHERE compte = ?", compte).toArray()[0]?.nom ?? "");
	}
	/** Réserve le pseudo, et libère l'ancien. Aucune attente ici : deux joueurs ne peuvent pas obtenir le même. */
	choisirPseudo(compte, joueur, voulu) {
		const nom = nettoyerNom(typeof voulu === "string" ? voulu : "");
		const refus = refusPseudo(nom);
		if (refus) return refuser$1(refus, 422);
		if (!nomAcceptable(nom)) return refuser$1("nom", 422);
		const cle = clePseudo(nom);
		if (this.sql.exec("SELECT 1 AS pris FROM pseudo WHERE cle = ? AND compte <> ?", cle, compte).toArray().length) return refuser$1("pris", 409);
		this.sql.exec("INSERT INTO pseudo VALUES (?, ?, ?) ON CONFLICT (compte) DO UPDATE SET cle = excluded.cle, nom = excluded.nom", cle, compte, nom);
		this.sql.exec("UPDATE score SET nom = ? WHERE joueur = ?", nom, joueur);
		return ok$1({ pseudo: nom });
	}
	clients() {
		return (this.env.GOOGLE_CLIENTS ?? "").split(",").map((c) => c.trim()).filter(Boolean);
	}
	async parGoogle({ jeton, joueur }) {
		if (!this.clients().length) return refuser$1("indisponible", 503);
		if (typeof jeton !== "string") return refuser$1("illisible", 400);
		let google;
		try {
			google = await verifierGoogle(jeton, this.clients());
		} catch {
			return refuser$1("google", 502);
		}
		if (!google) return refuser$1("google", 403);
		return this.connecter("google", await this.signer(`google:${google}`), joueur);
	}
	/** Retrouve le compte de cette identité, ou le crée, puis ouvre une session. */
	async connecter(sorte, identite, joueur) {
		const session = auHasard();
		const cle = await this.signer(`session:${session}`);
		const maintenant = Date.now();
		let compte = String(this.sql.exec("SELECT compte FROM identite WHERE sorte = ? AND cle = ?", sorte, identite).toArray()[0]?.compte ?? "");
		const nouveau = !compte;
		if (nouveau) {
			compte = crypto.randomUUID();
			const libre = typeof joueur === "string" && UUID$1.test(joueur) && !this.sql.exec("SELECT 1 AS pris FROM compte WHERE joueur = ?", joueur).toArray().length;
			this.sql.exec("INSERT INTO compte VALUES (?, ?, ?, ?, 0, '', '')", compte, libre ? joueur : crypto.randomUUID(), maintenant, maintenant);
			this.sql.exec("INSERT INTO identite VALUES (?, ?, ?)", sorte, identite, compte);
		}
		this.sql.exec("DELETE FROM session WHERE expire < ?", maintenant);
		this.sql.exec("INSERT INTO session VALUES (?, ?, ?)", cle, compte, maintenant + REGLES_COMPTE.joursSession * JOUR);
		return ok$1({
			session,
			compte,
			joueur: this.sql.exec("SELECT joueur FROM compte WHERE id = ?", compte).toArray()[0].joueur,
			pseudo: this.pseudoDe(compte),
			nouveau
		});
	}
};
var deroule = [
	{
		nom: "L’échauffement",
		force: .08,
		suite: {
			decouvrir: [
				"barriere",
				"camion",
				"piano",
				"plots"
			],
			repeter: [
				"barriere",
				"camion",
				"piano"
			],
			combiner: [
				"barriere",
				"plots",
				"camion"
			],
			souffler: ["barriere"]
		}
	},
	{
		nom: "Les agents",
		force: .25,
		suite: {
			decouvrir: [
				"agent",
				"camion",
				"barriere"
			],
			repeter: [
				"patrouille",
				"plots",
				"agent"
			],
			combiner: [
				"fourche",
				"remorque",
				"camion",
				"patrouille"
			],
			souffler: ["barriere"]
		}
	},
	{
		nom: "Les fourgons",
		force: .41,
		suite: {
			decouvrir: [
				"barrage",
				"barriere",
				"chicane"
			],
			repeter: [
				"plots",
				"cache",
				"remorque",
				"agent"
			],
			combiner: [
				"camion",
				"patrouille",
				"fourche",
				"barrage"
			],
			souffler: ["piano"]
		}
	},
	{
		nom: "Les passages serrés",
		force: .6,
		suite: {
			decouvrir: [
				"etau",
				"camion",
				"plots"
			],
			repeter: [
				"patrouille",
				"chicane",
				"barriere",
				"agent"
			],
			combiner: [
				"cache",
				"etau",
				"fourche",
				"barrage",
				"patrouille"
			],
			souffler: ["remorque", "barriere"]
		}
	},
	{
		nom: "Le grand cortège",
		force: .81,
		suite: {
			decouvrir: [
				"agent",
				"chicane",
				"plots"
			],
			repeter: [
				"patrouille",
				"piano",
				"cache",
				"etau"
			],
			combiner: [
				"fourche",
				"agent",
				"barrage",
				"remorque",
				"patrouille",
				"etau"
			],
			souffler: ["barriere", "plots"]
		}
	}
].map((e, n) => Object.keys(e.suite).flatMap((phase) => e.suite[phase].map((motif) => ({
	motif,
	phase,
	n
}))));
deroule.flat();
deroule[deroule.length - 1];
// src/engine/course/meteo.ts
var FICHES_METEO = {
	matin: {
		icone: "🌤️",
		titre: "Beau temps",
		resume: "Rue sèche : la course de référence",
		atout: "Rien ne glisse, on voit loin",
		tracas: "Les agents aussi sont en forme"
	},
	couchant: {
		icone: "🌇",
		titre: "Heure dorée",
		resume: "Tracts doublés, mais on te voit de loin",
		atout: "Chaque tract vaut double",
		tracas: "Ton ombre te trahit : les agents te voient de plus loin"
	},
	pluie: {
		icone: "🌧️",
		titre: "Ça glisse !",
		resume: "Ça glisse, pour toi comme pour les agents",
		atout: "Longues glissades, et des agents dérapent tout seuls",
		tracas: "Tu dérapes en changeant de côté"
	},
	neige: {
		icone: "❄️",
		titre: "Pas feutrés",
		resume: "Tout le monde ralentit, surtout les agents",
		atout: "Les agents s’enfoncent et le chef abandonne vite",
		tracas: "Tu avances et tu te décales moins vite"
	},
	brume: {
		icone: "🌫️",
		titre: "Ni vu ni connu",
		resume: "On te voit tard, mais tu vois tard aussi",
		atout: "Les agents te repèrent tard, frôler rapporte plus",
		tracas: "Les repères n’apparaissent qu’au dernier moment"
	}
};
// src/engine/course/course.ts
/** Vitesse de base (m/s) à une distance donnée. */
var vitesseA = (r, z) => r.vitesseDepart + (r.vitesseMax - r.vitesseDepart) * Math.min(1, z / r.distanceVitesseMax);
// src/serveur/controle.ts
var estNiveau = (n) => typeof n === "string" && Object.hasOwn(NIVEAUX_COURSE, n);
var estMeteo = (m) => typeof m === "string" && Object.hasOwn(FICHES_METEO, m);
var entier = (n) => typeof n === "number" && Number.isSafeInteger(n) && n >= 0;
/** Temps (s) le plus court pour parcourir ces mètres : tout droit, sans jamais trébucher. */
function dureeMin(niveau, metres) {
	const r = reglesNiveau(niveau);
	let t = 0;
	const montee = Math.min(metres, r.distanceVitesseMax);
	const PAS = 10;
	for (let z = 0; z < montee; z += PAS) t += Math.min(PAS, montee - z) / vitesseA(r, z + PAS);
	return t + (metres - montee) / r.vitesseMax;
}
/** Relit une course reçue ; null si elle est mal formée ou impossible. `ecoule` : secondes depuis son départ. */
function verifierCourse(niveau, recu, ecoule) {
	const { score, metres, meteo } = recu;
	const c = REGLES_CLASSEMENT;
	if (!entier(score) || !entier(metres) || !estMeteo(meteo) || score <= 0) return null;
	if (score > metres + c.bonusDepart + c.bonusParMetre * metres) return null;
	if (ecoule > c.dureeJeton || ecoule < dureeMin(niveau, metres) * c.margeTemps) return null;
	return {
		score,
		metres,
		meteo
	};
}
// src/engine/mesures/mesures.ts
var UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
var CLE = /^[a-z0-9:-]{1,48}$/;
var VERSION = /^[\w.-]{1,40}$/;
var FINS = [
	"arrestation",
	"accueil",
	"fermeture"
];
var APPAREILS = [
	"iphone",
	"ipad",
	"android",
	"ordinateur"
];
var objet = (v) => v && typeof v === "object" && !Array.isArray(v) ? v : null;
var nombre = (v, max, min = 0) => typeof v === "number" && Number.isFinite(v) ? Math.round(Math.min(max, Math.max(min, v))) : min;
var cle = (v) => typeof v === "string" && CLE.test(v) ? v : "";
var version = (v) => typeof v === "string" && VERSION.test(v) ? v : "inconnue";
var appareil = (v) => APPAREILS.find((a) => a === v) ?? "ordinateur";
/** Texte écrit ailleurs : borné, sans caractères de commande (les retours à la ligne restent). */
var texte = (v, max) => typeof v === "string" ? v.replace(/[\u0000-\u0009\u000b-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, " ").trim().slice(0, max) : "";
function comptes(v, max = 20) {
	const r = {};
	for (const [c, n] of Object.entries(objet(v) ?? {}).slice(0, max)) if (cle(c) && nombre(n, 9999) > 0) r[c] = nombre(n, 9999);
	return r;
}
function relireCourse(v) {
	const o = objet(v);
	if (!o || typeof o.id !== "string" || !UUID.test(o.id)) return null;
	if (typeof o.niveau !== "string" || !Object.hasOwn(NIVEAUX_COURSE, o.niveau)) return null;
	const fin = FINS.find((f) => f === o.fin);
	if (!fin) return null;
	return {
		id: o.id,
		version: version(o.version),
		appareil: appareil(o.appareil),
		numero: nombre(o.numero, 1e6, 1),
		niveau: o.niveau,
		ville: cle(o.ville),
		meteo: cle(o.meteo),
		personnage: cle(o.personnage),
		metres: nombre(o.metres, 1e6),
		score: nombre(o.score, 1e7),
		secondes: nombre(o.secondes, 1e5),
		confettis: nombre(o.confettis, 1e6),
		etape: nombre(o.etape, 99),
		fin,
		cause: fin === "arrestation" ? cle(o.cause) : "",
		chocs: comptes(o.chocs),
		gestes: comptes(o.gestes),
		ips: nombre(o.ips, 240),
		avis: o.avis === -1 || o.avis === 0 || o.avis === 1 ? o.avis : null
	};
}
function relireVisite(v) {
	const o = objet(v);
	if (!o || typeof o.id !== "string" || !UUID.test(o.id)) return null;
	return {
		id: o.id,
		version: version(o.version),
		appareil: appareil(o.appareil),
		premiereDuJour: o.premiereDuJour === true,
		depuis: nombre(o.depuis, 400, -1),
		atteint: nombre(o.atteint, 3),
		courses: nombre(o.courses, 999),
		secondes: nombre(o.secondes, 86400),
		chargementMs: nombre(o.chargementMs, 6e5)
	};
}
var liste = (v, max) => Array.isArray(v) ? v.slice(0, max) : [];
function relireEnvoi(v) {
	const o = objet(v) ?? {};
	return {
		visite: relireVisite(o.visite),
		courses: liste(o.courses, 10).map(relireCourse).filter((c) => c !== null),
		erreurs: liste(o.erreurs, REGLES_MESURES.erreursParVisite).map((e) => ({
			message: texte(objet(e)?.message, 300),
			pile: texte(objet(e)?.pile, 1200),
			ecran: cle(objet(e)?.ecran)
		})).filter((e) => e.message),
		faits: comptes(o.faits, 40)
	};
}
function relireIdee(v) {
	const o = objet(v);
	if (!o || typeof o.id !== "string" || !UUID.test(o.id)) return null;
	const t = texte(o.texte, REGLES_MESURES.longueurIdee);
	if (t.length < 3) return null;
	return {
		id: o.id,
		sorte: o.sorte === "bug" ? "bug" : "idee",
		texte: t,
		version: version(o.version),
		appareil: appareil(o.appareil)
	};
}
/** Valeur sous laquelle se trouve la part `p` des nombres ; 0 s'il n'y en a pas. */
function centile(nombres, p) {
	if (!nombres.length) return 0;
	const t = [...nombres].sort((a, b) => a - b);
	const i = (t.length - 1) * p;
	const bas = Math.floor(i);
	return Math.round(t[bas] + (t[Math.ceil(i)] - t[bas]) * (i - bas));
}
var mediane = (n) => centile(n, .5);
var part = (n, total) => total ? n / total : 0;
function jourPlus(jour, n) {
	const d = /* @__PURE__ */ new Date(`${jour}T12:00:00Z`);
	d.setUTCDate(d.getUTCDate() + n);
	return d.toISOString().slice(0, 10);
}
function grouper(courses, de) {
	const g = /* @__PURE__ */ new Map();
	for (const c of courses) {
		const l = g.get(de(c));
		if (l) l.push(c);
		else g.set(de(c), [c]);
	}
	return [...g].map(([k, l]) => resumerGroupe(k, l)).sort((a, b) => b.courses - a.courses);
}
function resumerGroupe(k, l) {
	const scores = l.map((c) => c.score);
	return {
		cle: k,
		courses: l.length,
		metres: mediane(l.map((c) => c.metres)),
		score: mediane(scores),
		scoreQuart: centile(scores, .75),
		scoreDixieme: centile(scores, .9),
		courtes: part(l.filter(courte).length, l.length),
		ips: mediane(l.filter((c) => c.ips > 0).map((c) => c.ips))
	};
}
var courte = (c) => c.fin === "arrestation" && c.metres < REGLES_MESURES.courseCourte;
var tranchesExperience = [
	{
		cle: "1",
		max: 1
	},
	{
		cle: "2-3",
		max: 3
	},
	{
		cle: "4-10",
		max: 10
	},
	{
		cle: "11+",
		max: 1e400
	}
];
/** `aujourdhui` et `nbJours` donnent la période ; les lignes hors période sont ignorées. */
function resumer(toutesCourses, toutesVisites, faits, aujourdhui, nbJours) {
	const premier = jourPlus(aujourdhui, 1 - nbJours);
	const dedans = (l) => l.jour >= premier && l.jour <= aujourdhui;
	const courses = toutesCourses.filter(dedans);
	const visites = toutesVisites.filter(dedans);
	const jours = Array.from({ length: nbJours }, (_, i) => ({
		jour: jourPlus(premier, i),
		joueurs: 0,
		nouveaux: 0,
		courses: 0
	}));
	const parJour = new Map(jours.map((j) => [j.jour, j]));
	for (const c of courses) parJour.get(c.jour).courses++;
	for (const v of visites) {
		if (!v.premiereDuJour) continue;
		parJour.get(v.jour).joueurs++;
		if (v.depuis === 0) parJour.get(v.jour).nouveaux++;
	}
	/** Nouveaux joueurs dont le jour de retour est déjà passé en entier, et ceux qui sont revenus ce jour-là. */
	const retour = (n) => {
		let attendus = 0;
		let revenus = 0;
		for (const j of jours) if (jourPlus(j.jour, n) < aujourdhui) attendus += j.nouveaux;
		for (const v of visites) if (v.premiereDuJour && v.depuis === n && v.jour < aujourdhui && jourPlus(v.jour, -n) >= premier) revenus++;
		return attendus ? Math.min(1, revenus / attendus) : null;
	};
	const debutants = visites.filter((v) => v.depuis === 0 && v.premiereDuJour);
	const arrestations = courses.filter((c) => c.fin === "arrestation");
	const distances = new Array(REGLES_MESURES.tranches).fill(0);
	for (const c of arrestations) distances[Math.min(distances.length - 1, Math.floor(c.metres / REGLES_MESURES.tranche))]++;
	const fins = {
		arrestation: 0,
		accueil: 0,
		fermeture: 0
	};
	const causes = {};
	const chocs = {};
	const gestes = {};
	const avis = Object.fromEntries(Object.keys(NIVEAUX_COURSE).map((n) => [n, [
		0,
		0,
		0
	]]));
	for (const c of courses) {
		fins[c.fin]++;
		if (c.cause) causes[c.cause] = (causes[c.cause] ?? 0) + 1;
		for (const [k, n] of Object.entries(c.chocs)) chocs[k] = (chocs[k] ?? 0) + n;
		for (const k of Object.keys(c.gestes)) gestes[k] = (gestes[k] ?? 0) + 1;
		if (c.avis !== null) avis[c.niveau][c.avis + 1]++;
	}
	const actifs = visites.filter((v) => v.courses > 0);
	const joursVecus = jours.filter((j) => j.joueurs > 0).length;
	const r = {
		jours,
		courses: courses.length,
		nouveaux: jours.reduce((s, j) => s + j.nouveaux, 0),
		joueursParJour: joursVecus ? jours.reduce((s, j) => s + j.joueurs, 0) / joursVecus : 0,
		coursesParVisite: actifs.length ? actifs.reduce((s, v) => s + v.courses, 0) / actifs.length : 0,
		metres: mediane(courses.map((c) => c.metres)),
		secondes: mediane(courses.map((c) => c.secondes)),
		chargementMs: mediane(visites.filter((v) => v.chargementMs > 0).map((v) => v.chargementMs)),
		retour1: retour(1),
		retour7: retour(7),
		entonnoir: [
			debutants.length,
			...[
				1,
				2,
				3
			].map((n) => debutants.filter((v) => v.atteint >= n).length),
			debutants.filter((v) => v.courses >= 2).length
		],
		distances,
		fins,
		causes,
		chocs,
		gestes,
		avis,
		experience: tranchesExperience.map((t, i) => resumerGroupe(t.cle, courses.filter((c) => c.numero <= t.max && c.numero > (tranchesExperience[i - 1]?.max ?? 0)))),
		niveaux: grouper(courses, (c) => c.niveau),
		villes: grouper(courses, (c) => c.ville),
		meteos: grouper(courses, (c) => c.meteo),
		personnages: grouper(courses, (c) => c.personnage),
		appareils: grouper(courses, (c) => c.appareil),
		versions: grouper(courses, (c) => c.version).sort((a, b) => b.cle.localeCompare(a.cle)).slice(0, 6),
		faits
	};
	return {
		...r,
		constats: constater(r, courses)
	};
}
/** Ce que les chiffres disent, en clair. Rien n'est affirmé avant `minimum` cas. */
function constater(r, courses) {
	const g = REGLES_MESURES;
	const c = [];
	const pc = (x) => `${Math.round(x * 100)}\u00a0%`;
	if (r.courses < g.minimum) return [{
		ton: "info",
		texte: `Encore trop peu de courses pour conclure (${r.courses} sur ${g.minimum}).`
	}];
	const premieres = r.experience[0];
	if (premieres.courses >= g.minimum) {
		if (premieres.courtes > g.partCourtesHaute) c.push({
			ton: "attention",
			texte: `Trop dur au début : ${pc(premieres.courtes)} des premières courses s’arrêtent avant ${g.courseCourte} m.`
		});
		else c.push({
			ton: "bien",
			texte: `Le début se passe bien : une première course va jusqu’à ${premieres.metres} m en général.`
		});
	}
	for (const [niveau, [facile, bien, dur]] of Object.entries(r.avis)) {
		const n = facile + bien + dur;
		if (n < g.minimum) continue;
		if (part(dur, n) > g.partAvisHaute) c.push({
			ton: "attention",
			texte: `${pc(part(dur, n))} des joueurs trouvent « ${niveau} » trop dur.`
		});
		if (part(facile, n) > g.partAvisHaute) c.push({
			ton: "attention",
			texte: `${pc(part(facile, n))} des joueurs trouvent « ${niveau} » trop facile.`
		});
	}
	const [pire] = Object.entries(r.causes).sort((a, b) => b[1] - a[1]);
	if (pire && r.fins.arrestation >= g.minimum && pire[1] / r.fins.arrestation > g.partCauseHaute) c.push({
		ton: "attention",
		texte: `Une seule cause domine : « ${nomCause(pire[0])} » finit ${pc(pire[1] / r.fins.arrestation)} des courses.`
	});
	const [, demandes, courus] = r.entonnoir;
	if (demandes >= g.minimum && 1 - courus / demandes > g.partPerduesChargement) c.push({
		ton: "attention",
		texte: `${pc(1 - courus / demandes)} des nouveaux partent pendant le chargement.`
	});
	const mesurees = courses.filter((x) => x.ips > 0);
	const lentes = mesurees.filter((x) => x.ips < g.ipsBasse).length;
	if (mesurees.length >= g.minimum && lentes / mesurees.length > g.partLentesHaute) c.push({
		ton: "attention",
		texte: `Le jeu rame : ${pc(lentes / mesurees.length)} des courses sont sous ${g.ipsBasse} images par seconde.`
	});
	if (r.retour1 !== null && r.nouveaux >= g.minimum) c.push(r.retour1 < g.retourBas ? {
		ton: "attention",
		texte: `Peu de nouveaux joueurs reviennent le lendemain (${pc(r.retour1)}).`
	} : {
		ton: "bien",
		texte: `${pc(r.retour1)} des nouveaux joueurs reviennent le lendemain.`
	});
	return c;
}
var CAUSES = {
	agent: "Agent qui charge",
	patrouille: "Patrouille",
	cordon: "Cordon",
	cache: "Agent caché derrière un véhicule",
	grimpe: "Tiré en bas d’un fourgon",
	barriere: "Barrière",
	piano: "Piano",
	remorque: "Remorque",
	camion: "Camion",
	travers: "Véhicule en travers",
	separation: "File de barrières",
	plots: "Plots",
	trottoir: "Objet du trottoir"
};
var nomCause = (c) => CAUSES[c] ?? c;
// src/serveur/mesures.ts
var ok = (corps) => ({
	corps,
	status: 200
});
var refuser = (refus, status) => ({
	corps: { refus },
	status
});
var ETATS_IDEE = [
	"nouvelle",
	"retenue",
	"faite",
	"ecartee"
];
var JOURS = [
	1,
	7,
	30,
	90
];
var PARIS = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Paris" });
var jourParis = () => PARIS.format(Date.now());
var CarnetMesures = class {
	sql;
	empreinteCle;
	/** Écritures du jour ; recomptées à peu près au réveil de la base. */
	jour = "";
	ecritures = 0;
	constructor(sql, empreinteCle) {
		this.sql = sql;
		this.empreinteCle = empreinteCle;
		for (const t of [
			"course (id TEXT PRIMARY KEY, jour TEXT NOT NULL, donnees TEXT NOT NULL)",
			"visite (id TEXT PRIMARY KEY, jour TEXT NOT NULL, donnees TEXT NOT NULL)",
			"fait (jour TEXT NOT NULL, quoi TEXT NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (jour, quoi))",
			"erreur (cle TEXT PRIMARY KEY, message TEXT NOT NULL, pile TEXT NOT NULL, ecran TEXT NOT NULL, version TEXT NOT NULL, appareil TEXT NOT NULL, premiere TEXT NOT NULL, derniere TEXT NOT NULL, n INTEGER NOT NULL, reglee INTEGER NOT NULL)",
			"idee (id TEXT PRIMARY KEY, jour TEXT NOT NULL, sorte TEXT NOT NULL, texte TEXT NOT NULL, version TEXT NOT NULL, appareil TEXT NOT NULL, etat TEXT NOT NULL)"
		]) sql.exec(`CREATE TABLE IF NOT EXISTS ${t}`);
		for (const t of [
			"course",
			"visite",
			"idee"
		]) sql.exec(`CREATE INDEX IF NOT EXISTS ${t}_jour ON ${t} (jour)`);
	}
	async traiter(action, recu) {
		this.changerDeJour();
		if (action === "") return this.noter(recu);
		if (action === "idee") return this.garderIdee(recu);
		if (action !== "tableau" && action !== "ranger") return refuser("inconnu", 404);
		if (!this.empreinteCle || await empreinte(String(recu.cle ?? "")) !== this.empreinteCle) return refuser("cle", 403);
		return action === "tableau" ? this.tableau(recu) : this.ranger(recu);
	}
	compter(sorte, jour) {
		return Number(this.sql.exec(`SELECT COUNT(*) AS n FROM ${sorte} WHERE jour = ?`, jour).toArray()[0].n);
	}
	changerDeJour() {
		const jour = jourParis();
		if (jour === this.jour) return;
		this.jour = jour;
		this.ecritures = (this.compter("course", jour) + this.compter("visite", jour)) * 4;
		const limite = jourPlus(jour, -REGLES_MESURES.conserver);
		for (const t of [
			"course",
			"visite",
			"fait",
			"idee"
		]) this.sql.exec(`DELETE FROM ${t} WHERE jour < ?`, limite);
		this.sql.exec("DELETE FROM erreur WHERE derniere < ?", jourPlus(jour, -REGLES_MESURES.oublierErreur));
	}
	/** Réserve des écritures ; faux quand la part du jour est épuisée : on perd des mesures, jamais un score ni un compte. */
	permis(n) {
		if (this.ecritures + n > REGLES_MESURES.ecrituresParJour) return false;
		this.ecritures += n;
		return true;
	}
	noter(recu) {
		const e = relireEnvoi(recu);
		const { version = "inconnue", appareil = "ordinateur" } = e.visite ?? {};
		const garder = (table, l) => {
			const { id, ...donnees } = l;
			if (this.permis(2)) this.sql.exec(`INSERT INTO ${table} VALUES (?, ?, ?) ON CONFLICT (id) DO UPDATE SET donnees = excluded.donnees`, id, this.jour, JSON.stringify(donnees));
		};
		if (e.visite) garder("visite", e.visite);
		for (const c of e.courses) garder("course", c);
		for (const [quoi, n] of Object.entries(e.faits)) if (this.permis(1)) this.sql.exec("INSERT INTO fait VALUES (?, ?, ?) ON CONFLICT (jour, quoi) DO UPDATE SET n = n + excluded.n", this.jour, quoi, n);
		for (const b of e.erreurs) {
			const cle = b.message.replace(/\d+/g, "#").slice(0, 160);
			if (!(this.sql.exec("SELECT 1 AS vu FROM erreur WHERE cle = ?", cle).toArray().length > 0) && Number(this.sql.exec("SELECT COUNT(*) AS n FROM erreur").toArray()[0].n) >= REGLES_MESURES.erreursGardees) continue;
			if (!this.permis(1)) continue;
			this.sql.exec(`INSERT INTO erreur VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, 0) ON CONFLICT (cle) DO UPDATE SET n = n + 1, derniere = excluded.derniere, pile = excluded.pile, ecran = excluded.ecran,
          appareil = excluded.appareil, reglee = CASE WHEN version = excluded.version THEN reglee ELSE 0 END, version = excluded.version`, cle, b.message, b.pile, b.ecran, version, appareil, this.jour, this.jour);
		}
		return ok({ fait: true });
	}
	garderIdee(recu) {
		const i = relireIdee(recu);
		if (!i) return refuser("illisible", 400);
		if (this.compter("idee", this.jour) >= REGLES_MESURES.ideesParJour || !this.permis(2)) return refuser("plein", 429);
		this.sql.exec("INSERT OR IGNORE INTO idee VALUES (?, ?, ?, ?, ?, ?, 'nouvelle')", i.id, this.jour, i.sorte, i.texte, i.version, i.appareil);
		return ok({ fait: true });
	}
	tableau(recu) {
		const jours = JOURS.find((j) => j === recu.jours) ?? 7;
		const depuis = jourPlus(this.jour, 1 - jours);
		const lire = (table) => this.sql.exec(`SELECT jour, donnees FROM ${table} WHERE jour >= ? ORDER BY jour DESC LIMIT ?`, depuis, REGLES_MESURES.lignesLues).toArray().map((l) => ({
			...JSON.parse(String(l.donnees)),
			jour: l.jour
		}));
		const faits = Object.fromEntries(this.sql.exec("SELECT quoi, SUM(n) AS n FROM fait WHERE jour >= ? GROUP BY quoi", depuis).toArray().map((l) => [String(l.quoi), Number(l.n)]));
		const courses = lire("course");
		const visites = lire("visite");
		return ok({
			resume: resumer(courses, visites, faits, this.jour, jours),
			partiel: courses.length >= REGLES_MESURES.lignesLues || visites.length >= REGLES_MESURES.lignesLues || this.ecritures + 4 > REGLES_MESURES.ecrituresParJour,
			erreurs: this.sql.exec("SELECT * FROM erreur ORDER BY reglee, derniere DESC, n DESC LIMIT 50").toArray(),
			idees: this.sql.exec("SELECT * FROM idee ORDER BY etat <> 'nouvelle', jour DESC, rowid DESC LIMIT 200").toArray()
		});
	}
	ranger({ quoi, id, etat }) {
		if (typeof id !== "string") return refuser("illisible", 400);
		if (quoi === "erreur") this.sql.exec("UPDATE erreur SET reglee = ? WHERE cle = ?", etat === "reglee" ? 1 : 0, id);
		else if (quoi === "idee" && ETATS_IDEE.some((e) => e === etat)) this.sql.exec("UPDATE idee SET etat = ? WHERE id = ?", String(etat), id);
		else return refuser("illisible", 400);
		return ok({ fait: true });
	}
};
async function empreinte(texte) {
	const o = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(texte));
	return [...new Uint8Array(o)].map((x) => x.toString(16).padStart(2, "0")).join("");
}
// src/serveur/modeles.ts
var RangementModeles = class {
	sql;
	attendus;
	constructor(sql, attendus) {
		this.sql = sql;
		this.attendus = attendus;
		sql.exec("CREATE TABLE IF NOT EXISTS morceau (nom TEXT NOT NULL, rang INTEGER NOT NULL, octets BLOB NOT NULL, PRIMARY KEY (nom, rang))");
	}
	/** Un ancien modèle reste servi : une page ouverte avant la mise à jour peut encore le demander. */
	lire(nom) {
		const morceaux = this.sql.exec("SELECT octets FROM morceau WHERE nom = ? ORDER BY rang", nom).toArray();
		return morceaux.length ? new Blob(morceaux.map((m) => m.octets)) : null;
	}
	async ranger(nom, fichier) {
		if (!Object.hasOwn(this.attendus, nom)) return false;
		if ([...new Uint8Array(await crypto.subtle.digest("SHA-256", fichier))].map((x) => x.toString(16).padStart(2, "0")).join("") !== this.attendus[nom]) return false;
		this.sql.exec("DELETE FROM morceau WHERE nom = ?", nom);
		for (let rang = 0; rang * REGLES_MODELES.morceau < fichier.byteLength; rang++) this.sql.exec("INSERT INTO morceau VALUES (?, ?, ?)", nom, rang, fichier.slice(rang * REGLES_MODELES.morceau, (rang + 1) * REGLES_MODELES.morceau));
		return true;
	}
};
// src/serveur/index.ts
var ENTETES = {
	"Access-Control-Allow-Origin": "*",
	"Access-Control-Allow-Methods": "GET, POST",
	"Access-Control-Allow-Headers": "Content-Type",
	"Cache-Control": "no-store"
};
var repondre = (corps, status = 200) => Response.json(corps, {
	status,
	headers: ENTETES
});
var TAILLE_MAX = 1e3;
var serveur_default = { async fetch(demande, env) {
	if (demande.method === "OPTIONS") return new Response(null, {
		status: 204,
		headers: ENTETES
	});
	if (/^\/mesures(\/|$)/.test(new URL(demande.url).pathname)) return env.MESURES ? env.MESURES.get(env.MESURES.idFromName("toutes")).fetch(demande) : repondre({ refus: "indisponible" }, 503);
	if (new URL(demande.url).pathname.startsWith("/modeles/")) return env.MODELES ? env.MODELES.get(env.MODELES.idFromName("tous")).fetch(demande) : repondre({ refus: "indisponible" }, 503);
	return env.CLASSEMENT.get(env.CLASSEMENT.idFromName("mondial")).fetch(demande);
} };
var hexa = (o) => [...new Uint8Array(o)].map((x) => x.toString(16).padStart(2, "0")).join("");
var estSaison = (s) => typeof s === "number" && Number.isInteger(s) && s >= 1 && s <= REGLES_CLASSEMENT.saison;
/** Compte les demandes de chaque adresse, en mémoire, le temps d'une minute. */
var Limiteur = class {
	max;
	demandes = /* @__PURE__ */ new Map();
	minute = 0;
	constructor(max) {
		this.max = max;
	}
	trop(demande) {
		const adresse = demande.headers.get("CF-Connecting-IP") ?? "";
		const minute = Math.floor(Date.now() / 6e4);
		if (minute !== this.minute) {
			this.minute = minute;
			this.demandes.clear();
		}
		const n = (this.demandes.get(adresse) ?? 0) + 1;
		this.demandes.set(adresse, n);
		return n > this.max;
	}
};
/** Corps d'une demande, ou null s'il est trop long ou n'est pas un objet. */
async function lireCorps(demande, max) {
	try {
		const texte = await demande.text();
		const recu = texte.length > max ? null : JSON.parse(texte);
		return recu && typeof recu === "object" ? recu : null;
	} catch {
		return null;
	}
}
/** Base des mesures anonymes : ni compte, ni score, ni adresse. */
var Mesures = class {
	carnet;
	limiteur = new Limiteur(REGLES_MESURES.demandesParMinute);
	constructor(etat, env = {}) {
		this.carnet = new CarnetMesures(etat.storage.sql, env.TABLEAU_CLE ?? "");
	}
	async fetch(demande) {
		if (this.limiteur.trop(demande)) return repondre({ refus: "attends" }, 429);
		if (demande.method !== "POST") return repondre({ refus: "inconnu" }, 404);
		const recu = await lireCorps(demande, REGLES_MESURES.tailleEnvoi);
		if (!recu) return repondre({ refus: "illisible" }, 400);
		const { corps, status } = await this.carnet.traiter(new URL(demande.url).pathname.replace(/^\/mesures\/?/, ""), recu);
		return repondre(corps, status);
	}
};
/** Base des modèles scellés. La liste des fichiers attendus est écrite à la compilation (vite.serveur.config.ts). */
var Modeles = class {
	rangement;
	limiteur = new Limiteur(REGLES_MODELES.demandesParMinute);
	constructor(etat, _env = {}, attendus = {
		"agente-corps-far-geometry-b553877b610d.modele": "2c94438db37090d889c8e1be8618f70020b6d9d781044124984c3de2fc5d676f",
		"agente-corps-mobile-0ae85f434f36.modele": "4091739c9a5a263a06b5c8c4fd38b2c0784b3eac7e81946a16db1c9787258ddb",
		"agente-corps-shadow-geometry-522bf37c58ec.modele": "9249e7c2622d8772d1cdc3c261ead55ef66e8aad2f5834cf702e3172d3f32113",
		"barcelone-agent-far-geometry-275226cff5dd.modele": "3c6d95e7b7f1f02ded87bfec7f255e995c1c18c03e12156ee6ce3d302effed93",
		"barcelone-agent-mobile-60f959ddc56c.modele": "875fb78a00ce2cd4afcc1f5f718de3c157668c83eae90a583068851b6bfa8a15",
		"barcelone-agent-shadow-geometry-bc67b1a01a7c.modele": "52eb39f30cfbb758fc0d3d92929a6be610f7c01df08c5ff6e1f776de810d83c9",
		"barcelone-sergent-mobile-e100f347d0bc.modele": "341bad7559aeb7fe0d27c5514d34feab912363c4427907f109f6bd35db4b49f5",
		"bruno-mobile-89555d2f243a.modele": "096b4cbcc6d63bb6afca71d03f190e1d7eada0e56e9fd35c1dfc1378482a6c65",
		"gestes-agente-corps-mobile-b29fa51a26a5.modele": "64722e37759857aa0758af4ffba69730e7fd15519646c03ba5da8d0825709cbd",
		"gestes-barcelone-agent-mobile-ac45983ac0b7.modele": "0bab6f6d237e35a4df715a9749cc4dbc8895d0e7cf6b8bea9bab6ce48a9cca65",
		"gestes-bruno-mobile-bc06062d6f87.modele": "41c03a285c9a1bd36fc1c5d4df22951e015fbf83b35da6eed89fbf4971cde445",
		"gestes-ginette-mobile-8f2ed7e07570.modele": "41f816c29765711b52ee4b459c6db40a563968a473de6f7c376fdfb49b18f5e3",
		"gestes-londres-agent-mobile-ac45983ac0b7.modele": "0bab6f6d237e35a4df715a9749cc4dbc8895d0e7cf6b8bea9bab6ce48a9cca65",
		"gestes-londres-dialogue-mobile-d07d556b8805.modele": "cfc1a5a94071feb53f023a985ee4ae826e3608181850fdd378fff55300c6604a",
		"gestes-marcel-jacob-mobile-0546d333afa0.modele": "b6e0c28f1e099ac99e02abe252e59b0d8d10d10d42060fa5639fd039300fd383",
		"gestes-mason-mobile-ac45983ac0b7.modele": "0bab6f6d237e35a4df715a9749cc4dbc8895d0e7cf6b8bea9bab6ce48a9cca65",
		"gestes-maya-mobile-d4696bd460b8.modele": "4f7d04142ad72eb2e4a38172104cb3a6f1c13de97fbcea69d6baeb574fe7901b",
		"gestes-meneur-lisse-mobile-d7f7500b37d6.modele": "212395a4e02d5b97291eaab9871987dcd741bd4adc9daf2e1f42e5e10ae8d6ca",
		"gestes-meneuse-mobile-d7f7500b37d6.modele": "212395a4e02d5b97291eaab9871987dcd741bd4adc9daf2e1f42e5e10ae8d6ca",
		"gestes-meneuse-salopette-mobile-d7f7500b37d6.modele": "212395a4e02d5b97291eaab9871987dcd741bd4adc9daf2e1f42e5e10ae8d6ca",
		"gestes-montse-mobile-8f2ed7e07570.modele": "41f816c29765711b52ee4b459c6db40a563968a473de6f7c376fdfb49b18f5e3",
		"gestes-renfort-brun-mobile-d6abcfddfeed.modele": "a6ae791b4ca5b4c486ca3ab6d920918be0be7756c3fc030ec3a2b3abb75aae4f",
		"gestes-renfort-vert-mobile-d6abcfddfeed.modele": "a6ae791b4ca5b4c486ca3ab6d920918be0be7756c3fc030ec3a2b3abb75aae4f",
		"gestes-renfort-violet-mobile-d6abcfddfeed.modele": "a6ae791b4ca5b4c486ca3ab6d920918be0be7756c3fc030ec3a2b3abb75aae4f",
		"gestes-roxy-mobile-8f2ed7e07570.modele": "41f816c29765711b52ee4b459c6db40a563968a473de6f7c376fdfb49b18f5e3",
		"gestes-sam-mobile-1ba7b45f2513.modele": "b1197b2f8cb51f76c9c4373b10315d75747f1a324d4942db695e40fc21989a0c",
		"ginette-mobile-5eb9c5eee661.modele": "56a3a5726b644bee3198dfa7313b57782f291eb980c26d2951aef34dea0006cb",
		"londres-agent-far-geometry-78fb6ef2d8f0.modele": "5f8c03b06b4c71f0059ec3b99dd5a23ca9446739dbcd6390ff0d30a72e707510",
		"londres-agent-mobile-77360bc90cda.modele": "350a6f8ba3b4c29e5d8d2d9f155017ff189170c71cc22ecabfbc0431d381b234",
		"londres-agent-shadow-geometry-465b033ee3a7.modele": "7bdbcc2cf24b7b6d68e433f8818723dd1ed60519365d9accc8047705f4d1462c",
		"londres-chef-mobile-edc260b35a19.modele": "0e5e40dac402a7c3c345f801548bfcd4c7bc18ec60ab8f24b96b65ffbc67efe9",
		"londres-dialogue-far-geometry-f896eb11e5cd.modele": "f4afa8e4795afba1e78bcac584a11cdedacb86a5e62a0002bbcf52f605223269",
		"londres-dialogue-mobile-578526d005b7.modele": "ad2fab96c9f8b52910422920a975c2bd772531d007a2aeb1f8e0f4646291a749",
		"londres-dialogue-shadow-geometry-5f496d9e127b.modele": "659e85b8e4b1190ff70a26dcc6b5301e984a376827a21950e5d29cb427ebd9e3",
		"marcel-mobile-4522c51e8f29.modele": "546bd4e85566cdc90c2dedb56b2560c1a5001d3f4220c861dc820b999feb76ce",
		"mason-far-geometry-724776f1da89.modele": "7fb11ef4b6fe1e59a8527d1cb87c96c1c6163e81ba148cfe211f0dfdc50334f4",
		"mason-mobile-09a4452aab86.modele": "6d12975ad72da325e7ccf1139dbe6eb00d20e3f9094bafb32be305ce09167018",
		"mason-shadow-geometry-55e4a4f196db.modele": "33e01610df4769865b31ebb699f14b017ac3f798158aa15cf18435e2d35320bd",
		"maya-mobile-01f405a62aa3.modele": "311414c2b3a0100abcac4dab9ed3ae6dc718bd6bc7dc5758b865234e46759af3",
		"montse-mobile-d3db5aa3a267.modele": "328d69d4e70de72b68acae15b7a37ddaf2363c483523dc3452fdf170bb47f8f2",
		"roxy-mobile-97580213f586.modele": "e2c89ed3cde8e2c64dc99c7a2acd454914752487be4581ff75230c901e4885c9",
		"sam-mobile-a7ab9ebaac7c.modele": "8113b62fd53b58fe2c944f44c92746132f3e0bab9cc623561d13b6f5566c2a96"
	}) {
		this.rangement = new RangementModeles(etat.storage.sql, attendus);
	}
	async fetch(demande) {
		if (this.limiteur.trop(demande)) return repondre({ refus: "attends" }, 429);
		const nom = /^\/modeles\/([a-z0-9-]+\.modele)$/.exec(new URL(demande.url).pathname)?.[1];
		if (!nom) return repondre({ refus: "inconnu" }, 404);
		if (demande.method === "GET") {
			const fichier = this.rangement.lire(nom);
			if (!fichier) return repondre({ refus: "inconnu" }, 404);
			return new Response(fichier, { headers: {
				...ENTETES,
				"Content-Type": "application/octet-stream",
				"Cache-Control": "public, max-age=31536000, immutable",
				"X-Robots-Tag": "noindex"
			} });
		}
		if (demande.method !== "PUT") return repondre({ refus: "inconnu" }, 404);
		if (!(Number(demande.headers.get("Content-Length") ?? NaN) <= REGLES_MODELES.tailleMax)) return repondre({ refus: "taille" }, 413);
		return await this.rangement.ranger(nom, await demande.arrayBuffer()) ? repondre({ fait: true }) : repondre({ refus: "inattendu" }, 403);
	}
};
var Classement = class {
	sql;
	secret;
	limiteur = new Limiteur(REGLES_CLASSEMENT.demandesParMinute);
	comptes;
	constructor(etat, env = {}) {
		this.sql = etat.storage.sql;
		this.sql.exec("CREATE TABLE IF NOT EXISTS reglage (cle TEXT PRIMARY KEY, valeur TEXT NOT NULL)");
		this.sql.exec(`CREATE TABLE IF NOT EXISTS score (
      saison INTEGER NOT NULL, niveau TEXT NOT NULL, joueur TEXT NOT NULL, nom TEXT NOT NULL, score INTEGER NOT NULL,
      metres INTEGER NOT NULL, meteo TEXT NOT NULL, date INTEGER NOT NULL, course TEXT NOT NULL UNIQUE,
      PRIMARY KEY (saison, niveau, joueur))`);
		this.sql.exec("CREATE INDEX IF NOT EXISTS par_score ON score (saison, niveau, score DESC, date)");
		this.sql.exec("INSERT OR IGNORE INTO reglage VALUES ('secret', ?)", crypto.randomUUID() + crypto.randomUUID());
		this.secret = String(this.sql.exec("SELECT valeur FROM reglage WHERE cle = 'secret'").toArray()[0].valeur);
		this.comptes = new Comptes(this.sql, env, (t) => this.signer(`compte:${t}`));
	}
	async fetch(demande) {
		const chemin = new URL(demande.url);
		const compte = /^\/compte\/([a-z]+)$/.exec(chemin.pathname)?.[1];
		if (this.limiteur.trop(demande)) return repondre({ refus: "attends" }, 429);
		if (demande.method === "GET" && chemin.pathname === "/classement") {
			const saison = Number(chemin.searchParams.get("saison"));
			if (!estSaison(saison)) return repondre({ refus: "saison" }, 400);
			return repondre(Object.fromEntries(Object.keys(NIVEAUX_COURSE).map((n) => [n, this.tableau(saison, n)])));
		}
		if (demande.method === "GET" && compte === "modes") return repondre(this.comptes.modes().corps);
		if (demande.method !== "POST") return repondre({ refus: "inconnu" }, 404);
		const recu = await lireCorps(demande, compte ? REGLES_COMPTE.tailleSauvegarde : TAILLE_MAX);
		if (!recu) return repondre({ refus: "illisible" }, 400);
		if (compte) {
			const { corps, status } = await this.comptes.traiter(compte, recu);
			return repondre(corps, status);
		}
		if (chemin.pathname === "/depart") return this.depart(recu);
		if (chemin.pathname === "/score") return this.publier(recu);
		return repondre({ refus: "inconnu" }, 404);
	}
	async depart({ saison, niveau }) {
		if (!estSaison(saison) || !estNiveau(niveau)) return repondre({ refus: "illisible" }, 400);
		const course = [
			saison,
			niveau,
			Date.now(),
			crypto.randomUUID()
		].join(".");
		return repondre({ jeton: `${course}.${await this.signer(course)}` });
	}
	async publier(recu) {
		const morceaux = String(recu.jeton ?? "").split(".");
		const signature = morceaux.pop() ?? "";
		const [saison, niveau, debut, course] = [
			Number(morceaux[0]),
			morceaux[1],
			Number(morceaux[2]),
			morceaux[3]
		];
		if (!estNiveau(niveau) || !estSaison(saison) || signature !== await this.signer(morceaux.join("."))) return repondre({ refus: "jeton" }, 403);
		if (typeof recu.joueur !== "string" || !/^[0-9a-f-]{36}$/.test(recu.joueur)) return repondre({ refus: "illisible" }, 400);
		const c = verifierCourse(niveau, recu, (Date.now() - debut) / 1e3);
		if (!c) return repondre({ refus: "score" }, 422);
		const pseudo = this.comptes.pseudoDuJoueur(recu.joueur);
		const choisi = nettoyerNom(String(recu.nom ?? ""));
		const avis = pseudo || !choisi ? void 0 : !nomAcceptable(choisi) ? "nom" : this.comptes.pseudoPris(choisi) ? "pris" : void 0;
		const nom = pseudo || (avis ? "" : choisi) || this.nomInvite(recu.joueur);
		const deja = this.sql.exec("SELECT joueur FROM score WHERE course = ?", course).toArray()[0];
		if (deja && deja.joueur !== recu.joueur) return repondre({ refus: "deja" }, 409);
		if (deja) this.sql.exec("UPDATE score SET nom = ? WHERE course = ?", nom, course);
		else this.sql.exec(`INSERT INTO score (saison, niveau, joueur, nom, score, metres, meteo, date, course) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT (saison, niveau, joueur) DO UPDATE SET nom = excluded.nom, score = excluded.score, metres = excluded.metres,
         meteo = excluded.meteo, date = excluded.date, course = excluded.course WHERE excluded.score > score.score`, saison, niveau, recu.joueur, nom, c.score, c.metres, c.meteo, Date.now(), course);
		this.sql.exec(`DELETE FROM score WHERE saison = ? AND niveau = ? AND joueur NOT IN
        (SELECT joueur FROM score WHERE saison = ? AND niveau = ? ORDER BY score DESC, date LIMIT ?)`, saison, niveau, saison, niveau, REGLES_CLASSEMENT.gardees);
		const rang = this.sql.exec("SELECT joueur FROM score WHERE saison = ? AND niveau = ? ORDER BY score DESC, date", saison, niveau).toArray().findIndex((l) => l.joueur === recu.joueur);
		return repondre({
			rang: rang < 0 ? null : rang,
			nom,
			avis,
			tableau: this.tableau(saison, niveau)
		});
	}
	/** « Invité 1234 » : toujours le même pour un appareil, sans rien dire de lui. */
	nomInvite(joueur) {
		for (let n = parseInt(joueur.slice(-8), 16);; n++) {
			const nom = `Invité ${1e3 + n % 9e3}`;
			if (nomAcceptable(nom) && !this.comptes.pseudoPris(nom)) return nom;
		}
	}
	tableau(saison, niveau) {
		return this.sql.exec("SELECT nom, score, metres, meteo FROM score WHERE saison = ? AND niveau = ? ORDER BY score DESC, date LIMIT ?", saison, niveau, REGLES_CLASSEMENT.taille).toArray().map((l) => ({
			...l,
			nom: nomAcceptable(String(l.nom)) ? l.nom : ""
		}));
	}
	async signer(texte) {
		const octets = new TextEncoder();
		const cle = await crypto.subtle.importKey("raw", octets.encode(this.secret), {
			name: "HMAC",
			hash: "SHA-256"
		}, false, ["sign"]);
		return hexa(await crypto.subtle.sign("HMAC", cle, octets.encode(texte)));
	}
};
export { Classement, Mesures, Modeles, serveur_default as default };
