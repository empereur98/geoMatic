<script setup>
// Using default layout
</script>

<template>
  <div class="bg-surface-bright text-on-surface font-body-md text-body-md overflow-x-hidden">
    <main class="blueprint-bg">
      <!-- Hero Section -->
      <section class="relative min-h-[70vh] flex flex-col justify-center items-center text-center px-margin-mobile md:px-margin-desktop bg-primary-container overflow-hidden">
        <div class="absolute inset-0 opacity-20 pointer-events-none">
          <div class="absolute inset-0 bg-gradient-to-b from-primary to-transparent opacity-60"></div>
          <div class="w-full h-full bg-cover bg-center" style="background-image: url('/images/hero.png')"></div>
        </div>
        <div class="relative z-10 max-w-4xl">
          <div class="flex justify-center items-center gap-2 mb-stack-sm">
            <span class="text-secondary font-mono-data text-mono-data tracking-widest uppercase">Precision Engineering System v2.4</span>
            <span class="precision-dot"></span>
          </div>
          <h1 class="text-display-lg-mobile md:text-display-lg font-display-lg-mobile md:font-display-lg text-on-primary mb-stack-md">
              Solutions d'Ingénierie de Haute Précision
          </h1>
          <p class="text-body-lg font-body-lg text-on-primary-container max-w-2xl mx-auto mb-stack-lg">
              Maîtriser la complexité spatiale par la technologie. Nous combinons expertise terrain et intelligence géospatiale pour vos projets les plus ambitieux.
          </p>
          <div class="flex flex-col sm:flex-row gap-stack-md justify-center w-full">
            <NuxtLink to="/estimation" class="w-full sm:w-auto text-center bg-secondary text-on-primary px-stack-lg py-stack-sm rounded-sm font-label-caps text-label-caps transition-all hover:bg-on-secondary-container">
                Démarrer mon estimation gratuite
            </NuxtLink>
            <NuxtLink to="#expertises" class="w-full sm:w-auto text-center border border-outline-variant text-on-primary px-stack-lg py-stack-sm rounded-sm font-label-caps text-label-caps hover:bg-white/10 transition-all">
                Nos Expertises
            </NuxtLink>
          </div>
        </div>
        <div class="absolute bottom-0 left-0 w-full px-margin-desktop hidden md:block">
          <div class="grid grid-cols-4 gap-gutter border-t border-white/10 py-stack-md">
            <div class="text-white/50 font-mono-data text-xs uppercase tracking-widest">LAT: 48.8566 N</div>
            <div class="text-white/50 font-mono-data text-xs uppercase tracking-widest">LONG: 2.3522 E</div>
            <div class="text-white/50 font-mono-data text-xs uppercase tracking-widest">ALT: 124.50 M</div>
            <div class="text-white/50 font-mono-data text-xs uppercase tracking-widest text-right">SYSTEM STATUS: OPTIMAL</div>
          </div>
        </div>
      </section>

      <!-- The Three Pillars -->
      <section id="expertises" class="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop py-stack-xl">
        <div class="mb-stack-lg">
          <h2 class="text-headline-md font-headline-md text-primary mb-stack-xs">Nos Piliers d'Expertise</h2>
          <div class="technical-accent mb-stack-md"></div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          <!-- Topographie -->
          <div class="group relative bg-surface-container-lowest border border-outline-variant p-stack-md bento-card-hover transition-all duration-300">
            <div class="flex justify-between items-start mb-stack-md">
              <div class="bg-secondary-container text-on-secondary-container p-3 rounded-sm">
                <span class="material-symbols-outlined text-3xl">architecture</span>
              </div>
              <span class="text-mono-data font-mono-data text-outline">01</span>
            </div>
            <h3 class="text-headline-sm font-headline-sm mb-stack-sm">Topographie</h3>
            <p class="text-body-md font-body-md text-on-surface-variant mb-stack-md">
                Levés de précision, implantation de structures et surveillance d'ouvrages par méthodes terrestres et GNSS haute performance.
            </p>
            <div class="h-48 overflow-hidden relative mb-stack-md">
              <img alt="Topographie industrielle" class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" src="/images/surveyor.png"/>
            </div>
            <NuxtLink to="/expertises#topographie" class="text-secondary font-label-caps text-label-caps flex items-center gap-2 group-hover:underline">
                Détails Techniques <span class="material-symbols-outlined text-sm">arrow_forward</span>
            </NuxtLink>
          </div>

          <!-- Géomatique -->
          <div class="group relative bg-surface-container-lowest border border-outline-variant p-stack-md bento-card-hover transition-all duration-300">
            <div class="flex justify-between items-start mb-stack-md">
              <div class="bg-secondary-container text-on-secondary-container p-3 rounded-sm">
                <span class="material-symbols-outlined text-3xl">layers</span>
              </div>
              <span class="text-mono-data font-mono-data text-outline">02</span>
            </div>
            <h3 class="text-headline-sm font-headline-sm mb-stack-sm">Géomatique</h3>
            <p class="text-body-md font-body-md text-on-surface-variant mb-stack-md">
                Systèmes d'Information Géographique (SIG), photogrammétrie par drone et analyse spatiale pour l'aide à la décision.
            </p>
            <div class="h-48 overflow-hidden relative mb-stack-md">
              <img alt="Géomatique et terrain" class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" src="/images/drone.png"/>
            </div>
            <NuxtLink to="/expertises#geomatique" class="text-secondary font-label-caps text-label-caps flex items-center gap-2 group-hover:underline">
                Voir les SIG <span class="material-symbols-outlined text-sm">arrow_forward</span>
            </NuxtLink>
          </div>

          <!-- Génie Civil -->
          <div class="group relative bg-surface-container-lowest border border-outline-variant p-stack-md bento-card-hover transition-all duration-300">
            <div class="flex justify-between items-start mb-stack-md">
              <div class="bg-secondary-container text-on-secondary-container p-3 rounded-sm">
                <span class="material-symbols-outlined text-3xl">engineering</span>
              </div>
              <span class="text-mono-data font-mono-data text-outline">03</span>
            </div>
            <h3 class="text-headline-sm font-headline-sm mb-stack-sm">Génie Civil</h3>
            <p class="text-body-md font-body-md text-on-surface-variant mb-stack-md">
                Conception d'infrastructures, calculs de structures et suivi de chantier pour des projets durables et résilients.
            </p>
            <div class="h-48 overflow-hidden relative mb-stack-md">
              <img alt="Infrastructure Génie Civil" class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" src="/images/btp.png"/>
            </div>
            <NuxtLink to="/expertises#genie-civil" class="text-secondary font-label-caps text-label-caps flex items-center gap-2 group-hover:underline">
                Projets de Génie <span class="material-symbols-outlined text-sm">arrow_forward</span>
            </NuxtLink>
          </div>
        </div>
      </section>

      <!-- Our Methodology -->
      <section class="bg-surface-container py-stack-xl relative overflow-hidden">
        <div class="absolute inset-0 opacity-5 pointer-events-none blueprint-bg"></div>
        <div class="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop">
          <div class="text-center mb-stack-lg">
            <h2 class="text-headline-md font-headline-md text-primary mb-stack-xs">Notre Méthodologie</h2>
            <p class="text-body-md font-body-md text-on-surface-variant max-w-xl mx-auto">Un processus rigoureux en 4 étapes garantissant l'intégrité de vos données et le succès de vos opérations.</p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-4 gap-gutter relative">
            <!-- Progress Line (Desktop only) -->
            <div class="hidden md:block absolute top-12 left-0 w-full h-px bg-outline-variant z-0"></div>
            
            <!-- Step 1 -->
            <div class="relative z-10 group">
              <div class="w-24 h-24 bg-surface-container-lowest border border-outline-variant flex items-center justify-center mb-stack-md mx-auto group-hover:border-secondary transition-colors">
                <span class="text-headline-sm font-mono-data text-secondary">01</span>
              </div>
              <div class="text-center">
                <h4 class="text-label-caps font-label-caps uppercase mb-stack-xs">Consultation</h4>
                <p class="text-body-sm font-body-sm text-on-surface-variant">Analyse approfondie des besoins et définition du cadre technique.</p>
              </div>
            </div>
            
            <!-- Step 2 -->
            <div class="relative z-10 group">
              <div class="w-24 h-24 bg-surface-container-lowest border border-outline-variant flex items-center justify-center mb-stack-md mx-auto group-hover:border-secondary transition-colors">
                <span class="text-headline-sm font-mono-data text-secondary">02</span>
              </div>
              <div class="text-center">
                <h4 class="text-label-caps font-label-caps uppercase mb-stack-xs">Analyse</h4>
                <p class="text-body-sm font-body-sm text-on-surface-variant">Traitement des données préliminaires et modélisation stratégique.</p>
              </div>
            </div>
            
            <!-- Step 3 -->
            <div class="relative z-10 group">
              <div class="w-24 h-24 bg-surface-container-lowest border border-outline-variant flex items-center justify-center mb-stack-md mx-auto group-hover:border-secondary transition-colors">
                <span class="text-headline-sm font-mono-data text-secondary">03</span>
              </div>
              <div class="text-center">
                <h4 class="text-label-caps font-label-caps uppercase mb-stack-xs">Exécution</h4>
                <p class="text-body-sm font-body-sm text-on-surface-variant">Déploiement des équipes terrain et acquisition de données haute fidélité.</p>
              </div>
            </div>
            
            <!-- Step 4 -->
            <div class="relative z-10 group">
              <div class="w-24 h-24 bg-surface-container-lowest border border-outline-variant flex items-center justify-center mb-stack-md mx-auto group-hover:border-secondary transition-colors">
                <span class="text-headline-sm font-mono-data text-secondary">04</span>
              </div>
              <div class="text-center">
                <h4 class="text-label-caps font-label-caps uppercase mb-stack-xs">Livraison</h4>
                <p class="text-body-sm font-body-sm text-on-surface-variant">Remise des rapports certifiés et intégration dans vos systèmes.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Stats / Reassurance -->
      <section class="bg-primary-container text-on-primary py-stack-xl">
        <div class="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-stack-lg">
            <div class="flex flex-col items-center md:items-start p-stack-md border-l border-white/20">
              <span class="text-display-lg font-mono-data text-secondary">1.5k+</span>
              <span class="text-label-caps font-label-caps uppercase tracking-[0.2em] text-on-primary-container">Projets Réalisés</span>
              <p class="text-body-sm font-body-sm text-on-primary-container mt-stack-xs text-center md:text-left">D'infrastructures critiques à travers le globe.</p>
            </div>
            <div class="flex flex-col items-center md:items-start p-stack-md border-l border-white/20">
              <div class="flex items-baseline gap-2">
                <span class="text-display-lg font-mono-data text-secondary">±1</span>
                <span class="text-headline-sm font-mono-data text-secondary">mm</span>
              </div>
              <span class="text-label-caps font-label-caps uppercase tracking-[0.2em] text-on-primary-container">Précision Technique</span>
              <p class="text-body-sm font-body-sm text-on-primary-container mt-stack-xs text-center md:text-left">Niveau de tolérance opérationnelle standard.</p>
            </div>
            <div class="flex flex-col items-center md:items-start p-stack-md border-l border-white/20">
              <span class="text-display-lg font-mono-data text-secondary">15+</span>
              <span class="text-label-caps font-label-caps uppercase tracking-[0.2em] text-on-primary-container">Années d'Expertise</span>
              <p class="text-body-sm font-body-sm text-on-primary-container mt-stack-xs text-center md:text-left">Une fiabilité prouvée sur tous les terrains.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA Section -->
      <section class="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop py-stack-xl">
        <div class="bg-surface-container-highest p-stack-xl border border-outline-variant flex flex-col md:flex-row justify-between items-center gap-stack-lg">
          <div class="max-w-2xl text-center md:text-left">
            <h3 class="text-headline-md font-headline-md mb-stack-sm">Prêt à sécuriser vos projets d'ingénierie ?</h3>
            <p class="text-body-md font-body-md text-on-surface-variant">Nos experts sont à votre disposition pour une consultation technique personnalisée. Recevez une étude de faisabilité détaillée sous 48h.</p>
          </div>
          <NuxtLink to="/contact" class="w-full md:w-auto text-center bg-primary text-on-primary px-stack-xl py-stack-sm rounded-sm font-label-caps text-label-caps hover:bg-secondary transition-all shrink-0">
              Contacter un expert
          </NuxtLink>
        </div>
      </section>
    </main>
  </div>
</template>

<style scoped>
.blueprint-bg {
    background-image: 
        linear-gradient(rgba(116, 119, 127, 0.05) 1px, transparent 1px),
        linear-gradient(90deg, rgba(116, 119, 127, 0.05) 1px, transparent 1px);
    background-size: 40px 40px;
}
.technical-accent {
    background: linear-gradient(90deg, transparent, #006a65, transparent);
    height: 1px;
    width: 100%;
}
.bento-card-hover:hover {
    transform: translateY(-4px);
    box-shadow: 0 10px 25px -5px rgba(0, 31, 63, 0.1);
}
.bento-card-hover::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background-color: transparent;
    transition: background-color 0.3s ease;
}
.bento-card-hover:hover::before {
    background-color: #006a65;
}
@keyframes pulse-precision {
    0% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.5); opacity: 0.5; }
    100% { transform: scale(1); opacity: 1; }
}
.precision-dot {
    width: 8px;
    height: 8px;
    background-color: #006a65;
    border-radius: 50%;
    display: inline-block;
    animation: pulse-precision 2s infinite ease-in-out;
}
</style>
