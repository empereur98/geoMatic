<template>
  <div class="flex-grow">
    <!-- Hero Section -->
    <section class="relative w-full min-h-[60vh] flex items-center pt-stack-lg pb-stack-lg border-b border-outline-variant bg-surface-bright overflow-hidden">
      <!-- Abstract Topo Background -->
      <div class="absolute inset-0 opacity-10 pointer-events-none topo-grid"></div>
      <div class="absolute inset-0 bg-gradient-to-r from-surface-bright via-surface-bright/80 to-transparent z-0"></div>
      <div class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop w-full relative z-10 grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
        <div class="md:col-span-7 space-y-stack-md">
          <div class="inline-flex items-center space-x-2 bg-secondary-container/20 text-on-secondary-container px-3 py-1 rounded-sm border border-secondary/20">
            <span class="material-symbols-outlined text-[16px]">satellite_alt</span>
            <span class="font-label-caps text-label-caps">Pôle Technologique</span>
          </div>
          <h1 class="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary tracking-tight">
            Expertise en <br/><span class="text-secondary">Géomatique</span>
          </h1>
          <p class="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
            Acquisition, traitement et modélisation de données géospatiales haute précision. Nous déployons des technologies de pointe (Drones, LiDAR, SIG) pour cartographier et analyser vos territoires avec une exactitude millimétrique.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 pt-stack-sm w-full">
            <NuxtLink to="/estimation" class="w-full sm:w-auto text-center bg-primary text-on-primary px-6 py-4 sm:py-3 rounded-DEFAULT font-label-caps text-label-caps hover:bg-primary-container transition-colors shadow-sm">
              Voir nos équipements
            </NuxtLink>
            <NuxtLink to="/projets" class="w-full sm:w-auto text-center bg-transparent text-secondary border border-secondary px-6 py-4 sm:py-3 rounded-DEFAULT font-label-caps text-label-caps hover:bg-secondary/5 transition-colors">
              Cas d'études
            </NuxtLink>
          </div>
        </div>
        <div class="md:col-span-5 relative hidden md:block">
          <div class="relative w-full aspect-square rounded-xl overflow-hidden border border-outline-variant shadow-sm bg-white">
            <img class="w-full h-full object-cover mix-blend-multiply opacity-90" src="/images/urban.png" alt="Géomatique urbaine" />
            <!-- Tech UI Overlays -->
            <div class="absolute top-4 left-4 bg-white/90 backdrop-blur-sm border border-outline-variant px-3 py-2 rounded-sm font-mono-data text-mono-data text-on-surface flex items-center space-x-2">
              <span class="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
              <span>DATA: ACQUIRING</span>
            </div>
            <div class="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm border border-outline-variant px-3 py-2 rounded-sm font-mono-data text-mono-data text-on-surface text-right">
              <div>LAT: 4° 3' 12" N</div>
              <div>LON: 9° 42' 5" E</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Services Grid (Bento Style) -->
    <section class="py-stack-lg md:py-[96px] bg-background">
      <div class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div class="mb-stack-lg border-l-4 border-secondary pl-4">
          <h2 class="font-headline-md text-headline-md text-primary mb-stack-xs">Domaines d'Intervention</h2>
          <p class="font-body-md text-body-md text-on-surface-variant max-w-3xl">Nos solutions couvrent l'intégralité du cycle de vie de la donnée spatiale, de la captation sur le terrain jusqu'à l'analyse décisionnelle.</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          <!-- Service 1: Drone & Photo (Large Card) -->
          <div class="md:col-span-8 bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden hover:border-secondary transition-colors group relative">
            <div class="absolute top-0 left-0 w-full h-1 bg-secondary scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
            <div class="grid md:grid-cols-2 h-full">
              <div class="p-stack-md flex flex-col justify-between">
                <div>
                  <span class="material-symbols-outlined text-secondary text-[32px] mb-stack-sm block">flight_takeoff</span>
                  <h3 class="font-headline-sm text-headline-sm text-primary mb-stack-xs">Levé au Drone &amp; Photogrammétrie</h3>
                  <p class="font-body-sm text-body-sm text-on-surface-variant mb-stack-md">
                    Génération de nuages de points haute densité, MNT/MNS et orthophotographies par captation aérienne. Idéal pour les grands projets d'infrastructure et le suivi de chantiers.
                  </p>
                </div>
                <ul class="space-y-2 font-mono-data text-mono-data text-on-surface-variant">
                  <li class="flex items-center"><span class="material-symbols-outlined text-[16px] text-secondary mr-2">check_small</span> Précision centimétrique (RTK/PPK)</li>
                  <li class="flex items-center"><span class="material-symbols-outlined text-[16px] text-secondary mr-2">check_small</span> Modélisation 3D (BIM compatible)</li>
                  <li class="flex items-center"><span class="material-symbols-outlined text-[16px] text-secondary mr-2">check_small</span> Calcul de cubatures</li>
                </ul>
              </div>
              <div class="h-64 md:h-full bg-surface-container-low relative border-l border-outline-variant">
                <img class="absolute inset-0 w-full h-full object-cover" src="/images/drone.png" alt="Drone Survey" />
              </div>
            </div>
          </div>
          <!-- Service 2: SIG (Tall Card) -->
          <div class="md:col-span-4 bg-surface-container-lowest border border-outline-variant rounded-xl p-stack-md hover:border-secondary transition-colors group relative flex flex-col">
            <div class="absolute top-0 left-0 w-full h-1 bg-secondary scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
            <span class="material-symbols-outlined text-secondary text-[32px] mb-stack-sm block">layers</span>
            <h3 class="font-headline-sm text-headline-sm text-primary mb-stack-xs">Systèmes d'Information Géographique (SIG)</h3>
            <p class="font-body-sm text-body-sm text-on-surface-variant flex-grow mb-stack-md">
              Structuration, gestion et analyse spatiale de vos données pour l'aide à la décision territoriale et la gestion de patrimoine.
            </p>
            <div class="bg-surface-container-low p-stack-sm rounded-lg border border-outline-variant tech-grid h-32 relative overflow-hidden">
              <!-- Abstract UI representation -->
              <div class="absolute top-2 left-2 right-2 h-4 bg-surface rounded-sm border border-outline-variant"></div>
              <div class="absolute top-8 left-2 w-1/3 h-16 bg-surface rounded-sm border border-outline-variant"></div>
              <div class="absolute top-8 right-2 w-7/12 h-16 bg-surface rounded-sm border border-outline-variant flex items-center justify-center">
                <span class="material-symbols-outlined text-outline-variant">map</span>
              </div>
            </div>
          </div>
          <!-- Service 3: Bathymetry (Wide Card) -->
          <div class="md:col-span-12 bg-surface-container-lowest border border-outline-variant rounded-xl p-stack-md hover:border-secondary transition-colors group relative flex flex-col md:flex-row items-center gap-stack-md">
            <div class="absolute top-0 left-0 w-full h-1 bg-secondary scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
            <div class="md:w-1/3">
              <span class="material-symbols-outlined text-secondary text-[32px] mb-stack-sm block">water</span>
              <h3 class="font-headline-sm text-headline-sm text-primary mb-stack-xs">Bathymétrie &amp; Hydrologie</h3>
              <p class="font-body-sm text-body-sm text-on-surface-variant">
                Cartographie des fonds marins et fluviaux par échosondeur pour les projets portuaires, le dragage et l'étude des risques inondation.
              </p>
            </div>
            <div class="md:w-2/3 w-full h-48 bg-surface-container-low rounded-lg border border-outline-variant relative overflow-hidden flex items-center justify-center">
              <div class="absolute inset-0 bg-cover bg-center" style="background-image: url('/images/dam.png')"></div>
              <div class="absolute inset-0 bg-primary/20 backdrop-blur-[2px]"></div>
              <div class="relative z-10 bg-white/90 backdrop-blur-sm px-4 py-2 border border-outline-variant rounded-full text-mono-data font-mono-data text-secondary flex items-center shadow-sm">
                <span class="material-symbols-outlined text-[16px] mr-2">sensors</span> DEPTH: -24.5m
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Tech Comparison Section -->
    <section class="py-stack-lg border-y border-outline-variant bg-surface-bright overflow-hidden">
      <div class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div class="text-center mb-stack-lg">
          <h2 class="font-headline-md text-headline-md text-primary mb-stack-xs">Précision Instrumentale</h2>
          <p class="font-body-md text-body-md text-on-surface-variant max-w-2xl mx-auto">De l'observation satellitaire à la modélisation 3D granulaire, nous adaptons la résolution à vos exigences techniques.</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-0 border border-outline-variant rounded-xl overflow-hidden bg-white shadow-sm">
          <!-- Satelite View -->
          <div class="relative h-[400px] border-b md:border-b-0 md:border-r border-outline-variant">
            <img class="absolute inset-0 w-full h-full object-cover" src="/images/map.png" alt="Satellite View" />
            <div class="absolute top-4 left-4 bg-surface/90 backdrop-blur-sm border border-outline-variant px-3 py-1.5 rounded-sm font-label-caps text-label-caps text-on-surface shadow-sm">
              Vue Satellitaire 2D
            </div>
            <div class="absolute bottom-4 left-4 bg-surface/90 backdrop-blur-sm border border-outline-variant px-3 py-1.5 rounded-sm font-mono-data text-mono-data text-on-surface-variant text-[12px] shadow-sm">
              Res: 0.5m/px
            </div>
          </div>
          <!-- 3D Model View -->
          <div class="relative h-[400px]">
            <img class="absolute inset-0 w-full h-full object-cover filter saturate-150 hue-rotate-15" src="/images/mesh.png" alt="3D Model" />
            <div class="absolute top-4 right-4 bg-surface/90 backdrop-blur-sm border-l-2 border-secondary border-t border-r border-b border-outline-variant px-3 py-1.5 rounded-sm font-label-caps text-label-caps text-primary shadow-sm">
              Modèle 3D / Nuage de Points
            </div>
            <div class="absolute bottom-4 right-4 bg-surface/90 backdrop-blur-sm border border-outline-variant px-3 py-1.5 rounded-sm font-mono-data text-mono-data text-on-surface-variant text-[12px] shadow-sm">
              Res: 1.5cm/px
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Flotte Technologique -->
    <section class="py-stack-lg border-y border-outline-variant bg-surface-container-lowest overflow-hidden">
      <div class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div class="text-center mb-stack-lg border-l-4 border-secondary pl-4 text-left max-w-3xl">
          <h2 class="font-headline-md text-headline-md text-primary mb-stack-xs">Notre Flotte Technologique</h2>
          <p class="font-body-md text-body-md text-on-surface-variant">Des équipements de dernière génération pour des relevés d'une fiabilité absolue sur tous types de terrains.</p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-4 gap-gutter">
          <!-- Item 1 -->
          <div class="bg-surface border border-outline-variant rounded-xl p-6 group hover:border-secondary transition-colors">
            <span class="material-symbols-outlined text-4xl text-secondary mb-4 block group-hover:-translate-y-1 transition-transform">flight</span>
            <h3 class="font-headline-sm text-headline-sm text-primary mb-2">Drones RTK/PPK</h3>
            <p class="font-body-sm text-body-sm text-on-surface-variant mb-4">Aéronefs professionnels pour la photogrammétrie de grandes étendues avec précision centimétrique.</p>
            <div class="font-mono-data text-[12px] text-secondary bg-secondary/10 inline-block px-2 py-1 rounded">Précision: 1-3 cm</div>
          </div>
          <!-- Item 2 -->
          <div class="bg-surface border border-outline-variant rounded-xl p-6 group hover:border-secondary transition-colors">
            <span class="material-symbols-outlined text-4xl text-secondary mb-4 block group-hover:-translate-y-1 transition-transform">precision_manufacturing</span>
            <h3 class="font-headline-sm text-headline-sm text-primary mb-2">Scanners Laser 3D</h3>
            <p class="font-body-sm text-body-sm text-on-surface-variant mb-4">Captation de millions de points par seconde pour la modélisation as-built et le BIM architectural.</p>
            <div class="font-mono-data text-[12px] text-secondary bg-secondary/10 inline-block px-2 py-1 rounded">Précision: 1-2 mm</div>
          </div>
          <!-- Item 3 -->
          <div class="bg-surface border border-outline-variant rounded-xl p-6 group hover:border-secondary transition-colors">
            <span class="material-symbols-outlined text-4xl text-secondary mb-4 block group-hover:-translate-y-1 transition-transform">tripod</span>
            <h3 class="font-headline-sm text-headline-sm text-primary mb-2">Stations Totales</h3>
            <p class="font-body-sm text-body-sm text-on-surface-variant mb-4">Stations robotisées pour l'implantation de précision sur les chantiers de génie civil complexes.</p>
            <div class="font-mono-data text-[12px] text-secondary bg-secondary/10 inline-block px-2 py-1 rounded">Précision: < 1 mm</div>
          </div>
          <!-- Item 4 -->
          <div class="bg-surface border border-outline-variant rounded-xl p-6 group hover:border-secondary transition-colors">
            <span class="material-symbols-outlined text-4xl text-secondary mb-4 block group-hover:-translate-y-1 transition-transform">cell_tower</span>
            <h3 class="font-headline-sm text-headline-sm text-primary mb-2">Récepteurs GNSS</h3>
            <p class="font-body-sm text-body-sm text-on-surface-variant mb-4">Positionnement satellitaire multi-constellations pour le canevas géodésique et les relevés urbains.</p>
            <div class="font-mono-data text-[12px] text-secondary bg-secondary/10 inline-block px-2 py-1 rounded">Précision: 5-10 mm</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Processus Qualité -->
    <section class="py-stack-lg bg-surface relative overflow-hidden">
      <div class="absolute inset-0 tech-grid opacity-10 pointer-events-none"></div>
      <div class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative z-10">
        <div class="text-center mb-stack-lg">
          <div class="inline-flex items-center space-x-2 bg-primary/10 text-primary px-3 py-1 rounded-sm border border-primary/20 mb-stack-sm">
            <span class="material-symbols-outlined text-[16px]">verified</span>
            <span class="font-label-caps text-label-caps">Assurance Qualité</span>
          </div>
          <h2 class="font-headline-md text-headline-md text-primary mb-stack-xs">Protocole QA / QC</h2>
          <p class="font-body-md text-body-md text-on-surface-variant max-w-2xl mx-auto">La fiabilité de nos données repose sur un processus de contrôle rigoureux, garantissant des livrables exploitables sans réserve.</p>
        </div>

        <div class="flex flex-col md:flex-row justify-between items-center relative gap-8 md:gap-0">
          <!-- Connecting Line (Desktop) -->
          <div class="hidden md:block absolute top-[32px] left-0 w-full h-0.5 bg-outline-variant -z-10"></div>
          
          <div class="flex flex-col items-center bg-surface md:bg-transparent px-4 py-2 md:w-1/4 text-center">
            <div class="w-16 h-16 rounded-full bg-white border-2 border-secondary flex items-center justify-center mb-4 shadow-sm z-10">
              <span class="material-symbols-outlined text-secondary">tune</span>
            </div>
            <h4 class="font-headline-sm text-headline-sm text-primary mb-2">1. Calibration</h4>
            <p class="font-body-sm text-body-sm text-on-surface-variant">Vérification métrologique de nos instruments avant chaque déploiement.</p>
          </div>

          <div class="flex flex-col items-center bg-surface md:bg-transparent px-4 py-2 md:w-1/4 text-center">
            <div class="w-16 h-16 rounded-full bg-white border-2 border-secondary flex items-center justify-center mb-4 shadow-sm z-10">
              <span class="material-symbols-outlined text-secondary">rule</span>
            </div>
            <h4 class="font-headline-sm text-headline-sm text-primary mb-2">2. Redondance</h4>
            <p class="font-body-sm text-body-sm text-on-surface-variant">Acquisition avec points de calage (GCP) multiples pour vérification croisée.</p>
          </div>

          <div class="flex flex-col items-center bg-surface md:bg-transparent px-4 py-2 md:w-1/4 text-center">
            <div class="w-16 h-16 rounded-full bg-white border-2 border-secondary flex items-center justify-center mb-4 shadow-sm z-10">
              <span class="material-symbols-outlined text-secondary">analytics</span>
            </div>
            <h4 class="font-headline-sm text-headline-sm text-primary mb-2">3. Compensation</h4>
            <p class="font-body-sm text-body-sm text-on-surface-variant">Ajustement par moindres carrés en bureau d'études pour isoler toute erreur.</p>
          </div>

          <div class="flex flex-col items-center bg-surface md:bg-transparent px-4 py-2 md:w-1/4 text-center">
            <div class="w-16 h-16 rounded-full bg-white border-2 border-secondary flex items-center justify-center mb-4 shadow-sm z-10">
              <span class="material-symbols-outlined text-secondary">fact_check</span>
            </div>
            <h4 class="font-headline-sm text-headline-sm text-primary mb-2">4. Validation</h4>
            <p class="font-body-sm text-body-sm text-on-surface-variant">Contrôle final par un ingénieur géomaticien avant certification et livraison.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ Technique -->
    <section class="py-stack-lg border-y border-outline-variant bg-surface-container-lowest">
      <div class="max-w-3xl mx-auto px-margin-mobile md:px-margin-desktop">
        <div class="text-center mb-stack-lg">
          <h2 class="font-headline-md text-headline-md text-primary mb-stack-xs">F.A.Q Technique</h2>
          <p class="font-body-md text-body-md text-on-surface-variant">Réponses rapides à vos interrogations opérationnelles.</p>
        </div>

        <div class="space-y-4">
          <!-- Q1 -->
          <details class="group bg-surface border border-outline-variant rounded-lg [&_summary::-webkit-details-marker]:hidden">
            <summary class="flex items-center justify-between p-4 cursor-pointer font-headline-sm text-[18px] text-primary outline-none">
              Quelle est la précision réelle d'un levé topographique par drone ?
              <span class="material-symbols-outlined transition-transform group-open:rotate-180 text-secondary">expand_more</span>
            </summary>
            <div class="px-4 pb-4 font-body-md text-on-surface-variant border-t border-outline-variant pt-4">
              Grâce à l'utilisation de drones équipés de récepteurs RTK/PPK et au positionnement de cibles de calage au sol (GCP), nous garantissons une précision centimétrique (généralement 1 à 3 cm en X,Y et 2 à 5 cm en Z), parfaitement exploitable pour le BTP et les mines.
            </div>
          </details>

          <!-- Q2 -->
          <details class="group bg-surface border border-outline-variant rounded-lg [&_summary::-webkit-details-marker]:hidden">
            <summary class="flex items-center justify-between p-4 cursor-pointer font-headline-sm text-[18px] text-primary outline-none">
              Sous quels formats livrez-vous vos données 3D ?
              <span class="material-symbols-outlined transition-transform group-open:rotate-180 text-secondary">expand_more</span>
            </summary>
            <div class="px-4 pb-4 font-body-md text-on-surface-variant border-t border-outline-variant pt-4">
              Nous nous adaptons à vos logiciels métiers. Nous livrons des nuages de points (LAS, LAZ, E57), des modèles maillés 3D (OBJ, FBX), des modèles numériques de terrain (GeoTIFF), ainsi que des plans vectoriels prêts pour AutoCAD ou Revit (DWG, DXF, IFC).
            </div>
          </details>

          <!-- Q3 -->
          <details class="group bg-surface border border-outline-variant rounded-lg [&_summary::-webkit-details-marker]:hidden">
            <summary class="flex items-center justify-between p-4 cursor-pointer font-headline-sm text-[18px] text-primary outline-none">
              Quelles sont vos certifications pour intervenir sur des sites industriels ou miniers ?
              <span class="material-symbols-outlined transition-transform group-open:rotate-180 text-secondary">expand_more</span>
            </summary>
            <div class="px-4 pb-4 font-body-md text-on-surface-variant border-t border-outline-variant pt-4">
              Toutes nos équipes disposent des habilitations sécuritaires requises (HSE) pour l'accès aux sites sensibles. Nos télépilotes de drones sont certifiés et nous appliquons des protocoles d'intervention stricts validés par les standards industriels internationaux.
            </div>
          </details>
        </div>
      </div>
    </section>

    <!-- Testimonials / Tech Clients -->
    <section class="py-stack-lg bg-surface">
      <div class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <h2 class="font-headline-sm text-headline-sm text-primary mb-stack-md">Ils valident nos données</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          <!-- Testimonial 1 -->
          <div class="bg-surface-container-lowest border border-outline-variant p-stack-md rounded-lg flex flex-col">
            <div class="flex items-center mb-stack-sm">
              <div class="w-10 h-10 bg-surface-container-high rounded-full flex items-center justify-center mr-3">
                <span class="material-symbols-outlined text-on-surface-variant">engineering</span>
              </div>
              <div>
                <div class="font-label-caps text-label-caps text-primary">Jean M.</div>
                <div class="font-body-sm text-body-sm text-on-surface-variant">Directeur Technique BTP</div>
              </div>
            </div>
            <p class="font-body-md text-body-md text-on-surface-variant italic flex-grow">
              "Les relevés topographiques par drone nous ont fait gagner des semaines sur la phase d'avant-projet. La précision du MNT s'intègre parfaitement dans nos flux BIM."
            </p>
          </div>
          <!-- Testimonial 2 -->
          <div class="bg-surface-container-lowest border border-outline-variant p-stack-md rounded-lg flex flex-col">
            <div class="flex items-center mb-stack-sm">
              <div class="w-10 h-10 bg-surface-container-high rounded-full flex items-center justify-center mr-3">
                <span class="material-symbols-outlined text-on-surface-variant">architecture</span>
              </div>
              <div>
                <div class="font-label-caps text-label-caps text-primary">Cabinet URBA</div>
                <div class="font-body-sm text-body-sm text-on-surface-variant">Urbanistes Conseil</div>
              </div>
            </div>
            <p class="font-body-md text-body-md text-on-surface-variant italic flex-grow">
              "L'analyse spatiale SIG fournie par Global Service a été déterminante pour l'étude d'impact environnemental du nouveau tracé routier."
            </p>
          </div>
          <!-- Metrics Card -->
          <div class="bg-primary text-on-primary p-stack-md rounded-lg flex flex-col justify-center items-center text-center relative overflow-hidden">
            <div class="absolute inset-0 tech-grid opacity-10"></div>
            <div class="relative z-10">
              <div class="font-display-lg text-display-lg text-secondary mb-2">+50k</div>
              <div class="font-label-caps text-label-caps text-inverse-primary">Hectares cartographiés</div>
              <div class="mt-stack-sm font-mono-data text-mono-data text-on-primary-container text-[12px]">Dep. 2018</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Final CTA -->
    <section class="py-stack-lg md:py-[120px] bg-background border-t border-outline-variant text-center relative">
      <div class="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-[1px] bg-gradient-to-r from-transparent via-secondary to-transparent"></div>
      <div class="max-w-3xl mx-auto px-margin-mobile">
        <h2 class="font-headline-md text-headline-md text-primary mb-stack-sm">Prêt à digitaliser votre territoire ?</h2>
        <p class="font-body-md text-body-md text-on-surface-variant mb-stack-lg">
          Contactez nos ingénieurs géomaticiens pour définir la méthodologie d'acquisition adaptée aux contraintes de votre projet.
        </p>
        <div class="flex flex-col sm:flex-row justify-center gap-4 w-full">
          <NuxtLink to="/estimation" class="w-full sm:w-auto bg-primary text-on-primary px-8 py-4 rounded-DEFAULT font-label-caps text-label-caps hover:bg-primary-container transition-colors shadow-sm flex items-center justify-center">
            Estimer mon projet <span class="material-symbols-outlined ml-2 text-[18px]">arrow_forward</span>
          </NuxtLink>
          <button class="w-full sm:w-auto bg-surface-container-lowest text-on-surface border border-outline-variant px-8 py-4 rounded-DEFAULT font-label-caps text-label-caps hover:bg-surface-container-low transition-colors flex items-center justify-center">
            <span class="material-symbols-outlined mr-2 text-[18px]">download</span> Plaquette Technique
          </button>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.topo-grid {
  background-image: 
    linear-gradient(to right, rgba(0, 31, 63, 0.05) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(0, 31, 63, 0.05) 1px, transparent 1px);
  background-size: 40px 40px;
}
.tech-grid {
  background-image: linear-gradient(to right, rgba(226, 232, 240, 0.5) 1px, transparent 1px),
                    linear-gradient(to bottom, rgba(226, 232, 240, 0.5) 1px, transparent 1px);
  background-size: 24px 24px;
}
</style>
