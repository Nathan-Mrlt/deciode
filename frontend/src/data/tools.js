import {
  Binoculars,
  Telescope,
  FlaskRound,
  Type,
  Target,
  Share2,
  Rss,
  Calendar,
  ShieldAlert,
} from "lucide-react";

export const tools = {
  analysisTools: [
    {
      name: "Marketing",
      icon: Target,
      items: [
        {
          label: "Benchmark",
          itemType: "benchmark",
          desc: "Le benchmark est un outil d'analyse comparative qui évalue les performances d'une entreprise en les comparant aux meilleures pratiques du marché ou de la concurrence. Il permet d'identifier les écarts de performance et de définir des objectifs d'amélioration réalistes basés sur ce que font les leaders du secteur.",
        },
        {
          label: "Matrice Swot",
          itemType: "swot",
          desc: "Le SWOT est un outil d'analyse stratégique qui évalue la situation d'une entreprise ou d'un projet en examinant ses forces, faiblesses, opportunités et menaces. Il permet d'avoir une vision globale de la position concurrentielle et d'élaborer des stratégies en s'appuyant sur les atouts internes tout en tenant compte de l'environnement externe.",
        },
        {
          label: "Matrice BCG 2",
          itemType: "bcg2",
          desc: "La matrice BCG 2 est un outil d'analyse stratégique qui évalue le portefeuille d'activités d'une entreprise en croisant la taille du marché avec l'avantage concurrentiel détenu sur chaque secteur. Elle permet d'identifier les activités les plus attractives et de prioriser les investissements en se concentrant sur les domaines où l'entreprise peut développer ou maintenir un avantage concurrentiel durable.",
        },
        {
          label: "Analyse PESTEL",
          itemType: "pestel",
          desc: "Un outil idéal pour analyser l'environnement d'une structure à travers ses différentes composantes. Peut également être utilisée pour imaginer des changements.",
        },
      ],
    },
    {
      name: "Intelligence Economique",
      icon: Binoculars,
      items: [
        {
          label: "Matrice d'analyse des intentions et des capacités",
          itemType: "intentionCapacity",
          desc: "La matrice d'analyse des intentions et des capacités est un outil stratégique qui évalue les concurrents en croisant leurs intentions déclarées ou supposées avec leurs capacités réelles à les mettre en œuvre. Elle permet d'anticiper les mouvements concurrentiels et d'identifier les menaces prioritaires en distinguant les concurrents qui ont à la fois la volonté et les moyens d'agir de ceux qui ne représentent qu'une menace théorique.",
        },
        {
          label: "Les échiquiers invisibles",
          itemType: "invisibleChessboards",
          desc: "Des échiquiers pour visualiser des acteurs en fonction de leur niveau d'hostilité et d'influence.",
        },
      ],
    },
    {
      name: "Veille",
      icon: Rss,
      items: [
        {
          label: "Recensement des mots-clés",
          itemType: "keywordsCensus",
          desc: "Un outil pour lister l'ensemble de vos mots-clés par thématique pour préparer votre veille",
        },
      ],
    },
    {
      name: "Innovation",
      icon: FlaskRound,
      items: [
        {
          label: "Canevas de Gary Pisano",
          itemType: "pisanoCanevas",
          desc: "Le canevas de Gary Pisano est un outil d'analyse qui évalue les capacités d'innovation d'une entreprise selon quatre dimensions : exploration, exploitation, ambidextrie organisationnelle et écosystème d'innovation. Il permet d'identifier les forces et faiblesses du processus d'innovation pour définir les leviers d'amélioration de la performance innovante.",
        },
      ],
    },
    {
      name: "Prospective",
      icon: Telescope,
      items: [
        {
          label: "Matrice des changements critiques",
          itemType: "criticalChanges",
          desc: "La matrice des changements critiques est un outil d'analyse stratégique qui évalue l'impact et la probabilité d'occurrence des évolutions de l'environnement externe. Elle permet d'identifier les changements prioritaires à surveiller et de préparer des réponses adaptées en distinguant les mutations inévitables des tendances incertaines selon leur potentiel de disruption.",
        },
        {
          label: "Analyse de l'intensité des changements",
          itemType: "changesIntensity",
          desc: "Un outil pour distinguer les signaux faibles, les tendances émergentes et les tendances fortes",
        },
      ],
    },
    {
      name: "Sécurité",
      icon: ShieldAlert,
      items: [
        {
          label: "Modèle des menaces et grille de criticité",
          itemType: "opSecAudit",
          desc: "Le modèle des menaces et la grille de criticité permettent de lister de d'évaluer les risques en matière de sûreté et de sécurité.",
        },
        {
          label: "Périmètre du risque",
          itemType: "riskPerimeter",
          desc: "Un outil à utiliser dans le prolongement du modèle des menaces et de la grille de criticité pour analyser en profondeur un risque.",
        },
      ],
    },
  ],
  other: [
    {
      name: "Texte",
      icon: Type,
      items: [
        {
          label: "Editeur de texte",
          itemType: "textEditor",
          desc: "Un éditeur de texte pour ajouter du contenu personnalisé à votre livrable et valoriser le résultat de vos analyses.",
        },
        {
          label: "Image d'illustration",
          itemType: "picture",
          desc: "Une image que vous pouvez charger depuis votre ordinateur pour illustrer votre livrable.",
        },
      ],
    },
    {
      name: "Dataviz",
      icon: Share2,
      items: [
        {
          label: "Mindmap",
          itemType: "mindmap",
          desc: "Une carte mental pour structurer visuellement des concepts et permettre à vos lecteurs de voir l'essentiel.",
        },
        {
          label: "Graph de réseau",
          itemType: "networkGraph",
          desc: "Un graph interactif pour visualiser des réseaux et des intéractions entre des acteurs.",
        },
        {
          label: "Graphique en barres",
          itemType: "barChart",
          desc: "Un graphique idéal pour comparer des valeurs entre des acteurs.",
        },
      ],
    },
    {
      name: "Planification",
      icon: Calendar,
      items: [
        {
          label: "Feuille de route",
          itemType: "roadmap",
          desc: "Une frise chronologique pour indiquer les actions à venir, en cours et effectuées.",
        },
      ],
    },
  ],
};
