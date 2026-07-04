<template>
  <div class="flex-grow bg-surface">
    <!-- Hero Section -->
    <section class="relative pt-stack-lg pb-stack-lg md:pt-32 md:pb-32 px-margin-mobile md:px-margin-desktop topo-grid overflow-hidden border-b border-outline-variant/30">
      <div class="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-12 gap-gutter relative z-10 items-center">
        <div class="md:col-span-6">
          <div class="inline-flex items-center gap-2 bg-secondary-container/30 px-3 py-1.5 rounded-sm border border-secondary/20 mb-stack-md">
            <span class="material-symbols-outlined text-[16px] text-secondary">satellite_alt</span>
            <span class="font-label-caps text-label-caps text-on-secondary-container">Pôle Technologique</span>
          </div>
          <h1 class="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-primary mb-stack-sm">
            Expertise en <br/><span class="text-secondary">Géomatique</span>
          </h1>
          <p class="font-body-lg text-body-lg text-on-surface-variant max-w-xl mb-stack-lg">
            Acquisition, traitement et modélisation de données géospatiales haute précision. Nous déployons des technologies de pointe (Drones, LiDAR, SIG) pour cartographier et analyser vos territoires avec une exactitude millimétrique.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 w-full">
            <button class="w-full sm:w-auto text-center bg-primary text-on-primary px-6 py-4 sm:py-3 rounded-sm font-label-caps text-label-caps hover:bg-primary/90 transition-colors">
              Voir nos équipements
            </button>
            <button class="w-full sm:w-auto text-center bg-surface-container-lowest text-primary border border-outline-variant px-6 py-4 sm:py-3 rounded-sm font-label-caps text-label-caps hover:bg-surface-container-low transition-colors">
              Cas d'études
            </button>
          </div>
        </div>
        
        <div class="md:col-span-6 mt-12 md:mt-0 relative">
          <div class="relative rounded-xl overflow-hidden shadow-sm border border-outline-variant h-[400px]">
            <img src="/images/drone.png" alt="Tech City Mesh" class="w-full h-full object-cover">
            <!-- Overlay elements -->
            <div class="absolute inset-0 bg-gradient-to-tr from-primary/30 to-transparent mix-blend-multiply"></div>
            <div class="absolute top-4 left-4 bg-surface-container-lowest/90 backdrop-blur px-3 py-1.5 rounded-sm border border-outline-variant/50 flex items-center gap-2">
              <span class="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
              <span class="font-mono-data text-[10px] text-primary font-bold">DATA: ACQUIRING</span>
            </div>
            <div class="absolute bottom-4 right-4 bg-surface-container-lowest/90 backdrop-blur px-3 py-2 rounded-sm border border-outline-variant/50 font-mono-data text-xs text-primary flex flex-col gap-1 text-right shadow-sm">
              <span>LAT: 4° 3' 12" N</span>
              <span>LON: 9° 42' 5" E</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Domaines d'Intervention -->
    <section class="py-stack-lg px-margin-mobile md:px-margin-desktop bg-surface">
      <div class="max-w-container-max mx-auto">
        <div class="mb-stack-lg max-w-3xl border-l-4 border-secondary pl-6">
          <h2 class="font-headline-md text-headline-md text-primary mb-2">Domaines d'Intervention</h2>
          <p class="font-body-md text-body-md text-on-surface-variant">Nos solutions couvrent l'intégralité du cycle de vie de la donnée spatiale, de la captation sur le terrain jusqu'à l'analyse décisionnelle.</p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          
          <!-- Levé au Drone -->
          <div class="md:col-span-8 bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden flex flex-col md:flex-row hover:shadow-sm transition-shadow">
            <div class="p-6 md:p-8 flex-1 flex flex-col justify-center">
              <span class="material-symbols-outlined text-secondary mb-4 text-3xl">flight</span>
              <h3 class="font-headline-sm text-headline-sm text-primary mb-3">Levé au Drone & Photogrammétrie</h3>
              <p class="font-body-sm text-body-sm text-on-surface-variant mb-6">
                Génération de nuages de points haute densité, MNT/MNS et orthophotographies par captation aérienne. Idéal pour les grands projets d'infrastructure et le suivi de chantiers.
              </p>
              <ul class="space-y-2 font-mono-data text-xs text-on-surface-variant mt-auto">
                <li class="flex items-center gap-2"><span class="material-symbols-outlined text-secondary text-[16px]">check</span>Précision centimétrique (RTK/PPK)</li>
                <li class="flex items-center gap-2"><span class="material-symbols-outlined text-secondary text-[16px]">check</span>Modélisation 3D (BIM compatible)</li>
                <li class="flex items-center gap-2"><span class="material-symbols-outlined text-secondary text-[16px]">check</span>Calcul de cubatures</li>
              </ul>
            </div>
            <div class="md:w-2/5 min-h-[250px] relative border-l border-outline-variant">
              <img src="/images/scanner.png" alt="Point cloud" class="w-full h-full object-cover absolute inset-0">
            </div>
          </div>

          <!-- SIG -->
          <div class="md:col-span-4 bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden flex flex-col hover:shadow-sm transition-shadow">
            <div class="p-6 md:p-8 flex-1 flex flex-col">
              <span class="material-symbols-outlined text-secondary mb-4 text-3xl">layers</span>
              <h3 class="font-headline-sm text-headline-sm text-primary mb-3">Systèmes d'Information Géographique (SIG)</h3>
              <p class="font-body-sm text-body-sm text-on-surface-variant mb-6">
                Structuration, gestion et analyse spatiale de vos données pour l'aide à la décision territoriale et la gestion de patrimoine.
              </p>
              <div class="mt-auto w-full h-24 border border-outline-variant rounded bg-surface-container flex items-center justify-center p-2">
                 <div class="w-full h-full border border-outline-variant border-dashed flex flex-col items-center justify-center text-outline-variant gap-1">
                   <span class="material-symbols-outlined text-2xl">menu_book</span>
                 </div>
              </div>
            </div>
          </div>

          <!-- Bathymétrie -->
          <div class="md:col-span-12 bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden flex flex-col md:flex-row hover:shadow-sm transition-shadow">
            <div class="p-6 md:p-8 md:w-1/3 flex flex-col justify-center border-b md:border-b-0 md:border-r border-outline-variant">
              <span class="material-symbols-outlined text-secondary mb-4 text-3xl">water</span>
              <h3 class="font-headline-sm text-headline-sm text-primary mb-3">Bathymétrie & Hydrologie</h3>
              <p class="font-body-sm text-body-sm text-on-surface-variant">
                Cartographie des fonds marins et fluviaux par échosondeur pour les projets portuaires, le dragage et l'étude des risques inondation.
              </p>
            </div>
            <div class="md:w-2/3 h-[250px] relative bg-surface-container flex overflow-hidden">
               <!-- Placeholder for the bathymetric profile charts -->
               <img src="/images/software.png" alt="Bathymetry" class="w-full h-full object-cover opacity-60 mix-blend-luminosity">
               <div class="absolute inset-0 flex items-center justify-center gap-8">
                 <div class="bg-surface-container-lowest/90 backdrop-blur px-4 py-2 rounded-full border border-outline-variant/50 font-mono-data text-sm text-primary flex items-center gap-2 shadow-sm">
                    <span class="material-symbols-outlined text-[16px] text-secondary">waves</span>
                    DEPTH: -24.5m
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Précision Instrumentale -->
    <section class="py-stack-lg px-margin-mobile md:px-margin-desktop bg-surface-container-low border-t border-outline-variant">
      <div class="max-w-container-max mx-auto">
        <div class="text-center mb-stack-lg max-w-3xl mx-auto">
          <h2 class="font-headline-md text-headline-md text-primary mb-stack-sm">Précision Instrumentale</h2>
          <p class="font-body-md text-body-md text-on-surface-variant">De l'observation satellitaire à la modélisation 3D granulaire, nous adaptons la résolution à vos exigences techniques.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <!-- Vue Satellitaire -->
          <div class="relative h-[250px] md:h-[400px] rounded-xl overflow-hidden border border-outline-variant shadow-sm group">
            <img src="/images/urban.png" alt="Satellite view" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700">
            <div class="absolute top-4 left-4 bg-surface-container-lowest/90 backdrop-blur px-3 py-1.5 rounded-sm border border-outline-variant/50 font-label-caps text-primary text-xs shadow-sm">
              Vue Satellitaire 2D
            </div>
            <div class="absolute bottom-4 left-4 bg-surface-container-lowest/90 backdrop-blur px-3 py-1.5 rounded-sm border border-outline-variant/50 font-mono-data text-primary text-xs flex items-center gap-2 shadow-sm">
              Res: 0.5m/px
            </div>
          </div>
          <!-- Point Cloud -->
          <div class="relative h-[250px] md:h-[400px] rounded-xl overflow-hidden border border-outline-variant shadow-sm group">
            <img src="/images/field.png" alt="3D Point Cloud" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700">
            <div class="absolute top-4 right-4 bg-surface-container-lowest/90 backdrop-blur px-3 py-1.5 rounded-sm border border-outline-variant/50 font-label-caps text-primary text-xs shadow-sm">
              Modèle 3D / Nuage de Points
            </div>
            <div class="absolute bottom-4 right-4 bg-surface-container-lowest/90 backdrop-blur px-3 py-1.5 rounded-sm border border-outline-variant/50 font-mono-data text-primary text-xs flex items-center gap-2 shadow-sm">
              Res: 1.0cm/px
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Ils valident nos données -->
    <section class="py-stack-lg px-margin-mobile md:px-margin-desktop bg-surface border-t border-outline-variant">
      <div class="max-w-container-max mx-auto">
        <h2 class="font-headline-sm text-primary mb-stack-md">Ils valident nos données</h2>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          <!-- Testimonial 1 -->
          <div class="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 hover:shadow-sm transition-shadow">
            <div class="flex items-center gap-3 mb-4">
              <div class="w-10 h-10 rounded bg-surface-variant flex items-center justify-center text-on-surface-variant border border-outline-variant">
                <span class="material-symbols-outlined text-lg">person</span>
              </div>
              <div>
                <h4 class="font-label-caps text-primary mb-0.5">Jean M.</h4>
                <p class="font-body-sm text-[12px] text-on-surface-variant leading-tight">Directeur Technique BTP</p>
              </div>
            </div>
            <p class="font-body-sm text-on-surface-variant italic">
              "Les relevés topographiques par drone nous ont fait gagner des semaines sur la phase d'avant-projet. La précision du MNT s'intègre parfaitement dans nos flux BIM."
            </p>
          </div>

          <!-- Testimonial 2 -->
          <div class="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 hover:shadow-sm transition-shadow">
            <div class="flex items-center gap-3 mb-4">
              <div class="w-10 h-10 rounded bg-surface-variant flex items-center justify-center text-on-surface-variant border border-outline-variant">
                <span class="material-symbols-outlined text-lg">business</span>
              </div>
              <div>
                <h4 class="font-label-caps text-primary mb-0.5">Cabinet URBA</h4>
                <p class="font-body-sm text-[12px] text-on-surface-variant leading-tight">Urbanistes Conseil</p>
              </div>
            </div>
            <p class="font-body-sm text-on-surface-variant italic">
              "L'analyse spatiale SIG fournie par Global Service a été déterminante pour l'étude d'impact environnemental du nouveau tracé routier."
            </p>
          </div>

          <!-- Stat Card -->
          <div class="bg-primary border border-primary-container rounded-xl p-6 flex flex-col justify-center text-center topo-grid-dark relative overflow-hidden group">
            <div class="relative z-10">
              <div class="font-display-lg text-secondary mb-1">+50k</div>
              <div class="font-label-caps text-on-primary">Hectares cartographiés</div>
              <div class="font-mono-data text-xs text-on-primary-container mt-4 pt-4 border-t border-primary-container/50">Dep. 2018</div>
            </div>
            <div class="absolute inset-0 bg-primary/40 group-hover:bg-primary/20 transition-colors"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-stack-xl px-margin-mobile md:px-margin-desktop bg-surface-container-highest border-t border-outline-variant text-center">
      <div class="max-w-3xl mx-auto">
        <h2 class="font-headline-md text-primary mb-stack-sm">Prêt à digitaliser votre territoire ?</h2>
        <p class="font-body-md text-on-surface-variant mb-stack-md">
          Contactez nos ingénieurs géomaticiens pour définir la méthodologie d'acquisition adaptée aux contraintes de votre projet.
        </p>
        <div class="flex flex-col sm:flex-row justify-center gap-4 w-full">
          <NuxtLink to="/estimation" class="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-8 py-4 sm:py-3 rounded-sm font-label-caps hover:bg-primary/90 transition-colors shadow-sm">
            Estimer mon projet
            <span class="material-symbols-outlined text-sm">arrow_forward</span>
          </NuxtLink>
          <button class="w-full sm:w-auto bg-surface-container-lowest text-primary border border-outline-variant px-8 py-4 sm:py-3 rounded-sm font-label-caps flex items-center justify-center gap-2 hover:bg-surface-container-low transition-colors shadow-sm">
            <span class="material-symbols-outlined text-[18px]">download</span>
            Plaquette Technique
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

.topo-grid-dark {
  background-image: 
    linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
  background-size: 40px 40px;
}
</style>
