<script setup>
useHead({
  title: 'Cabinet Agréé à Douala : Notre Histoire & Expertise Topographique'
})

useSeoMeta({
  title: 'Cabinet Agréé à Douala : Notre Histoire & Expertise Topographique',
  description: 'Cabinet de géomètres-experts et ingénieurs fondé au Cameroun (Douala Bonamoussadi). Plus de 15 ans d\'expérience terrain au service de la précision et de la conformité foncière.',
  ogTitle: 'À Propos de notre Cabinet | Geomatic Surveys Cameroun',
  ogDescription: 'Rigueur de la mesure, déontologie professionnelle et technologies d\'avant-garde au Cameroun.'
})
</script>

<template>
  <div class="flex-grow bg-surface">
    <!-- Hero Section -->
    <section class="relative pt-16 md:pt-24 pb-16 px-4 md:px-margin-desktop overflow-hidden border-b border-outline-variant/30">
      <div class="absolute inset-0 z-0">
        <img src="/images/about_dark.png" alt="Architecture et géomatique" class="w-full h-full object-cover">
        <div class="absolute inset-0 bg-surface/85 backdrop-blur-[2px]"></div>
        <div class="absolute inset-0 topo-grid opacity-30"></div>
      </div>
      
      <div class="max-w-container-max mx-auto relative z-10">
        <div class="max-w-3xl">
          <div class="inline-flex items-center bg-secondary/10 px-3 py-1 rounded text-secondary border border-secondary/20 mb-4">
            <span class="font-label-caps text-xs font-bold uppercase tracking-wider">NOTRE HISTOIRE & NOS VALEURS</span>
          </div>
          <h1 class="font-display-lg-mobile md:font-display-lg text-primary mb-3 font-bold">
            Cabinet Agréé à Douala : Plus de 15 Ans d'Expertise & de Rigueur
          </h1>

          <p class="font-body-lg text-on-surface-variant max-w-2xl leading-relaxed text-sm md:text-base">
            Depuis plus de 15 ans, notre cabinet d'ingénierie et de topographie accompagne les propriétaires fonciers, promoteurs et entreprises du BTP au Cameroun et en zone CEMAC pour sécuriser leurs projets grâce à des mesures certifiées.
          </p>
        </div>
      </div>
    </section>

    <!-- Notre Histoire -->
    <section class="py-12 md:py-20 px-4 md:px-margin-desktop bg-surface-container-lowest border-b border-outline-variant/30">
      <div class="max-w-container-max mx-auto">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div class="md:col-span-4">
            <h2 class="font-headline-md text-2xl font-bold text-primary mb-2">Notre Parcours</h2>
            <div class="w-12 h-1 bg-secondary mb-4"></div>
            <p class="text-xs md:text-sm text-on-surface-variant leading-relaxed">
              De notre première station totale à notre flotte actuelle de drones et scanners 3D, notre vocation est restée la même : tolérance zéro pour l'erreur de mesure.
            </p>
          </div>
          
          <div class="md:col-span-8 space-y-4">
            <div class="bg-surface border border-outline-variant rounded-lg p-5 md:p-6 shadow-sm relative overflow-hidden">
              <div class="absolute left-0 top-0 bottom-0 w-1.5 bg-secondary/40"></div>
              <div class="font-mono-data text-xs text-secondary font-bold uppercase mb-1">2009 - CRÉATION DU CABINET</div>
              <h3 class="font-headline-sm text-base md:text-lg font-bold text-primary mb-2">Les Fondations Topographiques</h3>
              <p class="font-body-sm text-xs md:text-sm text-on-surface-variant leading-relaxed">
                Fondé par des ingénieurs géomètres formés aux standards internationaux, le cabinet s'est d'abord illustré dans le bornage de terrains et la sécurisation foncière des titres fonciers à Douala et Yaoundé.
              </p>
            </div>
            
            <div class="bg-surface border border-outline-variant rounded-lg p-5 md:p-6 shadow-sm relative overflow-hidden">
              <div class="absolute left-0 top-0 bottom-0 w-1.5 bg-secondary/70"></div>
              <div class="font-mono-data text-xs text-secondary font-bold uppercase mb-1">2016 - VIRAGE TECHNOLOGIQUE</div>
              <h3 class="font-headline-sm text-base md:text-lg font-bold text-primary mb-2">L'Intégration des Drones & des SIG</h3>
              <p class="font-body-sm text-xs md:text-sm text-on-surface-variant leading-relaxed">
                Acquisition de drones photogrammétriques et mise en place d'un bureau d'études SIG pour traiter de grandes superficies minières, forestières et routières dans toute la zone CEMAC.
              </p>
            </div>

            <div class="bg-surface border border-outline-variant rounded-lg p-5 md:p-6 shadow-sm relative overflow-hidden">
              <div class="absolute left-0 top-0 bottom-0 w-1.5 bg-secondary"></div>
              <div class="font-mono-data text-xs text-secondary font-bold uppercase mb-1">AUJOURD'HUI</div>
              <h3 class="font-headline-sm text-base md:text-lg font-bold text-primary mb-2">Pôle Complet d'Ingénierie & Scan 3D (BIM)</h3>
              <p class="font-body-sm text-xs md:text-sm text-on-surface-variant leading-relaxed">
                Leader technique accompagnant des projets de viaducs, barrages hydroélectriques, lotissements intelligents et audits volumétriques de carrières.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Nos Valeurs Directrices -->
    <section class="py-12 md:py-20 px-4 md:px-margin-desktop bg-surface border-b border-outline-variant/30 topo-grid">
      <div class="max-w-container-max mx-auto relative z-10">
        <div class="text-center mb-10 max-w-2xl mx-auto">
          <h2 class="font-headline-md text-2xl md:text-3xl font-bold text-primary mb-2">Nos Principes Directeurs</h2>
          <p class="font-body-md text-xs md:text-sm text-on-surface-variant">La déontologie professionnelle et l'exactitude qui guident chacune de nos interventions.</p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 text-center shadow-sm">
            <div class="w-14 h-14 bg-secondary/10 text-secondary rounded-full flex items-center justify-center mx-auto mb-4">
              <span class="material-symbols-outlined text-2xl">my_location</span>
            </div>
            <h3 class="font-headline-sm text-lg font-bold text-primary mb-2">Précision Absolue</h3>
            <p class="font-body-sm text-xs md:text-sm text-on-surface-variant leading-relaxed">
              Nous appliquons des contrôles croisés et des compensations géodésiques systématiques pour éliminer toute marge d'erreur.
            </p>
          </div>

          <div class="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 text-center shadow-sm">
            <div class="w-14 h-14 bg-secondary/10 text-secondary rounded-full flex items-center justify-center mx-auto mb-4">
              <span class="material-symbols-outlined text-2xl">verified</span>
            </div>
            <h3 class="font-headline-sm text-lg font-bold text-primary mb-2">Conformité Légale</h3>
            <p class="font-body-sm text-xs md:text-sm text-on-surface-variant leading-relaxed">
              Tous nos plans respectent scrupuleusement la réglementation cadastrale et foncière en vigueur au Cameroun.
            </p>
          </div>

          <div class="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 text-center shadow-sm">
            <div class="w-14 h-14 bg-secondary/10 text-secondary rounded-full flex items-center justify-center mx-auto mb-4">
              <span class="material-symbols-outlined text-2xl">handshake</span>
            </div>
            <h3 class="font-headline-sm text-lg font-bold text-primary mb-2">Disponibilité & Écoute</h3>
            <p class="font-body-sm text-xs md:text-sm text-on-surface-variant leading-relaxed">
              Un ingénieur dédié reste à votre disposition du premier coup de fil jusqu'à la remise finale de vos documents.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-16 px-4 md:px-margin-desktop bg-primary text-center">
      <div class="max-w-3xl mx-auto">
        <h2 class="font-headline-md text-2xl md:text-3xl font-bold text-on-primary mb-3">
          Prêt à collaborer avec notre cabinet ?
        </h2>
        <p class="font-body-lg text-primary-fixed-dim text-sm md:text-base mb-8 max-w-xl mx-auto leading-relaxed">
          Prenez rendez-vous dans nos bureaux à Douala ou sollicitez une équipe de terrain pour votre projet.
        </p>
        <div class="flex flex-col sm:flex-row justify-center gap-3 w-full max-w-md mx-auto">
          <NuxtLink to="/estimation" class="w-full sm:w-auto bg-secondary text-on-primary px-8 py-3.5 rounded font-label-caps text-xs font-bold hover:bg-secondary/90 transition-all shadow">
            Estimer mon projet en ligne
          </NuxtLink>
          <NuxtLink to="/contact" class="w-full sm:w-auto bg-transparent text-primary-fixed border border-outline-variant/40 px-8 py-3.5 rounded font-label-caps text-xs font-bold hover:bg-white/10 transition-colors">
            Contacter notre équipe
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Page A Propos */
</style>


