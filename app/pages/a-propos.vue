<template>
  <div class="flex-grow bg-surface">
    <!-- Hero Section -->
    <section class="relative pt-stack-xl pb-stack-xl md:pt-40 md:pb-32 px-margin-mobile md:px-margin-desktop overflow-hidden border-b border-outline-variant/30">
      <!-- Background Image with Light Overlay -->
      <div class="absolute inset-0 z-0">
        <img src="/images/about_dark.png" alt="Modern Architecture Background" class="w-full h-full object-cover">
        <div class="absolute inset-0 bg-surface/80 backdrop-blur-[2px]"></div>
        <div class="absolute inset-0 topo-grid opacity-30"></div>
      </div>
      
      <div class="max-w-container-max mx-auto relative z-10">
        <div class="max-w-3xl">
          <div class="inline-flex items-center bg-secondary-container/50 px-3 py-1 rounded-sm border border-secondary/20 mb-stack-md">
            <span class="font-label-caps text-label-caps text-[10px] text-primary font-bold tracking-widest uppercase">Notre vocation</span>
          </div>
          <h1 class="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-primary mb-stack-sm">
            Bâtir sur la <span class="text-secondary border-b-4 border-secondary pb-1">Précision</span>
          </h1>
          <p class="font-body-lg text-body-lg text-on-surface-variant max-w-2xl leading-relaxed mt-stack-md">
            L'ingénierie moderne exige une exactitude sans faille. Depuis plus de deux décennies, Global Service Corporation fournit des données géospatiales et des solutions d'infrastructure d'une fiabilité absolue pour les décideurs les plus exigeants.
          </p>
        </div>
      </div>
    </section>

    <!-- Notre Histoire -->
    <section class="py-stack-lg md:py-stack-xl px-margin-mobile md:px-margin-desktop bg-surface-container-lowest border-b border-outline-variant/30">
      <div class="max-w-container-max mx-auto">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-stack-lg">
          <div class="md:col-span-4">
            <h2 class="font-headline-md text-headline-md text-primary mb-4">Notre Histoire</h2>
            <div class="w-12 h-1 bg-secondary"></div>
          </div>
          
          <div class="md:col-span-8 space-y-6">
            <!-- Timeline Item 1 -->
            <div class="bg-surface border border-outline-variant rounded-lg p-6 md:p-8 hover:shadow-sm transition-shadow relative overflow-hidden">
              <div class="absolute left-0 top-0 bottom-0 w-1 bg-secondary/20"></div>
              <div class="font-mono-data text-mono-data text-[10px] text-secondary tracking-widest mb-2 font-bold uppercase">EST. 2004</div>
              <h3 class="font-headline-sm text-headline-sm text-primary mb-3">La Fondation</h3>
              <p class="font-body-sm text-body-sm text-on-surface-variant">
                Créée par un groupe d'ingénieurs géomètres, GSC a débuté avec une mission claire : réduire la marge d'erreur dans les grands projets d'infrastructure. Nos premiers contrats impliquaient la cartographie haute résolution de terrains complexes, établissant notre réputation de rigueur mathématique.
              </p>
            </div>
            
            <!-- Timeline Item 2 -->
            <div class="bg-surface border border-outline-variant rounded-lg p-6 md:p-8 hover:shadow-sm transition-shadow relative overflow-hidden">
              <div class="absolute left-0 top-0 bottom-0 w-1 bg-secondary/40"></div>
              <div class="font-mono-data text-mono-data text-[10px] text-secondary tracking-widest mb-2 font-bold uppercase">EXPANSION PHASE I - 2013</div>
              <h3 class="font-headline-sm text-headline-sm text-primary mb-3">L'Ère des Données</h3>
              <p class="font-body-sm text-body-sm text-on-surface-variant">
                Avec l'avènement des technologies LiDAR et des systèmes d'information géographique (SIG) avancés, nous avons pivoté pour devenir non seulement des arpenteurs, mais des architectes de données. L'intégration de l'analyse prédictive a transformé notre offre de services.
              </p>
            </div>

            <!-- Timeline Item 3 -->
            <div class="bg-surface border border-outline-variant rounded-lg p-6 md:p-8 hover:shadow-sm transition-shadow relative overflow-hidden">
              <div class="absolute left-0 top-0 bottom-0 w-1 bg-secondary"></div>
              <div class="font-mono-data text-mono-data text-[10px] text-secondary tracking-widest mb-2 font-bold uppercase">CURRENT STATE - 2024</div>
              <h3 class="font-headline-sm text-headline-sm text-primary mb-3">Leader Global</h3>
              <p class="font-body-sm text-body-sm text-on-surface-variant">
                Aujourd'hui, Global Service Corporation est le partenaire de confiance pour les mégaprojets mondiaux. Nous continuons d'innover à l'intersection de l'ingénierie structurelle et de la science des données géospatiales.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Nos Valeurs Directrices -->
    <section class="py-stack-lg md:py-stack-xl px-margin-mobile md:px-margin-desktop bg-surface border-b border-outline-variant/30 topo-grid">
      <div class="max-w-container-max mx-auto relative z-10">
        <div class="text-center mb-stack-lg">
          <h2 class="font-headline-md text-headline-md text-primary mb-stack-xs">Nos Valeurs Directrices</h2>
          <p class="font-body-md text-body-md text-on-surface-variant">Les principes fondamentaux qui calibrent chacune de nos opérations.</p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          
          <!-- Value 1 -->
          <div class="bg-surface-container-lowest border border-outline-variant rounded-xl p-8 text-center hover:-translate-y-1 transition-transform shadow-sm">
            <div class="w-16 h-16 bg-secondary-container text-secondary rounded-full flex items-center justify-center mx-auto mb-6">
              <span class="material-symbols-outlined text-2xl">my_location</span>
            </div>
            <h3 class="font-headline-sm text-headline-sm text-primary mb-4">Précision</h3>
            <p class="font-body-sm text-body-sm text-on-surface-variant">
              Tolérance zéro pour l'approximation. Nos méthodes sont rigoureusement testées et nos résultats systématiquement vérifiés pour garantir l'exactitude absolue des données.
            </p>
          </div>

          <!-- Value 2 -->
          <div class="bg-surface-container-lowest border border-outline-variant rounded-xl p-8 text-center hover:-translate-y-1 transition-transform shadow-sm">
            <div class="w-16 h-16 bg-secondary-container text-secondary rounded-full flex items-center justify-center mx-auto mb-6">
              <span class="material-symbols-outlined text-2xl">architecture</span>
            </div>
            <h3 class="font-headline-sm text-headline-sm text-primary mb-4">Innovation</h3>
            <p class="font-body-sm text-body-sm text-on-surface-variant">
              Adoption proactive des technologies émergentes. Nous investissons massivement dans la recherche pour développer les outils d'ingénierie de demain.
            </p>
          </div>

          <!-- Value 3 -->
          <div class="bg-surface-container-lowest border border-outline-variant rounded-xl p-8 text-center hover:-translate-y-1 transition-transform shadow-sm">
            <div class="w-16 h-16 bg-secondary-container text-secondary rounded-full flex items-center justify-center mx-auto mb-6">
              <span class="material-symbols-outlined text-2xl">verified</span>
            </div>
            <h3 class="font-headline-sm text-headline-sm text-primary mb-4">Excellence</h3>
            <p class="font-body-sm text-body-sm text-on-surface-variant">
              Au-delà de la conformité, nous visons à établir la norme de l'industrie en matière de qualité de service, de sécurité opérationnelle et d'intégrité professionnelle.
            </p>
          </div>
          
        </div>
      </div>
    </section>

    <!-- Gouvernance -->
    <section class="py-stack-lg md:py-stack-xl px-margin-mobile md:px-margin-desktop bg-surface-container-lowest border-b border-outline-variant/30">
      <div class="max-w-container-max mx-auto">
        <div class="flex flex-col md:flex-row justify-between items-end mb-stack-lg">
          <div>
            <h2 class="font-headline-md text-headline-md text-primary mb-1">Gouvernance</h2>
            <p class="font-body-sm text-body-sm text-on-surface-variant">Le comité de direction technique.</p>
          </div>
          <div class="mt-4 md:mt-0">
            <a href="#" class="font-label-caps text-label-caps text-[10px] text-secondary hover:text-primary transition-colors flex items-center gap-1 font-bold tracking-widest uppercase">
              Organigramme Complet <span class="material-symbols-outlined text-[14px]">arrow_downward</span>
            </a>
          </div>
        </div>
        
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
          <!-- Member 1 -->
          <div class="group">
            <div class="h-[280px] rounded-lg overflow-hidden mb-4 bg-surface-container border border-outline-variant/50">
              <img src="https://ui-avatars.com/api/?name=Elena+Rostova&size=600&background=random" alt="Elena Rostova" class="w-full h-full object-cover filter grayscale contrast-125 group-hover:scale-105 transition-transform duration-500">
            </div>
            <h4 class="font-label-caps text-label-caps text-primary mb-1">Elena Rostova</h4>
            <p class="font-mono-data text-mono-data text-[10px] text-on-surface-variant">Directrice Générale (CEO)</p>
          </div>
          
          <!-- Member 2 -->
          <div class="group">
            <div class="h-[280px] rounded-lg overflow-hidden mb-4 bg-surface-container border border-outline-variant/50">
              <img src="https://ui-avatars.com/api/?name=Marcus+Vance&size=600&background=random" alt="Dr. Marcus Vance" class="w-full h-full object-cover filter grayscale contrast-125 group-hover:scale-105 transition-transform duration-500">
            </div>
            <h4 class="font-label-caps text-label-caps text-primary mb-1">Dr. Marcus Vance</h4>
            <p class="font-mono-data text-mono-data text-[10px] text-on-surface-variant">Directeur Technique (CTO)</p>
          </div>

          <!-- Member 3 -->
          <div class="group">
            <div class="h-[280px] rounded-lg overflow-hidden mb-4 bg-surface-container border border-outline-variant/50">
              <img src="https://ui-avatars.com/api/?name=Sarah+Jenkins&size=600&background=random" alt="Sarah Jenkins" class="w-full h-full object-cover filter grayscale contrast-125 group-hover:scale-105 transition-transform duration-500">
            </div>
            <h4 class="font-label-caps text-label-caps text-primary mb-1">Sarah Jenkins</h4>
            <p class="font-mono-data text-mono-data text-[10px] text-on-surface-variant">Directrice des Opérations (COO)</p>
          </div>

          <!-- Member 4 -->
          <div class="group">
            <div class="h-[280px] rounded-lg overflow-hidden mb-4 bg-surface-container border border-outline-variant/50">
              <img src="https://ui-avatars.com/api/?name=David+Chen&size=600&background=random" alt="David Chen" class="w-full h-full object-cover filter grayscale contrast-125 group-hover:scale-105 transition-transform duration-500">
            </div>
            <h4 class="font-label-caps text-label-caps text-primary mb-1">David Chen</h4>
            <p class="font-mono-data text-mono-data text-[10px] text-on-surface-variant">Chef de l'Innovation Géospatiale</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-stack-xl md:py-32 px-margin-mobile md:px-margin-desktop bg-primary text-center">
      <div class="max-w-3xl mx-auto">
        <div class="w-12 h-1 bg-secondary mx-auto mb-stack-md"></div>
        <h2 class="font-headline-md text-headline-md md:font-display-lg text-on-primary mb-stack-sm">
          Prêt à collaborer ?
        </h2>
        <p class="font-body-lg text-body-lg text-primary-fixed-dim mb-stack-lg max-w-xl mx-auto">
          Engagez nos équipes pour vos projets d'infrastructure les plus critiques. Obtenez une consultation technique pour évaluer vos besoins en données.
        </p>
        <div class="flex flex-col sm:flex-row justify-center gap-4 w-full">
          <button class="w-full md:w-auto bg-secondary text-on-primary px-8 py-4 md:py-3 rounded-sm font-label-caps text-label-caps hover:bg-secondary/90 transition-colors shadow-sm uppercase">
            Demander un devis
          </button>
          <button class="w-full md:w-auto bg-transparent text-primary-fixed border border-outline-variant/30 px-8 py-4 md:py-3 rounded-sm font-label-caps text-label-caps hover:bg-surface-container-highest/10 transition-colors shadow-sm uppercase">
            Contacter l'équipe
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
