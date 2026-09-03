<script setup>
useHead({
  title: 'Secteurs d\'Intervention : BTP, Mines, Carrières & Foncier Urbain'
})

useSeoMeta({
  title: 'Secteurs d\'Intervention : BTP, Mines, Carrières & Foncier Urbain',
  description: 'Services de géomètre et topographie pour entreprises du BTP, exploitants de mines et carrières, promoteurs immobiliers et propriétaires fonciers au Cameroun.',
  ogTitle: 'Secteurs d\'Intervention | Geomatic Surveys Cameroun',
  ogDescription: 'Interventions spécialisées en BTP, carrières minières, lotissements et gestion foncière.'
})
</script>

<template>
  <div class="flex-grow bg-surface">
    <!-- Hero Section -->
    <section class="relative pt-16 md:pt-24 pb-16 px-4 md:px-margin-desktop bg-surface topo-grid overflow-hidden border-b border-outline-variant/30">
      <div class="max-w-4xl mx-auto relative z-10 text-center">
        <div class="inline-flex items-center gap-2 mb-4 bg-secondary/10 border border-secondary/20 rounded-full px-3 py-1 text-xs font-semibold text-secondary">
          <span class="material-symbols-outlined text-sm">domain</span>
          <span class="font-label-caps uppercase">DOMAINE D'EXPERTISE MULTISECTORIEL</span>
        </div>
        <h1 class="font-display-lg-mobile md:font-display-lg text-primary mb-4 font-bold">
          Secteurs d'Intervention : BTP, Mines, Carrières & Foncier Urbain
        </h1>

        <p class="font-body-lg text-on-surface-variant leading-relaxed max-w-3xl mx-auto text-sm md:text-base">
          De la délimitation de parcelles privées aux grands chantiers d'infrastructure, nous adaptons nos méthodes et nos technologies pour vous garantir des données d'une exactitude irréprochable.
        </p>
      </div>
    </section>

    <!-- Sectors -->
    <!-- BTP & Infrastructures -->
    <section class="py-12 md:py-20 px-4 md:px-margin-desktop bg-surface-container-lowest border-b border-outline-variant/30">
      <div class="max-w-container-max mx-auto">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div class="order-2 md:order-1 pr-0 md:pr-6">
            <div class="flex items-center gap-3 mb-4">
              <div class="p-2 bg-secondary/10 text-secondary rounded">
                <span class="material-symbols-outlined text-2xl md:text-3xl">architecture</span>
              </div>
              <h2 class="font-headline-md text-xl md:text-2xl font-bold text-primary">BTP, Bâtiment & Infrastructures</h2>
            </div>
            <p class="font-body-md text-sm md:text-base text-on-surface-variant mb-6 leading-relaxed">
              Nous intervenons sur les chantiers de construction de routes, ponts, bâtiments résidentiels et commerciaux. Nos géomètres assurent l'implantation millimétrique des fondations, le contrôle régulier des structures et la conformité avec les plans d'architecte.
            </p>
            <ul class="space-y-3 mb-6">
              <li class="flex items-center gap-2.5 font-body-sm text-sm text-on-surface-variant">
                <span class="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
                <span>Implantation des axes, semelles et poteaux au millimètre</span>
              </li>
              <li class="flex items-center gap-2.5 font-body-sm text-sm text-on-surface-variant">
                <span class="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
                <span>Calculs des volumes de terrassement (déblais / remblais)</span>
              </li>
              <li class="flex items-center gap-2.5 font-body-sm text-sm text-on-surface-variant">
                <span class="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
                <span>Plans de récolement finaux et dossiers d'ouvrages exécutés (DOE)</span>
              </li>
            </ul>
            <div>
              <NuxtLink to="/projets?cat=BTP+%26+Infrastructures" class="inline-flex items-center gap-2 text-secondary font-label-caps text-xs font-bold hover:text-primary transition-colors group border border-secondary/30 px-4 py-2.5 rounded hover:border-primary">
                <span>Voir nos réalisations en BTP</span>
                <span class="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </NuxtLink>
            </div>
          </div>
          <div class="order-1 md:order-2">
            <div class="rounded-lg overflow-hidden border-t-4 border-secondary shadow-sm h-[260px] md:h-[380px]">
              <img src="/images/btp.png" alt="BTP & Infrastructures" class="w-full h-full object-cover filter grayscale-[15%] hover:scale-105 transition-transform duration-700">
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Mines & Carrières -->
    <section class="py-12 md:py-20 px-4 md:px-margin-desktop bg-surface border-b border-outline-variant/30">
      <div class="max-w-container-max mx-auto">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div class="order-1 md:order-1">
            <div class="rounded-lg overflow-hidden border-t-4 border-secondary shadow-sm h-[260px] md:h-[380px]">
              <img src="/images/mine.png" alt="Mines & Carrières" class="w-full h-full object-cover filter grayscale-[15%] hover:scale-105 transition-transform duration-700">
            </div>
          </div>
          <div class="order-2 md:order-2 pl-0 md:pl-6">
            <div class="flex items-center gap-3 mb-4">
              <div class="p-2 bg-secondary/10 text-secondary rounded">
                <span class="material-symbols-outlined text-2xl md:text-3xl">landscape</span>
              </div>
              <h2 class="font-headline-md text-xl md:text-2xl font-bold text-primary">Mines, Carrières & Sablières</h2>
            </div>
            <p class="font-body-md text-sm md:text-base text-on-surface-variant mb-6 leading-relaxed">
              Pour les exploitants de sites miniers et de carrières de granulats, nous réalisons des relevés d'état des lieux par drone et LiDAR. Nous calculons avec exactitude les stocks de matériaux et modélisons l'avancement des fronts de taille en toute sécurité.
            </p>
            <ul class="space-y-3 mb-6">
              <li class="flex items-center gap-2.5 font-body-sm text-sm text-on-surface-variant">
                <span class="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
                <span>Calcul certifié des cubatures de stocks de matériaux</span>
              </li>
              <li class="flex items-center gap-2.5 font-body-sm text-sm text-on-surface-variant">
                <span class="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
                <span>Cartographie des fosses et modélisation numérique 3D</span>
              </li>
              <li class="flex items-center gap-2.5 font-body-sm text-sm text-on-surface-variant">
                <span class="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
                <span>Surveillance géométrique de la stabilité des talus et pistes</span>
              </li>
            </ul>
            <div>
              <NuxtLink to="/projets?cat=Mines+%26+Carri%C3%A8res" class="inline-flex items-center gap-2 text-secondary font-label-caps text-xs font-bold hover:text-primary transition-colors group border border-secondary/30 px-4 py-2.5 rounded hover:border-primary">
                <span>Voir nos réalisations minières</span>
                <span class="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Aménagement Urbain & Foncier -->
    <section class="py-12 md:py-20 px-4 md:px-margin-desktop bg-surface-container-lowest border-b border-outline-variant/30">
      <div class="max-w-container-max mx-auto">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div class="order-2 md:order-1 pr-0 md:pr-6">
            <div class="flex items-center gap-3 mb-4">
              <div class="p-2 bg-secondary/10 text-secondary rounded">
                <span class="material-symbols-outlined text-2xl md:text-3xl">location_city</span>
              </div>
              <h2 class="font-headline-md text-xl md:text-2xl font-bold text-primary">Aménagement Urbain & Foncier</h2>
            </div>
            <p class="font-body-md text-sm md:text-base text-on-surface-variant mb-6 leading-relaxed">
              Nous accompagnons les particuliers, les collectivités locales et les aménageurs dans la sécurisation foncière de leurs parcelles. Du bornage contradictoire au plan de lotissement complet avec voiries et réseaux (VRD), nous garantissons la conformité légale et cadastrale.
            </p>
            <ul class="space-y-3 mb-6">
              <li class="flex items-center gap-2.5 font-body-sm text-sm text-on-surface-variant">
                <span class="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
                <span>Bornage de terrain et dossiers de titre foncier / morcellement</span>
              </li>
              <li class="flex items-center gap-2.5 font-body-sm text-sm text-on-surface-variant">
                <span class="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
                <span>Plans directeurs d'urbanisme et découpage de lotissements</span>
              </li>
              <li class="flex items-center gap-2.5 font-body-sm text-sm text-on-surface-variant">
                <span class="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
                <span>Études hydrauliques et évacuation des eaux pluviales</span>
              </li>
            </ul>
            <div>
              <NuxtLink to="/projets?cat=Am%C3%A9nagement+Urbain" class="inline-flex items-center gap-2 text-secondary font-label-caps text-xs font-bold hover:text-primary transition-colors group border border-secondary/30 px-4 py-2.5 rounded hover:border-primary">
                <span>Voir nos projets d'aménagement</span>
                <span class="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </NuxtLink>
            </div>
          </div>
          <div class="order-1 md:order-2">
            <div class="rounded-lg overflow-hidden border-t-4 border-secondary shadow-sm h-[260px] md:h-[380px]">
              <img src="/images/urban.png" alt="Aménagement Urbain" class="w-full h-full object-cover filter grayscale-[15%] hover:scale-105 transition-transform duration-700">
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Profils Clients -->
    <section class="py-12 md:py-16 px-4 md:px-margin-desktop bg-surface border-b border-outline-variant/30">
      <div class="max-w-container-max mx-auto">
        <div class="text-center mb-10">
          <h2 class="font-headline-md text-2xl md:text-3xl font-bold text-primary mb-2">Des solutions adaptées à chaque profil de client</h2>
          <p class="font-body-md text-on-surface-variant max-w-2xl mx-auto text-sm md:text-base">
            Que vous soyez un particulier sécurisant son terrain ou une grande entreprise pilotant un mégaprojet, nos équipes vous apportent la même rigueur technique.
          </p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="bg-surface-container-lowest border border-outline-variant rounded p-6 shadow-sm">
            <div class="flex items-center gap-3 mb-4 pb-3 border-b border-outline-variant/50">
              <span class="material-symbols-outlined text-secondary text-2xl">person</span>
              <h3 class="font-headline-sm text-base font-bold text-primary">Particuliers & Propriétaires</h3>
            </div>
            <ul class="space-y-2.5 text-xs md:text-sm text-on-surface-variant">
              <li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-secondary"></span> Bornage et pose de bornes contradictoires</li>
              <li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-secondary"></span> Dossier technique pour titre foncier</li>
              <li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-secondary"></span> Plan de masse pour permis de bâtir</li>
            </ul>
          </div>
          
          <div class="bg-surface-container-lowest border border-outline-variant rounded p-6 shadow-sm">
            <div class="flex items-center gap-3 mb-4 pb-3 border-b border-outline-variant/50">
              <span class="material-symbols-outlined text-secondary text-2xl">apartment</span>
              <h3 class="font-headline-sm text-base font-bold text-primary">Promoteurs & Entreprises BTP</h3>
            </div>
            <ul class="space-y-2.5 text-xs md:text-sm text-on-surface-variant">
              <li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-secondary"></span> Implantation d'ouvrages et fondations</li>
              <li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-secondary"></span> Aménagement et viabilisation de lotissements</li>
              <li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-secondary"></span> Suivi topographique de chantier par drone</li>
            </ul>
          </div>

          <div class="bg-surface-container-lowest border border-outline-variant rounded p-6 shadow-sm">
            <div class="flex items-center gap-3 mb-4 pb-3 border-b border-outline-variant/50">
              <span class="material-symbols-outlined text-secondary text-2xl">account_balance</span>
              <h3 class="font-headline-sm text-base font-bold text-primary">Collectivités & Institutions</h3>
            </div>
            <ul class="space-y-2.5 text-xs md:text-sm text-on-surface-variant">
              <li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-secondary"></span> Cartographie cadastrale communale</li>
              <li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-secondary"></span> Systèmes d'Information Géographique (SIG)</li>
              <li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-secondary"></span> Études d'impact et plans d'assainissement</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-16 px-4 md:px-margin-desktop bg-primary text-center">
      <div class="max-w-3xl mx-auto">
        <span class="material-symbols-outlined text-secondary text-4xl mb-3 block">rocket_launch</span>
        <h2 class="font-headline-md text-2xl md:text-3xl font-bold text-on-primary mb-3">
          Prêt à démarrer votre projet avec nos experts ?
        </h2>
        <p class="font-body-lg text-primary-fixed-dim text-sm md:text-base mb-8 max-w-xl mx-auto leading-relaxed">
          Contactez notre bureau d'études pour une consultation technique ou réalisez votre estimation en ligne en 2 minutes.
        </p>
        <div class="flex flex-col sm:flex-row justify-center items-center gap-4 w-full">
          <NuxtLink to="/estimation" class="w-full sm:w-auto text-center bg-secondary text-on-primary px-8 py-3.5 rounded font-label-caps text-xs font-bold hover:bg-secondary/90 transition-all shadow">
            Démarrer mon estimation gratuite
          </NuxtLink>
          <NuxtLink to="/contact" class="w-full sm:w-auto text-center bg-transparent text-primary-fixed border border-outline-variant/40 px-8 py-3.5 rounded font-label-caps text-xs font-bold hover:bg-white/10 transition-colors">
            Nous contacter directement
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Page Secteurs */
</style>


