const cv=''
const projects=[
  {
    "id": "necron",
    "title": "Sleeping Necron",
    "role": "Environnement, éclairage et cinématique",
    "context": "Projet personnel / Unreal Engine 5",
    "story": "En une semaine, j’ai construit le décor et réalisé une cinématique autour d’un personnage solitaire. Un rayon de lumière froide traverse la brume verte et guide le regard vers la silhouette.",
    "credits": "Concept de Pierre Loyvet. Personnage Nécron réalisé par Antoine Mathieu.",
    "frames": {
      "necron": "Cinématique finale · Unreal Engine 5",
      "progress": "Étapes de création · Des premiers éclairages au plan final",
      "mist": "Éclairage · Profondeur de la salle",
      "figure": "Détail · Silhouette et lumière verte dans la brume"
    },
    "links": {
      "ArtStation": "https://www.artstation.com/artwork/RK2xnA"
    },
    "hero": "Necron",
    "color": "#66efcf",
    "category": "Environnements",
    "software": "Unreal Engine 5"
  },
  {
    "id": "europe",
    "title": "Dacia · Canyon européen",
    "role": "Terrain, éclairage et rendu",
    "context": "SUPERBIEN / 2024 / Unreal Engine",
    "story": "J’ai créé le relief rocheux dans Gaea, puis je l’ai importé dans Unreal Engine 5 pour l’éclairage et le rendu. La caméra quitte le plateau pour descendre entre les falaises.",
    "credits": "Production SUPERBIEN pour Dacia. Je présente ici mes rendus de décors et mes mises à plat pour la projection.",
    "frames": {
      "euro1": "Le plateau",
      "euro2": "Lumière sur les falaises",
      "euro3": "Traversée du col",
      "euro4": "Paroi rocheuse",
      "euromap": "Mise à plat pour la projection"
    },
    "links": {
      "SUPERBIEN": "https://www.superbien.studio/projects/dacia-paris-motor-show-en",
      "ArtStation": "https://www.artstation.com/artwork/vboXy3",
      "Forêt européenne": "#project-dacia"
    },
    "color": "#fda377",
    "category": "Immersion",
    "software": "Gaea · Unreal Engine 5",
    "cover": "euro2"
  },
  {
    "id": "magmatic",
    "title": "Ephemera · Magmatic",
    "role": "Décors 3D et prévisualisation interactive",
    "context": "SUPERBIEN / Lille / 2025",
    "story": "J’ai réalisé les environnements 3D et les animations des projections murales présentées ici, de la composition des scènes à l’éclairage et au rendu. J’ai aussi développé dans Unreal un outil de prévisualisation avec des caméras fixes et libres, des points de vue d’adulte et d’enfant et des réglages de lumière et de son propres à chaque scène. L’équipe pouvait explorer la salle sur ordinateur, à la manette, en réalité virtuelle ou via Pixel Streaming.",
    "credits": "SUPERBIEN · Trois artistes Unreal ont collaboré à cette expérience. Compositing par Loïc Gauci. Les vues de la salle présentent le travail collectif de conception des projections.",
    "frames": {
      "venue": "Prévisualisation de la salle · Étude de projection immersive pour SUPERBIEN",
      "pair010": "Le géant endormi · Dôme et murs",
      "pair020": "Réveil · Dôme et murs",
      "pair040": "Lave · Dôme et murs",
      "steam": "Réveil · Vapeur au-dessus de la vallée",
      "interior": "Fureur · À l’intérieur du volcan",
      "lamp": "Lave · Gouttes en suspension",
      "giantwall": "Le géant endormi · Mur panoramique",
      "giant": "Le géant endormi · Projection centrale",
      "awakening": "Réveil · Projection centrale",
      "dome": "Lave · Projection circulaire au plafond",
      "forestroom": "SUPERBIEN · Aperçu de la salle avec le décor de Réveil",
      "lavaroom": "SUPERBIEN · Aperçu des projections de lave dans la salle"
    },
    "links": {
      "SUPERBIEN": "https://www.superbien.studio/projects/ephemera-magmatic"
    },
    "cover": "giant",
    "hero": "Magmatic",
    "color": "#ff556a",
    "category": "Immersion",
    "software": "Unreal Engine · Blueprints · Pixel Streaming"
  },
  {
    "id": "sbm",
    "title": "SBM · Les caves",
    "role": "Motion design 3D et environnements",
    "context": "Caves de l’Hôtel de Paris Monte-Carlo",
    "story": "J’ai créé les vignobles de l’expérience immersive de l’Hôtel de Paris Monte-Carlo. Sur les grandes surfaces de projection, on suit les rangs de vigne depuis les premières lumières du matin jusqu’aux coteaux verdoyants en plein jour.",
    "credits": "Production SUPERBIEN pour la Société des Bains de Mer. Je suis crédité comme motion designer 3D.",
    "frames": {
      "dawn": "Aperçu du mapping vidéo · Vignoble au petit matin",
      "vines": "Aperçu du mapping vidéo · Coteau verdoyant",
      "reception": "Écran LED de l’accueil · Variations de lumière sur le vignoble",
      "hall": "Image fixe · Soir sur les vignes",
      "estate": "Vignoble au coucher du soleil · Image du projet SUPERBIEN",
      "summer": "Vignoble en journée · Image du projet SUPERBIEN"
    },
    "links": {
      "SUPERBIEN": "https://www.superbien.studio/projects/societe-des-bains-de-mer-caves-de-lhotel-de-paris-monte-carlo",
      "Marie Blanc": "#project-marie"
    },
    "hero": "SBM",
    "color": "#9ad656",
    "category": "Immersion",
    "software": "Unreal Engine",
    "cover": "vines"
  },
  {
    "id": "marie",
    "title": "Marie Blanc",
    "role": "MetaHuman · Création de personnage",
    "context": "Caves de l’Hôtel de Paris Monte-Carlo",
    "story": "J’ai recréé Marie Blanc dans MetaHuman à partir de données de scan, puis réalisé les textures et les vêtements. J’ai assuré l’éclairage, l’animation et le rendu de ses interventions en plusieurs langues dans les caves.",
    "credits": "Production SUPERBIEN pour la Société des Bains de Mer. Les comparaisons sans son reprennent le même intervalle dans chaque version linguistique d’origine.",
    "frames": {
      "blanc": "Marie Blanc · Rendu du personnage publié par SUPERBIEN",
      "portrait": "Personnage en pied · Version française, AVEC"
    },
    "links": {
      "SUPERBIEN": "https://www.superbien.studio/projects/societe-des-bains-de-mer-caves-de-lhotel-de-paris-monte-carlo",
      "Les caves": "#project-sbm"
    },
    "color": "#e2a5f9",
    "category": "Personnages",
    "cover": "portrait",
    "software": "MetaHuman · Unreal Engine"
  },
  {
    "id": "america",
    "title": "Dacia · Canyon américain",
    "role": "Terrain, éclairage et rendu",
    "context": "SUPERBIEN / 2024 / Unreal Engine",
    "story": "J’ai travaillé sur le décor désertique, l’éclairage et le rendu pour le stand. La séquence passe d’une vue aérienne des formations rocheuses au fond du canyon.",
    "credits": "Production SUPERBIEN pour Dacia. Je présente ici mes rendus de décors et mes mises à plat pour la projection.",
    "frames": {
      "usa1": "Lumière sur la mesa",
      "usa2": "Au cœur du canyon",
      "usa3": "Descente au fond du canyon",
      "usa4": "Strates rocheuses"
    },
    "links": {
      "SUPERBIEN": "https://www.superbien.studio/projects/dacia-paris-motor-show-en",
      "Forêt européenne": "#project-dacia"
    },
    "color": "#ff8255",
    "category": "Immersion",
    "software": "Unreal Engine",
    "cover": "usa2"
  },
  {
    "id": "dacia",
    "title": "Dacia · Forêt européenne",
    "role": "Environnement, éclairage et projection",
    "context": "SUPERBIEN / 2024 / Unreal Engine",
    "story": "J’ai créé et éclairé les décors forestiers pour le Mondial de l’Auto à Paris. J’ai réalisé les rendus de la rivière et de la clairière pour les surfaces à facettes du stand. L’aperçu du mapping montre comment les images s’y répartissent.",
    "credits": "Production SUPERBIEN pour Dacia. Je présente ici mes rendus de décors et mes mises à plat pour la projection.",
    "frames": {
      "river": "Vue aérienne · Forêt et rivière turquoise",
      "clearing": "Au sol · Lumière à travers les arbres",
      "forestmap": "Mise à plat · Forêt, canopée et rivière"
    },
    "links": {
      "SUPERBIEN": "https://www.superbien.studio/projects/dacia-paris-motor-show-en",
      "Canyon européen": "#project-europe",
      "Canyon américain": "#project-america"
    },
    "hero": "Dacia",
    "color": "#64d7fe",
    "category": "Immersion",
    "software": "Unreal Engine"
  },
  {
    "id": "westfield",
    "title": "Westfield · Evasion Quest",
    "role": "Jeu interactif · Création du décor",
    "context": "SUPERBIEN / Unreal Engine",
    "story": "J’ai travaillé sur le décor stylisé et les visuels en temps réel de ce jeu à détection de mouvement. Les joueurs guident un oiseau à travers la vallée en bougeant les bras.",
    "credits": "Production SUPERBIEN. Jeu développé par Atomic Digital Design. Les extraits de jeu et les vues de l’installation présentent le travail de l’équipe.",
    "frames": {
      "solo": "Partie solo · Vol au fil de la rivière",
      "interaction": "Interaction en direct · Le joueur et sa partie",
      "s9": "Le jeu sur l’écran LED vertical",
      "s11": "Suivi des mouvements · Un joueur guide l’oiseau",
      "west": "Westfield en action · SUPERBIEN / Atomic Digital Design"
    },
    "links": {
      "SUPERBIEN": "https://www.superbien.studio/projects/westfield-interactive-game"
    },
    "cover": "s9",
    "category": "Jeux",
    "software": "Unreal Engine",
    "color": "#32ebb3"
  },
  {
    "id": "highland",
    "title": "Highland",
    "role": "Réalisation solo · Univers et personnage",
    "context": "Projet personnel / Unreal Engine 5",
    "story": "En deux mois, j’ai réalisé cette vallée depuis la première maquette jusqu’au compositing final. J’ai modélisé le paysage, les bâtiments, la végétation et les objets, créé les shaders et habillé le niveau. J’ai également créé le personnage, son rig et ses animations, puis assuré l’éclairage, le rendu et le compositing.",
    "credits": "Concept de Yang Chan. Outils utilisés, entre autres, SpeedTree, World Machine, 3ds Max, ZBrush et Substance Painter.",
    "frames": {
      "h0": "Maison et chemin à flanc de falaise",
      "h1": "Le sentier à travers la prairie haute",
      "h2": "Clairière entre les pins",
      "h3": "Feu de camp en surplomb de la vallée",
      "h5": "Sentier ombragé en forêt",
      "art2": "Le long de la clôture vers la vallée",
      "art1": "Prairie et village"
    },
    "links": {
      "ArtStation": "https://www.artstation.com/artwork/PeNWn4"
    },
    "category": "Environnements",
    "software": "UE5 · 3ds Max · ZBrush · Substance Painter · SpeedTree · World Machine",
    "color": "#e6db58"
  },
  {
    "id": "tsushima",
    "title": "Ghost of Tsushima",
    "role": "Étude d’environnement",
    "context": "Projet personnel / 3ds Max & V-Ray",
    "story": "J’ai recréé en 3D un concept de Romain Jouandeau. J’ai modélisé la rue, créé les matériaux et éclairé la composition finale.",
    "credits": "Étude personnelle sans affiliation au jeu. J’ai aussi utilisé ZBrush, Substance Painter et Marvelous Designer.",
    "frames": {
      "102": "Rue humide entre les maisons en bois dans la pénombre",
      "art28": "Façade en bois",
      "art27": "Vue en plongée",
      "art26": "Balcon et toiture",
      "art25": "La rue de nuit",
      "street": "Étapes de création · De la maquette à l’éclairage final"
    },
    "links": {
      "ArtStation": "https://www.artstation.com/artwork/8e4Lm6"
    },
    "category": "Environnements",
    "software": "3ds Max · V-Ray · ZBrush · Substance Painter · Marvelous Designer",
    "color": "#95adff"
  },
  {
    "id": "chest",
    "title": "Coffre médiéval",
    "role": "Objet optimisé pour le jeu vidéo",
    "context": "Projet personnel / 2 594 triangles / 4K PBR",
    "story": "En quatre jours, j’ai modélisé et sculpté le coffre, réalisé la retopologie, les UV et les textures PBR, puis travaillé l’éclairage dans Unreal Engine.",
    "credits": "Blender, ZBrush et Substance Painter.",
    "frames": {
      "art7": "Coffre fermé · Face",
      "art6": "Coffre ouvert · Intérieur",
      "art5": "Assemblage arrière",
      "art4": "Rendu sans textures",
      "art3": "Cartes de textures"
    },
    "links": {
      "ArtStation": "https://www.artstation.com/artwork/kQ9V2z"
    },
    "category": "Objets",
    "software": "Blender · ZBrush · Substance Painter · Unreal Engine",
    "cover": "124",
    "color": "#ee974c"
  },
  {
    "id": "shield",
    "title": "Bouclier viking",
    "role": "Objet optimisé pour le jeu vidéo",
    "context": "Projet personnel / 4K PBR",
    "story": "J’ai créé un bouclier rond en bois en variant les traces d’usure sur le bord, les planches et l’umbo en fer pour distinguer les matériaux.",
    "credits": "1 818 triangles · Textures 4K",
    "frames": {
      "art40": "Face du bouclier",
      "art39": "Recto et verso",
      "art38": "Vue de biais · Bord et umbo",
      "art37": "Variantes de peinture",
      "art36": "Géométrie et maillage filaire",
      "art35": "Cartes de textures"
    },
    "links": {
      "ArtStation": "https://www.artstation.com/artwork/m8br8Z"
    },
    "category": "Objets",
    "software": "",
    "cover": "136",
    "color": "#ef5f52"
  },
  {
    "id": "axe",
    "title": "Hache viking",
    "role": "Objet optimisé pour le jeu vidéo",
    "context": "Projet personnel / 4K PBR",
    "story": "J’ai particulièrement travaillé les jonctions entre la tête en acier, le manche en bois et la poignée gainée.",
    "credits": "4 218 triangles · Textures 4K",
    "frames": {
      "art34": "Hache · Profil complet",
      "art33": "Vue de dos",
      "art32": "Détail de la lame",
      "art31": "Maillage filaire",
      "art30": "Couleur de base et rugosité",
      "art29": "Cartes de normales et de métallicité"
    },
    "links": {
      "ArtStation": "https://www.artstation.com/artwork/29VBkA"
    },
    "category": "Objets",
    "software": "",
    "cover": "137",
    "color": "#78beec"
  },
  {
    "id": "tower",
    "title": "Tour de fantasy sombre",
    "role": "Élément architectural",
    "context": "Test artistique / Unreal Engine",
    "story": "En une semaine, j’ai modélisé, sculpté, déplié les UV et texturé cette tour. Je l’ai présentée sous un éclairage neutre en studio et dans une scène nocturne.",
    "credits": "3ds Max · ZBrush · Substance Painter · Unreal Engine",
    "frames": {
      "art24": "Vue en studio I",
      "art23": "Vue en studio II",
      "art22": "Éclairage nocturne I",
      "art21": "Éclairage nocturne II",
      "art20": "Vue en jeu"
    },
    "links": {
      "ArtStation": "https://www.artstation.com/artwork/RyZqdW"
    },
    "category": "Objets",
    "software": "3ds Max · ZBrush · Substance Painter · Unreal Engine",
    "cover": "111",
    "color": "#c098fc"
  },
  {
    "id": "warhammer",
    "title": "Warhammer 40,000",
    "category": "Objets",
    "context": "Études personnelles",
    "software": "",
    "role": "Sculpture et création d’objets",
    "story": "Deux études de crânes et d’ornements. Le servo-crâne dévoile ses pièces mécaniques, tandis que la sculpture cornue s’organise autour d’un visage central entouré de volumes osseux.",
    "credits": "Créations personnelles inspirées de Warhammer 40,000.",
    "links": {},
    "frames": {
      "servo": "Servo-crâne · Vue à 360°",
      "art18": "Servo-crâne · Face",
      "art16": "Servo-crâne · Dos",
      "art14": "Servo-crâne · Profil",
      "art17": "Servo-crâne · Côté",
      "art15": "Servo-crâne · Détail",
      "art13": "Crâne cornu · Sculpture A",
      "art12": "Crâne cornu · Sculpture B",
      "art11": "Crâne cornu · Sculpture C",
      "art10": "Crâne cornu · Sculpture D",
      "art9": "Crâne cornu · Sculpture E",
      "art8": "Crâne cornu · Sculpture F"
    },
    "cover": "art18",
    "color": "#f26a41"
  }
];
