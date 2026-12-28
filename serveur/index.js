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
		plots: .62,
		matelas: .5,
		canards: .72,
		meule: .28,
		chute: .5,
		catapulte: .36,
		horloge: .62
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
	/** Surprises (27 décembre, surprises.ts, §23.53) à la place du piano répété ; `sacSurprises` : celles que la course
	* d'avant n'a pas montrées, à sortir d'abord. À partir de la difficulté `surprisesDures`, des agents remplacent barrières et plots. */
	surprises: true,
	sacSurprises: [],
	essaiSurprises: false,
	surprisesDures: .2,
	/** Matelas : durée du vol (s, temps du monde) et son allongement maximal, hauteur (m), longueur (m), hauteur des pieds (m) sous laquelle
	* il propulse, marge après un obstacle (m), temps pour réagir s'il retombe devant (s), marge de côté (couloirs), écart (m) pour attraper un tract en vol. */
	rebond: {
		duree: 1.15,
		allonge: 2,
		hauteur: 3.3,
		longueur: 2,
		prise: 1,
		margeSol: 1.6,
		reaction: .5,
		margeCote: .35,
		portee: .9
	},
	/** Ce qui bascule (27 décembre, §23.54). La chute du piano part `avanceChute` secondes avant le héros et finit penchée de
	* `penche` couloirs ; l'horloge part `avanceHorloge` secondes avant, couchée à `horloge` couloirs du milieu, sa jumelle `ecartHorloges`
	* secondes plus loin. Catapulte : longueur de la planche (m), durée (s) et hauteur (m) du vol, plus grand que celui du matelas. */
	bascule: {
		avanceChute: 2.3,
		penche: .3,
		avanceHorloge: 2,
		horloge: .72,
		ecartHorloges: 1.1,
		catapulte: {
			longueur: 3.2,
			duree: 1.5,
			hauteur: 4.8
		}
	},
	/** Canards : vitesse (couloirs/s), départ et sortie en travers (couloirs). */
	canards: {
		vitesse: .42,
		bord: 1.55,
		sortie: 2.45
	},
	/** Meule : vitesse (m/s), distance du héros (m) où elle se lance (dans la rue, calculée pour que les quilles tombent `spectacle` secondes avant lui) et où elle file droit, vitesse en travers et bord du zigzag (couloirs/s,
	* couloirs), distance (m) d'où elle vise les quilles, recul derrière elles (m) ; les agents plongent `plongeon` mètres avant elle, à
	* `ecartCorps` couloirs au moins, à `vitessePlongeon` couloirs/s. */
	meule: {
		vitesse: 6,
		depart: 62,
		spectacle: 2.8,
		fixe: 14,
		derive: 1.2,
		bord: 1.3,
		regard: 16,
		recul: 11,
		plongeon: 4.5,
		ecartCorps: .62,
		vitessePlongeon: 2.6
	},
	/** Murs où rebondir et balcons (27 décembre, murs.ts, §23.58).
	* `portee` : distance au bord de la chaussée (couloirs) d'où il peut sauter contre le mur ; `memoire` : un saut demandé un peu trop tôt en vol
	* compte encore (s) ; `approche` : le trottoir se ferme cette distance (m) avant. `elan` : hauteur gagnée (m), en plus de celle du départ, qui
	* ne compte que jusqu'à `departMax` ; `vitesse` : en travers (couloirs/s). Balcon : hauteur `sol` (m), attrapé jusqu'à `prise` mètres au-dessous,
	* `hisser` secondes pour s'y poser ; `hisserSaut` d'un saut depuis la rue ; `agrippe` : en retombant d'un rebond sous cette hauteur (m), il
	* s'accroche au bord d'un mur (`hisserBord` secondes), s'il reste `resteMin` mètres. Par le bout, il monte comme sur un véhicule (`grimpe`). `placeBalcon` : où l'on court, `retombee` : où l'on revient (couloirs) ; il en descend au doigt
	* (`gesteDescente` couloirs, geste oublié peu à peu : `oubliGeste` par pas), `elanFin` mètres avant le bout, ou dans le vide : durées `descente` (s).
	* Série : temps au sol permis entre deux rebonds (s), foule par rang, tracts offerts par rang au-delà du premier. `prises` : ce qu'on attrape en
	* l'air (m, couloirs, m). Le reste place les figures, en secondes de course : entrée avant le premier repère, écart entre deux repères, traversée
	* d'un mur à l'autre, mur après le dernier repère (`crete` quand on court dessus, premier tract à `arrivee`), balcon (et sa longueur minimale, m), vide entre deux, début du balcon après le repère. */
	murs: {
		actif: true,
		essai: false,
		portee: .42,
		memoire: .3,
		approche: 8,
		elan: 2.5,
		departMax: 2.4,
		vitesse: 5.2,
		sol: 2.75,
		prise: 1.3,
		hisser: .2,
		hisserSaut: .55,
		agrippe: 1.95,
		hisserBord: .35,
		resteMin: 6,
		placeBalcon: 2.2,
		retombee: 1.2,
		gesteDescente: .35,
		oubliGeste: .85,
		elanFin: 1,
		descente: {
			saute: .95,
			tombe: .65,
			elan: .9
		},
		delaiSerie: 1.6,
		fouleSerie: 2,
		tractsSerie: 2,
		prises: {
			long: 2.6,
			travers: .8,
			haut: 1.2
		},
		entree: .75,
		pas: .58,
		traversee: .58,
		apres: 1.3,
		crete: 2.8,
		arrivee: 1.3,
		balcon: 1.35,
		balconMin: 14,
		vide: .36,
		avantBalcon: .35,
		apresMatelas: .95
	},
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
	/** Neige et pluie (§23.57, intemperies.ts) : ouverts par la météo. `essaiIntemperies` : rue d'essai (option de test
	* `?intemperies=essai`), les écarts sont alors multipliés par `partEssaiIntemperies`. */
	intemperies: true,
	neigeLanceurs: false,
	pluieFlaques: false,
	essaiIntemperies: false,
	partEssaiIntemperies: .35,
	/** Lanceurs de boules de neige : le premier (m), écart de `ecart` à deux fois `ecart` (m), place sur le trottoir (couloirs), distance où l'on
	* cherche un endroit calme (m), sans obstacle de `calmeAvant` à `calmeApres` (m), ni véhicule jusqu'à lui, ni mur ou balcon de son côté sur `vueMur` mètres ; bras levé `elan` secondes, vol de `vol` secondes, arrivée
	* `devant` mètres avant lui : plus près, le trottoir sort de l'écran d'un téléphone et on ne verrait pas qui lance. Hauteur de départ et cloche (m). Touché à moins de `prise` couloirs et `priseLong` mètres, sauf en
	* glissant ou au-dessus de `hauteurEvitee` (m) ; part du trébuchement normal. */
	lanceurs: {
		premier: 90,
		ecart: 48,
		place: 2.2,
		recherche: 30,
		calmeAvant: 24,
		calmeApres: -10,
		vueMur: 22,
		elan: .65,
		vol: .9,
		devant: 16,
		hauteur: 1.15,
		cloche: 1.1,
		prise: .3,
		priseLong: 1.6,
		hauteurEvitee: .7,
		partTrebuche: .6
	},
	/** Flaques : la première (m), écart moyen (m), longueur (m) et demi-largeur (couloirs) de la plus petite à la plus grande, hauteur (m) des pieds qui l'évite. */
	flaques: {
		premiere: 40,
		ecart: 26,
		long: [1.8, 3.4],
		demi: [.28, .5],
		hauteurEvitee: .12
	},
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
* agents qui tombent tout seuls ; `lanceurs` et `flaques` : ce que ce temps ajoute dans la rue. Le beau temps est la référence.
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
	derapage: 0,
	lanceurs: false,
	flaques: false
};
var METEO_COURSE = {
	matin: BEAU_TEMPS,
	couchant: {
		...BEAU_TEMPS,
		vueAgents: 1.4,
		tracts: 2
	},
	pluie: {
		...BEAU_TEMPS,
		adherence: .4,
		glissade: 1.5,
		derapage: .4,
		flaques: true
	},
	neige: {
		...BEAU_TEMPS,
		allure: .92,
		travers: .85,
		poursuite: .6,
		vitesseAgents: .55,
		lanceurs: true
	},
	brume: {
		...BEAU_TEMPS,
		vueAgents: .5,
		frolements: 1.5
	}
};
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
/**
* Héros à débloquer (demande de Guigz, 28 décembre, §23.70). Prix en confettis : l'objet le plus cher en coûte 600, et un joueur
* régulier en gagne 60 à 200 par jour. Les forces de l'ordre sont « assez chères », à sa demande.
*/
var REGLES_HEROS = {
	prixCortege: 900,
	prixMunicipale: 2e3,
	prixOrdre: 2400,
	prixGrade: 4e3,
	/** Mystères : un marathon en tout, et autant d'obstacles frôlés. */
	metresGinette: 42195,
	frolementsMason: 1e3
};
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
	/** Lignes montrées au départ et à la fin d'une course, pour cette ville, ce temps et ce niveau. */
	podium: 3,
	/** Lignes gardées par le serveur, par saison et par niveau, puis par ville et par météo. */
	gardees: 100,
	/** Points au-delà des mètres : au plus `bonusDepart` + `bonusParMetre` × mètres. Le pilote expert ne dépasse pas 290 au
	* départ, puis 1,07 par mètre (heure dorée, difficile). */
	bonusDepart: 500,
	bonusParMetre: 1.8,
	/** Part du temps le plus court possible pour ces mètres, exigée entre le départ et l'arrivée. */
	margeTemps: .9,
	/** Une course dure deux heures au plus (s) : au-delà, attendre ne permet pas d'annoncer plus de mètres. */
	dureeJeton: 7200,
	/** Un record resté sur l'appareil faute de réseau est encore accepté une semaine après le départ de sa course (s). */
	delaiEnvoi: 604800,
	/** Records gardés sur l'appareil en attendant le réseau. */
	enAttente: 20,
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
/** Remboursements de Google Play (conception §23.71). */
var REGLES_ACHATS = {
	/** Temps entre deux lectures de la liste des remboursements : bien en dessous des 6 000 demandes par jour permises. */
	releveMs: 36e5,
	/** Nouvel essai quand Google n'a pas répondu. */
	releveRateMs: 3e5
};
/** Codes promo (conception §23.55). */
var REGLES_CODES = {
	/** Lettres d'un code tiré au sort : 8 parmi 31, soit 850 milliards de codes possibles. */
	longueur: 8,
	motMin: 4,
	motMax: 20,
	nomMax: 40,
	nombreMax: 200,
	usagesMax: 1e4,
	joursMax: 365,
	/** Codes faux acceptés par compte et par heure. */
	essaisParHeure: 10,
	/** Lots montrés dans le tableau de bord. */
	lotsMontres: 30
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
/** Mises à jour de l'application d'essai (§23.60). */
var REGLES_MAJ = {
	/** Versions gardées sur le serveur. */
	gardees: 2,
	/** Demandes par minute et par adresse : une version compte environ 500 fichiers. */
	demandesParMinute: 2e3,
	/** Temps entre deux recherches de mise à jour, quand on revient dans l'application (ms). */
	recherche: 6e5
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
// src/engine/course/parcours.ts
var ETAPES = [
	{
		nom: "L’échauffement",
		force: .08,
		suite: {
			decouvrir: [
				"barriere",
				"camion",
				"surprise",
				"plots"
			],
			repeter: [
				"barriere",
				"camion",
				"surprise"
			],
			combiner: [
				"barriere",
				"plots",
				"murs",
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
			souffler: ["murs", "barriere"]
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
				"murs",
				"remorque",
				"agent"
			],
			combiner: [
				"camion",
				"patrouille",
				"fourche",
				"barrage"
			],
			souffler: ["surprise"]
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
				"murs",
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
			souffler: [
				"murs",
				"remorque",
				"barriere"
			]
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
				"surprise",
				"cache",
				"etau"
			],
			combiner: [
				"fourche",
				"agent",
				"murs",
				"barrage",
				"remorque",
				"patrouille",
				"etau"
			],
			souffler: ["barriere", "plots"]
		}
	}
];
/** Toutes les rangées, puis celles de la dernière étape, qui se répètent. */
function derouler(avecMurs) {
	const deroule = ETAPES.map((e, n) => Object.keys(e.suite).flatMap((phase) => e.suite[phase].filter((m) => avecMurs || m !== "murs").map((motif) => ({
		motif,
		phase,
		n
	}))));
	return {
		premiers: deroule.flat(),
		boucle: deroule[deroule.length - 1]
	};
}
derouler(true);
derouler(false);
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
		tracas: "Tu dérapes, et les flaques t’éclaboussent"
	},
	neige: {
		icone: "❄️",
		titre: "Pas feutrés",
		resume: "Tout le monde ralentit, surtout les agents",
		atout: "Les agents s’enfoncent et le chef abandonne vite",
		tracas: "Tu cours moins vite, gare aux boules de neige"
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
// src/engine/tournee/villes.ts
/** Pour ouvrir une ville : sa fiche dans src/ui/course/themes/, puis `prete: true` ici. Ne jamais changer une clé. */
var ROUTE = [
	{
		cle: "italie",
		nom: "Italie",
		lieu: "en Italie",
		prete: true,
		seuil: 400,
		missions: [
			{
				mesure: "metres",
				cible: 3e3
			},
			{
				mesure: "tracts",
				cible: 40
			},
			{
				mesure: "exploits",
				cible: 8
			}
		],
		objet: "tete-canotier",
		personnages: []
	},
	{
		cle: "paris",
		nom: "Paris",
		lieu: "à Paris",
		prete: true,
		seuil: 500,
		missions: [
			{
				mesure: "metres",
				cible: 4e3
			},
			{
				mesure: "frolements",
				cible: 60
			},
			{
				mesure: "fourgons",
				cible: 1
			}
		],
		objet: "tete-tour-baguettes",
		personnages: []
	},
	{
		cle: "londres",
		nom: "Londres",
		lieu: "à Londres",
		prete: true,
		seuil: 600,
		missions: [
			{
				mesure: "metres",
				cible: 5e3
			},
			{
				mesure: "tracts",
				cible: 80
			},
			{
				mesure: "sansTrebucher",
				cible: 400
			}
		],
		objet: "tete-theiere",
		personnages: []
	},
	{
		cle: "barcelone",
		nom: "Barcelone",
		lieu: "à Barcelone",
		prete: true,
		seuil: 700,
		missions: [
			{
				mesure: "metres",
				cible: 6e3
			},
			{
				mesure: "exploits",
				cible: 20
			},
			{
				mesure: "etape",
				cible: 3
			}
		],
		objet: "tete-lezard",
		personnages: ["Fatou"]
	},
	{
		cle: "new-york",
		nom: "New York",
		lieu: "à New York",
		prete: true,
		seuil: 750,
		missions: [
			{
				mesure: "metres",
				cible: 7e3
			},
			{
				mesure: "frolements",
				cible: 120
			},
			{
				mesure: "fourgons",
				cible: 2
			}
		],
		objet: "tete-gratte-ciel",
		personnages: ["Otto"]
	},
	{
		cle: "berlin",
		nom: "Berlin",
		lieu: "à Berlin",
		prete: true,
		seuil: 800,
		missions: [
			{
				mesure: "metres",
				cible: 8e3
			},
			{
				mesure: "exploits",
				cible: 30
			},
			{
				mesure: "sansTrebucher",
				cible: 500
			}
		],
		objet: "tete-bretzel",
		personnages: ["Kenji"]
	},
	{
		cle: "tokyo",
		nom: "Tokyo",
		lieu: "à Tokyo",
		prete: true,
		seuil: 900,
		missions: [
			{
				mesure: "metres",
				cible: 9e3
			},
			{
				mesure: "tracts",
				cible: 150
			},
			{
				mesure: "etape",
				cible: 4
			}
		],
		objet: "tete-chat",
		personnages: ["Monsieur Croissant"]
	}
];
/**
* Le calendrier. Plusieurs fêtes peuvent tomber le même jour. Pour en ajouter une : une ligne ici, son objet au catalogue avec
* `aGagner`, et sa rue s'il en faut une. Ne jamais retirer ni renommer une fête passée : les sauvegardes la citent.
*/
var EVENEMENTS = [{
	id: "noel-2026",
	ville: "noel",
	nom: "Village de Noël",
	court: "Noël",
	courir: "Courir au village",
	tracts: "cadeaux",
	debut: "2026-12-01",
	fin: "2027-01-06",
	personnage: {
		cle: "pere-noel",
		nom: "le Père Noël"
	},
	cadeaux: [
		{
			mesure: "courses",
			cible: 1,
			gain: { sorte: "confettis" }
		},
		{
			mesure: "tracts",
			cible: 40,
			gain: {
				sorte: "article",
				id: "tete-lutin"
			}
		},
		{
			mesure: "metres",
			cible: 3e3,
			gain: { sorte: "passe" }
		}
	]
}, {
	id: "reveillon-2026",
	nom: "Le Réveillon",
	court: "Réveillon",
	courir: "Courir vers 2027",
	debut: "2026-12-31",
	fin: "2027-01-02",
	feux: true,
	bandeaux: ["Dernière manif de 2026 !", "Bonne résolution : râler mieux"],
	cadeaux: [
		{
			mesure: "courses",
			cible: 1,
			gain: { sorte: "confettis" }
		},
		{
			mesure: "tracts",
			cible: 30,
			gain: {
				sorte: "article",
				id: "tete-paillettes"
			}
		},
		{
			mesure: "metres",
			cible: 2e3,
			gain: { sorte: "passe" }
		}
	]
}];
/** Rues où un record compte au classement mondial. « grande-rue » : l'ancienne rue, sans ville. */
var VILLES_RECORDS = [.../* @__PURE__ */ new Set([
	...ROUTE.map((v) => v.cle),
	...EVENEMENTS.flatMap((e) => e.ville ? [e.ville] : []),
	"grande-rue"
])];
Object.keys(METEO_COURSE);
REGLES_HEROS.prixCortege, REGLES_HEROS.prixCortege, REGLES_HEROS.metresGinette, REGLES_HEROS.prixMunicipale, REGLES_HEROS.prixOrdre, REGLES_HEROS.prixOrdre, REGLES_HEROS.prixOrdre, REGLES_HEROS.prixGrade, REGLES_HEROS.frolementsMason;
// src/engine/boutique/catalogue.ts
var EMPLACEMENTS = [
	"pancarte",
	"echarpe",
	"trainee",
	"celebration",
	"tete",
	"visage",
	"geste"
];
var CATALOGUE = [
	{
		id: "pancarte-pas-content",
		emplacement: "pancarte",
		nom: "PAS CONTENT",
		prix: 0,
		valeur: ["PAS CONTENT"]
	},
	{
		id: "pancarte-miettes",
		emplacement: "pancarte",
		nom: "ASSEZ DE MIETTES !",
		prix: 80,
		valeur: ["ASSEZ DE", "MIETTES !"]
	},
	{
		id: "pancarte-brioche",
		emplacement: "pancarte",
		nom: "ON VEUT LA BRIOCHE !",
		prix: 100,
		valeur: ["ON VEUT", "LA BRIOCHE !"]
	},
	{
		id: "pancarte-mois",
		emplacement: "pancarte",
		nom: "MON MOIS FINIT LE 12",
		prix: 120,
		valeur: ["MON MOIS", "FINIT LE 12"]
	},
	{
		id: "pancarte-rue",
		emplacement: "pancarte",
		nom: "ÉCOUTEZ LA RUE !",
		prix: 120,
		valeur: ["ÉCOUTEZ", "LA RUE !"]
	},
	{
		id: "pancarte-hopital",
		emplacement: "pancarte",
		nom: "SOIGNEZ L’HÔPITAL !",
		prix: 140,
		valeur: ["SOIGNEZ", "L’HÔPITAL !"]
	},
	{
		id: "pancarte-planete",
		emplacement: "pancarte",
		nom: "PLANÈTE PAS EN SOLDE",
		prix: 160,
		valeur: ["PLANÈTE", "PAS EN SOLDE"]
	},
	{
		id: "pancarte-retraite",
		emplacement: "pancarte",
		nom: "MAMIE VEUT SA RETRAITE",
		prix: 180,
		valeur: ["MAMIE VEUT", "SA RETRAITE"]
	},
	{
		id: "pancarte-calme",
		emplacement: "pancarte",
		nom: "NI RICHE NI CALME",
		prix: 200,
		valeur: ["NI RICHE", "NI CALME"]
	},
	{
		id: "pancarte-jeudi",
		emplacement: "pancarte",
		nom: "RENDEZ-NOUS LE JEUDI",
		prix: 60,
		valeur: ["RENDEZ-NOUS", "LE JEUDI"]
	},
	{
		id: "pancarte-croissants",
		emplacement: "pancarte",
		nom: "DES CROISSANTS !",
		prix: 90,
		valeur: ["DES", "CROISSANTS !"]
	},
	{
		id: "pancarte-sieste",
		emplacement: "pancarte",
		nom: "SIESTE POUR TOUS",
		prix: 150,
		valeur: ["SIESTE", "POUR TOUS"]
	},
	{
		id: "pancarte-secours",
		emplacement: "pancarte",
		nom: "PANCARTE DE SECOURS",
		prix: 60,
		valeur: ["PANCARTE", "DE SECOURS"]
	},
	{
		id: "pancarte-faim",
		emplacement: "pancarte",
		nom: "ON EST LÀ DEPUIS MIDI, ON A FAIM",
		prix: 70,
		valeur: ["ON EST LÀ DEPUIS MIDI,", "ON A FAIM"]
	},
	{
		id: "pancarte-gouters",
		emplacement: "pancarte",
		nom: "MOINS DE RÉUNIONS, PLUS DE GOÛTERS",
		prix: 80,
		valeur: ["MOINS DE RÉUNIONS,", "PLUS DE GOÛTERS"]
	},
	{
		id: "pancarte-frigo",
		emplacement: "pancarte",
		nom: "MON FRIGO FAIT GRÈVE",
		prix: 90,
		valeur: ["MON FRIGO", "FAIT GRÈVE"]
	},
	{
		id: "pancarte-amour",
		emplacement: "pancarte",
		nom: "ICI ON RÂLE AVEC AMOUR",
		prix: 90,
		valeur: ["ICI ON RÂLE", "AVEC AMOUR"]
	},
	{
		id: "pancarte-lune",
		emplacement: "pancarte",
		nom: "LA LUNE EST ENCORE GRATUITE",
		prix: 100,
		valeur: ["LA LUNE EST", "ENCORE GRATUITE"]
	},
	{
		id: "pancarte-gares",
		emplacement: "pancarte",
		nom: "RENDEZ-NOUS NOS PETITES GARES",
		prix: 100,
		valeur: ["RENDEZ-NOUS", "NOS PETITES GARES"]
	},
	{
		id: "pancarte-prof",
		emplacement: "pancarte",
		nom: "30 ÉLÈVES, 1 PROF, 0 CAFÉ",
		prix: 110,
		valeur: ["30 ÉLÈVES, 1 PROF", "0 CAFÉ"]
	},
	{
		id: "pancarte-seche",
		emplacement: "pancarte",
		nom: "J’AI SÉCHÉ LA SIESTE POUR ÇA",
		prix: 110,
		valeur: ["J’AI SÉCHÉ LA SIESTE", "POUR ÇA"]
	},
	{
		id: "pancarte-loyer",
		emplacement: "pancarte",
		nom: "LOYER TROP HAUT, PLAFOND TROP BAS",
		prix: 120,
		valeur: ["LOYER TROP HAUT", "PLAFOND TROP BAS"]
	},
	{
		id: "pancarte-soupe",
		emplacement: "pancarte",
		nom: "LE CLIMAT CHAUFFE, MA SOUPE NON",
		prix: 130,
		valeur: ["LE CLIMAT CHAUFFE", "MA SOUPE NON"]
	},
	{
		id: "pancarte-paille",
		emplacement: "pancarte",
		nom: "PAYSANS SUR LA PAILLE ? NON !",
		prix: 130,
		valeur: ["PAYSANS SUR LA PAILLE ?", "NON !"]
	},
	{
		id: "pancarte-factures",
		emplacement: "pancarte",
		nom: "MES FACTURES GRIMPENT MIEUX QUE MOI",
		prix: 140,
		valeur: ["MES FACTURES GRIMPENT", "MIEUX QUE MOI"]
	},
	{
		id: "echarpe-moutarde",
		emplacement: "echarpe",
		nom: "Écharpe moutarde",
		prix: 0,
		valeur: ["#EDC25E"]
	},
	{
		id: "echarpe-brique",
		emplacement: "echarpe",
		nom: "Écharpe brique",
		prix: 80,
		valeur: ["#C4452F"]
	},
	{
		id: "echarpe-ardoise",
		emplacement: "echarpe",
		nom: "Écharpe ardoise",
		prix: 80,
		valeur: ["#4F6FA3"]
	},
	{
		id: "echarpe-rayee",
		emplacement: "echarpe",
		nom: "Écharpe rayée",
		prix: 220,
		valeur: ["#EDC25E", "#C4452F"]
	},
	{
		id: "echarpe-bouteille",
		emplacement: "echarpe",
		nom: "Écharpe vert bouteille",
		prix: 80,
		valeur: ["#1F5B42"]
	},
	{
		id: "echarpe-lavande",
		emplacement: "echarpe",
		nom: "Écharpe lavande",
		prix: 80,
		valeur: ["#A08FCB"]
	},
	{
		id: "echarpe-turquoise",
		emplacement: "echarpe",
		nom: "Écharpe turquoise",
		prix: 90,
		valeur: ["#2AA7A5"]
	},
	{
		id: "echarpe-cravate",
		emplacement: "echarpe",
		nom: "Cravate de travers",
		prix: 100,
		valeur: ["#2E4470", "#EDC25E"]
	},
	{
		id: "echarpe-noeud-papillon",
		emplacement: "echarpe",
		nom: "Nœud papillon",
		prix: 110,
		valeur: ["#C4352B", "#FBF4E6"]
	},
	{
		id: "echarpe-pois",
		emplacement: "echarpe",
		nom: "Écharpe à pois",
		prix: 130,
		valeur: ["#2F4F86", "#FBF4E6"]
	},
	{
		id: "echarpe-ecossaise",
		emplacement: "echarpe",
		nom: "Écharpe écossaise",
		prix: 150,
		valeur: [
			"#B5322B",
			"#1E3B35",
			"#F0C04A"
		]
	},
	{
		id: "echarpe-collier-fleurs",
		emplacement: "echarpe",
		nom: "Collier de fleurs",
		prix: 160,
		valeur: [
			"#F0648C",
			"#FFF3E4",
			"#F59A3C",
			"#F7D354",
			"#F2B51E"
		]
	},
	{
		id: "echarpe-arc-en-ciel",
		emplacement: "echarpe",
		nom: "Écharpe arc-en-ciel",
		prix: 200,
		valeur: [
			"#D8433B",
			"#EE8B34",
			"#F2CB45",
			"#56A85A",
			"#3F7FC4",
			"#8358A8"
		]
	},
	{
		id: "echarpe-fanions",
		emplacement: "echarpe",
		nom: "Guirlande de fanions",
		prix: 240,
		valeur: [
			"#D8433B",
			"#F2CB45",
			"#3F9A8C",
			"#F7EFE0",
			"#4F6FA3"
		]
	},
	{
		id: "echarpe-boa",
		emplacement: "echarpe",
		nom: "Boa en plumes",
		prix: 280,
		valeur: [
			"#E8508F",
			"#F58BB6",
			"#D63B7C"
		]
	},
	{
		id: "echarpe-infinie",
		emplacement: "echarpe",
		nom: "Écharpe infinie de Mamie",
		prix: 320,
		valeur: [
			"#C4452F",
			"#EDC25E",
			"#5C8C7A",
			"#A08FCB",
			"#F0E2C8",
			"#D9733A"
		]
	},
	{
		id: "trainee-aucune",
		emplacement: "trainee",
		nom: "Sans traînée",
		prix: 0,
		valeur: []
	},
	{
		id: "trainee-tracts",
		emplacement: "trainee",
		nom: "Pluie de petits tracts",
		prix: 160,
		valeur: ["#FFF8EC", "#F2E8D5"]
	},
	{
		id: "trainee-confettis",
		emplacement: "trainee",
		nom: "Traînée de confettis",
		prix: 260,
		valeur: [
			"#C4452F",
			"#EDC25E",
			"#4F6FA3",
			"#7BB36B"
		]
	},
	{
		id: "trainee-paillettes",
		emplacement: "trainee",
		nom: "Traînée de paillettes",
		prix: 400,
		valeur: [
			"#FFFFFF",
			"#FFE27A",
			"#FFD1E3"
		]
	},
	{
		id: "celebration-etoiles",
		emplacement: "celebration",
		nom: "Célébration : étoiles",
		prix: 0,
		valeur: ["★"]
	},
	{
		id: "celebration-coeurs",
		emplacement: "celebration",
		nom: "Célébration : cœurs",
		prix: 120,
		valeur: ["♥"]
	},
	{
		id: "celebration-croissants",
		emplacement: "celebration",
		nom: "Célébration : croissants",
		prix: 300,
		valeur: ["🥐"]
	},
	{
		id: "celebration-fanfare",
		emplacement: "celebration",
		nom: "Célébration : fanfare",
		prix: 600,
		valeur: ["🎺"]
	},
	{
		id: "tete-aucun",
		emplacement: "tete",
		nom: "Tête nue",
		prix: 0,
		valeur: []
	},
	{
		id: "tete-beret",
		emplacement: "tete",
		nom: "Béret",
		prix: 90,
		valeur: ["#A93A2C"]
	},
	{
		id: "tete-bonnet",
		emplacement: "tete",
		nom: "Bonnet à pompon",
		prix: 110,
		valeur: ["#3F6C9A", "#F2E8D5"]
	},
	{
		id: "tete-paille",
		emplacement: "tete",
		nom: "Chapeau de paille",
		prix: 150,
		valeur: ["#D9B566", "#A93A2C"]
	},
	{
		id: "tete-journal",
		emplacement: "tete",
		nom: "Chapeau en papier journal",
		prix: 180,
		valeur: ["#EFE9DA"]
	},
	{
		id: "tete-casserole",
		emplacement: "tete",
		nom: "Casserole",
		prix: 280,
		valeur: ["#B9BEC4"]
	},
	{
		id: "tete-cone",
		emplacement: "tete",
		nom: "Plot de chantier",
		prix: 380,
		valeur: ["#E8622A", "#F7F3EA"]
	},
	{
		id: "tete-bonnet-douche",
		emplacement: "tete",
		nom: "Bonnet de douche",
		prix: 60,
		valeur: ["#8FC7D8", "#F7F3EA"]
	},
	{
		id: "tete-bob",
		emplacement: "tete",
		nom: "Bob à rayures",
		prix: 70,
		valeur: ["#F2E8D5", "#3F6C9A"]
	},
	{
		id: "tete-cocotte",
		emplacement: "tete",
		nom: "Cocotte en papier",
		prix: 90,
		valeur: ["#F4EFE2", "#C4452F"]
	},
	{
		id: "tete-passoire",
		emplacement: "tete",
		nom: "Passoire",
		prix: 100,
		valeur: ["#C9CDD1"]
	},
	{
		id: "tete-oreilles-chat",
		emplacement: "tete",
		nom: "Oreilles de chat",
		prix: 100,
		valeur: ["#3A2C26", "#E9A3A0"]
	},
	{
		id: "tete-casque-chantier",
		emplacement: "tete",
		nom: "Casque de chantier",
		prix: 100,
		valeur: ["#F2B61E"]
	},
	{
		id: "tete-bigoudis",
		emplacement: "tete",
		nom: "Bigoudis",
		prix: 110,
		valeur: ["#E58FA6", "#7FBFB0"]
	},
	{
		id: "tete-melon",
		emplacement: "tete",
		nom: "Chapeau melon",
		prix: 120,
		valeur: ["#2E2A2B", "#5B4A44"]
	},
	{
		id: "tete-helice",
		emplacement: "tete",
		nom: "Casquette à hélice",
		prix: 130,
		valeur: [
			"#C4452F",
			"#EDC25E",
			"#3F6C9A"
		]
	},
	{
		id: "tete-fleurs",
		emplacement: "tete",
		nom: "Couronne de fleurs",
		prix: 140,
		valeur: [
			"#F7F3EA",
			"#D9536A",
			"#EDC25E"
		]
	},
	{
		id: "tete-pirate",
		emplacement: "tete",
		nom: "Chapeau de pirate en papier",
		prix: 140,
		valeur: ["#2F2B2C", "#F2E8D5"]
	},
	{
		id: "tete-toque",
		emplacement: "tete",
		nom: "Toque de chef",
		prix: 150,
		valeur: ["#FBF8F1"]
	},
	{
		id: "tete-haut-de-forme",
		emplacement: "tete",
		nom: "Haut-de-forme en carton",
		prix: 160,
		valeur: ["#C49A68", "#A93A2C"]
	},
	{
		id: "tete-chapka",
		emplacement: "tete",
		nom: "Chapka",
		prix: 170,
		valeur: ["#6E4A34", "#A98768"]
	},
	{
		id: "tete-pot-de-fleurs",
		emplacement: "tete",
		nom: "Pot de fleurs",
		prix: 180,
		valeur: ["#C06A42", "#D9536A"]
	},
	{
		id: "tete-abat-jour",
		emplacement: "tete",
		nom: "Abat-jour",
		prix: 190,
		valeur: ["#E9C987", "#A93A2C"]
	},
	{
		id: "tete-parapluie",
		emplacement: "tete",
		nom: "Chapeau parapluie",
		prix: 200,
		valeur: ["#C4452F", "#F7F3EA"]
	},
	{
		id: "tete-livres",
		emplacement: "tete",
		nom: "Pile de livres",
		prix: 210,
		valeur: [
			"#8E3B2E",
			"#3F6C9A",
			"#4F7A4E",
			"#C8963C",
			"#6B4A73"
		]
	},
	{
		id: "tete-croissant",
		emplacement: "tete",
		nom: "Croissant géant",
		prix: 240,
		valeur: ["#C9822F", "#F0CB86"]
	},
	{
		id: "tete-moulin",
		emplacement: "tete",
		nom: "Moulin à vent",
		prix: 280,
		valeur: [
			"#F4EDDD",
			"#8C4A32",
			"#F7F0DC"
		]
	},
	{
		id: "tete-pigeon",
		emplacement: "tete",
		nom: "Pigeon installé",
		prix: 300,
		valeur: ["#A9B2BF", "#3E8F78"]
	},
	{
		id: "tete-nid",
		emplacement: "tete",
		nom: "Nid avec ses locataires",
		prix: 320,
		valeur: ["#A97C48", "#F3CC4B"]
	},
	{
		id: "tete-gateau",
		emplacement: "tete",
		nom: "Gâteau d’anniversaire",
		prix: 360,
		valeur: ["#EE9DB4", "#FFF6E6"]
	},
	{
		id: "tete-bocal",
		emplacement: "tete",
		nom: "Bocal du poisson rouge",
		prix: 480,
		valeur: ["#EE6A25", "#8CCFE6"]
	},
	{
		id: "tete-facettes",
		emplacement: "tete",
		nom: "Boule à facettes",
		prix: 550,
		valeur: ["#D5DAE2"]
	},
	{
		id: "tete-brioche",
		emplacement: "tete",
		nom: "Couronne de brioche",
		prix: 600,
		valeur: ["#D08A3C"],
		horsVente: true
	},
	{
		id: "tete-canotier",
		emplacement: "tete",
		nom: "Canotier de gondolier",
		prix: 200,
		valeur: ["#E8CF92", "#B5362B"],
		aGagner: "en finissant l’Italie"
	},
	{
		id: "tete-tour-baguettes",
		emplacement: "tete",
		nom: "Tour en baguettes",
		prix: 300,
		valeur: ["#D49A4E"],
		aGagner: "en finissant Paris"
	},
	{
		id: "tete-theiere",
		emplacement: "tete",
		nom: "Théière de cinq heures",
		prix: 350,
		valeur: ["#F7F3EA", "#2F5597"],
		aGagner: "en finissant Londres"
	},
	{
		id: "tete-lezard",
		emplacement: "tete",
		nom: "Lézard en mosaïque",
		prix: 350,
		valeur: [
			"#2F8FA6",
			"#EDC25E",
			"#D9733A",
			"#5FA35A"
		],
		aGagner: "en finissant Barcelone"
	},
	{
		id: "tete-gratte-ciel",
		emplacement: "tete",
		nom: "Couronne de gratte-ciel en carton",
		prix: 350,
		valeur: ["#C49A68", "#4A4038"],
		aGagner: "en finissant New York"
	},
	{
		id: "tete-bretzel",
		emplacement: "tete",
		nom: "Bretzel géant",
		prix: 350,
		valeur: ["#9A4E1E", "#4F6FA3"],
		aGagner: "en finissant Berlin"
	},
	{
		id: "tete-chat",
		emplacement: "tete",
		nom: "Chat porte-bonheur",
		prix: 350,
		valeur: ["#FBF7EF", "#C4352B"],
		aGagner: "en finissant Tokyo"
	},
	{
		id: "tete-lutin",
		emplacement: "tete",
		nom: "Bonnet de lutin",
		prix: 400,
		valeur: ["#2F7A46", "#C4452F"],
		aGagner: "au village de Noël"
	},
	{
		id: "tete-paillettes",
		emplacement: "tete",
		nom: "Chapeau pointu à paillettes",
		prix: 400,
		valeur: ["#2B3A7A", "#E8B93A"],
		aGagner: "au Réveillon"
	},
	{
		id: "visage-aucun",
		emplacement: "visage",
		nom: "Visage nu",
		prix: 0,
		valeur: []
	},
	{
		id: "visage-nez-rouge",
		emplacement: "visage",
		nom: "Nez rouge",
		prix: 60,
		valeur: ["#D92B2B"]
	},
	{
		id: "visage-rondes",
		emplacement: "visage",
		nom: "Lunettes rondes",
		prix: 70,
		valeur: ["#C9A24A"]
	},
	{
		id: "visage-moustache-carton",
		emplacement: "visage",
		nom: "Moustache en carton",
		prix: 80,
		valeur: ["#7A4E2C"]
	},
	{
		id: "visage-soleil",
		emplacement: "visage",
		nom: "Lunettes de soleil",
		prix: 90,
		valeur: ["#1D1B1E", "#16181C"]
	},
	{
		id: "visage-trois-d",
		emplacement: "visage",
		nom: "Lunettes de cinéma en relief",
		prix: 100,
		valeur: [
			"#F3EEE2",
			"#E0342E",
			"#28B7D6"
		]
	},
	{
		id: "visage-coeurs",
		emplacement: "visage",
		nom: "Lunettes cœurs",
		prix: 110,
		valeur: ["#E23A6B", "#F58BA8"]
	},
	{
		id: "visage-etoiles",
		emplacement: "visage",
		nom: "Lunettes étoiles",
		prix: 120,
		valeur: ["#F0B323", "#F6D36A"]
	},
	{
		id: "visage-guidon",
		emplacement: "visage",
		nom: "Moustache en guidon",
		prix: 140,
		valeur: ["#4A2C1B"]
	},
	{
		id: "visage-sourcils",
		emplacement: "visage",
		nom: "Sourcils fâchés en carton",
		prix: 150,
		valeur: ["#3A2C26"]
	},
	{
		id: "visage-monocle",
		emplacement: "visage",
		nom: "Monocle",
		prix: 160,
		valeur: ["#D2A544"]
	},
	{
		id: "visage-loupe",
		emplacement: "visage",
		nom: "Loupe de détective",
		prix: 180,
		valeur: ["#6B3F25", "#C79A3F"]
	},
	{
		id: "visage-piscine",
		emplacement: "visage",
		nom: "Lunettes de piscine",
		prix: 200,
		valeur: ["#1F5FA8", "#E8EDF2"]
	},
	{
		id: "visage-aviatrice",
		emplacement: "visage",
		nom: "Lunettes d’aviatrice",
		prix: 210,
		valeur: ["#6E4327", "#C79A3F"]
	},
	{
		id: "visage-barbe-coton",
		emplacement: "visage",
		nom: "Barbe en coton",
		prix: 230,
		valeur: ["#F7F6F2"]
	},
	{
		id: "visage-essuie-glace",
		emplacement: "visage",
		nom: "Lunettes à essuie-glaces",
		prix: 420,
		valeur: ["#C4452F", "#BFE3F5"]
	},
	{
		id: "geste-poing",
		emplacement: "geste",
		nom: "Poings fermés",
		prix: 0,
		valeur: ["Victory"]
	},
	{
		id: "geste-v",
		emplacement: "geste",
		nom: "V de la victoire",
		prix: 140,
		valeur: ["VictoryV"],
		bientot: true
	},
	{
		id: "geste-rock",
		emplacement: "geste",
		nom: "Signe des rockeurs",
		prix: 240,
		valeur: ["VictoryRock"],
		bientot: true
	},
	{
		id: "geste-shaka",
		emplacement: "geste",
		nom: "Pouce et petit doigt",
		prix: 180,
		valeur: ["VictoryShaka"],
		bientot: true
	}
];
Object.fromEntries(EMPLACEMENTS.map((e) => [e, CATALOGUE.find((a) => a.emplacement === e && a.prix === 0).id]));
// src/engine/achats/offres.ts
/** Du plus petit au plus grand : le confetti y coûte de moins en moins cher. */
var CONFETTIS = [
	{
		id: "confettis_400",
		nom: "Poignée",
		confettis: 400,
		prixEssai: 1.99
	},
	{
		id: "confettis_1100",
		nom: "Sachet",
		confettis: 1100,
		prixEssai: 4.99
	},
	{
		id: "confettis_2400",
		nom: "Seau",
		confettis: 2400,
		prixEssai: 9.99
	},
	{
		id: "confettis_5200",
		nom: "Canon",
		confettis: 5200,
		prixEssai: 19.99
	},
	{
		id: "confettis_30000",
		nom: "Camion",
		confettis: 3e4,
		prixEssai: 99.99
	}
];
var PACKS = [{
	id: "pack_cuisine_en_colere",
	nom: "Cuisine en colère",
	accroche: "Une tenue complète, casserole comprise.",
	articles: [
		"tete-casserole",
		"visage-moustache-carton",
		"echarpe-rayee",
		"pancarte-gouters"
	],
	prixEssai: 2.99
}, {
	id: "pack_fins_de_mois",
	nom: "Fins de mois",
	accroche: "Quatre pancartes pour râler jusqu’au 31.",
	articles: [
		"pancarte-frigo",
		"pancarte-factures",
		"pancarte-loyer",
		"pancarte-mois"
	],
	prixEssai: 1.99
}];
var OFFRES = [...CONFETTIS, ...PACKS];
/**
* Pour essayer toute la boutique sans payer (demande de Guigz, 27 décembre, conception §23.63) : des confettis à dépenser et un
* pack à porter. Jamais en vente : il n'arrive que par un code promo.
*/
var KIT_TESTEUR = {
	id: "kit_testeur",
	nom: "Kit du testeur",
	confettis: 1100,
	articles: PACKS[0].articles,
	prixEssai: 0
};
var offre = (id) => [...OFFRES, KIT_TESTEUR].find((o) => o.id === id);
var rachetable = (o) => "confettis" in o;
// src/serveur/google-play.ts
var JETONS = "https://oauth2.googleapis.com/token";
var b64 = (o) => btoa(String.fromCharCode(...o)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
var texte$1 = (o) => b64(new TextEncoder().encode(JSON.stringify(o)));
var GooglePlay = class {
	env;
	acces = {
		jeton: "",
		jusqua: 0
	};
	constructor(env) {
		this.env = env;
	}
	get ouvert() {
		return !!(this.env.PLAY_PAQUET && this.env.PLAY_COMPTE && this.env.PLAY_CLE);
	}
	get reel() {
		return this.env.PLAY_REEL === "oui";
	}
	/**
	* L'achat de ce jeton, ou null si Google ne le connaît pas ; échoue si Google est injoignable. La question porte toujours sur
	* notre paquet : un reçu d'un autre jeu y est inconnu.
	*/
	async lire(jeton, rachetable) {
		const r = await this.appeler(`productsv2/tokens/${encodeURIComponent(jeton)}`);
		if ([
			400,
			404,
			410
		].includes(r.status)) return null;
		if (!r.ok) throw new Error(`Google Play : ${r.status}`);
		const a = await r.json();
		const lignes = a.productLineItem ?? [];
		const etat = lignes.length > 0 && lignes.every((l) => l.productOfferDetails?.refundableQuantity === 0) ? "CANCELLED" : a.purchaseStateContext?.purchaseState;
		return {
			etat: etat === "PURCHASED" ? "paye" : etat === "PENDING" ? "attente" : "annule",
			produits: lignes.flatMap((l) => l.productId ? [l.productId] : []),
			compte: a.obfuscatedExternalAccountId ?? "",
			essai: !!a.testPurchaseContext,
			confirme: rachetable ? lignes[0]?.productOfferDetails?.consumptionState === "CONSUMPTION_STATE_CONSUMED" : a.acknowledgementState === "ACKNOWLEDGEMENT_STATE_ACKNOWLEDGED"
		};
	}
	/**
	* Sans cette confirmation sous trois jours, Google rembourse le joueur et annule l'achat. Un produit rachetable est
	* « consommé », ce qui le confirme aussi : sinon Google refuserait d'en vendre un deuxième.
	*/
	async confirmer(produit, jeton, rachetable) {
		const r = await this.appeler(`products/${encodeURIComponent(produit)}/tokens/${encodeURIComponent(jeton)}:${rachetable ? "consume" : "acknowledge"}`, {
			method: "POST",
			body: rachetable ? void 0 : "{}"
		});
		if (!r.ok) throw new Error(`Google Play : ${r.status}`);
	}
	/**
	* Jetons des achats remboursés, annulés ou contestés à la banque ces trente derniers jours. Le compte de service doit pouvoir
	* lire les données financières dans la Play Console. https://developers.google.com/android-publisher/voided-purchases
	*/
	async rembourses() {
		const jetons = [];
		let page = "";
		do {
			const r = await this.appeler(`voidedpurchases${page && `?token=${encodeURIComponent(page)}`}`);
			if (!r.ok) throw new Error(`Google Play : ${r.status}`);
			const l = await r.json();
			jetons.push(...(l.voidedPurchases ?? []).flatMap((x) => x.purchaseToken ? [x.purchaseToken] : []));
			page = l.tokenPagination?.nextPageToken ?? "";
		} while (page);
		return jetons;
	}
	async appeler(chemin, options = {}) {
		const adresse = `https://androidpublisher.googleapis.com/androidpublisher/v3/applications/${encodeURIComponent(this.env.PLAY_PAQUET)}/purchases/${chemin}`;
		return fetch(adresse, {
			...options,
			headers: {
				Authorization: `Bearer ${await this.autorisation()}`,
				"Content-Type": "application/json"
			}
		});
	}
	async autorisation() {
		if (Date.now() < this.acces.jusqua) return this.acces.jeton;
		const t = Math.floor(Date.now() / 1e3);
		const debut = `${texte$1({
			alg: "RS256",
			typ: "JWT"
		})}.${texte$1({
			iss: this.env.PLAY_COMPTE,
			scope: "https://www.googleapis.com/auth/androidpublisher",
			aud: JETONS,
			iat: t,
			exp: t + 3600
		})}`;
		const der = atob(this.env.PLAY_CLE.replace(/\\n/g, "").replace(/-----[^-]+-----/g, "").replace(/\s/g, ""));
		const algo = {
			name: "RSASSA-PKCS1-v1_5",
			hash: "SHA-256"
		};
		const cle = await crypto.subtle.importKey("pkcs8", Uint8Array.from(der, (c) => c.charCodeAt(0)), algo, false, ["sign"]);
		const signature = b64(new Uint8Array(await crypto.subtle.sign(algo.name, cle, new TextEncoder().encode(debut))));
		const r = await fetch(JETONS, {
			method: "POST",
			body: new URLSearchParams({
				grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
				assertion: `${debut}.${signature}`
			})
		});
		if (!r.ok) throw new Error(`Google, autorisation : ${r.status}`);
		const recu = await r.json();
		this.acces = {
			jeton: recu.access_token,
			jusqua: Date.now() + (recu.expires_in - 60) * 1e3
		};
		return this.acces.jeton;
	}
};
// src/serveur/achats.ts
/** Numéro d'achat donné au jeu : le début de l'empreinte du jeton. */
var numeroAchat = (cle) => String(cle).slice(0, 16);
var refuser$3 = (refus, status) => ({
	corps: { refus },
	status
});
var Achats = class {
	sql;
	signer;
	play;
	/** Prochaine demande à Google de la liste des remboursements. */
	prochainReleve = 0;
	constructor(sql, env, signer) {
		this.sql = sql;
		this.signer = signer;
		this.play = new GooglePlay(env);
		this.sql.exec("CREATE TABLE IF NOT EXISTS achat (cle TEXT PRIMARY KEY, compte TEXT NOT NULL, produit TEXT NOT NULL, essai INTEGER NOT NULL, date INTEGER NOT NULL)");
		this.sql.exec("CREATE INDEX IF NOT EXISTS achat_compte ON achat (compte)");
		this.sql.exec("CREATE TABLE IF NOT EXISTS achat_rembourse (cle TEXT PRIMARY KEY, date INTEGER NOT NULL)");
	}
	async lister(compte) {
		await this.relever();
		return {
			corps: {
				achats: this.sql.exec("SELECT a.cle, a.produit, r.cle AS rembourse FROM achat a LEFT JOIN achat_rembourse r ON r.cle = a.cle WHERE a.compte = ? ORDER BY a.date", compte).toArray().map((l) => ({
					id: numeroAchat(l.cle),
					produit: l.produit,
					...l.rembourse ? { rembourse: true } : {}
				})),
				caisse: this.caisse(compte)
			},
			status: 200
		};
	}
	/**
	* Note les achats que Google a remboursés, au plus une fois par heure pour tout le jeu. Google garde sa liste trente jours : il
	* suffit qu'un joueur ouvre la boutique dans le mois. S'il ne répond pas, la boutique marche quand même et on réessaie bientôt.
	*/
	async relever() {
		if (!this.play.ouvert || Date.now() < this.prochainReleve) return;
		this.prochainReleve = Date.now() + REGLES_ACHATS.releveMs;
		try {
			for (const jeton of await this.play.rembourses()) {
				const cle = await this.signer(`achat:${jeton}`);
				this.sql.exec("INSERT OR IGNORE INTO achat_rembourse SELECT cle, ? FROM achat WHERE cle = ?", Date.now(), cle);
			}
		} catch {
			this.prochainReleve = Date.now() + REGLES_ACHATS.releveRateMs;
		}
	}
	/**
	* Pendant le test fermé, la vraie fenêtre de Google ne s'ouvre qu'à ceux qui ont utilisé un code de testeur : tout autre joueur
	* de la même version y serait débité.
	*/
	caisse(compte) {
		if (!this.play.ouvert) return "fermee";
		if (this.play.reel) return "ouverte";
		return this.sql.exec("SELECT 1 AS oui FROM achat WHERE compte = ? AND produit = ? AND essai = ?", compte, KIT_TESTEUR.id, 2).toArray().length ? "essai" : "fermee";
	}
	/** Contrôle un achat chez Google, l'enregistre, puis le confirme. Le même envoi peut être refait sans risque. */
	async enregistrer(compte, produit, jeton) {
		if (!this.play.ouvert) return refuser$3("indisponible", 503);
		const o = typeof produit === "string" ? offre(produit) : void 0;
		if (!o || typeof jeton !== "string" || !jeton || jeton.length > 1e3) return refuser$3("illisible", 400);
		const cle = await this.signer(`achat:${jeton}`);
		if (this.sql.exec("SELECT 1 AS oui FROM achat_rembourse WHERE cle = ?", cle).toArray().length) return refuser$3("achat", 403);
		let achat;
		try {
			achat = await this.play.lire(jeton, rachetable(o));
		} catch {
			return refuser$3("google", 502);
		}
		if (!achat || achat.etat === "annule" || !achat.produits.includes(o.id)) return refuser$3("achat", 403);
		if (achat.compte !== compte) return refuser$3("autre-compte", 403);
		if (achat.etat === "attente") return refuser$3("attente", 409);
		if (!achat.essai && !this.play.reel) return refuser$3("ferme", 403);
		this.sql.exec("INSERT OR IGNORE INTO achat VALUES (?, ?, ?, ?, ?)", cle, compte, o.id, achat.essai ? 1 : 0, Date.now());
		if (!achat.confirme) try {
			await this.play.confirmer(o.id, jeton, rachetable(o));
		} catch {
			return refuser$3("google", 502);
		}
		return {
			corps: {
				fait: true,
				id: numeroAchat(cle)
			},
			status: 200
		};
	}
	oublier(compte) {
		this.sql.exec("DELETE FROM achat_rembourse WHERE cle IN (SELECT cle FROM achat WHERE compte = ?)", compte);
		this.sql.exec("DELETE FROM achat WHERE compte = ?", compte);
	}
};
// src/engine/achats/codes.ts
/** Ni 0, O, 1, I ou L : on les confond en recopiant. */
var LETTRES = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
/** « beta-2027 » et « BETA 2027 » sont le même code. */
var normaliserCode = (brut) => (typeof brut === "string" ? brut.slice(0, 60) : "").normalize("NFD").toUpperCase().replace(/[^A-Z0-9]/g, "");
/** « K7MP-X2RT ». `octets` vient d'un vrai hasard : un code ne doit pas se deviner. */
function tirerCode(octets) {
	let c = "";
	while (c.length < REGLES_CODES.longueur) {
		const o = octets();
		if (o < 248) c += LETTRES[o % 31];
	}
	return `${c.slice(0, 4)}-${c.slice(4)}`;
}
var dans = (n, max) => typeof n === "number" && Number.isInteger(n) && n >= 1 && n <= max;
/** Demande vérifiée, ou null si elle ne tient pas debout. */
function relireLot(brut) {
	const b = brut && typeof brut === "object" ? brut : {};
	const nom = typeof b.nom === "string" ? b.nom.trim().slice(0, REGLES_CODES.nomMax) : "";
	const mot = normaliserCode(b.mot);
	if (!nom || typeof b.produit !== "string" || !offre(b.produit)) return null;
	if (mot && (mot.length < REGLES_CODES.motMin || mot.length > REGLES_CODES.motMax)) return null;
	const nombre = mot ? 1 : b.nombre;
	if (!dans(nombre, REGLES_CODES.nombreMax) || !dans(b.usages, REGLES_CODES.usagesMax) || !dans(b.jours, REGLES_CODES.joursMax)) return null;
	return {
		nom,
		produit: b.produit,
		nombre,
		usages: b.usages,
		jours: b.jours,
		mot
	};
}
/** Pourquoi ce code ne marche pas pour ce joueur, ou null. Un lot ne sert qu'une fois par compte et par appareil. */
function refusCode(lot, deja, maintenant) {
	if (!lot) return "code";
	if (lot.arrete) return "arrete";
	if (lot.expire <= maintenant) return "expire";
	if (deja.compte) return "compte";
	if (deja.appareil) return "appareil";
	return deja.utilises >= lot.usages ? "epuise" : null;
}
// src/engine/mesures/mesures.ts
var UUID$1 = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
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
	if (!o || typeof o.id !== "string" || !UUID$1.test(o.id)) return null;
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
	if (!o || typeof o.id !== "string" || !UUID$1.test(o.id)) return null;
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
	if (!o || typeof o.id !== "string" || !UUID$1.test(o.id)) return null;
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
	canards: "Canards",
	meule: "Meule de fromage",
	chute: "Piano tombé",
	horloge: "Horloge",
	trottoir: "Objet du trottoir"
};
var nomCause = (c) => CAUSES[c] ?? c;
// src/serveur/mesures.ts
var ok$1 = (corps) => ({
	corps,
	status: 200
});
var refuser$2 = (refus, status) => ({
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
		if (action !== "tableau" && action !== "ranger") return refuser$2("inconnu", 404);
		if (!this.empreinteCle || await empreinte(String(recu.cle ?? "")) !== this.empreinteCle) return refuser$2("cle", 403);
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
		return ok$1({ fait: true });
	}
	garderIdee(recu) {
		const i = relireIdee(recu);
		if (!i) return refuser$2("illisible", 400);
		if (this.compter("idee", this.jour) >= REGLES_MESURES.ideesParJour || !this.permis(2)) return refuser$2("plein", 429);
		this.sql.exec("INSERT OR IGNORE INTO idee VALUES (?, ?, ?, ?, ?, ?, 'nouvelle')", i.id, this.jour, i.sorte, i.texte, i.version, i.appareil);
		return ok$1({ fait: true });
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
		return ok$1({
			resume: resumer(courses, visites, faits, this.jour, jours),
			partiel: courses.length >= REGLES_MESURES.lignesLues || visites.length >= REGLES_MESURES.lignesLues || this.ecritures + 4 > REGLES_MESURES.ecrituresParJour,
			erreurs: this.sql.exec("SELECT * FROM erreur ORDER BY reglee, derniere DESC, n DESC LIMIT 50").toArray(),
			idees: this.sql.exec("SELECT * FROM idee ORDER BY etat <> 'nouvelle', jour DESC, rowid DESC LIMIT 200").toArray()
		});
	}
	ranger({ quoi, id, etat }) {
		if (typeof id !== "string") return refuser$2("illisible", 400);
		if (quoi === "erreur") this.sql.exec("UPDATE erreur SET reglee = ? WHERE cle = ?", etat === "reglee" ? 1 : 0, id);
		else if (quoi === "idee" && ETATS_IDEE.some((e) => e === etat)) this.sql.exec("UPDATE idee SET etat = ? WHERE id = ?", String(etat), id);
		else return refuser$2("illisible", 400);
		return ok$1({ fait: true });
	}
};
async function empreinte(texte) {
	const o = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(texte));
	return [...new Uint8Array(o)].map((x) => x.toString(16).padStart(2, "0")).join("");
}
// src/serveur/codes.ts
var refuser$1 = (refus, status) => ({
	corps: { refus },
	status
});
var JOUR$1 = 864e5;
var HEURE = 36e5;
var hasard = () => crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(1))[0];
var Codes = class {
	sql;
	empreinteCle;
	signer;
	/** Codes faux essayés par compte dans l'heure, en mémoire : on ne devine pas un code en les essayant tous. */
	rates = /* @__PURE__ */ new Map();
	heure = 0;
	constructor(sql, empreinteCle, signer) {
		this.sql = sql;
		this.empreinteCle = empreinteCle;
		this.signer = signer;
		for (const t of [
			"lot_codes (id TEXT PRIMARY KEY, nom TEXT NOT NULL, produit TEXT NOT NULL, usages INTEGER NOT NULL, cree INTEGER NOT NULL, expire INTEGER NOT NULL, arrete INTEGER NOT NULL)",
			"code (cle TEXT PRIMARY KEY, lot TEXT NOT NULL, affiche TEXT NOT NULL)",
			"usage_code (code TEXT NOT NULL, lot TEXT NOT NULL, compte TEXT NOT NULL, appareil TEXT NOT NULL, achat TEXT NOT NULL, date INTEGER NOT NULL)"
		]) sql.exec(`CREATE TABLE IF NOT EXISTS ${t}`);
		sql.exec("CREATE INDEX IF NOT EXISTS code_lot ON code (lot)");
		sql.exec("CREATE INDEX IF NOT EXISTS usage_code_lot ON usage_code (lot)");
	}
	async utiliser(compte, brut, appareilRecu) {
		if (typeof appareilRecu !== "string" || !/^[0-9a-f-]{36}$/.test(appareilRecu)) return refuser$1("illisible", 400);
		const maintenant = Date.now();
		if (Math.floor(maintenant / HEURE) !== this.heure) {
			this.heure = Math.floor(maintenant / HEURE);
			this.rates.clear();
			this.oublierAppareils(maintenant);
		}
		if ((this.rates.get(compte) ?? 0) >= REGLES_CODES.essaisParHeure) return refuser$1("attends", 429);
		const code = normaliserCode(brut);
		const appareil = await this.signer(`appareil:${appareilRecu}`);
		const achat = await this.signer(`code:${code}:${compte}`);
		const lot = this.sql.exec("SELECT l.* FROM code c JOIN lot_codes l ON l.id = c.lot WHERE c.cle = ?", code).toArray()[0];
		const usages = lot ? this.sql.exec("SELECT code, compte, appareil FROM usage_code WHERE lot = ? AND (code = ? OR compte = ? OR appareil = ?)", lot.id, code, compte, appareil).toArray() : [];
		const deja = usages.some((u) => u.code === code && u.compte === compte);
		if (!deja) {
			const refus = refusCode(lot && {
				usages: Number(lot.usages),
				expire: Number(lot.expire),
				arrete: !!lot.arrete
			}, {
				utilises: usages.filter((u) => u.code === code).length,
				compte: usages.some((u) => u.compte === compte),
				appareil: usages.some((u) => u.appareil === appareil)
			}, maintenant);
			if (refus) {
				if (refus === "code") this.rates.set(compte, (this.rates.get(compte) ?? 0) + 1);
				return refuser$1(refus, 403);
			}
			this.sql.exec("INSERT INTO usage_code VALUES (?, ?, ?, ?, ?, ?)", code, lot.id, compte, appareil, achat, maintenant);
			this.sql.exec("INSERT OR IGNORE INTO achat VALUES (?, ?, ?, ?, ?)", achat, compte, lot.produit, 2, maintenant);
		}
		return {
			corps: {
				fait: true,
				id: numeroAchat(achat),
				produit: lot.produit,
				deja
			},
			status: 200
		};
	}
	/** Réservé à Guigz : même clé que son tableau de bord. */
	async gerer(recu) {
		if (!this.empreinteCle || await empreinte(String(recu.cle ?? "")) !== this.empreinteCle) return refuser$1("cle", 403);
		const maintenant = Date.now();
		this.oublierAppareils(maintenant);
		if (recu.faire === "arreter") this.sql.exec("UPDATE lot_codes SET arrete = 1 WHERE id = ?", String(recu.lot));
		else if (recu.faire === "creer") {
			const d = relireLot(recu.lot);
			if (!d) return refuser$1("illisible", 400);
			const existe = (cle) => this.sql.exec("SELECT 1 AS pris FROM code WHERE cle = ?", cle).toArray().length > 0;
			if (d.mot && existe(d.mot)) return refuser$1("pris", 409);
			const id = crypto.randomUUID();
			this.sql.exec("INSERT INTO lot_codes VALUES (?, ?, ?, ?, ?, ?, 0)", id, d.nom, d.produit, d.usages, maintenant, maintenant + d.jours * JOUR$1);
			for (let n = 0; n < d.nombre;) {
				const affiche = d.mot || tirerCode(hasard);
				if (existe(normaliserCode(affiche))) continue;
				this.sql.exec("INSERT INTO code VALUES (?, ?, ?)", normaliserCode(affiche), id, affiche);
				n++;
			}
		} else if (recu.faire !== "lister") return refuser$1("inconnu", 404);
		return {
			corps: { lots: this.lots() },
			status: 200
		};
	}
	/** Le compte s'en va : on oublie qui a utilisé le code. L'appareil reste reconnu jusqu'à la fin du lot. */
	oublier(compte) {
		this.sql.exec("UPDATE usage_code SET compte = '', achat = '' WHERE compte = ?", compte);
	}
	/** Un lot fini n'a plus besoin de reconnaître les appareils. */
	oublierAppareils(maintenant) {
		this.sql.exec("UPDATE usage_code SET appareil = '' WHERE appareil <> '' AND lot IN (SELECT id FROM lot_codes WHERE expire <= ?)", maintenant);
	}
	lots() {
		return this.sql.exec("SELECT * FROM lot_codes ORDER BY cree DESC, rowid DESC LIMIT ?", REGLES_CODES.lotsMontres).toArray().map((l) => ({
			id: String(l.id),
			nom: String(l.nom),
			produit: String(l.produit),
			usages: Number(l.usages),
			cree: Number(l.cree),
			expire: Number(l.expire),
			arrete: !!l.arrete,
			codes: this.sql.exec("SELECT c.affiche, COUNT(u.code) AS n FROM code c LEFT JOIN usage_code u ON u.lot = c.lot AND u.code = c.cle WHERE c.lot = ? GROUP BY c.cle ORDER BY c.affiche", l.id).toArray().map((c) => ({
				code: String(c.affiche),
				utilises: Number(c.n)
			}))
		}));
	}
};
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
* Échange le code donné par Google Play Jeux contre un jeton d'identité, ou null si Google refuse le code ou si le joueur
* n'a pas accepté de donner son identité (portée OPEN_ID) ; échoue si Google est injoignable.
* https://developer.android.com/games/pgs/android/server-access
*/
async function echangerCodeJeux(code, client, secret) {
	const r = await fetch("https://oauth2.googleapis.com/token", {
		method: "POST",
		body: new URLSearchParams({
			grant_type: "authorization_code",
			code,
			client_id: client,
			client_secret: secret,
			redirect_uri: ""
		})
	});
	if (r.status >= 500) throw new Error(`Google, échange du code : ${r.status}`);
	const { id_token } = await r.json();
	return r.ok && typeof id_token === "string" ? id_token : null;
}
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
var ok = (corps) => ({
	corps,
	status: 200
});
var refuser = (refus, status) => ({
	corps: { refus },
	status
});
var JOUR = 864e5;
var UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
var auHasard = () => [...crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(32))].map((x) => x.toString(16).padStart(2, "0")).join("");
var Comptes = class {
	sql;
	env;
	signer;
	achats;
	codes;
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
		this.achats = new Achats(sql, env, signer);
		this.codes = new Codes(sql, env.TABLEAU_CLE ?? "", signer);
	}
	modes() {
		return ok({ google: this.clients()[0] ?? null });
	}
	async traiter(action, recu) {
		if (action === "google") return this.parGoogle(recu);
		if (action === "jeux") return this.parJeux(recu);
		if (action === "codes") return this.codes.gerer(recu);
		if (![
			"lire",
			"sauver",
			"pseudo",
			"quitter",
			"supprimer",
			"achat",
			"achats",
			"code"
		].includes(action)) return refuser("inconnu", 404);
		const cle = await this.signer(`session:${String(recu.session ?? "")}`);
		const compte = this.sql.exec("SELECT c.*, s.expire FROM session s JOIN compte c ON c.id = s.compte WHERE s.cle = ? AND s.expire > ?", cle, Date.now()).toArray()[0];
		if (!compte) return refuser("session", 401);
		const id = String(compte.id);
		if (action === "quitter") {
			this.sql.exec("DELETE FROM session WHERE cle = ?", cle);
			return ok({ fait: true });
		}
		if (action === "supprimer") {
			this.sql.exec("DELETE FROM score WHERE joueur = ?", compte.joueur);
			this.sql.exec("DELETE FROM parcours WHERE joueur = ?", compte.joueur);
			this.sql.exec("DELETE FROM session WHERE compte = ?", id);
			this.sql.exec("DELETE FROM identite WHERE compte = ?", id);
			this.sql.exec("DELETE FROM pseudo WHERE compte = ?", id);
			this.achats.oublier(id);
			this.codes.oublier(id);
			this.sql.exec("DELETE FROM compte WHERE id = ?", id);
			return ok({ fait: true });
		}
		if (action === "achats") return this.achats.lister(id);
		if (action === "achat") return this.achats.enregistrer(id, recu.produit, recu.jeton);
		if (action === "code") return this.codes.utiliser(id, recu.code, recu.appareil);
		if (action === "pseudo") return this.choisirPseudo(id, String(compte.joueur), recu.pseudo);
		if (action === "lire") {
			const expire = Date.now() + REGLES_COMPTE.joursSession * JOUR;
			if (expire - Number(compte.expire) > JOUR) {
				this.sql.exec("UPDATE session SET expire = ? WHERE cle = ?", expire, cle);
				this.sql.exec("UPDATE compte SET vu = ? WHERE id = ?", Date.now(), id);
			}
			return ok({
				version: compte.version,
				envoi: compte.envoi,
				sauvegarde: compte.sauvegarde ? JSON.parse(String(compte.sauvegarde)) : null,
				pseudo: this.pseudoDe(id)
			});
		}
		if (recu.version !== compte.version) return refuser("version", 409);
		if (typeof recu.envoi !== "string" || !UUID.test(recu.envoi) || !recu.sauvegarde || typeof recu.sauvegarde !== "object") return refuser("illisible", 400);
		const articles = (s) => Number(s.articles) || 0;
		if (compte.sauvegarde && articles(recu.sauvegarde) < articles(JSON.parse(String(compte.sauvegarde)))) return refuser("ancien", 409);
		const livres = (s) => {
			const b = s.boutique;
			return [...Object.keys(b?.achatsLivres ?? {}), ...Object.keys(b?.achatsRembourses ?? {}).map((x) => `rembourse:${x}`)];
		};
		if (compte.sauvegarde) {
			const recus = new Set(livres(recu.sauvegarde));
			if (livres(JSON.parse(String(compte.sauvegarde))).some((x) => !recus.has(x))) return refuser("ancien", 409);
		}
		const version = Number(compte.version) + 1;
		this.sql.exec("UPDATE compte SET sauvegarde = ?, version = ?, envoi = ?, vu = ? WHERE id = ?", JSON.stringify(recu.sauvegarde), version, recu.envoi, Date.now(), id);
		return ok({ version });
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
		if (refus) return refuser(refus, 422);
		if (!nomAcceptable(nom)) return refuser("nom", 422);
		const cle = clePseudo(nom);
		if (this.sql.exec("SELECT 1 AS pris FROM pseudo WHERE cle = ? AND compte <> ?", cle, compte).toArray().length) return refuser("pris", 409);
		this.sql.exec("INSERT INTO pseudo VALUES (?, ?, ?) ON CONFLICT (compte) DO UPDATE SET cle = excluded.cle, nom = excluded.nom", cle, compte, nom);
		this.sql.exec("UPDATE score SET nom = ? WHERE joueur = ?", nom, joueur);
		this.sql.exec("UPDATE parcours SET nom = ? WHERE joueur = ?", nom, joueur);
		return ok({ pseudo: nom });
	}
	clients() {
		return (this.env.GOOGLE_CLIENTS ?? "").split(",").map((c) => c.trim()).filter(Boolean);
	}
	async parGoogle({ jeton, joueur }) {
		if (!this.clients().length) return refuser("indisponible", 503);
		if (typeof jeton !== "string") return refuser("illisible", 400);
		let google;
		try {
			google = await verifierGoogle(jeton, this.clients());
		} catch {
			return refuser("google", 502);
		}
		if (!google) return refuser("google", 403);
		return this.connecter("google", await this.signer(`google:${google}`), joueur);
	}
	/**
	* Google Play Jeux : l'application envoie un code à usage unique, échangé ici contre un jeton Google ordinaire. Même
	* numéro Google, donc même compte que « Se connecter avec Google » : la progression du site se retrouve.
	*/
	async parJeux({ code, joueur }) {
		const client = this.clients()[0];
		if (!client || !this.env.GOOGLE_SECRET) return refuser("indisponible", 503);
		if (typeof code !== "string" || !code) return refuser("illisible", 400);
		let jeton;
		try {
			jeton = await echangerCodeJeux(code, client, this.env.GOOGLE_SECRET);
		} catch {
			return refuser("google", 502);
		}
		return jeton ? this.parGoogle({
			jeton,
			joueur
		}) : refuser("google", 403);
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
			const libre = typeof joueur === "string" && UUID.test(joueur) && !this.sql.exec("SELECT 1 AS pris FROM compte WHERE joueur = ?", joueur).toArray().length;
			this.sql.exec("INSERT INTO compte VALUES (?, ?, ?, ?, 0, '', '')", compte, libre ? joueur : crypto.randomUUID(), maintenant, maintenant);
			this.sql.exec("INSERT INTO identite VALUES (?, ?, ?)", sorte, identite, compte);
		}
		this.sql.exec("DELETE FROM session WHERE expire < ?", maintenant);
		this.sql.exec("INSERT INTO session VALUES (?, ?, ?)", cle, compte, maintenant + REGLES_COMPTE.joursSession * JOUR);
		return ok({
			session,
			compte,
			joueur: this.sql.exec("SELECT joueur FROM compte WHERE id = ?", compte).toArray()[0].joueur,
			pseudo: this.pseudoDe(compte),
			nouveau
		});
	}
};
// src/serveur/controle.ts
var estNiveau = (n) => typeof n === "string" && Object.hasOwn(NIVEAUX_COURSE, n);
var estVille = (v) => typeof v === "string" && VILLES_RECORDS.includes(v);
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
	if (ecoule > c.delaiEnvoi || Math.min(ecoule, c.dureeJeton) < dureeMin(niveau, metres) * c.margeTemps) return null;
	return {
		score,
		metres,
		meteo
	};
}
// src/serveur/modeles.ts
/** Des fichiers dans une base : une ligne a une taille limitée, chaque fichier est donc rangé en morceaux. */
var Fichiers = class {
	sql;
	constructor(sql) {
		this.sql = sql;
		sql.exec("CREATE TABLE IF NOT EXISTS morceau (nom TEXT NOT NULL, rang INTEGER NOT NULL, octets BLOB NOT NULL, PRIMARY KEY (nom, rang))");
	}
	lire(nom) {
		const morceaux = this.sql.exec("SELECT octets FROM morceau WHERE nom = ? ORDER BY rang", nom).toArray();
		return morceaux.length ? new Blob(morceaux.map((m) => m.octets)) : null;
	}
	/** Sans attente entre les écritures, les morceaux sont gardés tous ensemble ou pas du tout. */
	ecrire(nom, fichier) {
		this.sql.exec("DELETE FROM morceau WHERE nom = ?", nom);
		for (let rang = 0; rang * REGLES_MODELES.morceau < fichier.byteLength; rang++) this.sql.exec("INSERT INTO morceau VALUES (?, ?, ?)", nom, rang, fichier.slice(rang * REGLES_MODELES.morceau, (rang + 1) * REGLES_MODELES.morceau));
	}
};
/** Un ancien modèle reste servi : une page ouverte avant la mise à jour peut encore le demander. */
var RangementModeles = class extends Fichiers {
	attendus;
	constructor(sql, attendus) {
		super(sql);
		this.attendus = attendus;
	}
	async ranger(nom, fichier) {
		if (!Object.hasOwn(this.attendus, nom)) return false;
		if ([...new Uint8Array(await crypto.subtle.digest("SHA-256", fichier))].map((x) => x.toString(16).padStart(2, "0")).join("") !== this.attendus[nom]) return false;
		this.ecrire(nom, fichier);
		return true;
	}
};
// src/serveur/maj.ts
var EMPREINTE = /^[0-9a-f]{64}$/;
function estLivraison(x) {
	const l = x;
	return !!l && typeof l.version === "string" && Number.isInteger(l.date) && typeof l.natif === "string" && /^https:\/\//.test(l.apk) && Array.isArray(l.fichiers) && l.fichiers.some(([nom]) => nom === "index.html") && l.fichiers.every(([nom, empreinte, octets]) => typeof nom === "string" && EMPREINTE.test(empreinte) && Number.isInteger(octets));
}
var RangementMaj = class extends Fichiers {
	constructor(sql) {
		super(sql);
		sql.exec("CREATE TABLE IF NOT EXISTS livraison (date INTEGER PRIMARY KEY, texte TEXT NOT NULL)");
	}
	derniere() {
		return this.livraisons()[0] ?? null;
	}
	ranger(empreinte, fichier) {
		this.ecrire(empreinte, fichier);
	}
	/** Publie la version, ou renvoie les fichiers qui manquent encore. Null : une version plus récente est déjà là. */
	publier(l) {
		const actuelle = this.derniere();
		if (actuelle && actuelle.date > l.date) return null;
		const presents = new Set(this.sql.exec("SELECT DISTINCT nom FROM morceau").toArray().map((x) => x.nom));
		const manquants = [...new Set(l.fichiers.map(([, empreinte]) => empreinte))].filter((e) => !presents.has(e));
		if (manquants.length) return manquants;
		this.sql.exec("INSERT OR REPLACE INTO livraison VALUES (?, ?)", l.date, JSON.stringify(l));
		this.sql.exec("DELETE FROM livraison WHERE date NOT IN (SELECT date FROM livraison ORDER BY date DESC LIMIT ?)", REGLES_MAJ.gardees);
		const utiles = new Set(this.livraisons().flatMap((v) => v.fichiers.map(([, empreinte]) => empreinte)));
		for (const nom of presents) if (!utiles.has(nom)) this.sql.exec("DELETE FROM morceau WHERE nom = ?", nom);
		return [];
	}
	livraisons() {
		return this.sql.exec("SELECT texte FROM livraison ORDER BY date DESC").toArray().map((x) => JSON.parse(x.texte));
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
	const fichiers = /^\/(modeles|maj)\//.exec(new URL(demande.url).pathname)?.[1];
	if (fichiers) return env.MODELES ? env.MODELES.get(env.MODELES.idFromName(fichiers === "maj" ? "maj" : "tous")).fetch(demande) : repondre({ refus: "indisponible" }, 503);
	return env.CLASSEMENT.get(env.CLASSEMENT.idFromName("mondial")).fetch(demande);
} };
var CETTE_RUE = "saison = ? AND niveau = ? AND ville = ? AND meteo = ?";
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
var tropLourd = (demande) => !(Number(demande.headers.get("Content-Length") ?? NaN) <= REGLES_MODELES.tailleMax);
/** Le nom suit le contenu : le fichier peut être gardé sans jamais être redemandé. */
var fichierFige = (fichier) => new Response(fichier, { headers: {
	...ENTETES,
	"Content-Type": "application/octet-stream",
	"Cache-Control": "public, max-age=31536000, immutable",
	"X-Robots-Tag": "noindex"
} });
/**
* Bases de fichiers : une pour les modèles scellés, une autre pour les mises à jour de l'application d'essai. La liste des
* modèles attendus et l'empreinte de la clé des mises à jour sont écrites à la compilation (vite.serveur.config.ts).
*/
var Modeles = class {
	etat;
	rangement;
	limiteur = new Limiteur(REGLES_MODELES.demandesParMinute);
	limiteurMaj = new Limiteur(REGLES_MAJ.demandesParMinute);
	maj;
	constructor(etat, _env = {}, attendus = {
		"agente-corps-far-geometry-b6ef45ebb6e1.modele": "c5c5e73659365f56b8484da4779a04ddc7dd66ed99a9a8d369196ccd20cb41a7",
		"agente-corps-mobile-70d640d9605b.modele": "a0579cc95ab314c5eb99292116220759e5114d8aa0c07f6c85067eda6f215e2a",
		"agente-corps-shadow-geometry-e9cb69a11ebb.modele": "e567ee361ba0519c96fe73c5de2f0545b4f12633b985c861908db6606dde38bb",
		"barcelone-agent-far-geometry-faaf87137c17.modele": "f0cb85a1d9d9754d18848253a1557438732653349fc64a9626cb52354a2adb63",
		"barcelone-agent-mobile-f846fbe530d3.modele": "977adafbd45e6ead7c76650958f355aab14e2e169c3f3d992cea055039b048a3",
		"barcelone-agent-shadow-geometry-bce7ffc868d8.modele": "84594179f07e74c23fca1d4ec00a842cd6fdb3cc6af5a41cfd54bb29fe2f0ddc",
		"barcelone-sergent-mobile-b9efff33239a.modele": "aaae66b44ddc54966a272e7ecbb9e52351b0b620d1656fdb0e5de8d76c9cd219",
		"berlin-agent-far-geometry-2916cb5b0bc5.modele": "18f1df082b7347b2a764d836e3cf7af01e40281f1ad9b1066d0a6ea5f2ce7f9c",
		"berlin-agent-mobile-26cfe58b192f.modele": "2316c54f2125f3b3fbe9e196399f12b2be9ca40bc79fd1201820757383d6bd78",
		"berlin-agent-shadow-geometry-45efa367b4cc.modele": "21b96c8f194fe236c1865d5e1fb976ae0f1f65f22b829ec4f65b1173efe1952a",
		"berlin-chef-mobile-380e85b91466.modele": "44a170709c0845e9197c9948069c798b069bd5e61b60c0ceda9d775cf99b3ce5",
		"bruno-mobile-376419b8d849.modele": "d191fd0d79ca86e8289db7e001cf4f1d439a2e16fc4c06c7ea9a3ed932545039",
		"gestes-agente-corps-mobile-b29fa51a26a5.modele": "64722e37759857aa0758af4ffba69730e7fd15519646c03ba5da8d0825709cbd",
		"gestes-bruno-mobile-bc06062d6f87.modele": "41c03a285c9a1bd36fc1c5d4df22951e015fbf83b35da6eed89fbf4971cde445",
		"gestes-londres-dialogue-mobile-d07d556b8805.modele": "cfc1a5a94071feb53f023a985ee4ae826e3608181850fdd378fff55300c6604a",
		"gestes-marcel-jacob-mobile-0546d333afa0.modele": "b6e0c28f1e099ac99e02abe252e59b0d8d10d10d42060fa5639fd039300fd383",
		"gestes-mason-mobile-ac45983ac0b7.modele": "0bab6f6d237e35a4df715a9749cc4dbc8895d0e7cf6b8bea9bab6ce48a9cca65",
		"gestes-maya-mobile-d4696bd460b8.modele": "4f7d04142ad72eb2e4a38172104cb3a6f1c13de97fbcea69d6baeb574fe7901b",
		"gestes-meneuse-mobile-d7f7500b37d6.modele": "212395a4e02d5b97291eaab9871987dcd741bd4adc9daf2e1f42e5e10ae8d6ca",
		"gestes-renfort-vert-mobile-d6abcfddfeed.modele": "a6ae791b4ca5b4c486ca3ab6d920918be0be7756c3fc030ec3a2b3abb75aae4f",
		"gestes-roxy-mobile-8f2ed7e07570.modele": "41f816c29765711b52ee4b459c6db40a563968a473de6f7c376fdfb49b18f5e3",
		"gestes-sam-mobile-1ba7b45f2513.modele": "b1197b2f8cb51f76c9c4373b10315d75747f1a324d4942db695e40fc21989a0c",
		"ginette-mobile-a0797e3784da.modele": "0d6c2bb8568513bc5dc43ff8c609840f639b4053c35157690fe5e55a25d94f8f",
		"londres-agent-far-geometry-07b1d5b11e58.modele": "bf1e31d8cfb8b5625061dd0a93c4903726998ee06c107ae556463afd37ad8b4f",
		"londres-agent-mobile-33689158377f.modele": "e1368c0d2297de5dd1eb04b77dcacbb42c13395413629a914c7ac0fdee42c356",
		"londres-agent-shadow-geometry-d413f3d3e656.modele": "c39bfb3e621f46a9a72ed5c01a2c42f43d3805af670284d6dd6cfd3603f5ee40",
		"londres-chef-mobile-11726a151bde.modele": "0543eccbb65e5776bc875f38216533c869ee3ca938c8386edb6eee044d277cca",
		"londres-dialogue-far-geometry-c753ec67d49a.modele": "5dd1d06ec0e9b6af25789f3fa18a4690fff9e8c1e2ae5cbed896e93e7857e04f",
		"londres-dialogue-mobile-d4e37b124673.modele": "dabfa16b879362316b9d0f03aaeb6d2fbc234b5937a9c8829aeefdb94e9921b5",
		"londres-dialogue-shadow-geometry-8d3ca0c4b4b2.modele": "2bb1fab0330bd6f19c0a11e8636fd328b6f8903ca039ba364e262917ab7673fa",
		"marcel-mobile-749529d9e06e.modele": "3560a2065c4c0603f909d9e6efd8df4654f405f655b34d968c3a99eef687424b",
		"mason-far-geometry-bdd23725b468.modele": "fbaac34a3e6f4a5bbe02b25f3cb9d28853991cb051ada7ad415f38a99bf8e74a",
		"mason-mobile-846a3708e2c1.modele": "4c37cb99bc40d08fe6104dac86cc3144c840525dcdac695a04892a4eed284eb4",
		"mason-shadow-geometry-b8a20371ee20.modele": "e14180e9e2bdd24bbf79de19719c9851cbc2a85bb702f7b5c1c263fe69f3028d",
		"maya-mobile-8cb828d60081.modele": "c42f5235ef11e48fdec881fbb4b4dde45984817734b30a5b9fbfd0fbc1446d5b",
		"meneur-unreal-mobile-28f400651a22.modele": "a0c583e40f4056b714ce21b6544a752f7e82cc203860dd4a8d65047605973e1a",
		"montse-mobile-ae14ac4bdc01.modele": "20d26770d19cecdd528670a8667f2a37961a718aa338efa4a586cfdbd2375795",
		"newyork-agent-far-geometry-fc49c47d26dc.modele": "67ad7d9c987992f2dca154264b9f2b54ef7a1a62ef93df7a26c7772556b1360d",
		"newyork-agent-mobile-de2c9c748b6f.modele": "a8fe6bc6a59c4e15ab47bdbf741d8cde912245d4d389c319b804fbf11e3c5eb2",
		"newyork-agent-shadow-geometry-495ff5c25f09.modele": "3231e777c35999cbdfb383ab40cbf00eab454be536b7aa2c292609e2efdf3e6d",
		"newyork-capitaine-mobile-cef581345ad7.modele": "57b9a00a7fb0f9e875a0d108a76ac0c1f405cc4f7ce869df3e04dedc8e3f38a7",
		"roxy-mobile-93c82922deaa.modele": "4fa9384ac91a8d0108b36a1d103c93929e9c5e4059fb5892e3bbf4ef4ac6f717",
		"sam-mobile-6c33cc7d006d.modele": "5f2fe1ab89cdfcecc1cc4c83d6c28e6ed5f99f8b72140febc524de11f5336d47",
		"tokyo-agent-far-geometry-3193c18d9774.modele": "7e9ae774c9725b70ed788f6a75aaf1f261775ba025a48142c94c7f2e4b3cba48",
		"tokyo-agent-mobile-e61c6b33b7ef.modele": "6f4582b09c46e143993915d7e5b9b5bdb08b40f0617712a9128e9a2c706a6ed9",
		"tokyo-agent-shadow-geometry-c6ab90bba3b5.modele": "168f615a6fd499a4d10c0f98d7c3735f75c754e707c32f6152fcacad2cdfc3a8",
		"tokyo-chef-mobile-263e471013c9.modele": "614e9f0138a1e257755bbe35ebf8b051716caa272e9019e6b45e54008c5e80e0"
	}) {
		this.etat = etat;
		this.rangement = new RangementModeles(etat.storage.sql, attendus);
	}
	async fetchMaj(demande, chemin) {
		if (this.limiteurMaj.trop(demande)) return repondre({ refus: "attends" }, 429);
		const maj = this.maj ??= new RangementMaj(this.etat.storage.sql);
		const empreinte = chemin.startsWith("fichier/") ? chemin.slice(8) : "";
		if (chemin !== "derniere" && !EMPREINTE.test(empreinte)) return repondre({ refus: "inconnu" }, 404);
		if (demande.method === "GET") {
			if (!empreinte) return repondre(maj.derniere());
			const fichier = maj.lire(empreinte);
			return fichier ? fichierFige(fichier) : repondre({ refus: "inconnu" }, 404);
		}
		if (demande.method !== "PUT") return repondre({ refus: "inconnu" }, 404);
		const cle = (demande.headers.get("Authorization") ?? "").replace(/^Bearer /, "");
		if (hexa(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(cle))) !== "f38c79bdb80006b11dd9cf1e0af7fd9a8bdef8c265e8c5759dc10beddf436048") return repondre({ refus: "cle" }, 403);
		if (tropLourd(demande)) return repondre({ refus: "taille" }, 413);
		if (empreinte) {
			maj.ranger(empreinte, await demande.arrayBuffer());
			return repondre({ fait: true });
		}
		const livraison = await demande.json().catch(() => null);
		if (!estLivraison(livraison)) return repondre({ refus: "illisible" }, 400);
		const manquants = maj.publier(livraison);
		if (!manquants) return repondre({ refus: "ancienne" }, 409);
		return repondre(manquants.length ? { manquants } : { fait: true });
	}
	async fetch(demande) {
		const maj = /^\/maj\/(.*)$/.exec(new URL(demande.url).pathname)?.[1];
		if (maj !== void 0) return this.fetchMaj(demande, maj);
		if (this.limiteur.trop(demande)) return repondre({ refus: "attends" }, 429);
		const nom = /^\/modeles\/([a-z0-9-]+\.modele)$/.exec(new URL(demande.url).pathname)?.[1];
		if (!nom) return repondre({ refus: "inconnu" }, 404);
		if (demande.method === "GET") {
			const fichier = this.rangement.lire(nom);
			return fichier ? fichierFige(fichier) : repondre({ refus: "inconnu" }, 404);
		}
		if (demande.method !== "PUT") return repondre({ refus: "inconnu" }, 404);
		if (tropLourd(demande)) return repondre({ refus: "taille" }, 413);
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
		this.sql.exec(`CREATE TABLE IF NOT EXISTS parcours (
      saison INTEGER NOT NULL, niveau TEXT NOT NULL, ville TEXT NOT NULL, meteo TEXT NOT NULL, joueur TEXT NOT NULL,
      nom TEXT NOT NULL, score INTEGER NOT NULL, metres INTEGER NOT NULL, date INTEGER NOT NULL, course TEXT NOT NULL UNIQUE,
      PRIMARY KEY (saison, niveau, ville, meteo, joueur))`);
		this.sql.exec("CREATE INDEX IF NOT EXISTS par_parcours ON parcours (saison, niveau, ville, meteo, score DESC, date)");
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
	async depart({ saison, niveau, ville, meteo, joueur }) {
		if (!estSaison(saison) || !estNiveau(niveau)) return repondre({ refus: "illisible" }, 400);
		const course = [
			saison,
			niveau,
			Date.now(),
			crypto.randomUUID()
		].join(".");
		const records = estVille(ville) && estMeteo(meteo) ? this.records([
			saison,
			niveau,
			ville,
			meteo
		], joueur) : void 0;
		return repondre({
			jeton: `${course}.${await this.signer(course)}`,
			records
		});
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
		const deja = this.sql.exec("SELECT joueur FROM score WHERE course = ? UNION SELECT joueur FROM parcours WHERE course = ?", course, course).toArray()[0];
		if (deja && deja.joueur !== recu.joueur) return repondre({ refus: "deja" }, 409);
		const rue = estVille(recu.ville) ? [
			saison,
			niveau,
			recu.ville,
			c.meteo
		] : null;
		if (deja) {
			this.sql.exec("UPDATE score SET nom = ? WHERE course = ?", nom, course);
			this.sql.exec("UPDATE parcours SET nom = ? WHERE course = ?", nom, course);
		} else {
			this.sql.exec(`INSERT INTO score (saison, niveau, joueur, nom, score, metres, meteo, date, course) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT (saison, niveau, joueur) DO UPDATE SET nom = excluded.nom, score = excluded.score, metres = excluded.metres,
           meteo = excluded.meteo, date = excluded.date, course = excluded.course WHERE excluded.score > score.score`, saison, niveau, recu.joueur, nom, c.score, c.metres, c.meteo, Date.now(), course);
			this.sql.exec(`DELETE FROM score WHERE saison = ? AND niveau = ? AND joueur NOT IN
          (SELECT joueur FROM score WHERE saison = ? AND niveau = ? ORDER BY score DESC, date LIMIT ?)`, saison, niveau, saison, niveau, REGLES_CLASSEMENT.gardees);
			if (rue) {
				this.sql.exec(`INSERT INTO parcours (saison, niveau, ville, meteo, joueur, nom, score, metres, date, course) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
           ON CONFLICT (saison, niveau, ville, meteo, joueur) DO UPDATE SET nom = excluded.nom, score = excluded.score,
             metres = excluded.metres, date = excluded.date, course = excluded.course WHERE excluded.score > parcours.score`, ...rue, recu.joueur, nom, c.score, c.metres, Date.now(), course);
				this.sql.exec(`DELETE FROM parcours WHERE ${CETTE_RUE} AND joueur NOT IN
            (SELECT joueur FROM parcours WHERE ${CETTE_RUE} ORDER BY score DESC, date LIMIT ?)`, ...rue, ...rue, REGLES_CLASSEMENT.gardees);
			}
		}
		const rang = this.sql.exec("SELECT joueur FROM score WHERE saison = ? AND niveau = ? ORDER BY score DESC, date", saison, niveau).toArray().findIndex((l) => l.joueur === recu.joueur);
		return repondre({
			rang: rang < 0 ? null : rang,
			nom,
			avis,
			tableau: this.tableau(saison, niveau),
			records: rue ? this.records(rue, recu.joueur) : void 0
		});
	}
	/** Les premiers de cette ville, par ce temps et à ce niveau, et la place de ce joueur. */
	records(rue, joueur) {
		const lignes = this.sql.exec(`SELECT joueur, nom, score FROM parcours WHERE ${CETTE_RUE} ORDER BY score DESC, date`, ...rue).toArray();
		const rang = lignes.findIndex((l) => l.joueur === joueur);
		return {
			podium: lignes.slice(0, REGLES_CLASSEMENT.podium).map((l) => ({
				nom: nomAcceptable(String(l.nom)) ? l.nom : "",
				score: l.score
			})),
			moi: rang < 0 ? null : {
				rang,
				score: lignes[rang].score
			}
		};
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
