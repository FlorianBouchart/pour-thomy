/* ═══════════════════════════════════════════════════════════════════
   CONTENU DU CALENDRIER : tout ce qui est personnel est ici.
   Modifie les textes librement, garde juste les guillemets et virgules.
   ═══════════════════════════════════════════════════════════════════ */
window.CONFIG = {
  year: 2026,                  // décembre de cette année
  unlockHour: 0,               // heure à laquelle chaque carte se descelle (0 = minuit)
  ceremony: [12, 16, 0],       // 12 décembre, 16 h 00 : cérémonie dans l'Étable
  her: "Thomy",
  me: "Florian",
  initials: "T&F",
  lieu: "Domaine Les Hauts de Vertigneul",
  lat: 50.193877,              // le domaine, pour calculer le vrai ciel du 12 décembre
  lon: 3.548447
};

window.GIFTS = [
  { day: 1, type: "letter", title: "La première nuit", teaser: "Le premier cadeau : ce calendrier.",
    body: [
      "Thomy,",
      "Je sais qu'au fond de nous, nous sommes tous les deux très impatients de nous marier. Alors je t'ai fait ce premier cadeau : un calendrier de l'Avent de mariage. Douze nuits, douze cartes, jusqu'au oui.",
      "Je ressens au plus profond de moi que je t'aime plus que tout au monde, et me marier avec toi est une bénédiction sans précédent. Tu es l'amour de ma vie, la femme de mes rêves, et bientôt celle de ma réalité.",
      "Ces dernières semaines, on a beaucoup parlé de chaises, de photophores et de plans de table. Ces douze nuits-là ne parleront que de toi. Chaque soir à minuit, une carte se descelle : un mot, une chanson, un jeu, parfois un petit bon à me présenter quand tu veux.",
      "Dans douze nuits, à seize heures, tu entreras dans l'Étable et je serai au bout de l'allée. Ce soir, ferme les yeux trente secondes et imagine ce moment. Moi, je l'imagine tous les soirs.",
      "Je t'aime. On y est presque."
    ] },

  { day: 2, type: "voucher", title: "Ton sac de mariée", teaser: "Un bon à gratter.", value: "Le sac", valueLabel: "blanc, à choisir ensemble",
    body: ["Le sac que tu porteras le 12, c'est toi qui le choisis : un sac blanc, assorti à ta robe, dans un budget raisonnable dont on parle tous les deux. Montre-moi tes coups de cœur, on décide ensemble, et je m'occupe du reste."],
    terms: "À choisir dans les prochains jours, pour qu'il arrive bien avant le 12." },

  { day: 3, type: "engage", title: "Le jeu des trois engagements", teaser: "Ce qui comptera le plus, après le oui.",
    intro: "Après le 12, la vie continue, et elle sera à nous. Choisis les trois choses qui comptent le plus pour toi pour l'après-mariage, dans l'ordre. Ce soir, on en parle tous les deux.",
    options: [
      "Nous recentrer sur nous deux",
      "Clarifier les sujets qu'on a mis de côté",
      "Faire le point sur nos relations sociales",
      "Planifier notre voyage de noces",
      "Instaurer un rendez-vous rien qu'à nous chaque semaine",
      "Organiser notre budget de jeunes mariés",
      "Prendre du repos, vraiment",
      "Penser à notre futur chez-nous",
      "Garder du temps pour notre foi, ensemble"
    ] },

  { day: 4, type: "reasons", title: "Sept raisons de t'aimer", teaser: "Et pourquoi.",
    intro: "Sept raisons, et pourquoi chacune compte autant pour moi. Fais glisser les cartes une à une.",
    items: [
      { t: "Ta pureté et ta gentillesse",
        p: "Tu es d'une pureté et d'une gentillesse inégalables, et ça se ressent littéralement partout où tu vas. C'est impossible de te croiser sans croiser ton beau fond. Impossible que quelqu'un pense que tu n'es pas gentille, pas bonne, pas serviable. Et même si ça peut paraître un défaut à certains moments, pour moi, c'est la plus grande des qualités qu'un humain puisse avoir." },
      { t: "Ta sagesse",
        p: "Tu réfléchis toujours, tu es toujours là à prendre les bonnes décisions. Quand tu fais un choix, c'est un choix délibéré, un choix qui est bon, qu'il faut écouter. Tu es une personne qu'il faut absolument écouter, parce que ce que tu dis est important. Rien de ce que tu dis ne passe jamais inaperçu." },
      { t: "Ta patience",
        p: "Tu as la patience que je n'aurai jamais, et c'est grâce à ta sagesse que tu m'en montres autant. Tu as cette patience à chaque instant : tu pourrais très bien te prendre des foudres, tu les prendrais avec humilité et avec beaucoup de recul." },
      { t: "Ton humilité",
        p: "Tu n'as pas besoin, pour montrer que tu as raison, de te justifier, de te mettre en avant ou de descendre les autres. Je ne t'ai jamais vue faire ça, et aujourd'hui c'est hyper rare : tu es une perle rare. Tu as toujours compris ce que les autres ne comprenaient pas forcément, mais jamais de la vie tu n'as pris quelqu'un de haut, jamais tu n'as dit à quelqu'un qu'il se trompait." },
      { t: "Ta douceur",
        p: "Ta douceur, et ta manière d'être avec les autres. Quand tu dis à quelqu'un des choses qu'il mérite d'entendre, des choses qui pourraient être mal prises, tu ne le fais jamais pour reprocher, mais pour aider à s'améliorer. Tu es très douce, très posée, et les autres le ressentent. Je suis sûr et certain que les seules personnes qui t'ont fait des reproches s'en veulent aujourd'hui, parce qu'elles ont compris qu'elles avaient tort." },
      { t: "Ta manière de m'aimer",
        p: "C'est une raison évidente : ta manière de m'aimer, moi. Je n'ai jamais vu quelqu'un aimer autant une personne. Tes petites attentions, tes douceurs, ton envie de me montrer que tu m'aimes : ta manière de m'aimer, tout est parfaitement imparfait." },
      { t: "Ta présence",
        p: "Ta manière d'être présente, d'occuper l'espace. Tu sais avoir du leadership quand il le faut, avec toute ton humilité. Tu prends en main les situations les plus complexes et tu les résous avec une telle facilité : une tâche sur laquelle quelqu'un bloque ou stresse depuis longtemps, tu la règles en un clin d'œil. Pour moi, ça, c'est du leadership, du charisme, de la présence. Et quand tu es dans tes projets, quand tu innoves, quand tu construis quelque chose, tu as cette posture que j'aime énormément." }
    ] },

  { day: 5, type: "music", title: "La chanson de notre entrée", teaser: "Un morceau composé pour toi.",
    intro: "Ce soir, ferme les yeux. Les portes s'ouvrent, tout le monde se lève, et on entre tous les deux. Voici notre chanson d'entrée, composée pour toi : piano, cordes, chœur, trompette, saxophone et cloches d'hiver. Monte le son, fort.",
    original: { t: "Biblical", a: "Callum Scott" } },

  { day: 6, type: "letter", title: "Ce soir, film à deux", teaser: "Un petit programme pour ce soir.",
    body: [
      "Thomy,",
      "Ce soir, on ne fait rien d'autre : un film tous les deux, sous le plaid, avec du chocolat chaud et les bougies allumées.",
      "C'est toi qui choisis le film. Même un film de Noël qu'on a déjà vu quatre fois. Surtout si c'est ça.",
      "Téléphones rangés, et interdiction de parler du plan de table."
    ] },

  { day: 7, type: "voucher", title: "Un soin du visage chez Yume", teaser: "Un bon à gratter.", value: "Yume", valueLabel: "soin du visage",
    body: ["Un soin du visage rien que pour toi, chez Yume, pour arriver au 12 avec une peau de rêve. Le rendez-vous est déjà pris : mercredi 9 décembre à 15 h 30. Tu n'as plus qu'à te laisser chouchouter."],
    note: "Avant le rendez-vous, n'oublie pas de remplir ta fiche de soin.",
    terms: "Mercredi 9 décembre, 15 h 30, chez Yume." },

  { day: 8, type: "voucher", title: "Ta manucure, c'est moi qui l'offre", teaser: "Un bon à gratter.", value: "100 %", valueLabel: "ta manucure, par moi",
    body: ["Ta manucure pour le mariage chez Beautilux, juste à côté de Yume, c'est moi qui la paie. Ta couleur, tes ongles parfaits pour le 12, et tu me donnes la note."],
    terms: "Chez Beautilux. Aucune limite de paillettes." },

  { day: 9, type: "letter", title: "Mon engagement envers toi", teaser: "À trois jours du oui.",
    body: [
      "Thomy,",
      "À seulement trois jours de notre mariage, je tenais à te dire que je suis pleinement engagé dans notre couple. Je veux que toutes ces études bibliques, tous ces moments à nous questionner sur notre manière de vivre, sur nos projets de vie, sur nos envies et nos passions, soient gravés au plus profond de mon engagement envers toi.",
      "Tu es la personne que j'admire le plus au monde. Tu es ma côte, tu es ma fiancée, et bientôt ma femme. Je te respecte tellement. Tu es celle dont je dois prendre soin, celle à qui je dois offrir la vie la plus merveilleuse possible. Et c'est devant notre Seigneur que je vais m'y engager.",
      "Pour moi, le mariage compte énormément. Tu m'as beaucoup questionné à ce sujet. Et oui, j'ai pleinement conscience que le mariage n'est pas une fête obligatoire juste parce que nous nous aimons. C'est une fête parce que nous célébrons notre union auprès de notre Dieu.",
      "Si je t'ai choisie, c'est parce que je suis intimement convaincu que c'est toi que je veux voir chaque matin, toi que je veux embrasser et câliner. C'est à toi que je veux me lier, pour ma seule vie sur Terre.",
      "Alors voici le rappel que je veux te partager : je suis pleinement conscient de mon engagement envers toi, et envers Dieu. Et je suis dans la joie quand je sais que c'est toi que j'ai choisie pour la vie."
    ] },

  { day: 10, type: "voucher", title: "Joker : ce que tu veux", teaser: "Un bon à gratter.", value: "Joker", valueLabel: "ce que tu veux",
    body: ["Ce joker, c'est toi qui décides de ce qu'il vaut. Un cadeau, un soin, une envie, n'importe quoi : tu me demandes ce que tu souhaites, et c'est oui. Prends tout le temps qu'il te faut pour y réfléchir. Le jour où tu sais, tu me montres ce bon."],
    terms: "Valable une fois, sans date limite. Aucune question, aucun soupir." },

  { day: 11, type: "letter", title: "Un moment rien qu'à nous", teaser: "Pour ce soir, pendant la dot.",
    body: [
      "Thomy,",
      "Aujourd'hui, nos deux familles se retrouvent au domaine, et on ne va vraiment pas avoir le temps de s'arrêter. Alors ce soir, pas de cadeau à ouvrir.",
      "Juste une promesse : à un moment de la soirée, on prend du temps ensemble. On s'éclipse tous les deux, loin du bruit, pour parler de tout et de rien, et pour se recentrer sur notre alliance, sur ce qu'on s'apprête à vivre demain devant Dieu.",
      "Fais-moi un signe quand tu veux. Je serai là."
    ] },

  { day: 12, type: "finale", hour: 6, title: "Aujourd'hui, je t'épouse", teaser: "Mon petit mot du matin.", sign: "Ton futur mari",
    body: [
      "Coucou toi, tu te prépares pour ton mariage, c'est ça ? Qui est l'heureux élu, alors ???",
      "Oh, c'est moi ? Mais il fallait me le dire ! Bon, je me lève et je me prépare alors, trop cool !",
      "Plus sérieusement, ma chérie, profite de ces derniers instants de fiancée avec les personnes qui t'entourent ce matin. Profite de chaque instant aujourd'hui, car c'est le plus beau jour de ta vie. Écoute bien ce que je te dis, car chaque mot est pesé.",
      "Nous allons stresser, alors je te conseille de faire des exercices de respiration. Logiquement, ça fonctionne pour ralentir les battements de ton cœur, haha. (Il y en a un juste en dessous.)",
      "Je t'aime, je t'aime, et aussi… je t'aime. Tu me manques déjà, mais on se voit dans peu de temps. J'ai tellement hâte de voir ta robe, ta coiffure, ton maquillage… WOW, je vais voir ma FEMME sous son plus beau jour !!!",
      "Tu es celle que je veux dans ma vie, tu es celle que j'aime le plus. Rejoins-moi, et marions-nous ❤️❄️💍",
      "À bientôt, mon amour."
    ],
    voucher: { value: "∞", title: "Bon pour toute une vie", text: "Un mari. Ses câlins, ses blagues nulles, ses petits-déjeuners au lit et toutes ses promesses. Valable à partir d'aujourd'hui, sans date de fin." } }
];

/* ── Le ciel : chaque nuit ouverte allume une étoile. Les six premières forment l'Hexagone d'hiver. ── */
window.STARS = ["Capella", "Aldebaran", "Rigel", "Sirius", "Procyon", "Pollux", "Castor", "Bételgeuse", "Mirfak", "Polaris", "Deneb", "Véga"];

/* ── La chasse aux sept flocons d'or : les indices ── */
window.HUNT = [
  { id: "vitre",      hint: "La vitre de la Grange cache quelque chose dans un coin. Essuie la buée." },
  { id: "valse",      hint: "Les photophores connaissent notre valse. Joue-la : V, III, I, II, III, IV." },
  { id: "miroir",     hint: "Le miroir aime qu'on s'attarde longtemps sur son nom." },
  { id: "couverture", hint: "Le livre garde un secret sur sa couverture, tout en bas." },
  { id: "pleiades",   hint: "Dans le ciel du soir du oui, sept sœurs se serrent les unes contre les autres." },
  { id: "raisons",    hint: "Lis les sept raisons jusqu'à la dernière." },
  { id: "grattage",   hint: "Gratte un bon jusqu'au bout, il y a parfois plus que le bon dessous." }
];

/* ── La lettre cachée, quand les sept flocons sont trouvés ── */
window.SECRET = { day: 13, type: "letter", secret: true, title: "La lettre cachée", teaser: "Pour celle qui cherche.",
  body: [
    "Thomy,",
    "Si tu lis ceci, c'est que tu as trouvé les sept flocons d'or. Tu as essuyé la buée, joué notre valse sur les bougies, cherché sept sœurs dans le ciel. Tu es allée au bout. Comme toujours.",
    "Je voulais cacher ici la chose la plus simple : je ne t'aime pas seulement pour les grands moments. Je t'aime pour ta façon de chercher, de fouiller, de ne rien lâcher quand quelque chose te tient à cœur.",
    "Ce secret-là, garde-le pour toi jusqu'au 12. Et quand tu me verras au bout de l'allée, fais-moi un tout petit signe de la main. Je saurai que tu as tout trouvé.",
    "Je t'aime, dans toutes les cachettes."
  ] };
