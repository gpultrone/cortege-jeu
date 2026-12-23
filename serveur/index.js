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
		/** Grand saut depuis le toit (23 décembre) : durée (s), élan en plus de la chute (m), distance où il retombe (m) ; à
		* partir de `desRalenti` (part du saut) et pendant toute la roulade, le temps passe `ralenti` fois plus lentement. */
		bond: {
			duree: .75,
			elan: 1,
			portee: 5.2,
			desRalenti: .7,
			ralenti: .4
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
		return ok({ google: this.clients()[0] ?? null });
	}
	async traiter(action, recu) {
		if (action === "google") return this.parGoogle(recu);
		if (![
			"lire",
			"sauver",
			"pseudo",
			"quitter",
			"supprimer"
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
			this.sql.exec("DELETE FROM session WHERE compte = ?", id);
			this.sql.exec("DELETE FROM identite WHERE compte = ?", id);
			this.sql.exec("DELETE FROM pseudo WHERE compte = ?", id);
			this.sql.exec("DELETE FROM compte WHERE id = ?", id);
			return ok({ fait: true });
		}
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
	return env.CLASSEMENT.get(env.CLASSEMENT.idFromName("mondial")).fetch(demande);
} };
var hexa = (o) => [...new Uint8Array(o)].map((x) => x.toString(16).padStart(2, "0")).join("");
var estSaison = (s) => typeof s === "number" && Number.isInteger(s) && s >= 1 && s <= REGLES_CLASSEMENT.saison;
var Classement = class {
	sql;
	secret;
	demandes = /* @__PURE__ */ new Map();
	minute = 0;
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
		if (this.trop(demande.headers.get("CF-Connecting-IP") ?? "")) return repondre({ refus: "attends" }, 429);
		if (demande.method === "GET" && chemin.pathname === "/classement") {
			const saison = Number(chemin.searchParams.get("saison"));
			if (!estSaison(saison)) return repondre({ refus: "saison" }, 400);
			return repondre(Object.fromEntries(Object.keys(NIVEAUX_COURSE).map((n) => [n, this.tableau(saison, n)])));
		}
		if (demande.method === "GET" && compte === "modes") return repondre(this.comptes.modes().corps);
		if (demande.method !== "POST") return repondre({ refus: "inconnu" }, 404);
		let recu;
		try {
			const texte = await demande.text();
			if (texte.length > (compte ? REGLES_COMPTE.tailleSauvegarde : TAILLE_MAX)) return repondre({ refus: "illisible" }, 400);
			recu = JSON.parse(texte);
			if (!recu || typeof recu !== "object") throw new Error();
		} catch {
			return repondre({ refus: "illisible" }, 400);
		}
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
		const nom = pseudo || nettoyerNom(String(recu.nom ?? ""));
		if (!nom || !nomAcceptable(nom)) return repondre({ refus: "nom" }, 422);
		if (!pseudo && this.comptes.pseudoPris(nom)) return repondre({ refus: "pris" }, 409);
		if (this.sql.exec("SELECT 1 AS vu FROM score WHERE course = ?", course).toArray().length) return repondre({ refus: "deja" }, 409);
		this.sql.exec(`INSERT INTO score (saison, niveau, joueur, nom, score, metres, meteo, date, course) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT (saison, niveau, joueur) DO UPDATE SET nom = excluded.nom, score = excluded.score, metres = excluded.metres,
         meteo = excluded.meteo, date = excluded.date, course = excluded.course WHERE excluded.score > score.score`, saison, niveau, recu.joueur, nom, c.score, c.metres, c.meteo, Date.now(), course);
		this.sql.exec(`DELETE FROM score WHERE saison = ? AND niveau = ? AND joueur NOT IN
        (SELECT joueur FROM score WHERE saison = ? AND niveau = ? ORDER BY score DESC, date LIMIT ?)`, saison, niveau, saison, niveau, REGLES_CLASSEMENT.gardees);
		const rang = this.sql.exec("SELECT course FROM score WHERE saison = ? AND niveau = ? ORDER BY score DESC, date", saison, niveau).toArray().findIndex((l) => l.course === course);
		return repondre({
			rang: rang < 0 ? null : rang,
			tableau: this.tableau(saison, niveau)
		});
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
	trop(adresse) {
		const minute = Math.floor(Date.now() / 6e4);
		if (minute !== this.minute) {
			this.minute = minute;
			this.demandes.clear();
		}
		const n = (this.demandes.get(adresse) ?? 0) + 1;
		this.demandes.set(adresse, n);
		return n > REGLES_CLASSEMENT.demandesParMinute;
	}
};
export { Classement, serveur_default as default };
