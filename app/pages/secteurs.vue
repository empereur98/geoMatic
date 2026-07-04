<template>
  <div class="flex-grow">
    <!-- Hero Section -->
    <section class="relative pt-stack-xl pb-stack-xl md:pt-40 md:pb-32 px-margin-mobile md:px-margin-desktop bg-surface topo-grid overflow-hidden border-b border-outline-variant/30">
      <div class="max-w-4xl mx-auto relative z-10 text-center">
        <h1 class="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-primary mb-stack-md">
          Secteurs d'Intervention
        </h1>
        <p class="font-body-lg text-body-lg text-on-surface-variant leading-relaxed max-w-3xl mx-auto">
          Notre expertise en ingénierie multisectorielle s'applique aux projets les plus complexes.
          De la conception à la réalisation, nous apportons précision, innovation et fiabilité à
          chaque étape du processus pour façonner les infrastructures de demain.
        </p>
      </div>
    </section>

    <!-- Sectors -->
    <!-- BTP & Infrastructures -->
    <section class="py-stack-lg md:py-stack-xl px-margin-mobile md:px-margin-desktop bg-surface-container-lowest border-b border-outline-variant/30">
      <div class="max-w-container-max mx-auto">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-stack-lg items-center">
          <div class="order-2 md:order-1 pr-0 md:pr-12">
            <div class="flex items-center gap-3 mb-stack-md">
              <span class="material-symbols-outlined text-secondary text-3xl">architecture</span>
              <h2 class="font-headline-md text-headline-md text-primary">BTP & Infrastructures</h2>
            </div>
            <p class="font-body-md text-body-md text-on-surface-variant mb-stack-md">
              Nous accompagnons les grands projets de construction, qu'il s'agisse d'infrastructures routières, de ponts, de tunnels ou de bâtiments complexes. Nos services d'ingénierie couvrent les études géotechniques, le dimensionnement structurel, et le suivi de chantier pour garantir la durabilité et la sécurité de vos ouvrages.
            </p>
            <ul class="space-y-3">
              <li class="flex items-center gap-3 font-body-sm text-body-sm text-on-surface-variant">
                <span class="material-symbols-outlined text-secondary text-[18px]">check_circle</span> Études de tracé et terrassement
              </li>
              <li class="flex items-center gap-3 font-body-sm text-body-sm text-on-surface-variant">
                <span class="material-symbols-outlined text-secondary text-[18px]">check_circle</span> Contrôle qualité et conformité
              </li>
              <li class="flex items-center gap-3 font-body-sm text-body-sm text-on-surface-variant">
                <span class="material-symbols-outlined text-secondary text-[18px]">check_circle</span> Modélisation BIM et synthèse
              </li>
            </ul>
            <div class="mt-8">
              <NuxtLink to="/projets" class="inline-flex items-center gap-2 text-secondary font-label-caps text-label-caps hover:text-primary transition-colors group border border-secondary/30 px-4 py-2 rounded-sm hover:border-primary">
                Voir nos projets BTP
                <span class="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </NuxtLink>
            </div>
          </div>
          <div class="order-1 md:order-2">
            <div class="rounded-lg overflow-hidden border-t-4 border-secondary shadow-sm h-[250px] md:h-[400px]">
              <img src="/images/btp.png" alt="BTP & Infrastructures" class="w-full h-full object-cover filter grayscale-[30%]">
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Mines & Carrières -->
    <section class="py-stack-lg md:py-stack-xl px-margin-mobile md:px-margin-desktop bg-surface border-b border-outline-variant/30">
      <div class="max-w-container-max mx-auto">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-stack-lg items-center">
          <div class="order-1 md:order-1">
            <div class="rounded-lg overflow-hidden border-t-4 border-secondary shadow-sm h-[250px] md:h-[400px]">
              <img src="/images/mine.png" alt="Mines & Carrières" class="w-full h-full object-cover filter grayscale-[30%]">
            </div>
          </div>
          <div class="order-2 md:order-2 pl-0 md:pl-12">
            <div class="flex items-center gap-3 mb-stack-md">
              <span class="material-symbols-outlined text-secondary text-3xl">landscape</span>
              <h2 class="font-headline-md text-headline-md text-primary">Mines & Carrières</h2>
            </div>
            <p class="font-body-md text-body-md text-on-surface-variant mb-stack-md">
              Optimisez l'exploitation de vos sites extractifs grâce à nos solutions de pointe. Nous fournissons des données topographiques de haute précision pour le calcul de cubatures, la modélisation 3D des gisements, et le monitoring de la stabilité des fronts de taille, assurant ainsi une gestion efficace et sécurisée.
            </p>
            <ul class="space-y-3">
              <li class="flex items-center gap-3 font-body-sm text-body-sm text-on-surface-variant">
                <span class="material-symbols-outlined text-secondary text-[18px]">check_circle</span> Relevés par drone et LiDAR
              </li>
              <li class="flex items-center gap-3 font-body-sm text-body-sm text-on-surface-variant">
                <span class="material-symbols-outlined text-secondary text-[18px]">check_circle</span> Calculs précis de volumes (cubatures)
              </li>
              <li class="flex items-center gap-3 font-body-sm text-body-sm text-on-surface-variant">
                <span class="material-symbols-outlined text-secondary text-[18px]">check_circle</span> Modèles Numériques de Terrain (MNT)
              </li>
            </ul>
            <div class="mt-8">
              <NuxtLink to="/projets" class="inline-flex items-center gap-2 text-secondary font-label-caps text-label-caps hover:text-primary transition-colors group border border-secondary/30 px-4 py-2 rounded-sm hover:border-primary">
                Voir nos projets miniers
                <span class="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Aménagement Urbain -->
    <section class="py-stack-lg md:py-stack-xl px-margin-mobile md:px-margin-desktop bg-surface-container-lowest border-b border-outline-variant/30">
      <div class="max-w-container-max mx-auto">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-stack-lg items-center">
          <div class="order-2 md:order-1 pr-0 md:pr-12">
            <div class="flex items-center gap-3 mb-stack-md">
              <span class="material-symbols-outlined text-secondary text-3xl">domain</span>
              <h2 class="font-headline-md text-headline-md text-primary">Aménagement Urbain</h2>
            </div>
            <p class="font-body-md text-body-md text-on-surface-variant mb-stack-md">
              Nous participons activement à la planification et au développement des villes de demain. Nos compétences en topographie urbaine, gestion du cadastre, et conception d'espaces publics supportent les initiatives de Smart City. Nous intégrons les données géospatiales pour optimiser les réseaux urbains et améliorer le cadre de vie.
            </p>
            <ul class="space-y-3">
              <li class="flex items-center gap-3 font-body-sm text-body-sm text-on-surface-variant">
                <span class="material-symbols-outlined text-secondary text-[18px]">check_circle</span> Plans topographiques urbains
              </li>
              <li class="flex items-center gap-3 font-body-sm text-body-sm text-on-surface-variant">
                <span class="material-symbols-outlined text-secondary text-[18px]">check_circle</span> Gestion des réseaux divers (VRD)
              </li>
              <li class="flex items-center gap-3 font-body-sm text-body-sm text-on-surface-variant">
                <span class="material-symbols-outlined text-secondary text-[18px]">check_circle</span> Systèmes d'Information Géographique (SIG)
              </li>
            </ul>
            <div class="mt-8">
              <NuxtLink to="/projets" class="inline-flex items-center gap-2 text-secondary font-label-caps text-label-caps hover:text-primary transition-colors group border border-secondary/30 px-4 py-2 rounded-sm hover:border-primary">
                Voir nos projets urbains
                <span class="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </NuxtLink>
            </div>
          </div>
          <div class="order-1 md:order-2">
            <div class="rounded-lg overflow-hidden border-t-4 border-secondary shadow-sm h-[250px] md:h-[400px]">
              <img src="/images/urban.png" alt="Aménagement Urbain" class="w-full h-full object-cover filter grayscale-[30%]">
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Profils de nos Clients -->
    <section class="py-stack-lg md:py-stack-xl px-margin-mobile md:px-margin-desktop bg-surface border-b border-outline-variant/30">
      <div class="max-w-container-max mx-auto">
        <div class="text-center mb-stack-lg md:mb-16">
          <h2 class="font-display-md text-display-md text-primary mb-stack-sm">À qui s'adressent nos services ?</h2>
          <p class="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Nous accompagnons une diversité d'acteurs publics et privés, en adaptant nos livrables à leurs exigences métiers spécifiques.
          </p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <!-- BTP Clients -->
          <div class="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 hover:shadow-md transition-shadow group hover:border-secondary/50">
            <div class="flex items-center gap-3 mb-4 pb-4 border-b border-outline-variant/50">
              <span class="material-symbols-outlined text-secondary text-2xl group-hover:scale-110 transition-transform">architecture</span>
              <h3 class="font-headline-sm text-headline-sm text-primary">Secteur BTP</h3>
            </div>
            <ul class="space-y-3">
              <li class="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
                <div class="w-1.5 h-1.5 rounded-full bg-secondary"></div> Entreprises générales de construction
              </li>
              <li class="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
                <div class="w-1.5 h-1.5 rounded-full bg-secondary"></div> Cabinets d'architecture & urbanistes
              </li>
              <li class="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
                <div class="w-1.5 h-1.5 rounded-full bg-secondary"></div> Promoteurs immobiliers
              </li>
              <li class="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
                <div class="w-1.5 h-1.5 rounded-full bg-secondary"></div> Bureaux d'études techniques (BET)
              </li>
            </ul>
          </div>
          
          <!-- Mines Clients -->
          <div class="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 hover:shadow-md transition-shadow group hover:border-secondary/50">
            <div class="flex items-center gap-3 mb-4 pb-4 border-b border-outline-variant/50">
              <span class="material-symbols-outlined text-secondary text-2xl group-hover:scale-110 transition-transform">landscape</span>
              <h3 class="font-headline-sm text-headline-sm text-primary">Secteur Minier</h3>
            </div>
            <ul class="space-y-3">
              <li class="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
                <div class="w-1.5 h-1.5 rounded-full bg-secondary"></div> Compagnies minières internationales
              </li>
              <li class="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
                <div class="w-1.5 h-1.5 rounded-full bg-secondary"></div> Exploitants de carrières et sablières
              </li>
              <li class="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
                <div class="w-1.5 h-1.5 rounded-full bg-secondary"></div> Ministères de l'industrie extractive
              </li>
              <li class="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
                <div class="w-1.5 h-1.5 rounded-full bg-secondary"></div> Bureaux de contrôle environnemental
              </li>
            </ul>
          </div>

          <!-- Urbain Clients -->
          <div class="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 hover:shadow-md transition-shadow group hover:border-secondary/50">
            <div class="flex items-center gap-3 mb-4 pb-4 border-b border-outline-variant/50">
              <span class="material-symbols-outlined text-secondary text-2xl group-hover:scale-110 transition-transform">domain</span>
              <h3 class="font-headline-sm text-headline-sm text-primary">Secteur Urbain</h3>
            </div>
            <ul class="space-y-3">
              <li class="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
                <div class="w-1.5 h-1.5 rounded-full bg-secondary"></div> Collectivités locales et Mairies
              </li>
              <li class="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
                <div class="w-1.5 h-1.5 rounded-full bg-secondary"></div> Ministères de l'urbanisme et de l'habitat
              </li>
              <li class="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
                <div class="w-1.5 h-1.5 rounded-full bg-secondary"></div> Agences d'aménagement foncier
              </li>
              <li class="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
                <div class="w-1.5 h-1.5 rounded-full bg-secondary"></div> Gestionnaires de réseaux (VRD)
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Technologies par secteur -->
    <section class="py-stack-xl md:py-32 px-margin-mobile md:px-margin-desktop bg-primary text-on-primary overflow-hidden relative border-b border-outline-variant/30">
      <div class="absolute inset-0 topo-grid opacity-10"></div>
      <div class="absolute inset-0 bg-gradient-to-b from-primary/50 to-transparent pointer-events-none"></div>
      <div class="max-w-container-max mx-auto relative z-10">
        <div class="text-center mb-stack-lg md:mb-16">
          <div class="inline-flex items-center bg-primary-fixed/10 px-3 py-1 rounded-sm border border-primary-fixed/20 mb-stack-md">
             <span class="font-label-caps text-label-caps text-[10px] text-primary-fixed font-bold tracking-widest uppercase">Arsenal Technologique</span>
          </div>
          <h2 class="font-display-md text-display-md text-on-primary mb-stack-sm">La technologie adaptée à l'environnement</h2>
          <p class="font-body-lg text-body-lg text-primary-fixed-dim max-w-2xl mx-auto">
            Chaque secteur présente des contraintes uniques. Nous déployons l'équipement le plus adapté pour garantir sécurité, rapidité et précision millimétrique.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <!-- BTP Tech -->
          <div class="bg-surface/5 backdrop-blur-sm border border-outline-variant/20 rounded-xl p-8 group hover:bg-surface/10 hover:border-secondary/50 transition-colors">
            <span class="material-symbols-outlined text-4xl text-secondary mb-4 block group-hover:scale-110 transition-transform">precision_manufacturing</span>
            <h3 class="font-headline-md text-headline-md mb-2">BTP & Génie Civil</h3>
            <p class="font-body-sm text-body-sm text-primary-fixed-dim mb-6">Précision millimétrique et modélisation complexe des structures.</p>
            <div class="space-y-4">
              <div class="flex flex-col">
                <span class="font-label-caps text-label-caps text-secondary text-[10px] mb-1">Acquisition</span>
                <span class="font-body-md text-body-md font-bold">Scanners 3D Laser & Stations Totales</span>
              </div>
              <div class="flex flex-col">
                <span class="font-label-caps text-label-caps text-secondary text-[10px] mb-1">Traitement</span>
                <span class="font-body-md text-body-md font-bold">Logiciels BIM (Revit, Civil 3D)</span>
              </div>
            </div>
          </div>

          <!-- Mines Tech -->
          <div class="bg-surface/5 backdrop-blur-sm border border-outline-variant/20 rounded-xl p-8 group hover:bg-surface/10 hover:border-secondary/50 transition-colors">
            <span class="material-symbols-outlined text-4xl text-secondary mb-4 block group-hover:scale-110 transition-transform">flight_takeoff</span>
            <h3 class="font-headline-md text-headline-md mb-2">Mines & Carrières</h3>
            <p class="font-body-sm text-body-sm text-primary-fixed-dim mb-6">Sécurité des opérateurs et couverture de vastes étendues.</p>
            <div class="space-y-4">
              <div class="flex flex-col">
                <span class="font-label-caps text-label-caps text-secondary text-[10px] mb-1">Acquisition</span>
                <span class="font-body-md text-body-md font-bold">Drones RTK/PPK & LiDAR aéroporté</span>
              </div>
              <div class="flex flex-col">
                <span class="font-label-caps text-label-caps text-secondary text-[10px] mb-1">Traitement</span>
                <span class="font-body-md text-body-md font-bold">Photogrammétrie (Pix4D, Metashape)</span>
              </div>
            </div>
          </div>

          <!-- Urbain Tech -->
          <div class="bg-surface/5 backdrop-blur-sm border border-outline-variant/20 rounded-xl p-8 group hover:bg-surface/10 hover:border-secondary/50 transition-colors">
            <span class="material-symbols-outlined text-4xl text-secondary mb-4 block group-hover:scale-110 transition-transform">satellite_alt</span>
            <h3 class="font-headline-md text-headline-md mb-2">Aménagement Urbain</h3>
            <p class="font-body-sm text-body-sm text-primary-fixed-dim mb-6">Géolocalisation globale et intégration des réseaux souterrains.</p>
            <div class="space-y-4">
              <div class="flex flex-col">
                <span class="font-label-caps text-label-caps text-secondary text-[10px] mb-1">Acquisition</span>
                <span class="font-body-md text-body-md font-bold">Récepteurs GNSS & Mobile Mapping</span>
              </div>
              <div class="flex flex-col">
                <span class="font-label-caps text-label-caps text-secondary text-[10px] mb-1">Traitement</span>
                <span class="font-body-md text-body-md font-bold">Systèmes d'Info. Géographique (SIG)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Méthodologie Transversale -->
    <section class="py-stack-xl md:py-32 px-margin-mobile md:px-margin-desktop bg-surface border-b border-outline-variant/30 overflow-hidden">
      <div class="max-w-container-max mx-auto relative">
        <div class="text-center mb-stack-lg md:mb-16">
          <div class="inline-flex items-center bg-secondary-container/50 px-3 py-1 rounded-sm border border-secondary/20 mb-stack-md">
             <span class="font-label-caps text-label-caps text-[10px] text-primary font-bold tracking-widest uppercase">Notre Approche</span>
          </div>
          <h2 class="font-display-md text-display-md text-primary mb-stack-sm">Une méthodologie rigoureuse</h2>
          <p class="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Quel que soit le secteur d'intervention, nous appliquons un processus éprouvé garantissant la précision, la qualité et la pleine exploitabilité des données livrées.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 relative pt-4">
          <!-- Connective line for desktop -->
          <div class="hidden md:block absolute top-12 left-[16%] right-[16%] h-[2px] bg-outline-variant/50 z-0"></div>

          <!-- Step 1 -->
          <div class="relative z-10 flex flex-col items-center text-center group">
            <div class="w-24 h-24 rounded-full bg-surface-container-lowest border border-outline-variant shadow-md flex items-center justify-center mb-6 relative group-hover:border-secondary group-hover:shadow-lg transition-all duration-300">
              <div class="absolute inset-0 rounded-full border-2 border-transparent group-hover:border-secondary/30 scale-110 transition-all duration-500"></div>
              <span class="material-symbols-outlined text-4xl text-primary group-hover:text-secondary transition-colors duration-300">satellite_alt</span>
              <div class="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-secondary text-on-primary flex items-center justify-center font-mono-data text-sm font-bold shadow-sm">01</div>
            </div>
            <h3 class="font-headline-sm text-headline-sm text-primary mb-3 group-hover:text-secondary transition-colors">Acquisition Terrain</h3>
            <p class="font-body-sm text-body-sm text-on-surface-variant px-4">
              Déploiement de nos équipes avec des équipements de pointe (Drones, Scanners 3D, Récepteurs GNSS) pour capturer la réalité de votre site.
            </p>
          </div>

          <!-- Step 2 -->
          <div class="relative z-10 flex flex-col items-center text-center group">
            <div class="w-24 h-24 rounded-full bg-surface-container-lowest border border-outline-variant shadow-md flex items-center justify-center mb-6 relative group-hover:border-secondary group-hover:shadow-lg transition-all duration-300">
              <div class="absolute inset-0 rounded-full border-2 border-transparent group-hover:border-secondary/30 scale-110 transition-all duration-500"></div>
              <span class="material-symbols-outlined text-4xl text-primary group-hover:text-secondary transition-colors duration-300">memory</span>
              <div class="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-secondary text-on-primary flex items-center justify-center font-mono-data text-sm font-bold shadow-sm">02</div>
            </div>
            <h3 class="font-headline-sm text-headline-sm text-primary mb-3 group-hover:text-secondary transition-colors">Traitement & Modélisation</h3>
            <p class="font-body-sm text-body-sm text-on-surface-variant px-4">
              Analyse des données brutes en bureau d'études. Photogrammétrie, calcul de volumes, création de nuages de points et maquettes numériques (BIM).
            </p>
          </div>

          <!-- Step 3 -->
          <div class="relative z-10 flex flex-col items-center text-center group">
            <div class="w-24 h-24 rounded-full bg-surface-container-lowest border border-outline-variant shadow-md flex items-center justify-center mb-6 relative group-hover:border-secondary group-hover:shadow-lg transition-all duration-300">
              <div class="absolute inset-0 rounded-full border-2 border-transparent group-hover:border-secondary/30 scale-110 transition-all duration-500"></div>
              <span class="material-symbols-outlined text-4xl text-primary group-hover:text-secondary transition-colors duration-300">task</span>
              <div class="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-secondary text-on-primary flex items-center justify-center font-mono-data text-sm font-bold shadow-sm">03</div>
            </div>
            <h3 class="font-headline-sm text-headline-sm text-primary mb-3 group-hover:text-secondary transition-colors">Livrables & Suivi</h3>
            <p class="font-body-sm text-body-sm text-on-surface-variant px-4">
              Remise sécurisée des plans finaux, des maquettes et des rapports d'expertise. Assistance technique continue pour garantir la réussite de l'ouvrage.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-stack-xl md:py-32 px-margin-mobile md:px-margin-desktop bg-primary text-center">
      <div class="max-w-3xl mx-auto">
        <span class="material-symbols-outlined text-secondary text-4xl mb-stack-sm block">rocket_launch</span>
        <h2 class="font-headline-md text-headline-md md:font-display-lg text-on-primary mb-stack-sm">
          Prêt à collaborer sur votre prochain projet ?
        </h2>
        <p class="font-body-lg text-body-lg text-primary-fixed-dim mb-stack-lg max-w-xl mx-auto">
          Découvrez comment notre expertise technique et nos solutions géospatiales peuvent optimiser la réalisation de vos ambitions.
        </p>
        <div class="flex flex-col sm:flex-row justify-center gap-4 w-full">
          <NuxtLink to="/estimation" class="w-full sm:w-auto inline-block text-center bg-secondary text-on-primary px-8 py-4 sm:py-3 rounded-sm font-label-caps text-label-caps hover:bg-secondary/90 transition-colors shadow-sm">
            Estimer mon projet
          </NuxtLink>
          <button class="w-full sm:w-auto bg-transparent text-primary-fixed border border-primary-fixed-dim px-8 py-4 sm:py-3 rounded-sm font-label-caps text-label-caps hover:bg-surface-container-highest/10 transition-colors shadow-sm">
            Nous contacter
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
</style>
