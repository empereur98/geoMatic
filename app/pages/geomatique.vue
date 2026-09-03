<script setup>
import { ref } from 'vue'

useHead({
  title: 'Géomatique & Drones au Cameroun : Cartographie Aérienne, Photogrammétrie & SIG'
})

useSeoMeta({
  title: 'Géomatique & Drones au Cameroun : Cartographie Aérienne, Photogrammétrie & SIG | Geomatic Surveys',
  description: 'Expertise de pointe en Géomatique à Douala (Bonamoussadi). Survol par drone RTK, photogrammétrie 3D, calculs de cubatures, orthophotos et mise en place de bases de données SIG au Cameroun.',
  ogTitle: 'Vos terrains et projets vus d\'en haut : Géomatique & Drones au Cameroun | Geomatic Surveys',
  ogDescription: 'De la donnée brute à la décision stratégique. Cartographie par drone, MNT 3D et SIG pour vos projets d\'aménagement.',
  ogImage: 'https://geomaticsurveys.com/images/drone_survey_cameroun.jpg'
})

// Formulaire "Demander un devis drone / SIG"
const isModalOpen = ref(false)
const droneForm = ref({
  name: '',
  phone: '',
  service: '',
  area: ''
})

const isSubmitting = ref(false)
const submitStatus = ref(null)

const submitDroneForm = async () => {
  if (!droneForm.value.phone) return
  isSubmitting.value = true
  submitStatus.value = null
  try {
    await $fetch('/api/contact', {
      method: 'POST',
      body: {
        type: 'drone_sig_quote',
        name: droneForm.value.name,
        phone: droneForm.value.phone,
        service: droneForm.value.service,
        area: droneForm.value.area,
        subject: `Demande de devis Drone/SIG : ${droneForm.value.service || 'Mission de cartographie'}`
      }
    })
    submitStatus.value = 'success'
    droneForm.value = { name: '', phone: '', service: '', area: '' }
  } catch (error) {
    submitStatus.value = 'fallback'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div class="flex flex-col w-full bg-background relative overflow-hidden font-body-md text-on-background antialiased">
    
    <!-- Hero Section -->
    <section class="relative w-full bg-surface-container-lowest flex items-center pt-12 pb-14 md:pt-20 md:pb-24 overflow-hidden border-b border-outline-variant/20">
      <div class="max-w-container-max mx-auto px-4 md:px-margin-desktop w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
        
        <!-- Left Hero Content (7 cols) -->
        <div class="lg:col-span-7 flex flex-col gap-5">
          <div class="flex items-center gap-2">
            <div class="h-[2px] w-8 bg-secondary"></div>
            <span class="font-label-caps text-xs text-secondary uppercase tracking-[0.2em] font-bold">Pôle Expertise</span>
          </div>

          <h1 class="text-3xl sm:text-4xl lg:text-[48px] lg:leading-[56px] text-on-surface font-bold tracking-tight leading-tight">
            Vos terrains et projets vus d'en haut, cartographiés avec <span class="text-secondary">précision.</span>
          </h1>

          <p class="font-body-lg text-base md:text-lg text-on-surface-variant max-w-xl leading-relaxed mt-1">
            De la donnée brute à la décision stratégique. SIG, cartographie par drone et analyse spatiale de pointe pour vos projets d'infrastructure et d'aménagement sur tout le territoire camerounais.
          </p>

          <div class="flex flex-col sm:flex-row items-start sm:items-center gap-3 mt-2">
            <a 
              href="https://wa.me/237698827952?text=Bonjour%20Global%20Service%20Corp%2C%20je%20souhaite%20consulter%20un%20expert%20SIG%20et%20drone%20pour%20mon%20projet." 
              target="_blank"
              class="inline-flex items-center justify-center gap-2 bg-[#F97316] text-white px-6 py-4 rounded font-label-caps text-xs font-bold hover:bg-[#EA580C] transition-colors shadow-lg hover:shadow-xl hover:-translate-y-0.5 duration-300 w-full sm:w-auto text-center"
            >
              <span class="material-symbols-outlined text-[20px]">chat</span>
              <span>CONSULTER UN EXPERT SIG SUR WHATSAPP</span>
            </a>

            <button 
              @click="isModalOpen = true"
              class="inline-flex items-center justify-center gap-2 border border-outline-variant/50 hover:bg-surface-container px-6 py-4 rounded font-label-caps text-xs font-bold text-on-surface transition-colors w-full sm:w-auto cursor-pointer"
            >
              <span class="material-symbols-outlined text-[18px]">calculate</span>
              <span>DEMANDER UN DEVIS DRONE</span>
            </button>
          </div>

          <div class="flex flex-wrap items-center gap-3 pt-2">
            <div class="flex items-center gap-2 px-3 py-1.5 bg-surface-container rounded-full border border-outline-variant/30 text-xs font-medium">
              <span class="w-2 h-2 rounded-full bg-green-500"></span>
              <span>Autorisations de vol conformes CCAA</span>
            </div>
            <div class="flex items-center gap-2 px-3 py-1.5 bg-surface-container rounded-full border border-outline-variant/30 text-xs font-medium">
              <span class="material-symbols-outlined text-secondary text-sm">satellite_alt</span>
              <span>Précision RTK/PPK Centimétrique</span>
            </div>
          </div>
        </div>

        <!-- Right Hero Visual with RTK Badge (5 cols) -->
        <div class="lg:col-span-5 relative h-[340px] sm:h-[400px] lg:h-[480px] w-full rounded-2xl overflow-hidden border border-outline-variant/30 shadow-2xl">
          <img 
            src="/images/drone_survey_cameroun.jpg" 
            alt="Opérations de cartographie par drone et photogrammétrie au Cameroun" 
            class="absolute inset-0 w-full h-full object-cover"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent"></div>
          
          <div class="absolute bottom-6 left-6 right-6">
            <div class="flex items-center gap-3">
              <div class="w-3 h-3 rounded-full bg-secondary-fixed animate-pulse"></div>
              <span class="font-mono-data text-secondary-fixed uppercase tracking-wider text-xs md:text-sm bg-primary-container/85 px-3 py-1.5 rounded-lg backdrop-blur-sm border border-secondary-fixed/30 font-bold">
                PRÉCISION RÉSEAU : RTK / PPK Centimétrique
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- Section 2: Vulgarisation ("C'est quoi la géomatique, concrètement ?") -->
    <section class="w-full bg-surface py-14 md:py-20 relative z-20 border-b border-outline-variant/20">
      <div class="max-w-container-max mx-auto px-4 md:px-margin-desktop">
        
        <div class="mb-12 flex flex-col items-center text-center">
          <h2 class="text-2xl sm:text-3xl lg:text-[32px] lg:leading-[40px] text-on-surface font-bold">
            C'est quoi la géomatique, concrètement ?
          </h2>
          <div class="w-16 h-1 bg-secondary mt-2"></div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <!-- Card 1 -->
          <div class="bg-surface-container-lowest p-6 md:p-8 rounded-2xl shadow-sm border border-outline-variant/30 flex flex-col items-center text-center gap-4 hover:shadow-md transition-shadow">
            <div class="w-16 h-16 bg-secondary/10 text-secondary rounded-full flex items-center justify-center mb-1">
              <span class="material-symbols-outlined text-3xl">flight</span>
            </div>
            <h3 class="text-xl font-bold text-on-surface">Levé au drone</h3>
            <p class="text-xs md:text-sm text-on-surface-variant leading-relaxed">
              Photographier le terrain depuis le ciel pour obtenir un plan orthophotographique ultra-précis et géo-référencé de votre parcelle.
            </p>
          </div>

          <!-- Card 2 -->
          <div class="bg-surface-container-lowest p-6 md:p-8 rounded-2xl shadow-sm border border-outline-variant/30 flex flex-col items-center text-center gap-4 hover:shadow-md transition-shadow">
            <div class="w-16 h-16 bg-secondary/10 text-secondary rounded-full flex items-center justify-center mb-1">
              <span class="material-symbols-outlined text-3xl">view_in_ar</span>
            </div>
            <h3 class="text-xl font-bold text-on-surface">Photogrammétrie 3D</h3>
            <p class="text-xs md:text-sm text-on-surface-variant leading-relaxed">
              Transformer des centaines de photos aériennes en un nuage de points et un modèle 3D exploitable pour vos calculs de cubatures.
            </p>
          </div>

          <!-- Card 3 -->
          <div class="bg-surface-container-lowest p-6 md:p-8 rounded-2xl shadow-sm border border-outline-variant/30 flex flex-col items-center text-center gap-4 hover:shadow-md transition-shadow">
            <div class="w-16 h-16 bg-secondary/10 text-secondary rounded-full flex items-center justify-center mb-1">
              <span class="material-symbols-outlined text-3xl">map</span>
            </div>
            <h3 class="text-xl font-bold text-on-surface">Systèmes SIG</h3>
            <p class="text-xs md:text-sm text-on-surface-variant leading-relaxed">
              Créer une base de données et carte interactive centralisant toutes les informations d'une zone pour optimiser vos décisions.
            </p>
          </div>

        </div>
      </div>
    </section>

    <!-- Section 3: Détail des 4 Sous-Services ("Nos Services") -->
    <section class="w-full bg-surface-container-lowest py-14 md:py-20 relative z-20 border-b border-outline-variant/20">
      <div class="max-w-container-max mx-auto px-4 md:px-margin-desktop">
        
        <div class="mb-14 flex flex-col items-center text-center">
          <span class="font-label-caps text-xs text-secondary uppercase tracking-wider font-bold">NOS SERVICES</span>
          <h2 class="text-2xl sm:text-3xl lg:text-[32px] lg:leading-[40px] text-on-surface font-bold mt-1">
            L'expertise au service de vos projets
          </h2>
          <div class="w-16 h-1 bg-secondary mt-2"></div>
        </div>

        <div class="flex flex-col gap-12 md:gap-16 max-w-[1000px] mx-auto">
          
          <!-- Service 1: Levé au drone -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-surface-container-low p-6 md:p-8 rounded-2xl border border-outline-variant/30">
            <div class="flex flex-col gap-3">
              <div class="w-10 h-10 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center font-bold">01</div>
              <h3 class="text-2xl font-bold text-on-surface">Levé au drone</h3>
              <div class="space-y-2 text-xs md:text-sm text-on-surface-variant leading-relaxed">
                <p><strong>Processus :</strong> Analyse préalable de la zone, plan de vol automatisé par drone RTK, puis traitement numérique.</p>
                <p><strong>Cas d'usage :</strong> Suivi de chantiers linéaires, carrières, inventaire agricole et domaines inaccessibles.</p>
                <p class="text-secondary font-semibold"><strong>Livrable :</strong> Orthophotographie haute résolution géoréférencée (TIF / DWG).</p>
              </div>
            </div>
            <div class="h-48 md:h-60 rounded-xl overflow-hidden shadow border border-outline-variant/20 relative">
              <img src="/images/drone_survey_cameroun.jpg" alt="Drone de topographie" class="w-full h-full object-cover" />
            </div>
          </div>

          <!-- Service 2: Photogrammétrie -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-surface-container-low p-6 md:p-8 rounded-2xl border border-outline-variant/30">
            <div class="order-2 md:order-1 h-48 md:h-60 rounded-xl overflow-hidden shadow border border-outline-variant/20 relative">
              <img src="/images/hero_excavator.jpg" alt="Calcul de cubature terrassement" class="w-full h-full object-cover" />
            </div>
            <div class="order-1 md:order-2 flex flex-col gap-3">
              <div class="w-10 h-10 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center font-bold">02</div>
              <h3 class="text-2xl font-bold text-on-surface">Photogrammétrie 3D</h3>
              <div class="space-y-2 text-xs md:text-sm text-on-surface-variant leading-relaxed">
                <p><strong>Processus :</strong> Reconstruction 3D par corrélation dense à partir de clichés stéréoscopiques aériens.</p>
                <p><strong>Usage :</strong> Calculs précis de cubature déblais/remblais, profils en long/travers et MNT (Modèle Numérique de Terrain).</p>
                <p class="text-secondary font-semibold"><strong>Livrable :</strong> Nuage de points LAS, maillage 3D OBJ et courbes de niveau.</p>
              </div>
            </div>
          </div>

          <!-- Service 3: Cartographie numérique -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-surface-container-low p-6 md:p-8 rounded-2xl border border-outline-variant/30">
            <div class="flex flex-col gap-3">
              <div class="w-10 h-10 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center font-bold">03</div>
              <h3 class="text-2xl font-bold text-on-surface">Cartographie numérique</h3>
              <div class="space-y-2 text-xs md:text-sm text-on-surface-variant leading-relaxed">
                <p><strong>Processus :</strong> Numérisation vectorielle et intégration des données cadastrales et géographiques.</p>
                <p><strong>Cas concrets :</strong> Modélisation pour projets de lotissement, plans directeurs d'urbanisme et zonages agricoles.</p>
                <p class="text-secondary font-semibold"><strong>Livrable :</strong> Plans cadastraux vectorisés compatibles AutoCAD et ArcGIS.</p>
              </div>
            </div>
            <div class="h-48 md:h-60 rounded-xl overflow-hidden shadow border border-outline-variant/20 relative">
              <img src="/images/engineer_blueprints_cameroun.jpg" alt="Cartographie et plans vectoriels" class="w-full h-full object-cover" />
            </div>
          </div>

          <!-- Service 4: Mise en place des SIG -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-surface-container-low p-6 md:p-8 rounded-2xl border border-outline-variant/30">
            <div class="order-2 md:order-1 h-48 md:h-60 rounded-xl overflow-hidden shadow border border-outline-variant/20 relative">
              <img src="/images/surveyor_cameroun.jpg" alt="Bases de données SIG" class="w-full h-full object-cover" />
            </div>
            <div class="order-1 md:order-2 flex flex-col gap-3">
              <div class="w-10 h-10 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center font-bold">04</div>
              <h3 class="text-2xl font-bold text-on-surface">Mise en place des SIG</h3>
              <div class="space-y-2 text-xs md:text-sm text-on-surface-variant leading-relaxed">
                <p><strong>Cible :</strong> Mairies, collectivités territoriales décentralisées, sociétés d'aménagement et exploitants.</p>
                <p><strong>Avantage :</strong> Système d'aide à la décision stratégique basé sur la géolocalisation de l'ensemble de vos actifs.</p>
                <p class="text-secondary font-semibold"><strong>Livrable :</strong> Base de données géospatiale (PostGIS, QGIS, WebSIG).</p>
              </div>
              <a 
                href="https://wa.me/237698827952?text=Bonjour%20Global%20Service%20Corp%2C%20je%20souhaite%20une%20pr%C3%A9sentation%20d%C3%A9di%C3%A9e%20sur%20la%20mise%20en%20place%20d%27un%20SIG."
                target="_blank"
                class="mt-3 inline-flex items-center gap-2 bg-secondary text-on-secondary px-5 py-2.5 w-fit rounded font-label-caps text-xs font-bold hover:bg-secondary/90 transition-colors shadow"
              >
                <span>DEMANDER UNE PRÉSENTATION</span>
                <span class="material-symbols-outlined text-sm">arrow_forward</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- Section 4: Pour qui ? (Public Cible) -->
    <section class="w-full bg-surface py-14 md:py-20 relative z-20 border-b border-outline-variant/20">
      <div class="max-w-container-max mx-auto px-4 md:px-margin-desktop">
        
        <div class="mb-12 flex flex-col items-center text-center">
          <h2 class="text-2xl sm:text-3xl lg:text-[32px] lg:leading-[40px] text-on-surface font-bold">
            Pour qui ?
          </h2>
          <div class="w-16 h-1 bg-secondary mt-2"></div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div class="bg-surface-container-highest p-6 md:p-8 rounded-2xl flex flex-col items-center text-center gap-3 border border-outline-variant/30">
            <span class="material-symbols-outlined text-4xl text-secondary">person</span>
            <h3 class="text-xl font-bold text-on-surface">Particuliers</h3>
            <p class="text-xs md:text-sm text-on-surface-variant leading-relaxed">
              Sécurisation foncière, survol par drone pour plans de masse, permis de construire et valorisation de parcelles.
            </p>
          </div>

          <div class="bg-surface-container-highest p-6 md:p-8 rounded-2xl flex flex-col items-center text-center gap-3 border border-outline-variant/30">
            <span class="material-symbols-outlined text-4xl text-secondary">agriculture</span>
            <h3 class="text-xl font-bold text-on-surface">Agriculteurs / Exploitants</h3>
            <p class="text-xs md:text-sm text-on-surface-variant leading-relaxed">
              Analyse multispectrale de plantations (palmiers, cacao, hévéa), estimation de surfaces réelles et optimisation des rendements.
            </p>
          </div>

          <div class="bg-surface-container-highest p-6 md:p-8 rounded-2xl flex flex-col items-center text-center gap-3 border border-outline-variant/30">
            <span class="material-symbols-outlined text-4xl text-secondary">location_city</span>
            <h3 class="text-xl font-bold text-on-surface">Collectivités / Entreprises</h3>
            <p class="text-xs md:text-sm text-on-surface-variant leading-relaxed">
              Aménagement du territoire, suivi des chantiers routiers, inspection d'ouvrages d'art et mise en place de bases SIG urbaines.
            </p>
          </div>

        </div>
      </div>
    </section>

    <!-- Section 5: Nos Réalisations -->
    <section class="w-full bg-surface-container-lowest py-14 md:py-20 relative z-20 border-b border-outline-variant/20">
      <div class="max-w-container-max mx-auto px-4 md:px-margin-desktop">
        
        <div class="mb-12 flex flex-col items-center text-center">
          <h2 class="text-2xl sm:text-3xl lg:text-[32px] lg:leading-[40px] text-on-surface font-bold">
            Nos Réalisations
          </h2>
          <div class="w-16 h-1 bg-secondary mt-2"></div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-container-max mx-auto">
          
          <!-- Case 1: Douala Photogrammétrie Urbaine -->
          <div class="rounded-2xl overflow-hidden border border-outline-variant/30 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-surface flex flex-col group">
            <div class="h-48 overflow-hidden relative">
              <img 
                src="/images/drone_photogrammetrie_urbaine_douala.jpg" 
                alt="Modélisation 3D Urbaine par Drone à Douala Akwa" 
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div class="absolute top-2.5 left-2.5 bg-[#121c2a]/90 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow">
                Douala (Akwa)
              </div>
            </div>
            <div class="p-4 bg-surface-container-lowest flex-grow flex flex-col justify-between">
              <div>
                <h3 class="font-bold text-sm text-on-surface">Photogrammétrie 3D Urbaine</h3>
                <p class="text-xs text-on-surface-variant mt-1 leading-relaxed">Jumeau numérique 3D et inventaire du bâti métropolitain en milieu urbain dense.</p>
              </div>
              <div class="mt-3 pt-2 border-t border-outline-variant/20 flex items-center justify-between">
                <span class="text-[11px] font-mono-data text-secondary font-bold">GSD 1.2 cm/px</span>
                <NuxtLink to="/projets" class="text-xs font-bold text-secondary hover:underline">Détails &rarr;</NuxtLink>
              </div>
            </div>
          </div>

          <!-- Case 2: Douala Cadastre et Foncier -->
          <div class="rounded-2xl overflow-hidden border border-outline-variant/30 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-surface flex flex-col group">
            <div class="h-48 overflow-hidden relative">
              <img 
                src="/images/survol_drone_cadastre_urbain.jpg" 
                alt="Audit Foncier Aérien par Drone à Douala" 
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div class="absolute top-2.5 left-2.5 bg-[#121c2a]/90 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow">
                Douala (Littoral)
              </div>
            </div>
            <div class="p-4 bg-surface-container-lowest flex-grow flex flex-col justify-between">
              <div>
                <h3 class="font-bold text-sm text-on-surface">Audit Foncier & Cadastre Drone</h3>
                <p class="text-xs text-on-surface-variant mt-1 leading-relaxed">Détection des limites d'occupation réelles, détection d'empiètements et SIG foncier.</p>
              </div>
              <div class="mt-3 pt-2 border-t border-outline-variant/20 flex items-center justify-between">
                <span class="text-[11px] font-mono-data text-secondary font-bold">85 Ha Numérisés</span>
                <NuxtLink to="/projets" class="text-xs font-bold text-secondary hover:underline">Détails &rarr;</NuxtLink>
              </div>
            </div>
          </div>

          <!-- Case 3: Kribi Littoral Drone -->
          <div class="rounded-2xl overflow-hidden border border-outline-variant/30 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-surface flex flex-col group">
            <div class="h-48 overflow-hidden relative">
              <img 
                src="/images/drone_survey_cameroun.jpg" 
                alt="Cartographie Littorale et MNT 3D par drone à Kribi" 
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div class="absolute top-2.5 left-2.5 bg-[#121c2a]/90 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow">
                Kribi (Sud)
              </div>
            </div>
            <div class="p-4 bg-surface-container-lowest flex-grow flex flex-col justify-between">
              <div>
                <h3 class="font-bold text-sm text-on-surface">Cartographie 4K & Littoral</h3>
                <p class="text-xs text-on-surface-variant mt-1 leading-relaxed">Survol haute résolution pour la planification et l'extension portuaire.</p>
              </div>
              <div class="mt-3 pt-2 border-t border-outline-variant/20 flex items-center justify-between">
                <span class="text-[11px] font-mono-data text-secondary font-bold">MNT 3D • 120 Ha</span>
                <NuxtLink to="/projets" class="text-xs font-bold text-secondary hover:underline">Détails &rarr;</NuxtLink>
              </div>
            </div>
          </div>

          <!-- Case 4: Cubatures & Carrières -->
          <div class="rounded-2xl overflow-hidden border border-outline-variant/30 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-surface flex flex-col group">
            <div class="h-48 overflow-hidden relative">
              <img 
                src="/images/terrain_borne_cadastre.jpg" 
                alt="Audit Topographique et Cubatures de Carrière" 
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div class="absolute top-2.5 left-2.5 bg-[#121c2a]/90 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow">
                Carrières BTP
              </div>
            </div>
            <div class="p-4 bg-surface-container-lowest flex-grow flex flex-col justify-between">
              <div>
                <h3 class="font-bold text-sm text-on-surface">Calcul de Cubatures de Carrière</h3>
                <p class="text-xs text-on-surface-variant mt-1 leading-relaxed">Scan 3D régulier de front de taille et volumétrie certifiée des déblais.</p>
              </div>
              <div class="mt-3 pt-2 border-t border-outline-variant/20 flex items-center justify-between">
                <span class="text-[11px] font-mono-data text-secondary font-bold">320 000 m³</span>
                <NuxtLink to="/projets" class="text-xs font-bold text-secondary hover:underline">Détails &rarr;</NuxtLink>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- Section 6: FAQ Interactive -->
    <section class="w-full bg-surface py-14 md:py-20 relative z-20">
      <div class="max-w-container-max mx-auto px-4 md:px-margin-desktop">
        
        <div class="mb-12 flex flex-col items-center text-center">
          <h2 class="text-2xl sm:text-3xl lg:text-[32px] lg:leading-[40px] text-on-surface font-bold">
            FAQ Interactive
          </h2>
          <div class="w-16 h-1 bg-secondary mt-2"></div>
        </div>

        <div class="max-w-3xl mx-auto flex flex-col gap-4">
          
          <details class="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/30 cursor-pointer group shadow-sm">
            <summary class="text-base font-bold text-on-surface list-none flex justify-between items-center">
              <span>Avez-vous les autorisations pour le survol des zones par drone au Cameroun ?</span>
              <span class="material-symbols-outlined text-secondary transition-transform group-open:rotate-180">expand_more</span>
            </summary>
            <p class="mt-4 text-xs md:text-sm text-on-surface-variant leading-relaxed pt-3 border-t border-outline-variant/20">
              Oui, nous opérons dans le strict respect de la réglementation en vigueur. Nos télépilotes sont certifiés et toutes nos missions de survol font l'objet de déclarations préalables auprès de la CCAA (Autorité Aéronautique du Cameroun) et des autorités administratives compétentes.
            </p>
          </details>

          <details class="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/30 cursor-pointer group shadow-sm">
            <summary class="text-base font-bold text-on-surface list-none flex justify-between items-center">
              <span>Quelle est l'utilité concrète d'un SIG pour mon projet ?</span>
              <span class="material-symbols-outlined text-secondary transition-transform group-open:rotate-180">expand_more</span>
            </summary>
            <p class="mt-4 text-xs md:text-sm text-on-surface-variant leading-relaxed pt-3 border-t border-outline-variant/20">
              Un SIG (Système d'Information Géographique) vous permet de visualiser, croiser et analyser toutes vos données sur une carte interactive. Concrètement, il vous aide à identifier les zones à risques (inondables), optimiser vos tracés de voiries, gérer votre patrimoine foncier et planifier vos aménagements de manière éclairée.
            </p>
          </details>

          <details class="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/30 cursor-pointer group shadow-sm">
            <summary class="text-base font-bold text-on-surface list-none flex justify-between items-center">
              <span>Quelle précision peut-on obtenir avec la photogrammétrie par drone ?</span>
              <span class="material-symbols-outlined text-secondary transition-transform group-open:rotate-180">expand_more</span>
            </summary>
            <p class="mt-4 text-xs md:text-sm text-on-surface-variant leading-relaxed pt-3 border-t border-outline-variant/20">
              Grâce à nos capteurs haute résolution et au calage par points d'appui au sol (GCP) relevés au GNSS RTK, nous atteignons une précision planimétrique et altimétrique centimétrique (1 à 3 cm par pixel selon l'altitude de vol).
            </p>
          </details>

        </div>
      </div>
    </section>

    <!-- Section 7: CTA Final Section -->
    <section class="w-full bg-primary-container text-on-primary py-14 md:py-20 relative z-20 text-center overflow-hidden">
      <div class="absolute inset-0 bg-cover bg-center opacity-15 mix-blend-overlay" style="background-image: url('/images/drone_survey_cameroun.jpg')"></div>
      
      <div class="max-w-container-max mx-auto px-4 md:px-margin-desktop flex flex-col items-center gap-4 relative z-10">
        <h2 class="text-2xl sm:text-4xl lg:text-[40px] text-on-primary font-bold">
          Prêt à donner une nouvelle dimension à vos projets ?
        </h2>
        <p class="text-primary-fixed-dim max-w-xl text-xs md:text-sm leading-relaxed">
          Contactez nos ingénieurs géomaticiens pour planifier un vol drone, une analyse spatiale ou la structuration de vos données SIG au Cameroun.
        </p>
        
        <div class="flex flex-col sm:flex-row gap-4 mt-4">
          <a 
            class="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white px-8 py-4 rounded font-label-caps text-xs font-bold hover:bg-[#1ebe57] transition-colors shadow-lg hover:shadow-xl hover:-translate-y-0.5 duration-300" 
            href="https://wa.me/237698827952?text=Bonjour%20Global%20Service%20Corp%2C%20je%20souhaite%20un%20devis%20pour%20une%20mission%20de%20drone%20ou%20SIG." 
            target="_blank"
          >
            <span class="material-symbols-outlined text-[20px]">chat</span>
            <span>CONTACTER SUR WHATSAPP (+237 698 827 952)</span>
          </a>

          <button 
            @click="isModalOpen = true"
            class="inline-flex items-center justify-center gap-2 bg-surface text-primary px-8 py-4 rounded font-label-caps text-xs font-bold hover:bg-surface-container transition-colors shadow-lg hover:shadow-xl hover:-translate-y-0.5 duration-300 cursor-pointer"
          >
            <span class="material-symbols-outlined text-[20px]">edit_document</span>
            <span>REMPLIR LE FORMULAIRE DE DEVIS</span>
          </button>
        </div>
      </div>
    </section>

    <!-- Modale Formulaire Devis Drone & SIG -->
    <Transition name="modal">
      <div v-if="isModalOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" @click.self="isModalOpen = false">
        <div class="bg-surface rounded-2xl p-6 md:p-8 max-w-lg w-full shadow-2xl border border-outline-variant/30 relative">
          <button @click="isModalOpen = false" class="absolute top-4 right-4 text-on-surface-variant hover:text-primary p-1" aria-label="Fermer">
            <span class="material-symbols-outlined">close</span>
          </button>
          
          <h3 class="text-xl font-bold text-on-surface mb-2">Devis Drone & SIG</h3>
          <p class="text-xs text-on-surface-variant mb-6">Recevez une estimation chiffrée sous 24h ouvrées.</p>

          <form @submit.prevent="submitDroneForm" class="flex flex-col gap-4">
            <div>
              <label class="font-label-caps text-[11px] text-on-surface-variant block mb-1">Votre Nom Complet</label>
              <input 
                v-model="droneForm.name"
                class="w-full bg-surface-container-lowest border border-outline-variant/50 rounded-lg px-4 py-3 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-secondary" 
                placeholder="Ex: Alain Nguemo" 
                type="text"
                required
              />
            </div>

            <div>
              <label class="font-label-caps text-[11px] text-on-surface-variant block mb-1">Numéro de Téléphone (Orange ou MTN)</label>
              <input 
                v-model="droneForm.phone"
                class="w-full bg-surface-container-lowest border border-outline-variant/50 rounded-lg px-4 py-3 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-secondary font-mono-data" 
                placeholder="+237 6XX XX XX XX" 
                type="tel"
                required
              />
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="font-label-caps text-[11px] text-on-surface-variant block mb-1">Type de Prestation</label>
                <select 
                  v-model="droneForm.service"
                  class="w-full bg-surface-container-lowest border border-outline-variant/50 rounded-lg px-3 py-3 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-secondary"
                >
                  <option value="">Sélectionnez</option>
                  <option value="Levé au drone / Orthophoto">Levé au drone / Orthophoto</option>
                  <option value="Photogrammétrie 3D & Cubatures">Photogrammétrie & Cubatures</option>
                  <option value="Cartographie numérique">Cartographie numérique</option>
                  <option value="Mise en place de SIG">Mise en place de SIG</option>
                </select>
              </div>

              <div>
                <label class="font-label-caps text-[11px] text-on-surface-variant block mb-1">Superficie estimée</label>
                <input 
                  v-model="droneForm.area"
                  class="w-full bg-surface-container-lowest border border-outline-variant/50 rounded-lg px-3 py-3 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-secondary" 
                  placeholder="Ex: 5 hectares, 20 km..." 
                  type="text"
                />
              </div>
            </div>

            <button 
              type="submit" 
              :disabled="isSubmitting"
              class="w-full bg-secondary text-white py-3.5 rounded-lg font-label-caps text-xs font-bold hover:bg-secondary/90 transition-colors mt-2 flex items-center justify-center gap-2 cursor-pointer shadow-md disabled:opacity-50"
            >
              <span v-if="isSubmitting" class="material-symbols-outlined text-sm animate-spin">sync</span>
              <span>{{ isSubmitting ? 'ENVOI EN COURS...' : 'ENVOYER MA DEMANDE' }}</span>
            </button>

            <div v-if="submitStatus === 'success'" class="p-3 bg-green-50 border border-green-200 text-green-800 rounded-lg text-xs flex items-center gap-2">
              <span class="material-symbols-outlined text-green-600 text-sm">check_circle</span>
              <span>Merci ! Votre demande a bien été envoyée. Nos géomaticiens vont vous recontacter.</span>
            </div>
          </form>
        </div>
      </div>
    </Transition>

  </div>
</template>

<style scoped>
/* Page Géomatique & Drones Conforme Maquette */
</style>
