<template>
  <div class="flex-grow">
    <!-- Hero Section -->
    <section class="relative pt-stack-xl pb-stack-xl md:pt-40 md:pb-40 px-margin-mobile md:px-margin-desktop overflow-hidden">
      <!-- Background Image & Overlay -->
      <div class="absolute inset-0 z-0">
        <img src="/images/btp.png" alt="Construction Site" class="w-full h-full object-cover">
        <!-- Deep blue gradient overlay -->
        <div class="absolute inset-0 bg-primary/80 mix-blend-multiply"></div>
        <div class="absolute inset-0 bg-gradient-to-r from-primary/90 to-transparent"></div>
        <!-- Grid overlay -->
        <div class="absolute inset-0 topo-grid-light opacity-30"></div>
      </div>
      
      <div class="max-w-container-max mx-auto relative z-10">
        <div class="max-w-3xl">
          <div class="flex items-center gap-2 mb-stack-sm">
            <span class="w-2 h-2 bg-secondary transform rotate-45"></span>
            <span class="font-label-caps text-label-caps text-secondary tracking-wider">DOMAINE D'INTERVENTION</span>
          </div>
          <h1 class="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-on-primary mb-stack-sm">
            Expertise en Génie Civil
          </h1>
          <p class="font-body-lg text-body-lg text-primary-fixed-dim max-w-2xl mb-stack-lg">
            Maîtrise d'œuvre et ingénierie de précision pour vos infrastructures routières, hydrauliques et bâtiments.
          </p>
          <div class="w-full">
            <button class="w-full sm:w-auto bg-secondary text-on-primary px-8 py-4 sm:py-3 rounded-sm font-label-caps text-label-caps hover:bg-secondary/90 transition-colors shadow-sm">
              Découvrir l'Approche
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Domaines de Précision -->
    <section class="py-stack-lg md:py-stack-xl px-margin-mobile md:px-margin-desktop bg-surface-container-lowest relative topo-grid border-b border-outline-variant/30">
      <div class="max-w-container-max mx-auto relative z-10">
        <div class="text-center mb-stack-lg">
          <h2 class="font-headline-md text-headline-md text-primary mb-stack-xs">Domaines de Précision</h2>
          <div class="w-16 h-1 bg-secondary mx-auto"></div>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          
          <!-- Card 1 -->
          <div class="bg-surface-container-lowest border border-outline-variant rounded-xl p-8 hover:shadow-md transition-all group hover:-translate-y-1">
            <div class="flex justify-between items-start mb-6">
              <span class="material-symbols-outlined text-secondary text-3xl">description</span>
              <span class="font-mono-data text-mono-data text-outline-variant text-sm">01</span>
            </div>
            <h3 class="font-headline-sm text-headline-sm text-primary mb-3">Conception & Études</h3>
            <p class="font-body-sm text-body-sm text-on-surface-variant">
              Plans d'exécution détaillés, calculs de structures complexes, et dimensionnement rigoureux garantissant la stabilité.
            </p>
          </div>

          <!-- Card 2 -->
          <div class="bg-surface-container-lowest border border-outline-variant rounded-xl p-8 hover:shadow-md transition-all group hover:-translate-y-1">
            <div class="flex justify-between items-start mb-6">
              <span class="material-symbols-outlined text-secondary text-3xl">build</span>
              <span class="font-mono-data text-mono-data text-outline-variant text-sm">02</span>
            </div>
            <h3 class="font-headline-sm text-headline-sm text-primary mb-3">Contrôle & Suivi</h3>
            <p class="font-body-sm text-body-sm text-on-surface-variant">
              Surveillance rigoureuse des chantiers, vérification de la conformité technique et gestion optimale des délais et coûts.
            </p>
          </div>

          <!-- Card 3 -->
          <div class="bg-surface-container-lowest border border-outline-variant rounded-xl p-8 hover:shadow-md transition-all group hover:-translate-y-1">
            <div class="flex justify-between items-start mb-6">
              <span class="material-symbols-outlined text-secondary text-3xl">route</span>
              <span class="font-mono-data text-mono-data text-outline-variant text-sm">03</span>
            </div>
            <h3 class="font-headline-sm text-headline-sm text-primary mb-3">Infrastructures Routières</h3>
            <p class="font-body-sm text-body-sm text-on-surface-variant">
              Études topographiques de tracés, ingénierie d'assainissement et conception pour la réhabilitation de voiries.
            </p>
          </div>
          
        </div>
      </div>
    </section>

    <!-- Méthodologie Technique -->
    <section class="py-stack-lg md:py-stack-xl px-margin-mobile md:px-margin-desktop bg-surface">
      <div class="max-w-container-max mx-auto">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-stack-lg items-center">
          
          <!-- Left: Process -->
          <div>
            <div class="mb-stack-md">
              <span class="font-label-caps text-label-caps text-secondary tracking-wider block mb-2">PROCESSUS OPÉRATIONNEL</span>
              <h2 class="font-headline-md text-headline-md text-primary">Méthodologie Technique</h2>
            </div>
            
            <div class="space-y-8">
              <!-- Step 1 -->
              <div class="flex gap-4">
                <div class="flex-shrink-0 w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center font-label-caps text-label-caps text-on-secondary-container">1</div>
                <div>
                  <h4 class="font-headline-sm text-headline-sm text-primary mb-1">Études de Faisabilité</h4>
                  <p class="font-body-sm text-body-sm text-on-surface-variant">Analyse géotechnique et topographique préliminaire.</p>
                </div>
              </div>
              
              <!-- Step 2 -->
              <div class="flex gap-4">
                <div class="flex-shrink-0 w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center font-label-caps text-label-caps text-on-secondary-container">2</div>
                <div>
                  <h4 class="font-headline-sm text-headline-sm text-primary mb-1">Modélisation & Ingénierie</h4>
                  <p class="font-body-sm text-body-sm text-on-surface-variant">Conception assistée par ordinateur et simulations de contraintes.</p>
                </div>
              </div>

              <!-- Step 3 -->
              <div class="flex gap-4">
                <div class="flex-shrink-0 w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center font-label-caps text-label-caps text-on-secondary-container">3</div>
                <div>
                  <h4 class="font-headline-sm text-headline-sm text-primary mb-1">Exécution & Livraison</h4>
                  <p class="font-body-sm text-body-sm text-on-surface-variant">Déploiement sur site avec contrôle qualité continu jusqu'à la réception.</p>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Right: Image -->
          <div class="relative rounded-xl overflow-hidden border border-outline-variant h-[250px] md:h-[500px]">
            <img src="/images/execution.png" alt="Construction Methodology" class="w-full h-full object-cover">
            <div class="absolute bottom-0 left-0 right-0 bg-primary/90 backdrop-blur-sm p-4 flex items-center gap-3">
              <span class="material-symbols-outlined text-secondary">memory</span>
              <span class="font-mono-data text-mono-data text-xs text-on-primary font-bold tracking-widest">SYSTÈME DE CONTRÔLE ACTIF</span>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-stack-xl md:py-32 px-margin-mobile md:px-margin-desktop bg-primary text-center topo-grid-dark relative overflow-hidden border-t border-outline-variant">
      <div class="absolute inset-0 bg-primary/80 mix-blend-multiply z-0"></div>
      <div class="max-w-3xl mx-auto relative z-10">
        <h2 class="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-on-primary mb-stack-sm">
          Prêt à bâtir l'avenir ?
        </h2>
        <p class="font-body-lg text-body-lg text-primary-fixed-dim mb-stack-lg max-w-xl mx-auto">
          Sollicitez notre expertise d'ingénierie pour sécuriser et optimiser vos projets d'infrastructure.
        </p>
        <div class="flex flex-col sm:flex-row justify-center gap-4 w-full">
          <NuxtLink to="/estimation" class="w-full sm:w-auto inline-block bg-secondary text-on-primary px-8 py-4 sm:py-3 rounded-sm font-label-caps text-label-caps hover:bg-secondary/90 transition-colors shadow-sm text-center">
            Estimer mon projet
          </NuxtLink>
          <button class="w-full sm:w-auto bg-transparent text-secondary border border-secondary px-8 py-4 sm:py-3 rounded-sm font-label-caps text-label-caps hover:bg-secondary/10 transition-colors shadow-sm text-center">
            Consulter nos réalisations
          </button>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.topo-grid {
  background-image: 
    linear-gradient(to right, rgba(0, 31, 63, 0.03) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(0, 31, 63, 0.03) 1px, transparent 1px);
  background-size: 40px 40px;
}

.topo-grid-light {
  background-image: 
    linear-gradient(to right, rgba(255, 255, 255, 0.1) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.1) 1px, transparent 1px);
  background-size: 40px 40px;
}

.topo-grid-dark {
  background-image: 
    linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
  background-size: 40px 40px;
}
</style>
