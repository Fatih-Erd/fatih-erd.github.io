const cv=''
const projects=[
  {
    "id": "necron",
    "title": "Sleeping Necron",
    "role": "Environment, lighting & cinematic",
    "context": "Personal / Unreal Engine 5",
    "story": "In one week, I built the environment and created a cinematic around a single figure. A shaft of cold light cuts through the green haze to draw the eye down to the character.",
    "credits": "Concept by Pierre Loyvet. Necron character by Antoine Mathieu.",
    "frames": {
      "necron": "Final cinematic · Unreal Engine 5",
      "progress": "Breakdown · From early lighting to the final shot",
      "mist": "Lighting pass · Depth in the chamber",
      "figure": "Detail · Silhouette and green atmospheric light"
    },
    "links": {
      "ArtStation": "https://www.artstation.com/artwork/RK2xnA"
    },
    "hero": "Necron",
    "color": "#66efcf",
    "category": "Environments",
    "software": "Unreal Engine 5"
  },
  {
    "id": "europe",
    "title": "Dacia · European Canyon",
    "role": "Terrain, lighting & rendering",
    "context": "SUPERBIEN / 2024 / Unreal Engine",
    "story": "I built the rocky landscape in Gaea and brought it into Unreal Engine 5 for lighting and rendering. These shots follow the plateau down between the cliff faces.",
    "credits": "A SUPERBIEN production for Dacia. These are my environment renders and projection layouts.",
    "frames": {
      "euro1": "The plateau",
      "euro2": "Light across the cliffs",
      "euro3": "Through the pass",
      "euro4": "Rock face",
      "euromap": "Projection layout"
    },
    "links": {
      "SUPERBIEN": "https://www.superbien.studio/projects/dacia-paris-motor-show-en",
      "ArtStation": "https://www.artstation.com/artwork/vboXy3",
      "European Forest": "#project-dacia"
    },
    "color": "#fda377",
    "category": "Immersive",
    "software": "Gaea · Unreal Engine 5",
    "cover": "euro2"
  },
  {
    "id": "magmatic",
    "title": "Ephemera · Magmatic",
    "role": "Environment art · Interactive previs",
    "context": "SUPERBIEN / Lille / 2025",
    "story": "I created the 3D environments and animation in the wall studies below, from layout through lighting and rendering. I built an Unreal review tool with fixed and free cameras, adult and child viewpoints and scene-specific lighting and audio. The team could explore the venue on desktop, with a controller, in VR or via Pixel Streaming.",
    "credits": "SUPERBIEN · Three Unreal artists collaborated on the experience. Compositing by Loïc Gauci. Room previews are collective documentation of the projection design.",
    "frames": {
      "venue": "Room previsualisation · SUPERBIEN / Immersive projection study",
      "pair010": "Sleeping Giant · Dome and wall preview",
      "pair020": "Awakening · Dome and wall preview",
      "pair040": "Lava · Dome and wall preview",
      "steam": "Awakening · Steam over the valley",
      "interior": "Fureur · Inside the volcano",
      "lamp": "Lava · Suspended droplets",
      "giantwall": "Sleeping Giant · Panoramic wall",
      "giant": "Sleeping Giant · Centre projection preview",
      "awakening": "Awakening · Centre projection preview",
      "dome": "Lava · Circular ceiling projection preview",
      "forestroom": "SUPERBIEN · Room preview with the Awakening environment",
      "lavaroom": "SUPERBIEN · Room preview with lava projections"
    },
    "links": {
      "SUPERBIEN": "https://www.superbien.studio/projects/ephemera-magmatic"
    },
    "cover": "giant",
    "hero": "Magmatic",
    "color": "#ff556a",
    "category": "Immersive",
    "software": "Unreal Engine · Blueprints · Pixel Streaming"
  },
  {
    "id": "sbm",
    "title": "SBM · The Wine Cellars",
    "role": "3D motion design · Environments",
    "context": "Caves de l’Hôtel de Paris Monte-Carlo",
    "story": "I created vineyard environments for the immersive experience at the Hôtel de Paris Monte-Carlo. The mapping previews follow the rows of vines across wide projection surfaces, from low morning light to a clear green landscape.",
    "credits": "A SUPERBIEN production for Société des Bains de Mer. My credit on the team is 3D Motion Designer.",
    "frames": {
      "dawn": "Projection mapping preview · Vineyard in morning light",
      "vines": "Projection mapping preview · Green hillside",
      "reception": "Reception LED preview · Vineyard across changing light",
      "hall": "Still · Evening over the vines",
      "estate": "Vineyard at sunset · SUPERBIEN project still",
      "summer": "Vineyard in daylight · SUPERBIEN project still"
    },
    "links": {
      "SUPERBIEN": "https://www.superbien.studio/projects/societe-des-bains-de-mer-caves-de-lhotel-de-paris-monte-carlo",
      "Marie Blanc": "#project-marie"
    },
    "hero": "SBM",
    "color": "#9ad656",
    "category": "Immersive",
    "software": "Unreal Engine",
    "cover": "vines"
  },
  {
    "id": "marie",
    "title": "Marie Blanc",
    "role": "MetaHuman · Character production",
    "context": "Caves de l’Hôtel de Paris Monte-Carlo",
    "story": "I recreated Marie Blanc in MetaHuman, integrating scan data and creating the textures and clothing. I handled lighting, animation and rendering for her multilingual appearances in the wine cellars.",
    "credits": "A SUPERBIEN production for Société des Bains de Mer. The silent comparisons use matching time windows from the original language exports.",
    "frames": {
      "blanc": "Marie Blanc · Character render published by SUPERBIEN",
      "portrait": "Full character · French version, AVEC"
    },
    "links": {
      "SUPERBIEN": "https://www.superbien.studio/projects/societe-des-bains-de-mer-caves-de-lhotel-de-paris-monte-carlo",
      "The wine cellars": "#project-sbm"
    },
    "color": "#e2a5f9",
    "category": "Characters",
    "cover": "portrait",
    "software": "MetaHuman · Unreal Engine"
  },
  {
    "id": "america",
    "title": "Dacia · American Canyon",
    "role": "Terrain, lighting & rendering",
    "context": "SUPERBIEN / 2024 / Unreal Engine",
    "story": "I worked on the desert environment, lighting and rendering for the stand. The sequence moves from an aerial view of the rock formations to the bottom of the canyon.",
    "credits": "A SUPERBIEN production for Dacia. These are my environment renders and projection layouts.",
    "frames": {
      "usa1": "Light across the mesa",
      "usa2": "Inside the canyon",
      "usa3": "Descending to the canyon floor",
      "usa4": "Rock strata"
    },
    "links": {
      "SUPERBIEN": "https://www.superbien.studio/projects/dacia-paris-motor-show-en",
      "European Forest": "#project-dacia"
    },
    "color": "#ff8255",
    "category": "Immersive",
    "software": "Unreal Engine",
    "cover": "usa2"
  },
  {
    "id": "dacia",
    "title": "Dacia · European Forest",
    "role": "Environment, lighting & projection",
    "context": "SUPERBIEN / 2024 / Unreal Engine",
    "story": "I created and lit forest environments for the Paris Motor Show. The river and the clearing were rendered for the stand’s faceted projection surfaces. The mapping preview shows how the images were distributed across them.",
    "credits": "A SUPERBIEN production for Dacia. These are my environment renders and projection layouts.",
    "frames": {
      "river": "Aerial view · Forest and turquoise river",
      "clearing": "Ground view · Light through the trees",
      "forestmap": "Projection layout · Forest, canopy and river"
    },
    "links": {
      "SUPERBIEN": "https://www.superbien.studio/projects/dacia-paris-motor-show-en",
      "European Canyon": "#project-europe",
      "American Canyon": "#project-america"
    },
    "hero": "Dacia",
    "color": "#64d7fe",
    "category": "Immersive",
    "software": "Unreal Engine"
  },
  {
    "id": "westfield",
    "title": "Westfield · Evasion Quest",
    "role": "Interactive game · Environment art",
    "context": "SUPERBIEN / Unreal Engine",
    "story": "I worked on the stylized environment and real-time visuals for this motion-controlled game. Players guide a bird through the valley by moving their arms.",
    "credits": "A SUPERBIEN production. Game development by Atomic Digital Design. Gameplay and installation footage show the team’s work.",
    "frames": {
      "solo": "Solo gameplay · Flight along the river",
      "interaction": "Live interaction · Gameplay alongside a player",
      "s9": "The game on the vertical LED installation",
      "s11": "Body tracking · A player steering the bird",
      "west": "Westfield in action · SUPERBIEN / Atomic Digital Design"
    },
    "links": {
      "SUPERBIEN": "https://www.superbien.studio/projects/westfield-interactive-game"
    },
    "cover": "s9",
    "category": "Games",
    "software": "Unreal Engine",
    "color": "#32ebb3"
  },
  {
    "id": "highland",
    "title": "Highland",
    "role": "Solo production · World & character",
    "context": "Personal / Unreal Engine 5",
    "story": "I took this valley from blockout to final composite over two months. I modelled the landscape, buildings, foliage and props, built the shaders and dressed the level. I also created the character, rigged and animated it, then handled lighting, rendering and compositing.",
    "credits": "Concept by Yang Chan. Tools include SpeedTree, World Machine, 3ds Max, ZBrush and Substance Painter.",
    "frames": {
      "h0": "Cottage and cliffside path.",
      "h1": "The path through the upper meadow.",
      "h2": "A clearing between pine trees.",
      "h3": "Campfire on a terrace above the valley.",
      "h5": "A shaded woodland trail.",
      "art2": "Following the fence into the valley",
      "art1": "Meadow and village"
    },
    "links": {
      "ArtStation": "https://www.artstation.com/artwork/PeNWn4"
    },
    "category": "Environments",
    "software": "UE5 · 3ds Max · ZBrush · Substance Painter · SpeedTree · World Machine",
    "color": "#e6db58"
  },
  {
    "id": "tsushima",
    "title": "Ghost of Tsushima",
    "role": "Environment study",
    "context": "Personal / 3ds Max & V-Ray",
    "story": "I recreated a concept by Romain Jouandeau in 3D, modelling the street, building the materials and lighting the final composition.",
    "credits": "Independent study with no affiliation to the game. Additional tools include ZBrush, Substance Painter and Marvelous Designer.",
    "frames": {
      "102": "A wet village street between shadowed timber buildings.",
      "art28": "Timber facade",
      "art27": "View from above",
      "art26": "Balcony and roof",
      "art25": "Street at night",
      "street": "Breakdown · From blockout to final lighting"
    },
    "links": {
      "ArtStation": "https://www.artstation.com/artwork/8e4Lm6"
    },
    "category": "Environments",
    "software": "3ds Max · V-Ray · ZBrush · Substance Painter · Marvelous Designer",
    "color": "#95adff"
  },
  {
    "id": "chest",
    "title": "Old Medieval Chest",
    "role": "Game-ready prop",
    "context": "Personal / 2,594 triangles / 4K PBR",
    "story": "In four days I took the chest from model and sculpt through retopology, UVs, PBR textures and lighting in Unreal Engine.",
    "credits": "Blender, ZBrush and Substance Painter.",
    "frames": {
      "art7": "Closed chest · Front",
      "art6": "Open chest · Interior",
      "art5": "Rear construction",
      "art4": "Clay render",
      "art3": "Texture maps"
    },
    "links": {
      "ArtStation": "https://www.artstation.com/artwork/kQ9V2z"
    },
    "category": "Props",
    "software": "Blender · ZBrush · Substance Painter · Unreal Engine",
    "cover": "124",
    "color": "#ee974c"
  },
  {
    "id": "shield",
    "title": "Viking Shield",
    "role": "Game-ready prop",
    "context": "Personal / 4K PBR",
    "story": "I built a round wooden shield, using wear on the rim, planks and iron boss to separate the materials.",
    "credits": "1,818 triangles · 4K textures",
    "frames": {
      "art40": "Shield face",
      "art39": "Front and reverse",
      "art38": "Angled view · Rim and central boss",
      "art37": "Paint variations",
      "art36": "Geometry and wireframe",
      "art35": "Texture maps"
    },
    "links": {
      "ArtStation": "https://www.artstation.com/artwork/m8br8Z"
    },
    "category": "Props",
    "software": "",
    "cover": "136",
    "color": "#ef5f52"
  },
  {
    "id": "axe",
    "title": "Viking Axe",
    "role": "Game-ready prop",
    "context": "Personal / 4K PBR",
    "story": "I focused on the contact between the steel head, wooden shaft and wrapped grip.",
    "credits": "4,218 triangles · 4K textures",
    "frames": {
      "art34": "Axe · Full profile",
      "art33": "Rear angle",
      "art32": "Blade detail",
      "art31": "Wireframe",
      "art30": "Base colour and roughness",
      "art29": "Normals and metallic map"
    },
    "links": {
      "ArtStation": "https://www.artstation.com/artwork/29VBkA"
    },
    "category": "Props",
    "software": "",
    "cover": "137",
    "color": "#78beec"
  },
  {
    "id": "tower",
    "title": "Dark Fantasy Tower",
    "role": "Architectural prop",
    "context": "Art test / Unreal Engine",
    "story": "I modelled, sculpted, unwrapped and textured this architectural asset over one week. I presented the tower in neutral studio lighting and in a night scene.",
    "credits": "3ds Max · ZBrush · Substance Painter · Unreal Engine",
    "frames": {
      "art24": "Studio view I",
      "art23": "Studio view II",
      "art22": "Night lighting I",
      "art21": "Night lighting II",
      "art20": "In-game view"
    },
    "links": {
      "ArtStation": "https://www.artstation.com/artwork/RyZqdW"
    },
    "category": "Props",
    "software": "3ds Max · ZBrush · Substance Painter · Unreal Engine",
    "cover": "111",
    "color": "#c098fc"
  },
  {
    "id": "warhammer",
    "title": "Warhammer 40,000",
    "category": "Props",
    "context": "Personal studies",
    "software": "",
    "role": "Sculpting & prop art",
    "story": "Two studies of skulls and ornament. The Servo-skull exposes its mechanical parts, while the horned sculpt builds up a mass of bone around a central face.",
    "credits": "Personal fan art inspired by Warhammer 40,000.",
    "links": {},
    "frames": {
      "servo": "Servo-skull · Turntable",
      "art18": "Servo-skull · Front",
      "art16": "Servo-skull · Rear",
      "art14": "Servo-skull · Profile",
      "art17": "Servo-skull · Side",
      "art15": "Servo-skull · Detail",
      "art13": "Horned sculpt · Sculpt A",
      "art12": "Horned sculpt · Sculpt B",
      "art11": "Horned sculpt · Sculpt C",
      "art10": "Horned sculpt · Sculpt D",
      "art9": "Horned sculpt · Sculpt E",
      "art8": "Horned sculpt · Sculpt F"
    },
    "cover": "art18",
    "color": "#f26a41"
  }
];