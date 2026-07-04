<template>
  <div>
    <!-- Hero Section -->
    <section class="relative w-full h-[85vh] min-h-[600px] flex items-center bg-primary overflow-hidden">
      <div class="absolute inset-0 z-0">
        <img alt="Professional engineering hero image" class="w-full h-full object-cover opacity-60 mix-blend-overlay" src="/images/hero.png"/>
        <div class="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent"></div>
      </div>
      <div class="relative z-10 w-full px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div class="max-w-3xl space-y-stack-md">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-secondary-container/20 border border-secondary-container/30">
            <span class="w-2 h-2 rounded-full bg-secondary-container animate-pulse"></span>
            <span class="font-label-caps text-label-caps text-secondary-container">INGÉNIERIE DE PRÉCISION</span>
          </div>
          <h1 class="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-primary">
            Adoptez l'expertise pour vos projets d'aménagement et de construction.
          </h1>
          <p class="font-body-lg text-body-lg text-primary-fixed-dim max-w-2xl">
            Des données géospatiales précises aux infrastructures robustes. Nous allions technologie de pointe et ingénierie de terrain.
          </p>
          <div class="pt-stack-sm flex flex-wrap gap-4">
            <NuxtLink to="/estimation" class="inline-flex bg-secondary text-on-primary font-label-caps text-label-caps px-8 py-4 rounded-DEFAULT hover:bg-secondary/90 transition-colors items-center gap-2">
              Démarrer mon estimation gratuite
              <span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">arrow_forward</span>
            </NuxtLink>
            <NuxtLink to="/solutions" class="border border-outline-variant text-on-primary font-label-caps text-label-caps px-8 py-4 rounded-DEFAULT hover:bg-on-primary/10 transition-colors">
              Découvrir nos solutions
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Chiffres Clés -->
    <section class="py-stack-xl md:py-24 bg-surface-container-lowest border-b border-outline-variant/30">
      <div class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-gutter divide-x divide-outline-variant/30">
          <div class="text-center px-4">
            <div class="font-headline-md text-headline-md text-secondary mb-2">250+</div>
            <div class="font-label-caps text-label-caps text-on-surface-variant">Projets Livrés</div>
          </div>
          <div class="text-center px-4">
            <div class="font-headline-md text-headline-md text-secondary mb-2">15</div>
            <div class="font-label-caps text-label-caps text-on-surface-variant">Pays Couverts</div>
          </div>
          <div class="text-center px-4">
            <div class="font-headline-md text-headline-md text-secondary mb-2">15+</div>
            <div class="font-label-caps text-label-caps text-on-surface-variant">Années d'Expertise</div>
          </div>
          <div class="text-center px-4">
            <div class="font-headline-md text-headline-md text-secondary mb-2"><span class="text-xl">&lt;</span>5mm</div>
            <div class="font-label-caps text-label-caps text-on-surface-variant">Tolérance Moyenne</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Qui Sommes-Nous (Image heavy) -->
    <section class="py-stack-xl md:py-32 bg-surface px-margin-mobile md:px-margin-desktop border-b border-outline-variant/30">
      <div class="max-w-container-max mx-auto">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-stack-lg items-center">
          <!-- Image side -->
          <div class="relative h-[500px] rounded-xl overflow-hidden shadow-md">
            <img src="/images/surveyor.png" alt="Ingénieur topographe" class="w-full h-full object-cover filter grayscale-[20%]">
            <div class="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
            <div class="absolute bottom-6 left-6 right-6 border-l-4 border-secondary pl-4">
              <p class="font-headline-sm text-headline-sm text-on-primary">« La précision absolue comme standard, l'innovation comme moteur. »</p>
            </div>
          </div>
          <!-- Text side -->
          <div class="lg:pl-8">
            <div class="inline-flex items-center gap-2 mb-stack-sm">
              <span class="w-2 h-2 bg-secondary transform rotate-45"></span>
              <span class="font-label-caps text-label-caps text-secondary tracking-wider">GLOBAL SERVICE CORPORATION</span>
            </div>
            <h2 class="font-headline-md text-headline-md text-primary mb-stack-md">
              Des fondations solides pour vos ambitions.
            </h2>
            <p class="font-body-md text-body-md text-on-surface-variant mb-6">
              Nous sommes une firme d'ingénierie et de géomatique dédiée à la transformation de votre vision en réalité technique. Nos équipes déploient les technologies les plus avancées (LiDAR, photogrammétrie, modélisation 3D) pour fournir des données d'une fiabilité absolue.
            </p>
            <ul class="space-y-4 mb-stack-lg">
              <li class="flex items-center gap-3">
                <span class="material-symbols-outlined text-secondary">verified</span>
                <span class="font-body-sm text-body-sm text-on-surface">Experts certifiés et pluridisciplinaires</span>
              </li>
              <li class="flex items-center gap-3">
                <span class="material-symbols-outlined text-secondary">verified</span>
                <span class="font-body-sm text-body-sm text-on-surface">Équipements de dernière génération</span>
              </li>
            </ul>
            <NuxtLink to="/a-propos" class="bg-surface-container-lowest text-primary border border-outline-variant px-8 py-3 rounded-sm font-label-caps text-label-caps hover:bg-surface-container-low transition-colors shadow-sm inline-flex items-center gap-2">
              Découvrir notre histoire <span class="material-symbols-outlined text-sm">arrow_forward</span>
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Secteurs d'Intervention -->
    <section class="py-stack-lg md:py-[96px] bg-surface topo-bg relative border-b border-outline-variant/30">
      <div class="w-full px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto space-y-stack-lg">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-outline-variant pb-stack-sm">
          <div class="space-y-stack-xs">
            <h2 class="font-headline-md text-headline-md text-primary">Secteurs d'Intervention</h2>
            <p class="font-body-md text-body-md text-on-surface-variant">Expertise multisectorielle pour répondre aux défis d'infrastructure.</p>
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          <!-- BTP Card -->
          <div class="bento-card group relative bg-surface-container-lowest rounded-lg border border-outline-variant overflow-hidden flex flex-col h-[400px]">
            <div class="absolute top-0 left-0 w-full h-1 bg-secondary z-10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div class="h-1/2 relative overflow-hidden">
              <img alt="BTP Infrastructure" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="/images/btp.png"/>
              <div class="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
              <h3 class="absolute bottom-4 left-6 font-headline-sm text-headline-sm text-on-primary">BTP & Infrastructures</h3>
            </div>
            <div class="p-6 h-1/2 flex flex-col justify-between">
              <p class="font-body-sm text-body-sm text-on-surface-variant">Suivi de chantier, implantation d'ouvrages d'art et contrôle qualité de construction.</p>
              <a class="inline-flex items-center gap-2 font-label-caps text-label-caps text-secondary hover:text-primary transition-colors mt-auto" href="#">
                EXPLORER <span class="material-symbols-outlined text-sm">arrow_forward</span>
              </a>
            </div>
          </div>

          <!-- Mines Card -->
          <div class="bento-card group relative bg-surface-container-lowest rounded-lg border border-outline-variant overflow-hidden flex flex-col h-[400px]">
            <div class="absolute top-0 left-0 w-full h-1 bg-secondary z-10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div class="h-1/2 relative overflow-hidden">
              <img alt="Mines & Carrières" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="/images/mine.png"/>
              <div class="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
              <h3 class="absolute bottom-4 left-6 font-headline-sm text-headline-sm text-on-primary">Mines & Carrières</h3>
            </div>
            <div class="p-6 h-1/2 flex flex-col justify-between">
              <p class="font-body-sm text-body-sm text-on-surface-variant">Calcul de cubatures, modélisation 3D et suivi d'exploitation minière.</p>
              <a class="inline-flex items-center gap-2 font-label-caps text-label-caps text-secondary hover:text-primary transition-colors mt-auto" href="#">
                EXPLORER <span class="material-symbols-outlined text-sm">arrow_forward</span>
              </a>
            </div>
          </div>

          <!-- Aménagement Card -->
          <div class="bento-card group relative bg-surface-container-lowest rounded-lg border border-outline-variant overflow-hidden flex flex-col h-[400px]">
            <div class="absolute top-0 left-0 w-full h-1 bg-secondary z-10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div class="h-1/2 relative overflow-hidden">
              <img alt="Aménagement Urbain" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="/images/urban.png"/>
              <div class="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
              <h3 class="absolute bottom-4 left-6 font-headline-sm text-headline-sm text-on-primary">Aménagement Urbain</h3>
            </div>
            <div class="p-6 h-1/2 flex flex-col justify-between">
              <p class="font-body-sm text-body-sm text-on-surface-variant">Plans d'urbanisme, lotissements intelligents et gestion du cadastre.</p>
              <a class="inline-flex items-center gap-2 font-label-caps text-label-caps text-secondary hover:text-primary transition-colors mt-auto" href="#">
                EXPLORER <span class="material-symbols-outlined text-sm">arrow_forward</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Équipements de pointe (Image heavy masonry) -->
    <section class="py-stack-xl md:py-32 bg-surface-container-lowest px-margin-mobile md:px-margin-desktop border-b border-outline-variant/30 topo-bg">
      <div class="max-w-container-max mx-auto">
        <div class="text-center mb-stack-lg max-w-2xl mx-auto">
          <h2 class="font-headline-md text-headline-md text-primary mb-stack-sm">Arsenal Technologique</h2>
          <p class="font-body-md text-body-md text-on-surface-variant">L'ingénierie de précision exige les meilleurs outils. Nous investissons continuellement dans les technologies de pointe pour vos projets.</p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 h-[600px]">
          <!-- Grand format gauche -->
          <div class="md:col-span-2 relative rounded-xl overflow-hidden group">
            <img src="/images/scanner.png" alt="Scanner 3D" class="w-full h-full object-cover filter grayscale-[30%] group-hover:scale-105 transition-transform duration-700">
            <div class="absolute inset-0 bg-gradient-to-t from-primary/90 via-transparent to-transparent"></div>
            <div class="absolute bottom-6 left-6">
              <span class="font-label-caps text-label-caps text-secondary block mb-1">ACQUISITION SPATIALE</span>
              <h3 class="font-headline-sm text-headline-sm text-on-primary">Scanners Laser & LiDAR Terrestre</h3>
            </div>
          </div>
          <!-- Colonne droite avec deux petites images -->
          <div class="grid grid-rows-2 gap-4">
            <div class="relative rounded-xl overflow-hidden group">
              <img src="/images/drone.png" alt="Drone topographique" class="w-full h-full object-cover filter grayscale-[30%] group-hover:scale-105 transition-transform duration-700">
              <div class="absolute inset-0 bg-gradient-to-t from-primary/90 via-transparent to-transparent"></div>
              <div class="absolute bottom-4 left-4">
                <span class="font-label-caps text-label-caps text-secondary block mb-1">DRONES</span>
                <h3 class="font-headline-sm text-headline-sm text-on-primary">Photogrammétrie</h3>
              </div>
            </div>
            <div class="relative rounded-xl overflow-hidden group">
              <img src="/images/equipment.png" alt="Équipement optique" class="w-full h-full object-cover filter grayscale-[30%] group-hover:scale-105 transition-transform duration-700">
              <div class="absolute inset-0 bg-gradient-to-t from-primary/90 via-transparent to-transparent"></div>
              <div class="absolute bottom-4 left-4">
                <span class="font-label-caps text-label-caps text-secondary block mb-1">TOPOGRAPHIE</span>
                <h3 class="font-headline-sm text-headline-sm text-on-primary">Stations Totales</h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Processus Opérationnel (Zig-Zag) -->
    <section class="py-stack-xl md:py-[120px] bg-surface relative overflow-hidden border-b border-outline-variant/30">
      <!-- Background subtle grid -->
      <div class="absolute inset-0 topo-bg opacity-50 z-0"></div>
      
      <div class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative z-10">
        <div class="text-center mb-stack-xl max-w-2xl mx-auto">
          <div class="inline-flex items-center gap-2 mb-stack-sm">
            <span class="w-2 h-2 bg-secondary"></span>
            <span class="font-label-caps text-label-caps text-secondary tracking-wider">MÉTHODOLOGIE</span>
          </div>
          <h2 class="font-headline-md text-headline-md text-primary mb-stack-sm">Notre Processus Opérationnel</h2>
          <p class="font-body-md text-body-md text-on-surface-variant">Une approche rigoureuse en trois phases, garantissant l'exactitude des données de l'acquisition à l'exécution.</p>
        </div>

        <div class="space-y-stack-xl md:space-y-32">
          
          <!-- Étape 1 -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-stack-lg items-center">
            <div class="relative h-[400px] rounded-xl overflow-hidden shadow-lg order-2 md:order-1 group">
              <img src="/images/field.png" alt="Acquisition sur le terrain" class="w-full h-full object-cover filter grayscale-[20%] group-hover:scale-105 transition-transform duration-700">
              <div class="absolute inset-0 bg-primary/20 mix-blend-multiply"></div>
              <div class="absolute top-6 left-6 bg-surface-container-lowest text-primary font-mono-data text-mono-data px-3 py-1 border border-outline-variant rounded-sm shadow-sm">
                PHASE 01
              </div>
            </div>
            <div class="order-1 md:order-2 md:pl-12">
              <h3 class="font-headline-sm text-headline-sm text-primary mb-4">Acquisition des Données</h3>
              <p class="font-body-md text-body-md text-on-surface-variant mb-6">
                Déploiement sur site de nos équipes topographiques. Utilisation de drones photogrammétriques et de scanners LiDAR pour capturer la réalité du terrain avec une résolution sub-centimétrique.
              </p>
              <ul class="space-y-3">
                <li class="flex items-center gap-3 font-body-sm text-body-sm text-on-surface-variant">
                  <span class="material-symbols-outlined text-secondary text-[18px]">adjust</span> Levé topographique RTK
                </li>
                <li class="flex items-center gap-3 font-body-sm text-body-sm text-on-surface-variant">
                  <span class="material-symbols-outlined text-secondary text-[18px]">adjust</span> Nuages de points 3D
                </li>
              </ul>
            </div>
          </div>

          <!-- Étape 2 -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-stack-lg items-center">
            <div class="order-1 md:order-1 md:pr-12 text-left md:text-right">
              <h3 class="font-headline-sm text-headline-sm text-primary mb-4">Modélisation & Ingénierie</h3>
              <p class="font-body-md text-body-md text-on-surface-variant mb-6">
                Traitement des données brutes en bureau d'études. Création de Modèles Numériques de Terrain (MNT) et conception d'infrastructures optimisées via nos logiciels spécialisés.
              </p>
              <ul class="space-y-3 flex flex-col md:items-end">
                <li class="flex items-center gap-3 font-body-sm text-body-sm text-on-surface-variant flex-row-reverse md:flex-row">
                  <span class="hidden md:inline font-body-sm text-body-sm text-on-surface-variant">Conception assistée (CAO/DAO)</span>
                  <span class="material-symbols-outlined text-secondary text-[18px]">adjust</span>
                  <span class="md:hidden font-body-sm text-body-sm text-on-surface-variant">Conception assistée (CAO/DAO)</span>
                </li>
                <li class="flex items-center gap-3 font-body-sm text-body-sm text-on-surface-variant flex-row-reverse md:flex-row">
                  <span class="hidden md:inline font-body-sm text-body-sm text-on-surface-variant">Calculs de cubatures précis</span>
                  <span class="material-symbols-outlined text-secondary text-[18px]">adjust</span>
                  <span class="md:hidden font-body-sm text-body-sm text-on-surface-variant">Calculs de cubatures précis</span>
                </li>
              </ul>
            </div>
            <div class="relative h-[400px] rounded-xl overflow-hidden shadow-lg order-2 md:order-2 group">
              <img src="/images/software.png" alt="Modélisation logicielle" class="w-full h-full object-cover filter grayscale-[20%] group-hover:scale-105 transition-transform duration-700">
              <div class="absolute inset-0 bg-primary/20 mix-blend-multiply"></div>
              <div class="absolute top-6 right-6 md:left-6 md:right-auto bg-surface-container-lowest text-primary font-mono-data text-mono-data px-3 py-1 border border-outline-variant rounded-sm shadow-sm">
                PHASE 02
              </div>
            </div>
          </div>

          <!-- Étape 3 -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-stack-lg items-center">
            <div class="relative h-[400px] rounded-xl overflow-hidden shadow-lg order-2 md:order-1 group">
              <img src="/images/execution.png" alt="Exécution des travaux" class="w-full h-full object-cover filter grayscale-[20%] group-hover:scale-105 transition-transform duration-700">
              <div class="absolute inset-0 bg-primary/20 mix-blend-multiply"></div>
              <div class="absolute top-6 left-6 bg-surface-container-lowest text-primary font-mono-data text-mono-data px-3 py-1 border border-outline-variant rounded-sm shadow-sm">
                PHASE 03
              </div>
            </div>
            <div class="order-1 md:order-2 md:pl-12">
              <h3 class="font-headline-sm text-headline-sm text-primary mb-4">Exécution & Suivi</h3>
              <p class="font-body-md text-body-md text-on-surface-variant mb-6">
                Retour sur le terrain pour l'implantation précise des plans. Suivi rigoureux de l'avancement des travaux et vérification de la conformité géométrique des ouvrages.
              </p>
              <ul class="space-y-3">
                <li class="flex items-center gap-3 font-body-sm text-body-sm text-on-surface-variant">
                  <span class="material-symbols-outlined text-secondary text-[18px]">adjust</span> Implantation millimétrique
                </li>
                <li class="flex items-center gap-3 font-body-sm text-body-sm text-on-surface-variant">
                  <span class="material-symbols-outlined text-secondary text-[18px]">adjust</span> Récolement final
                </li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- Projets Récents -->
    <section class="py-stack-lg md:py-[96px] bg-surface-container-lowest border-b border-outline-variant/30">
      <div class="w-full px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto space-y-stack-lg">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-outline-variant pb-stack-sm">
          <div class="space-y-stack-xs">
            <h2 class="font-headline-md text-headline-md text-primary">Projets Récents</h2>
            <p class="font-body-md text-body-md text-on-surface-variant">Une sélection de nos réalisations géospatiales et d'infrastructures récentes.</p>
          </div>
          <NuxtLink to="/projets" class="inline-flex items-center gap-2 font-label-caps text-label-caps text-secondary hover:text-primary transition-colors">
            VOIR TOUS LES PROJETS <span class="material-symbols-outlined text-sm">arrow_forward</span>
          </NuxtLink>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-gutter">
          <!-- Project 1 -->
          <div class="group relative bg-surface border border-outline-variant rounded-xl overflow-hidden hover:shadow-md transition-all h-[350px]">
            <img src="/images/viaduct.png" alt="Viaduc de Douala" class="w-full h-full object-cover filter grayscale contrast-125 group-hover:scale-105 transition-transform duration-700">
            <div class="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent"></div>
            <div class="absolute bottom-0 left-0 right-0 p-6">
              <div class="flex justify-between items-end">
                <div>
                  <div class="font-label-caps text-label-caps text-secondary mb-2">BTP & INFRASTRUCTURES</div>
                  <h3 class="font-headline-sm text-headline-sm text-on-primary">Viaduc de Douala</h3>
                </div>
                <span class="bg-surface-container-lowest/20 backdrop-blur border border-outline-variant/30 text-on-primary px-2 py-1 rounded font-label-caps text-label-caps text-[10px]">Cameroun</span>
              </div>
            </div>
          </div>
          
          <!-- Project 2 -->
          <div class="group relative bg-surface border border-outline-variant rounded-xl overflow-hidden hover:shadow-md transition-all h-[350px]">
            <img src="/images/iron.png" alt="Mine de Fer" class="w-full h-full object-cover filter grayscale contrast-125 group-hover:scale-105 transition-transform duration-700">
            <div class="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent"></div>
            <div class="absolute bottom-0 left-0 right-0 p-6">
              <div class="flex justify-between items-end">
                <div>
                  <div class="font-label-caps text-label-caps text-secondary mb-2">MINES & CARRIÈRES</div>
                  <h3 class="font-headline-sm text-headline-sm text-on-primary">Mine de Fer de Kribi</h3>
                </div>
                <span class="bg-surface-container-lowest/20 backdrop-blur border border-outline-variant/30 text-on-primary px-2 py-1 rounded font-label-caps text-label-caps text-[10px]">Cameroun</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-stack-xl md:py-[120px] px-margin-mobile md:px-margin-desktop bg-primary text-center relative overflow-hidden topo-grid-dark border-t border-outline-variant">
      <div class="absolute inset-0 bg-primary/80 mix-blend-multiply z-0"></div>
      <div class="max-w-3xl mx-auto relative z-10">
        <span class="material-symbols-outlined text-secondary text-4xl mb-stack-sm block">rocket_launch</span>
        <h2 class="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-on-primary mb-stack-sm">
          Prêt à bâtir l'avenir ?
        </h2>
        <p class="font-body-lg text-body-lg text-primary-fixed-dim mb-stack-lg max-w-xl mx-auto">
          Engagez nos équipes pour vos projets d'infrastructure les plus critiques. Obtenez une consultation technique pour évaluer vos besoins en données.
        </p>
        <div class="flex flex-col sm:flex-row justify-center gap-4">
          <NuxtLink to="/contact" class="bg-secondary text-on-primary px-8 py-4 rounded-sm font-label-caps text-label-caps hover:bg-secondary/90 transition-colors shadow-sm">
            Demander un devis
          </NuxtLink>
          <NuxtLink to="/contact" class="bg-transparent text-primary-fixed border border-outline-variant/30 px-8 py-4 rounded-sm font-label-caps text-label-caps hover:bg-surface-container-highest/10 transition-colors shadow-sm">
            Nous contacter
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.topo-bg {
  background-image: 
    linear-gradient(to right, rgba(0, 31, 63, 0.05) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(0, 31, 63, 0.05) 1px, transparent 1px);
  background-size: 40px 40px;
}

.topo-grid-dark {
  background-image: 
    linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
  background-size: 40px 40px;
}
</style>
