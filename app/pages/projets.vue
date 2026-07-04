<script setup>
import { ref, computed } from 'vue'

const activeCategory = ref('Tous')
const categories = ['Tous', 'BTP & Infrastructures', 'Mines & Carrières', 'Aménagement Urbain', 'Géomatique']

const projects = [
  {
    id: 1,
    category: 'BTP & Infrastructures',
    categoryIcon: 'architecture',
    title: 'Viaduc de Douala',
    location: 'Cameroun',
    desc: 'Levé photogrammétrique, implantation des piles et contrôle de conformité géométrique en phase de construction.',
    img: '/images/viaduct.png',
    colSpan: 'md:col-span-8',
    type: 'standard',
    stats: [
      { icon: 'straighten', label: 'Précision: < 5mm' },
      { icon: 'schedule', label: '2023' }
    ]
  },
  {
    id: 2,
    category: 'Mines & Carrières',
    categoryIcon: 'landscape',
    title: 'Mine de Fer de Kribi',
    location: '',
    desc: 'Calcul de cubatures, modélisation 3D du terrain et suivi topographique des fronts de taille.',
    img: '/images/iron.png',
    colSpan: 'md:col-span-4',
    type: 'standard',
    linkText: 'Voir les détails techniques'
  },
  {
    id: 3,
    category: 'Aménagement Urbain',
    categoryIcon: 'location_city',
    title: 'Plan Directeur de Yaoundé',
    location: '',
    desc: 'Acquisition LIDAR aéroporté et création d\'un MNT haute résolution pour la planification urbaine.',
    img: '/images/urban.png',
    colSpan: 'md:col-span-6',
    type: 'standard',
    linkText: 'Voir les détails techniques'
  },
  {
    id: 4,
    category: 'Géomatique',
    categoryIcon: 'map',
    title: 'SIG National - Gabon',
    location: '',
    desc: 'Développement d\'une plateforme WebSIG pour la gestion centralisée du cadastre foncier et des ressources forestières. Intégration de données satellites multispectrales.',
    colSpan: 'md:col-span-6',
    type: 'text-only',
    tech: ['ArcGIS Enterprise', 'PostGIS', 'Lidar Mobile']
  },
  {
    id: 5,
    category: 'BTP & Infrastructures',
    categoryIcon: 'architecture',
    title: 'Aménagement Hydroélectrique de Nachtigal',
    location: 'Cameroun',
    desc: 'Monitoring topographique haute précision et contrôle de conformité des ouvrages d\'art.',
    img: '/images/dam.png',
    colSpan: 'md:col-span-6',
    type: 'standard',
    stats: [
      { icon: 'straighten', label: 'Précision: < 2mm' },
      { icon: 'schedule', label: '2024' }
    ]
  },
  {
    id: 6,
    category: 'Mines & Carrières',
    categoryIcon: 'landscape',
    title: 'Audit Géométrique - Mine d\'Or de Sadiola',
    location: 'Mali',
    desc: 'Relevé laser scanning complet des galeries et calcul de stabilité des parois.',
    img: '/images/gold.png',
    colSpan: 'md:col-span-6',
    type: 'standard',
    stats: [
      { icon: 'precision_manufacturing', label: 'LiDAR Terrestre' },
      { icon: 'schedule', label: '2023' }
    ]
  },
  {
    id: 7,
    category: 'Géomatique',
    categoryIcon: 'map',
    title: 'Cartographie Urbaine d\'Abidjan',
    location: 'Côte d\'Ivoire',
    desc: 'Création d\'une base de données géospatiale pour le plan d\'urbanisme directeur. Intégration de données haute résolution pour la planification urbaine.',
    colSpan: 'md:col-span-12',
    type: 'row',
    tech: ['Orthophotographie'],
    year: '2023'
  }
]

const filteredProjects = computed(() => {
  if (activeCategory.value === 'Tous') return projects
  return projects.filter(p => p.category === activeCategory.value)
})
</script>

<template>
  <div class="bg-background text-on-background antialiased flex flex-col">
    <main class="flex-grow">
        <!-- Hero Section -->
        <section class="relative pt-32 pb-24 px-margin-desktop overflow-hidden border-b border-surface-variant bg-surface-container-lowest">
            <div class="absolute inset-0 grid-bg opacity-30"></div>
            <div class="absolute inset-0 topo-bg opacity-50"></div>
            <div class="max-w-container-max mx-auto relative z-10 grid grid-cols-1 md:grid-cols-12 gap-gutter">
                <div class="col-span-1 md:col-span-8 flex flex-col justify-center">
                    <div class="inline-flex items-center gap-2 mb-6 bg-surface-container-low border border-outline-variant rounded-full px-3 py-1 w-fit">
                        <span class="material-symbols-outlined text-secondary text-sm">precision_manufacturing</span>
                        <span class="font-label-caps text-label-caps text-on-surface uppercase">PORTFOLIO D'INGÉNIERIE</span>
                    </div>
                    <h1 class="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-6">
                        Nos Réalisations
                    </h1>
                    <p class="font-body-lg text-body-lg text-on-surface-variant max-w-2xl border-l-2 border-secondary pl-4">
                        Excellence en ingénierie et précision géospatiale à travers l'Afrique. 
                        Des infrastructures BTP aux opérations minières complexes, nous fournissons des données calibrées pour des décisions stratégiques.
                    </p>
                </div>
                <div class="col-span-1 md:col-span-4 flex items-center justify-end">
                    <div class="bg-surface-container-lowest border border-outline-variant p-6 rounded-lg shadow-sm w-full">
                        <div class="flex justify-between items-center mb-4 pb-2 border-b border-surface-variant">
                            <span class="font-label-caps text-label-caps text-on-surface-variant uppercase">Métrique Globale</span>
                            <span class="material-symbols-outlined text-outline">analytics</span>
                        </div>
                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <div class="font-mono-data text-mono-data text-secondary">250+</div>
                                <div class="font-body-sm text-body-sm text-on-surface-variant">Projets Livrés</div>
                            </div>
                            <div>
                                <div class="font-mono-data text-mono-data text-secondary">15</div>
                                <div class="font-body-sm text-body-sm text-on-surface-variant">Pays Couverts</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Project Filtering & Grid -->
        <section class="py-24 px-margin-desktop bg-background">
            <div class="max-w-container-max mx-auto">
                <!-- Filters -->
                <div class="flex flex-wrap gap-4 mb-12 border-b border-outline-variant pb-4">
                    <button 
                        v-for="cat in categories" 
                        :key="cat"
                        @click="activeCategory = cat"
                        :class="activeCategory === cat 
                            ? 'font-body-sm text-body-sm px-4 py-2 rounded bg-secondary text-on-secondary transition-colors cursor-pointer shadow-sm'
                            : 'font-body-sm text-body-sm px-4 py-2 rounded border border-outline-variant text-on-surface-variant hover:border-secondary hover:text-secondary transition-colors cursor-pointer'"
                    >
                        {{ cat }}
                    </button>
                </div>

                <!-- Bento Grid with Shuffle Transition -->
                <TransitionGroup name="shuffle" tag="div" class="grid grid-cols-1 md:grid-cols-12 gap-gutter relative">
                      <template v-for="project in filteredProjects" :key="project.id">
                          
                          <!-- Standard Card -->
                          <div v-if="project.type === 'standard'" :class="['col-span-1 w-full', project.colSpan, 'bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden group hover:border-secondary transition-colors cursor-pointer flex flex-col', project.id === 1 ? 'border-t-2 border-t-secondary' : '']">
                              <div :class="['overflow-hidden relative', project.colSpan === 'md:col-span-8' ? 'h-64' : 'h-48']">
                                  <img :alt="project.title" class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" :src="project.img"/>
                                  <div :class="['absolute top-4 left-4 text-on-secondary px-3 py-1 rounded-sm font-label-caps text-label-caps uppercase flex items-center gap-1', project.id === 1 || project.id === 5 ? 'bg-secondary bg-opacity-90' : 'bg-surface bg-opacity-90 text-on-surface border border-outline-variant']">
                                      <span class="material-symbols-outlined text-[14px]">{{ project.categoryIcon }}</span>
                                      {{ project.category }}
                                  </div>
                              </div>
                              <div class="p-6 flex flex-col flex-grow">
                                  <div class="flex justify-between items-start mb-2">
                                      <h3 :class="['text-primary', project.colSpan === 'md:col-span-8' ? 'font-headline-md text-headline-md' : 'font-headline-sm text-headline-sm', !project.location ? 'mb-2' : '']">{{ project.title }}</h3>
                                      <span v-if="project.location" class="bg-surface-container border border-outline-variant text-on-surface-variant px-2 py-1 rounded-sm font-mono-data text-mono-data text-xs">{{ project.location }}</span>
                                  </div>
                                  <p :class="['text-on-surface-variant mb-4 flex-grow', project.colSpan === 'md:col-span-8' ? 'font-body-md text-body-md' : 'font-body-sm text-body-sm']">{{ project.desc }}</p>
                                  
                                  <div v-if="project.stats" class="flex gap-4 border-t border-surface-variant pt-4 mt-auto">
                                      <div v-for="(stat, idx) in project.stats" :key="idx" class="flex items-center gap-1 text-outline">
                                          <span class="material-symbols-outlined text-sm">{{ stat.icon }}</span>
                                          <span class="font-mono-data text-mono-data text-xs">{{ stat.label }}</span>
                                      </div>
                                  </div>
                                  <div v-if="project.linkText" class="border-t border-surface-variant pt-4 mt-auto">
                                      <a class="font-label-caps text-label-caps text-secondary uppercase flex items-center gap-1 hover:text-on-secondary-container transition-colors" href="#">
                                          {{ project.linkText }} <span class="material-symbols-outlined text-sm">arrow_forward</span>
                                      </a>
                                  </div>
                              </div>
                          </div>

                          <!-- Text Only Card -->
                          <div v-else-if="project.type === 'text-only'" :class="['col-span-1 w-full', project.colSpan, 'bg-surface border border-outline-variant rounded-lg p-6 group hover:border-secondary transition-colors cursor-pointer flex flex-col']">
                              <div class="mb-4 inline-block bg-surface-container-low border border-outline-variant px-3 py-1 rounded-sm font-label-caps text-label-caps text-on-surface-variant uppercase flex items-center gap-1 w-fit">
                                  <span class="material-symbols-outlined text-[14px]">{{ project.categoryIcon }}</span>
                                  {{ project.category }}
                              </div>
                              <h3 class="font-headline-sm text-headline-sm text-primary mb-2">{{ project.title }}</h3>
                              <p class="font-body-sm text-body-sm text-on-surface-variant mb-6 flex-grow">{{ project.desc }}</p>
                              <div class="bg-surface-container-highest p-4 rounded border border-outline-variant">
                                  <div class="font-label-caps text-label-caps text-on-surface-variant uppercase mb-2">Technologies Déployées</div>
                                  <div class="flex flex-wrap gap-2">
                                      <span v-for="t in project.tech" :key="t" class="font-mono-data text-mono-data text-xs bg-surface border border-outline-variant px-2 py-1 rounded-sm">{{ t }}</span>
                                  </div>
                              </div>
                          </div>

                          <!-- Row Card -->
                          <div v-else-if="project.type === 'row'" :class="['col-span-1 w-full', project.colSpan, 'bg-surface border border-outline-variant rounded-lg p-6 group hover:border-secondary transition-colors cursor-pointer flex flex-col md:flex-row gap-6']">
                              <div class="md:w-1/3">
                                  <div class="mb-4 inline-block bg-surface-container-low border border-outline-variant px-3 py-1 rounded-sm font-label-caps text-label-caps text-on-surface-variant uppercase flex items-center gap-1 w-fit">
                                      <span class="material-symbols-outlined text-[14px]">{{ project.categoryIcon }}</span>
                                      {{ project.category }}
                                  </div>
                                  <h3 class="font-headline-sm text-headline-sm text-primary mb-2">{{ project.title }}</h3>
                                  <span v-if="project.location" class="bg-surface-container border border-outline-variant text-on-surface-variant px-2 py-1 rounded-sm font-mono-data text-mono-data text-xs">{{ project.location }}</span>
                              </div>
                              <div class="md:w-2/3 flex flex-col">
                                  <p class="font-body-sm text-body-sm text-on-surface-variant mb-6 flex-grow">{{ project.desc }}</p>
                                  <div class="bg-surface-container-highest p-4 rounded border border-outline-variant mt-auto">
                                      <div class="flex justify-between items-center">
                                          <div>
                                              <div class="font-label-caps text-label-caps text-on-surface-variant uppercase mb-2">Technologie</div>
                                              <span v-for="t in project.tech" :key="t" class="font-mono-data text-mono-data text-xs bg-surface border border-outline-variant px-2 py-1 rounded-sm mr-2">{{ t }}</span>
                                          </div>
                                          <div class="text-right">
                                              <div class="font-label-caps text-label-caps text-on-surface-variant uppercase mb-2">Année</div>
                                              <span class="font-mono-data text-mono-data text-xs bg-surface border border-outline-variant px-2 py-1 rounded-sm">{{ project.year }}</span>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                          </div>

                      </template>
                      
                      <!-- Empty state if no projects in category -->
                      <div v-if="filteredProjects.length === 0" key="empty" class="col-span-1 md:col-span-12 py-12 text-center text-on-surface-variant font-body-md border border-dashed border-outline-variant rounded-lg">
                        Aucun projet trouvé pour cette catégorie pour le moment.
                      </div>
                </TransitionGroup>
            </div>
        </section>

        <!-- CTA Section -->
        <section class="py-24 px-margin-desktop bg-primary-container text-on-primary-container">
            <div class="max-w-container-max mx-auto text-center">
                <h2 class="font-headline-md text-headline-md text-on-primary mb-6">Prêt à lancer votre projet ?</h2>
                <p class="font-body-lg text-body-lg text-primary-fixed-dim max-w-2xl mx-auto mb-10">
                    Nos équipes d'ingénieurs et de géomètres experts sont à votre disposition pour évaluer vos besoins techniques et proposer des solutions sur mesure.
                </p>
                <div class="flex flex-col sm:flex-row justify-center items-center gap-4">
                    <NuxtLink to="/estimation" class="inline-block text-center w-full sm:w-auto bg-secondary text-on-secondary font-body-md text-body-md px-8 py-3 rounded hover:bg-secondary-fixed transition-colors font-semibold">
                        Estimer mon projet
                    </NuxtLink>
                    <button class="w-full sm:w-auto border-2 border-primary-fixed text-primary-fixed font-body-md text-body-md px-8 py-3 rounded hover:bg-primary-fixed hover:text-primary transition-colors font-semibold">
                        Nous contacter
                    </button>
                </div>
            </div>
        </section>
    </main>
  </div>
</template>

<style scoped>
.topo-bg {
    background-image: url("data:image/svg+xml,%3Csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0,50 Q25,25 50,50 T100,50 T150,50 T200,50 T250,50 T300,50' fill='none' stroke='%23e2e8f0' stroke-width='1' opacity='0.5'/%3E%3Cpath d='M0,75 Q25,50 50,75 T100,75 T150,75 T200,75 T250,75 T300,75' fill='none' stroke='%23e2e8f0' stroke-width='1' opacity='0.3'/%3E%3C/svg%3E");
    background-size: 300px 100px;
}
.grid-bg {
    background-image: linear-gradient(to right, #e2e8f0 1px, transparent 1px), linear-gradient(to bottom, #e2e8f0 1px, transparent 1px);
    background-size: 24px 24px;
}

/* Transitions de Réorganisation (Shuffle) */
.shuffle-move,
.shuffle-enter-active {
  transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1); /* Effet "bounce" léger et fluide */
}
.shuffle-enter-from {
  opacity: 0;
  transform: scale(0.8) translateY(20px);
}
.shuffle-leave-active {
  /* Le secret pour les CSS Grid: on retire l'élément instantanément du flux 
     visuel pour que les autres prennent sa place sans attendre */
  position: absolute;
  opacity: 0;
  pointer-events: none;
  transition: none; 
}
</style>
