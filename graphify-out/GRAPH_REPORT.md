# Graph Report - .  (2026-06-01)

## Corpus Check
- Large corpus: 363 files · ~4,701,623 words. Semantic extraction will be expensive (many Claude tokens). Consider running on a subfolder.

## Summary
- 520 nodes · 742 edges · 62 communities (51 shown, 11 thin omitted)
- Extraction: 54% EXTRACTED · 46% INFERRED · 0% AMBIGUOUS · INFERRED: 338 edges (avg confidence: 0.81)
- Token cost: 1,584,633 input · 396,149 output

## Community Hubs (Navigation)
- [[_COMMUNITY_React App Components & Animations|React App Components & Animations]]
- [[_COMMUNITY_Athlete Gregoire Portfolio|Athlete Gregoire Portfolio]]
- [[_COMMUNITY_Brand Identity & Services|Brand Identity & Services]]
- [[_COMMUNITY_USA Gym Automotive Shoot|USA Gym Automotive Shoot]]
- [[_COMMUNITY_Portfolio Browser Components|Portfolio Browser Components]]
- [[_COMMUNITY_Athlete Goran Portfolio|Athlete Goran Portfolio]]
- [[_COMMUNITY_App Dependencies & Build|App Dependencies & Build]]
- [[_COMMUNITY_FYB Product Catalog Structure|FYB Product Catalog Structure]]
- [[_COMMUNITY_Athlete Section & Locations|Athlete Section & Locations]]
- [[_COMMUNITY_Athlete Julia Portfolio|Athlete Julia Portfolio]]
- [[_COMMUNITY_FYB BCAAEAA Supplements|FYB BCAA/EAA Supplements]]
- [[_COMMUNITY_FYB Creatine & Carnitine|FYB Creatine & Carnitine]]
- [[_COMMUNITY_FYB Testosterone & Collagen|FYB Testosterone & Collagen]]
- [[_COMMUNITY_FYB Sleep & Omega Supplements|FYB Sleep & Omega Supplements]]
- [[_COMMUNITY_FYB Vitamins & Minerals|FYB Vitamins & Minerals]]
- [[_COMMUNITY_FYB ABE PreWorkout Flavors|FYB ABE PreWorkout Flavors]]
- [[_COMMUNITY_FYB PreWorkout Other Brands|FYB PreWorkout Other Brands]]
- [[_COMMUNITY_FYB Whey Nutripure Line|FYB Whey Nutripure Line]]
- [[_COMMUNITY_CroosFit Event & Apparel|CroosFit Event & Apparel]]
- [[_COMMUNITY_FYB Bolero Drinks|FYB Bolero Drinks]]
- [[_COMMUNITY_FYB Nutripure Vitamins|FYB Nutripure Vitamins]]
- [[_COMMUNITY_Athlete Arthur Glapa|Athlete Arthur Glapa]]
- [[_COMMUNITY_FYB Performance Aminos|FYB Performance Aminos]]
- [[_COMMUNITY_FYB Rice & Oat Cereals|FYB Rice & Oat Cereals]]
- [[_COMMUNITY_FYB Oatmea Cookies|FYB Oatmea Cookies]]
- [[_COMMUNITY_FYB Go Fitness Pancakes|FYB Go Fitness Pancakes]]
- [[_COMMUNITY_FYB Premium Whey Isolates|FYB Premium Whey Isolates]]
- [[_COMMUNITY_Athlete Valentin Leperck|Athlete Valentin Leperck]]
- [[_COMMUNITY_Athlete Fabio Cassina|Athlete Fabio Cassina]]
- [[_COMMUNITY_Barber Lounge - Portraits|Barber Lounge - Portraits]]
- [[_COMMUNITY_Barber Lounge - Interior|Barber Lounge - Interior]]
- [[_COMMUNITY_Barber Lounge - Tools & Clients|Barber Lounge - Tools & Clients]]
- [[_COMMUNITY_FYB Protein Pancakes Sweet|FYB Protein Pancakes Sweet]]
- [[_COMMUNITY_FYB Clear Whey Flavors|FYB Clear Whey Flavors]]
- [[_COMMUNITY_Event Kettlebell - Coaching|Event Kettlebell - Coaching]]
- [[_COMMUNITY_Navigation Components|Navigation Components]]
- [[_COMMUNITY_Bolero Fruit Sachets|Bolero Fruit Sachets]]
- [[_COMMUNITY_FYB Casein Cream Variants|FYB Casein Cream Variants]]
- [[_COMMUNITY_FYB PreWorkout Jars|FYB PreWorkout Jars]]
- [[_COMMUNITY_FYB Prozis Clear Whey|FYB Prozis Clear Whey]]
- [[_COMMUNITY_Athlete Maevane - Training|Athlete Maevane - Training]]
- [[_COMMUNITY_Athlete Maevane - Wrist Wraps|Athlete Maevane - Wrist Wraps]]
- [[_COMMUNITY_Athlete Melina Chabot|Athlete Melina Chabot]]
- [[_COMMUNITY_Community 47|Community 47]]
- [[_COMMUNITY_Community 48|Community 48]]
- [[_COMMUNITY_Community 49|Community 49]]
- [[_COMMUNITY_Community 50|Community 50]]
- [[_COMMUNITY_Community 51|Community 51]]
- [[_COMMUNITY_Community 57|Community 57]]
- [[_COMMUNITY_Community 58|Community 58]]
- [[_COMMUNITY_Community 59|Community 59]]
- [[_COMMUNITY_Community 60|Community 60]]
- [[_COMMUNITY_Community 61|Community 61]]

## God Nodes (most connected - your core abstractions)
1. `useReducedMotion()` - 34 edges
2. `Page d'accueil legacy (HTML statique)` - 20 edges
3. `Événement FYB (catalogue produits)` - 12 edges
4. `Section Athlètes` - 8 edges
5. `FYB Complement Testomaxx Bottle` - 7 edges
6. `FYB Complement Stacker4 Powder` - 7 edges
7. `FYB Complement Yam Z Fat Burner` - 7 edges
8. `FYB Complement My Muscle CLA` - 7 edges
9. `FYB Complement DMI Carni Liquid` - 7 edges
10. `FYB Complement Nutripure Collagene Marin` - 7 edges

## Surprising Connections (you probably didn't know these)
- `Page d'accueil (React)` --semantically_similar_to--> `Page d'accueil legacy (HTML statique)`  [INFERRED] [semantically similar]
  index.html → legacy/index.html
- `Azashoots (marque)` --implements--> `Couleur de fond #0a0a0a (noir cinématique)`  [EXTRACTED]
  legacy/index.html → README.md
- `Azashoots (marque)` --implements--> `Couleur texte #d1d1d1`  [EXTRACTED]
  legacy/index.html → README.md
- `Azashoots (marque)` --implements--> `Couleur blanc #ffffff`  [EXTRACTED]
  legacy/index.html → README.md
- `README projet` --references--> `Idrolle Enrique (photographe & vidéaste)`  [EXTRACTED]
  README.md → legacy/index.html

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **All athlete portfolio pages** — project_fabio, project_goran, project_gregoire, project_julia, project_maevane, project_melina, project_valentin [INFERRED 0.95]
- **All event coverage projects** — project_event_crossfit, project_event_fyb, project_event_kettlebell, project_event_usagym [INFERRED 0.95]
- **Core brand identity : cinematic visual system** — azashoots_brand, tagline_cinematic, design_color_bg, approach_impact_esthetique_coherence [INFERRED 0.85]
- **Arthur Glapa Bodybuilding Gym Shoot Series** — img_arthur_glapa_dsc00898, img_arthur_glapa_dsc00902, img_arthur_glapa_dsc00904, img_arthur_glapa_dsc00907, img_arthur_glapa_dsc00910 [INFERRED 0.95]
- **Gregoire Shoot 1 Series** — img_gregoire_shoot1_02, img_gregoire_shoot1_03, img_gregoire_shoot1_04, img_gregoire_shoot1_05, img_gregoire_shoot1_06, img_gregoire_shoot1_07, img_gregoire_shoot1_cover [INFERRED 0.95]

## Communities (62 total, 11 thin omitted)

### Community 0 - "React App Components & Animations"
Cohesion: 0.05
Nodes (28): About(), Counter(), Cursor(), AMBIENT_PHOTOS, EntryGate(), fade(), Hero(), HeroStack3D() (+20 more)

### Community 1 - "Athlete Gregoire Portfolio"
Cohesion: 0.06
Nodes (57): Athlete: Clement, Athlete: Gregoire - bodybuilder portfolio subject, Athlete Portrait Photography, Bodybuilding Posing, Cable Machine Training, Dual Athlete Training Session, Primary/Cover Representation - Gregoire Shoot 1, Gym Camaraderie / Playful Interaction (+49 more)

### Community 2 - "Brand Identity & Services"
Cohesion: 0.06
Nodes (42): Approche : impact, esthétique, cohérence d'image, Azashoots (marque), Brand element : N°01 Portfolio 2026, Client : Lounge Barber By Chris, Contact : enriqueidrlpro@gmail.com, Contact : @azashoots.fr (Instagram), Contact : +33 6 01 76 01 42, CTA : Demander un devis (+34 more)

### Community 3 - "USA Gym Automotive Shoot"
Cohesion: 0.13
Nodes (37): Chevrolet Front Headlight Skull Detail, Chevrolet Front Grille and Headlights, Chevrolet Wire Spoke Wheel Closeup, Chevrolet Chrome Side Mirror Detail, Orange Jeep Wrangler Front Quarter View, Orange Jeep Wrangler Rear Wheel BFGoodrich, Orange Jeep Wrangler Side Mirror and Windshield, Orange Jeep Wrangler Hood Latch Detail (+29 more)

### Community 4 - "Portfolio Browser Components"
Cohesion: 0.11
Nodes (9): categories, fybCatalog, getByCategory(), getNextInCategory(), getProject(), projects, AboutPage(), fade() (+1 more)

### Community 5 - "Athlete Goran Portfolio"
Cohesion: 0.17
Nodes (23): Athlete: Goran - bodybuilder portfolio subject, Goran - Bearded athlete on chest press machine in grey shirt side view, Goran - Athlete on chest press machine eyes closed in grey shirt, Goran - Athlete on chest press machine with red equipment in background, Goran - Goldn Gym shirt athlete on shoulder press machine intense face, Goran - GASP tank top athlete posing front double biceps with cable, Goran - GASP tank top athlete standing pose by cable machine, Goran - GASP tank top athlete doing tricep pushdown with cable (+15 more)

### Community 6 - "App Dependencies & Build"
Cohesion: 0.10
Nodes (20): author, dependencies, framer-motion, lenis, react, react-dom, react-router-dom, description (+12 more)

### Community 7 - "FYB Product Catalog Structure"
Cohesion: 0.13
Nodes (19): Client : Fit Your Body (FYB), Client : USA Gym, FYB catégorie : Bolero, FYB catégorie : Compléments (52 visuels), FYB catégorie : Crème riz/oats/casein, FYB catégorie : Gel électrolyte, FYB catégorie : Pancake, FYB catégorie : PréWorkout (20 visuels) (+11 more)

### Community 8 - "Athlete Section & Locations"
Cohesion: 0.24
Nodes (13): CTA : Démarrer un projet, Lieu : Fitness Park Poitiers, Lieu : Fitness Park La Sentinelle, Lieu : Giga Arena Bordeaux, Lieu : Gold's Gym Mouscron, Section Athlètes, Projet Fabio Cassina, Projet Goran (+5 more)

### Community 9 - "Athlete Julia Portfolio"
Cohesion: 0.29
Nodes (12): Athlete Julia, Julia - Cover Cable Pulldown Back Pose, Julia - Cable Pulldown Back Pose, Julia - Overhead Plate Loaded Machine Back View, Julia side view at dumbbell rack in dark gym with blue lighting, Julia back view checking phone next to dumbbell rack in gym, Julia standing checking phone with shaker bottle on bench, Julia back muscles flexed holding cable machine in gym (+4 more)

### Community 10 - "FYB BCAA/EAA Supplements"
Cohesion: 0.29
Nodes (8): FYB Complement - Nutripure Creatine Creapure capsules, FYB Complement - Nutripure Creatine Creapure powder pouch, FYB Complement - Olimp BCAA Xplode Powder Ice Tea Peach, FYB Complement - Corgenic V-Type BCAA Blend Mango Flavour, FYB Complement - BSN Amino X Fruit Punch Flavour, FYB Complement - Scitec Nutrition EAA + Glutamine Cherry Lime, FYB Complement - AD Hardcore Recharge BCAA 10:1:1 Blue Ice, FYB Complement - Prozis EAA Essential Amino Acids Orange Flavor

### Community 11 - "FYB Creatine & Carnitine"
Cohesion: 0.39
Nodes (8): FYB Complement - Prozis Creatine Creapure, FYB Complement - Prozis Micron Pure Creatine Monohydrate, FYB Complement - Life Pro Creatine Creapure, FYB Complement - Syntech Creatine Monohydrate Creapure, FYB Complement - AD L-Carnitine, FYB Complement - QNT Metapure 1000mg L-Carnitine, FYB Complement - Scitec Nutrition GH Surge, FYB Complement - Alpha Labz Take Off 3.0

### Community 12 - "FYB Testosterone & Collagen"
Cohesion: 1.00
Nodes (8): FYB Complement Testomaxx Bottle, FYB Complement Stacker4 Powder, FYB Complement Yam Z Fat Burner, FYB Complement My Muscle CLA, FYB Complement DMI Carni Liquid, FYB Complement Nutripure Collagene Marin, FYB Complement Prozis Collagen Magnesium 180, FYB Complement Prozis Collagen Magnesium 90

### Community 13 - "FYB Sleep & Omega Supplements"
Cohesion: 0.39
Nodes (8): FYB Complement - Nutripure Magnesium, FYB Complement - Nutripure Magnesium3 Poudre, FYB Complement - Trec Sleep-Er Perfect Night Formula, FYB Complement - Prozis ZMB6 Capsules, FYB Complement - Nutripure Omega 3, FYB Complement - Prozis Omega-3 Fish Oil 3000mg, FYB Complement - Prozis Berberine 180mg, FYB Complement - Nutripure Active Curcumine

### Community 14 - "FYB Vitamins & Minerals"
Cohesion: 0.32
Nodes (8): FYB Complement - Prozis Chromium Picolinate, FYB Complement - Nutrielement Vitamin C Quali-C, FYB Complement - Nutripure Vitamine B3, FYB Complement - Nutripure Zinc, FYB Complement - Nutripure Ashwagandha, FYB Complement - Nutripure Pure Zen, FYB Complement - Nutrielement Multivitamin, FYB Complement - Nutripure Multi Vitamines

### Community 15 - "FYB ABE PreWorkout Flavors"
Cohesion: 0.36
Nodes (8): FYB PreWorkout ABE Slush Puppie, FYB PreWorkout ABE Sour Apple, FYB PreWorkout ABE Bubblegum Crush, FYB PreWorkout ABE Icy Blue Raz, FYB PreWorkout ABE Fruit Punch, FYB PreWorkout ABE Strawberry Mojito, FYB PreWorkout ABE Sour Gummy Bear, FYB PreWorkout ABE Baddy Berry

### Community 16 - "FYB PreWorkout Other Brands"
Cohesion: 0.29
Nodes (8): FYB PreWorkout - My Energy Pump Tropical Punch, FYB PreWorkout - Scitec Hot Blood No-Stim Watermelon, FYB PreWorkout - Syntech Aestr-X Green Apple, FYB PreWorkout - Trec Boogieman, FYB PreWorkout - Stacker2 Inferno Black Lemon Lime, FYB PreWorkout - USPlabs Jack3d Mango, FYB PreWorkout - AK-47 Pump Red Berry, FYB PreWorkout - Naughty Boy Pump Tropical Punch

### Community 17 - "FYB Whey Nutripure Line"
Cohesion: 0.36
Nodes (8): FYB Whey - Beverly Isolate CFM Professional, FYB Whey - Nutripure Whey Isolat Native Chocolat, FYB Whey - Nutripure Whey Isolat Native Noisette, FYB Whey - Nutripure Whey Isolat Native Vanille, FYB Whey - Nutripure Long Distance Recovery, FYB Whey - Nutripure Pure Recovery Vanille, FYB Whey - Nutripure Proteine Vegetale Bio, FYB Whey - Nutripure Whey Isolat Native Instant

### Community 18 - "CroosFit Event & Apparel"
Cohesion: 0.38
Nodes (7): Calisthenics Workout Athletes in Blue Shirts at Gym, FYB Superhero Hoodie Back Print at CrossFit Event, Athletes in Calisthenics Workout Shirts Lined Up, Muscle Up Hoodie Athlete at CrossFit Competition, VirtuFit Sled Equipment Detail on Blue Turf, Street Workout Hoodies with Athlete on Pull-up Bar, Athlete Resting at Rogue Squat Rack with Spectators

### Community 19 - "FYB Bolero Drinks"
Cohesion: 0.33
Nodes (7): Bolero Ice Tea Sachet Wolverine, Bolero Plum Sachet Wolverine, Bolero Passion Fruit Ice Tea Wolverine, Bolero Peach Ice Tea Wolverine, Bolero Red Orange Sachet Wolverine, Bolero Cherry Sachet Wolverine, FYB Cover Clear Whey Isolate

### Community 20 - "FYB Nutripure Vitamins"
Cohesion: 0.29
Nodes (7): Vitamine C Nutripure (Complement), Vitamines D3 + K2-MK7 Nutripure (Complement), IO.Genix Multi AZ Sport (Complement), Pure L-Glutamine Nutripure (Complement), Pure Glycine Nutripure (Complement), Pure Bio2 Nutripure (Complement), Pure Detox Nutripure (Complement)

### Community 21 - "Athlete Arthur Glapa"
Cohesion: 0.67
Nodes (6): Athlete Portfolio: Arthur Glapa, Arthur Glapa - Front Pose Flex, Gym Interior (Arthur Glapa), Arthur Glapa - Side-Front Pose, Shirtless Gym Shoot (Arthur Glapa), Arthur Glapa - Abdominal Pose, Pink Lit Gym (Arthur Glapa), Arthur Glapa - Smiling Front Flex, Gym Backdrop (Arthur Glapa), Arthur Glapa - Back Double Biceps Pose (Arthur Glapa)

### Community 22 - "FYB Performance Aminos"
Cohesion: 1.00
Nodes (5): Scitec Mega Arginine supplement photo (DSC00515), Prozis Beta Alanine supplement photo (DSC00523), Prozis L-Citrulline Malate supplement photo (DSC00524), Alpha Labz Pure C creatine supplement photo (DSC00539), Nutripure Creatine Creapure supplement photo (DSC00555)

### Community 23 - "FYB Rice & Oat Cereals"
Cohesion: 0.60
Nodes (5): FYB Weider Gourmet Rice Flour Chocolate - DSC00534, FYB BioTechUSA Rice Pudding Milk Chocolate - DSC00535, FYB Prozis Chocolate Protein Muesli - DSC00537, FYB Prozis Oatmeal + Whey Protein NutChoco - DSC00604, FYB Iron Shark Nutrition Creme de Riz - DSC00656

### Community 24 - "FYB Oatmea Cookies"
Cohesion: 0.50
Nodes (5): DSC00567.jpg - FYB Oatmea Crema Rica Cookies, DSC00569.jpg - FYB Oatmea Pistachio Flavour, DSC00571.jpg - FYB Oatmea Marie Cookies, DSC00572.jpg - FYB Oatmea Black Cookies, DSC00574.jpg - FYB Oatmea Vanilla Hazelnuts

### Community 25 - "FYB Go Fitness Pancakes"
Cohesion: 0.50
Nodes (5): FYB snacks Go Fitness Protein Pancake Cookies n Cream, FYB snacks Go Fitness Protein Pancake Caramel, FYB snacks Go Fitness Protein Pancake Pistachio, FYB snacks Go Fitness Protein Pancake Double Choc, FYB snacks Go Fitness Protein Pancake Red Velvet

### Community 26 - "FYB Premium Whey Isolates"
Cohesion: 0.50
Nodes (5): DSC00479 - Nutrimuscle Protimuscle Choco-cookie, DSC00481 - Nutrimuscle Protimuscle Vanilla, DSC00547 - Beverly Isolate CFM Professional Cookies, DSC00549 - Beverly Isolate CFM Professional Ice Cream, DSC00551 - Beverly Isolate CFM Professional Cookies Tub

### Community 27 - "Athlete Valentin Leperck"
Cohesion: 1.00
Nodes (5): Valentin Leperck cover, Valentin Leperck DSC00144, Valentin Leperck DSC00145, Valentin Leperck DSC00154, Valentin Leperck DSC00158

### Community 28 - "Athlete Fabio Cassina"
Cohesion: 0.67
Nodes (4): Athlete Portfolio: Fabio, Fabio - Seated Bodybuilder Profile, Blue Lit Gym (Fabio), Fabio - Cover Shot, Seated Athlete on Bench (Fabio) [PRIMARY], Fabio - Muscular bodybuilder seated on bench in gym with blue lighting

### Community 29 - "Barber Lounge - Portraits"
Cohesion: 0.67
Nodes (4): Barber brush on client hair - close-up of hand, Bearded man profile portrait with TV and chandelier, Bearded barber working with ring light and TV, Bearded man close-up portrait with ring light and chandelier

### Community 30 - "Barber Lounge - Interior"
Cohesion: 0.83
Nodes (4): Barbershop wide shot with multiple barbers and stained glass, Barbershop interior with chandelier and stained glass windows, Barber cutting hair with Maison Invertible window, Barber preparing client with stained glass coat of arms

### Community 31 - "Barber Lounge - Tools & Clients"
Cohesion: 1.00
Nodes (4): Barber Concentrating with Brush on Client, Close-Up of Barber Hand Holding Brush, Tattooed Client with Bandana Portrait, Barber Tools and Clippers Still Life

### Community 32 - "FYB Protein Pancakes Sweet"
Cohesion: 0.67
Nodes (4): FYB Snacks - Protein Pancake Vanilla, FYB Snacks - Protein Pancake Blueberry, FYB Snacks - Protein Pancake Strawberry, FYB Snacks - Protein Waffle Blueberry

### Community 33 - "FYB Clear Whey Flavors"
Cohesion: 0.67
Nodes (4): FYB Whey - Clear Whey Isolate Watermelon, FYB Whey - Clear Whey Isolate Green Apple, FYB Whey - Clear Whey Isolate Lemon, FYB Whey - Clear Whey Isolate Lemon Alt

### Community 34 - "Event Kettlebell - Coaching"
Cohesion: 0.67
Nodes (4): Kettlebell DSC01204 - Coach blonde en queue de cheval s'adressant au groupe, Kettlebell DSC01219 - Demonstration fente avec kettlebell rose, Kettlebell DSC01255 - Coach en plein swing kettlebell au-dessus de la tete, Kettlebell DSC01346 - Exercice de mobilite laterale avec kettlebell tresses

### Community 36 - "Bolero Fruit Sachets"
Cohesion: 1.00
Nodes (3): Bolero Cherry Kola product photo (DSC00649), Bolero Cherry product photo (DSC00651), Bolero Dragon Fruit product photo (DSC00653)

### Community 37 - "FYB Casein Cream Variants"
Cohesion: 1.00
Nodes (3): FYB IO.Genix Delicious Caseincream Chocolate - DSC00542, FYB IO.Genix Delicious Caseincream Stracciatella - DSC00543, FYB IO.Genix Delicious Caseincream Vanilla - DSC00545

### Community 38 - "FYB PreWorkout Jars"
Cohesion: 1.00
Nodes (3): FYB PreWorkout AD PumpCub jar with Wolverine figure, FYB PreWorkout Naughty Boy Energy red jar tropical punch, FYB PreWorkout Naughty Boy Energy orange passionfruit jar

### Community 39 - "FYB Prozis Clear Whey"
Cohesion: 1.00
Nodes (3): DSC00477 - Prozis Clear Whey Isolate Orange, DSC00478 - Prozis Clear Whey Isolate Passion Fruit, DSC00485 - Prozis 100% Whey Hydro Isolate Chocolate

### Community 40 - "Athlete Maevane - Training"
Cohesion: 1.00
Nodes (3): Maevane Stellato - blue training outfit on agility turf, Maevane Stellato - close-up of hand gripping barbell, Maevane Stellato - standing pose in blue outfit in gym

### Community 41 - "Athlete Maevane - Wrist Wraps"
Cohesion: 1.00
Nodes (3): Maevane Stellato - preparing wrist wraps on stairs, Maevane Stellato - wrapping wrist on staircase, Maevane Stellato - adjusting wrist wrap seated on stairs

### Community 42 - "Athlete Melina Chabot"
Cohesion: 1.00
Nodes (3): Melina Chabot DSC01794, Melina Chabot DSC01799, Melina Chabot DSC01873

## Knowledge Gaps
- **85 isolated node(s):** `name`, `version`, `description`, `type`, `dev` (+80 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Page d'accueil legacy (HTML statique)` connect `Brand Identity & Services` to `Athlete Section & Locations`, `FYB Product Catalog Structure`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Why does `Section Événements` connect `FYB Product Catalog Structure` to `Brand Identity & Services`?**
  _High betweenness centrality (0.006) - this node is a cross-community bridge._
- **What connects `name`, `version`, `description` to the rest of the system?**
  _90 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `React App Components & Animations` be split into smaller, more focused modules?**
  _Cohesion score 0.051923076923076926 - nodes in this community are weakly interconnected._
- **Should `Athlete Gregoire Portfolio` be split into smaller, more focused modules?**
  _Cohesion score 0.05952380952380952 - nodes in this community are weakly interconnected._
- **Should `Brand Identity & Services` be split into smaller, more focused modules?**
  _Cohesion score 0.05807200929152149 - nodes in this community are weakly interconnected._
- **Should `USA Gym Automotive Shoot` be split into smaller, more focused modules?**
  _Cohesion score 0.12912912912912913 - nodes in this community are weakly interconnected._