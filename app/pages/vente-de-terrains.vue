<script setup>
import { ref, computed } from 'vue'

useHead({
  title: 'Vente de Terrains Sécurisés au Cameroun : Titre Foncier, Bornage & Zéro Litige'
})

useSeoMeta({
  title: 'Vente de Terrains Sécurisés au Cameroun : Titre Foncier & Terrains Bornés | Global Service Corp',
  description: 'Achetez votre terrain sans risque au Cameroun (Douala, Yaoundé, Kribi, Obala). Terrains vérifiés par géomètres-experts, bornés et titres fonciers authentiques. Zéro double vente.',
  ogTitle: 'Terrains Vérifiés et Sécurisés au Cameroun | Global Service Corp',
  ogDescription: 'Chaque terrain est audité par nos géomètres-experts. Titres fonciers vérifiés, bornage certifié et accompagnement notarié.',
  ogImage: 'https://geomaticsurveys.com/images/terrain_kribi_ocean.jpg'
})

// Filtres de recherche réactifs
const selectedLocation = ref('Toutes')
const selectedSize = ref('Toute')
const selectedStatus = ref('Tous')
const selectedPrice = ref('Tous')
const searchQuery = ref('')
const sortBy = ref('featured')

// Quick category selector in Hero
const activeHeroTab = ref('all')
const selectHeroTab = (tab) => {
  activeHeroTab.value = tab
  if (tab === 'kribi') {
    selectedLocation.value = 'Kribi'
  } else if (tab === 'douala') {
    selectedLocation.value = 'Douala'
  } else if (tab === 'yaounde') {
    selectedLocation.value = 'Yaoundé'
  } else if (tab === 'agricole') {
    selectedLocation.value = 'Région Centre'
  } else {
    selectedLocation.value = 'Toutes'
  }
}

// Quick filter tags
const setQuickFilter = (type, val) => {
  if (type === 'location') selectedLocation.value = val
  if (type === 'price') selectedPrice.value = val
  if (type === 'status') selectedStatus.value = val
}

// Base de données des terrains authentiques avec images réelles du Cameroun
const allTerrains = ref([
  {
    id: 1,
    refCode: 'REF: KRI-LOB-412',
    title: 'Domaine Océanique Kribi',
    location: 'Kribi, Axe Lobe',
    city: 'Kribi',
    size: 500,
    sizeLabel: '500 m² (Lotissement)',
    pricePerM2: 30000,
    priceTotalFormatted: '15 000 000 FCFA',
    priceCategory: '10 - 25 Millions',
    status: 'Titre Foncier disponible',
    badge: 'Titre Foncier Disponible',
    image: '/images/terrain_kribi_ocean.jpg',
    points: ['Borné par Géomètre Assermenté', 'Vue océan & accès direct plage', 'Voie bitumée à 10 mètres'],
    description: 'Magnifique lotissement balnéaire situé sur l\'axe Kribi-Lobe. Terrain plat et viabilisé, idéal pour résidence secondaire, lodge touristique ou investissement locatif à forte rentabilité.'
  },
  {
    id: 2,
    refCode: 'REF: DLA-YAS-890',
    title: 'Zone Industrielle & Commerciale Yassa',
    location: 'Douala, Axe Lourd Yassa',
    city: 'Douala',
    size: 25000,
    sizeLabel: '2.5 Hectares (25 000 m²)',
    pricePerM2: 35000,
    priceTotalFormatted: '875 000 000 FCFA',
    priceCategory: '> 25 Millions',
    status: 'Titre Foncier disponible',
    badge: 'Titre Foncier Disponible',
    image: '/images/terrain_douala_yassa.jpg',
    points: ['Levé topographique & MNT complet', 'Mutation directe immédiate', 'Accès direct axe lourd & camions'],
    description: 'Grande parcelle industrielle et logistique située en bordure directe de la route nationale à Douala-Yassa. Sol stable et ferme, raccordement eau/électricité HT à proximité.'
  },
  {
    id: 3,
    refCode: 'REF: CEN-OBA-105',
    title: 'Terres Fertiles & Agro-Pastorales',
    location: 'Obala, Région Centre',
    city: 'Région Centre',
    size: 500000,
    sizeLabel: '50 Hectares (500 000 m²)',
    pricePerM2: 4500,
    priceTotalFormatted: '225 000 000 FCFA',
    priceCategory: '> 25 Millions',
    status: 'Titre Foncier disponible',
    badge: 'Titre Foncier Unique',
    image: '/images/terrain_obala_agricole.jpg',
    points: ['Limites naturelles et bornes cadastrées', 'Vente globale, titre unique', 'Rivière permanente sur la parcelle'],
    description: 'Vaste domaine agricole hautement fertile situé à 45 minutes de Yaoundé. Idéal pour plantations intensives (cacao, maïs, palmiers à huile) ou élevage moderne.'
  },
  {
    id: 4,
    refCode: 'REF: DLA-PK2-304',
    title: 'Lotissement Résidentiel PK21 - PK24',
    location: 'Douala, PK21',
    city: 'Douala',
    size: 600,
    sizeLabel: '600 m² (Lots individuels)',
    pricePerM2: 18000,
    priceTotalFormatted: '10 800 000 FCFA',
    priceCategory: '10 - 25 Millions',
    status: 'Titre Foncier disponible',
    badge: 'Titre Foncier Disponible',
    image: '/images/terrain_borne_cadastre.jpg',
    points: ['Zone résidentielle en plein essor', 'Bornage contradictoire validé', 'Réseau électrique & eau proches'],
    description: 'Parcelle résidentielle prête à bâtir dans une zone calme et accessible de Douala. Quartier en fort développement avec écoles et commerces à proximité.'
  },
  {
    id: 5,
    refCode: 'REF: KRI-PRT-519',
    title: 'Parcelle Bordure d\'Axe Kribi - Lolabé',
    location: 'Kribi, Zone Portuaire',
    city: 'Kribi',
    size: 1200,
    sizeLabel: '1 200 m²',
    pricePerM2: 22000,
    priceTotalFormatted: '26 400 000 FCFA',
    priceCategory: '> 25 Millions',
    status: 'Titre Foncier disponible',
    badge: 'Titre Foncier Disponible',
    image: '/images/terrain_kribi_ocean.jpg',
    points: ['Proximité Port en eau profonde', 'Idéal entrepôt / bureaux / hôtel', 'Plans visés par géomètre'],
    description: 'Emplacement stratégique de premier choix pour entreprise logistique, bureaux ou base-vie à proximité immédiate des grands projets de Kribi.'
  },
  {
    id: 6,
    refCode: 'REF: YDE-NKO-712',
    title: 'Domaine Résidentiel Nkolbisson',
    location: 'Yaoundé, Nkolbisson',
    city: 'Yaoundé',
    size: 800,
    sizeLabel: '800 m²',
    pricePerM2: 25000,
    priceTotalFormatted: '20 000 000 FCFA',
    priceCategory: '10 - 25 Millions',
    status: 'En cours de morcellement',
    badge: 'Morcellement en cours',
    image: '/images/terrain_borne_cadastre.jpg',
    points: ['Relief plat sans terrassement', 'Certificat d\'urbanisme conforme', 'Voie d\'accès viabilisée'],
    description: 'Superbe terrain sur plateau dans un quartier calme et résidentiel de Yaoundé. Vue dégagée, environnement verdoyant et accès facile.'
  }
])

// Terrains filtrés dynamiquement
const filteredTerrains = computed(() => {
  return allTerrains.value.filter(terrain => {
    const matchLocation = selectedLocation.value === 'Toutes' || terrain.city === selectedLocation.value
    const matchStatus = selectedStatus.value === 'Tous' || terrain.status === selectedStatus.value
    const matchPrice = selectedPrice.value === 'Tous' || terrain.priceCategory === selectedPrice.value
    
    let matchSize = true
    if (selectedSize.value === '< 500') matchSize = terrain.size <= 500
    else if (selectedSize.value === '500-1000') matchSize = terrain.size >= 500 && terrain.size <= 1000
    else if (selectedSize.value === '1000-10000') matchSize = terrain.size >= 1000 && terrain.size <= 10000
    else if (selectedSize.value === '> 10000') matchSize = terrain.size > 10000

    let matchSearch = true
    if (searchQuery.value.trim() !== '') {
      const q = searchQuery.value.toLowerCase()
      matchSearch = terrain.title.toLowerCase().includes(q) || 
                    terrain.location.toLowerCase().includes(q) || 
                    terrain.refCode.toLowerCase().includes(q)
    }

    return matchLocation && matchStatus && matchPrice && matchSize && matchSearch
  }).sort((a, b) => {
    if (sortBy.value === 'price-asc') return a.pricePerM2 - b.pricePerM2
    if (sortBy.value === 'price-desc') return b.pricePerM2 - a.pricePerM2
    if (sortBy.value === 'size-asc') return a.size - b.size
    if (sortBy.value === 'size-desc') return b.size - a.size
    return a.id - b.id
  })
})

// Formulaire de recherche sur-mesure ("Je cherche un terrain")
const customHuntForm = ref({
  name: '',
  phone: '',
  city: '',
  budget: '',
  details: ''
})

const isSubmittingHunt = ref(false)
const huntSubmitStatus = ref(null)

const submitCustomHunt = async () => {
  if (!customHuntForm.value.phone) return
  isSubmittingHunt.value = true
  huntSubmitStatus.value = null
  try {
    await $fetch('/api/contact', {
      method: 'POST',
      body: {
        type: 'custom_land_search',
        name: customHuntForm.value.name,
        phone: customHuntForm.value.phone,
        city: customHuntForm.value.city,
        budget: customHuntForm.value.budget,
        details: customHuntForm.value.details,
        subject: `Recherche de terrain sur-mesure (${customHuntForm.value.city || 'Cameroun'})`
      }
    })
    huntSubmitStatus.value = 'success'
    customHuntForm.value = { name: '', phone: '', city: '', budget: '', details: '' }
  } catch (error) {
    huntSubmitStatus.value = 'fallback'
  } finally {
    isSubmittingHunt.value = false
  }
}
</script>

<template>
  <div class="flex flex-col w-full bg-background relative overflow-hidden font-body-md text-on-background antialiased">
    
    <!-- Hero Original "Terminal de Chasse Foncière Sécurisée & Radar Foncier" -->
    <section class="relative w-full bg-[#000613] text-white pt-10 pb-14 md:pt-14 md:pb-20 border-b border-white/10 overflow-hidden">
      
      <!-- Arrière-plan Architectural & Contour Topographique -->
      <div class="absolute inset-0 bg-[radial-gradient(#006a65_1px,transparent_1px)] [background-size:28px_28px] opacity-25 pointer-events-none"></div>
      <div class="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/15 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#F59E0B]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div class="max-w-container-max mx-auto px-4 md:px-margin-desktop w-full relative z-10">
        
        <!-- Live Ticker & Rassurance Top Bar -->
        <div class="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-white/10 text-xs font-mono-data">
          <div class="flex items-center gap-2 text-secondary-fixed">
            <span class="w-2.5 h-2.5 rounded-full bg-[#25D366] animate-pulse"></span>
            <span class="font-bold tracking-wider uppercase">PORTAIL CADASTRE & IMMOBILIER • CAMEROUN</span>
          </div>

          <div class="hidden sm:flex items-center gap-4 text-white/70">
            <span>AUDIT GÉOMÈTRE ASSERMENTÉ</span>
            <span>•</span>
            <span class="text-white font-bold">ZÉRO DOUBLE VENTE</span>
            <span>•</span>
            <span>MUTATION NOTARIÉE DIRECTE</span>
          </div>
        </div>

        <!-- Titre & Accroche Innovante -->
        <div class="pt-8 pb-6 text-center max-w-3xl mx-auto">
          <div class="inline-flex items-center gap-2 bg-white/10 border border-white/15 px-3 py-1 rounded-full text-xs text-secondary-fixed mb-3">
            <span class="material-symbols-outlined text-sm">verified_user</span>
            <span>Garantie Intégrité Foncière</span>
          </div>

          <h1 class="text-3xl sm:text-4xl lg:text-[46px] lg:leading-[54px] font-bold tracking-tight text-white mb-3">
            Trouvez votre terrain titré et borné, <br class="hidden sm:inline"/>
            <span class="text-secondary-fixed">sans aucun risque de litige</span>
          </h1>

          <p class="text-xs sm:text-sm md:text-base text-white/80 max-w-2xl mx-auto leading-relaxed">
            Chaque lot est vérifié auprès de la conservation foncière, géoréférencé avec bornes physiques et prêt pour mutation immédiate devant notaire.
          </p>
        </div>

        <!-- Terminal de Recherche Interactif Haute Précision (Style Hub Moderne) -->
        <div class="bg-surface-container-lowest/10 backdrop-blur-xl border border-white/20 rounded-2xl p-4 sm:p-6 shadow-2xl max-w-4xl mx-auto mt-4">
          
          <!-- Category Tabs Navigation -->
          <div class="flex flex-wrap items-center justify-center gap-2 mb-5 pb-4 border-b border-white/10">
            <button 
              @click="selectHeroTab('all')"
              :class="activeHeroTab === 'all' ? 'bg-secondary text-white font-bold shadow' : 'bg-white/5 hover:bg-white/10 text-white/75'"
              class="px-3.5 py-1.5 rounded-full text-xs transition-all cursor-pointer flex items-center gap-1.5"
            >
              <span>🌍 Tous les Terrains</span>
            </button>

            <button 
              @click="selectHeroTab('kribi')"
              :class="activeHeroTab === 'kribi' ? 'bg-secondary text-white font-bold shadow' : 'bg-white/5 hover:bg-white/10 text-white/75'"
              class="px-3.5 py-1.5 rounded-full text-xs transition-all cursor-pointer flex items-center gap-1.5"
            >
              <span>🏖️ Kribi (Balnéaire)</span>
            </button>

            <button 
              @click="selectHeroTab('douala')"
              :class="activeHeroTab === 'douala' ? 'bg-secondary text-white font-bold shadow' : 'bg-white/5 hover:bg-white/10 text-white/75'"
              class="px-3.5 py-1.5 rounded-full text-xs transition-all cursor-pointer flex items-center gap-1.5"
            >
              <span>🏢 Douala (Yassa / Logistique)</span>
            </button>

            <button 
              @click="selectHeroTab('yaounde')"
              :class="activeHeroTab === 'yaounde' ? 'bg-secondary text-white font-bold shadow' : 'bg-white/5 hover:bg-white/10 text-white/75'"
              class="px-3.5 py-1.5 rounded-full text-xs transition-all cursor-pointer flex items-center gap-1.5"
            >
              <span>🏛️ Yaoundé (Résidentiel)</span>
            </button>

            <button 
              @click="selectHeroTab('agricole')"
              :class="activeHeroTab === 'agricole' ? 'bg-secondary text-white font-bold shadow' : 'bg-white/5 hover:bg-white/10 text-white/75'"
              class="px-3.5 py-1.5 rounded-full text-xs transition-all cursor-pointer flex items-center gap-1.5"
            >
              <span>🌾 Obala (Agro-Pastoral)</span>
            </button>
          </div>

          <!-- Integrated Search Inputs Grid -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
            
            <!-- Localisation -->
            <div class="flex flex-col gap-1">
              <label class="font-label-caps text-[10px] text-white/70 uppercase font-bold tracking-wider">Localisation</label>
              <div class="relative">
                <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-secondary-fixed text-base">location_on</span>
                <select 
                  v-model="selectedLocation" 
                  class="w-full pl-9 pr-7 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white text-xs font-semibold focus:border-secondary focus:outline-none appearance-none cursor-pointer"
                >
                  <option value="Toutes" class="bg-[#121c2a] text-white">Toutes les villes</option>
                  <option value="Douala" class="bg-[#121c2a] text-white">Douala</option>
                  <option value="Yaoundé" class="bg-[#121c2a] text-white">Yaoundé</option>
                  <option value="Kribi" class="bg-[#121c2a] text-white">Kribi</option>
                  <option value="Région Centre" class="bg-[#121c2a] text-white">Région Centre (Obala)</option>
                </select>
              </div>
            </div>

            <!-- Superficie -->
            <div class="flex flex-col gap-1">
              <label class="font-label-caps text-[10px] text-white/70 uppercase font-bold tracking-wider">Superficie</label>
              <div class="relative">
                <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-secondary-fixed text-base">aspect_ratio</span>
                <select 
                  v-model="selectedSize" 
                  class="w-full pl-9 pr-7 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white text-xs font-semibold focus:border-secondary focus:outline-none appearance-none cursor-pointer"
                >
                  <option value="Toute" class="bg-[#121c2a] text-white">Toute surface</option>
                  <option value="< 500" class="bg-[#121c2a] text-white">&lt; 500 m²</option>
                  <option value="500-1000" class="bg-[#121c2a] text-white">500 - 1 000 m²</option>
                  <option value="1000-10000" class="bg-[#121c2a] text-white">1 000 m² - 1 Ha</option>
                  <option value="> 10000" class="bg-[#121c2a] text-white">&gt; 1 Hectare</option>
                </select>
              </div>
            </div>

            <!-- Budget Max -->
            <div class="flex flex-col gap-1">
              <label class="font-label-caps text-[10px] text-white/70 uppercase font-bold tracking-wider">Budget Max</label>
              <div class="relative">
                <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-secondary-fixed text-base">payments</span>
                <select 
                  v-model="selectedPrice" 
                  class="w-full pl-9 pr-7 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white text-xs font-semibold focus:border-secondary focus:outline-none appearance-none cursor-pointer"
                >
                  <option value="Tous" class="bg-[#121c2a] text-white">Tous les budgets</option>
                  <option value="< 10 Millions" class="bg-[#121c2a] text-white">&lt; 10 Millions FCFA</option>
                  <option value="10 - 25 Millions" class="bg-[#121c2a] text-white">10 - 25 Millions FCFA</option>
                  <option value="> 25 Millions" class="bg-[#121c2a] text-white">&gt; 25 Millions FCFA</option>
                </select>
              </div>
            </div>

            <!-- Bouton Recherche & Défilement -->
            <div>
              <a 
                href="#catalogue"
                class="w-full py-2.5 bg-secondary hover:bg-secondary/90 text-white text-center font-label-caps text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-lg active:scale-95"
              >
                <span class="material-symbols-outlined text-base">search</span>
                <span>VOIR LES LOTS ({{ filteredTerrains.length }})</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>

    <!-- Trust 4 Pillars Bar (Intégration Propre et Fluide) -->
    <section class="w-full bg-surface-container py-8 border-b border-outline-variant/30">
      <div class="max-w-container-max mx-auto px-4 md:px-margin-desktop">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <div class="flex items-center gap-3 bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/30 shadow-sm">
            <div class="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
              <span class="material-symbols-outlined text-xl">verified</span>
            </div>
            <div>
              <h4 class="font-bold text-xs md:text-sm text-primary">Titre Foncier Vérifié</h4>
              <p class="text-[11px] text-on-surface-variant leading-tight">Authenticité certifiée au Cadastre.</p>
            </div>
          </div>

          <div class="flex items-center gap-3 bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/30 shadow-sm">
            <div class="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
              <span class="material-symbols-outlined text-xl">straighten</span>
            </div>
            <div>
              <h4 class="font-bold text-xs md:text-sm text-primary">Bornes Physiques</h4>
              <p class="text-[11px] text-on-surface-variant leading-tight">Coordonnées GPS posées par géomètre.</p>
            </div>
          </div>

          <div class="flex items-center gap-3 bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/30 shadow-sm">
            <div class="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
              <span class="material-symbols-outlined text-xl">handshake</span>
            </div>
            <div>
              <h4 class="font-bold text-xs md:text-sm text-primary">Suivi Notarié</h4>
              <p class="text-[11px] text-on-surface-variant leading-tight">Accompagnement jusqu'à la signature.</p>
            </div>
          </div>

          <div class="flex items-center gap-3 bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/30 shadow-sm">
            <div class="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
              <span class="material-symbols-outlined text-xl">gavel</span>
            </div>
            <div>
              <h4 class="font-bold text-xs md:text-sm text-primary">Zéro Double Vente</h4>
              <p class="text-[11px] text-on-surface-variant leading-tight">Traçabilité juridique totale.</p>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- Listings Grid (Catalogue des Terrains Sécurisés) -->
    <section class="py-10 max-w-container-max mx-auto px-4 md:px-margin-desktop w-full scroll-mt-20" id="catalogue">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between mb-6 border-b border-outline-variant/30 pb-3 gap-2">
        <div>
          <h2 class="text-2xl sm:text-3xl font-bold text-primary">Lots & Terrains Disponibles</h2>
          <p class="text-xs text-on-surface-variant mt-0.5">Parcelles bornées prêtes pour construction ou mise en valeur.</p>
        </div>
        <div class="flex items-center gap-2">
          <span class="text-xs font-bold text-secondary bg-secondary/10 px-3 py-1 rounded-full border border-secondary/20">
            {{ filteredTerrains.length }} terrain(s) disponible(s)
          </span>
        </div>
      </div>

      <!-- Grid Cards -->
      <div v-if="filteredTerrains.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        <article 
          v-for="terrain in filteredTerrains" 
          :key="terrain.id"
          class="group relative bg-surface-container-lowest border border-outline-variant/40 rounded-2xl flex flex-col overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
        >
          <div class="absolute top-0 left-0 w-full h-1 bg-secondary scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 z-10"></div>
          
          <!-- Image & Badges Authentiques -->
          <div class="relative h-60 overflow-hidden bg-surface-container">
            <img 
              :src="terrain.image" 
              :alt="terrain.title" 
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
            />
            
            <div class="absolute top-3.5 left-3.5 bg-secondary text-on-secondary px-3 py-1 text-[11px] font-bold tracking-wide uppercase rounded-md shadow-md flex items-center gap-1">
              <span class="material-symbols-outlined text-xs">verified</span>
              <span>{{ terrain.badge }}</span>
            </div>

            <div class="absolute bottom-3.5 right-3.5 bg-surface-container-lowest/95 backdrop-blur-md px-3 py-1 rounded-lg border border-outline-variant/30 shadow-sm">
              <span class="font-mono-data text-primary font-bold text-xs md:text-sm">
                {{ Number(terrain.pricePerM2).toLocaleString() }} FCFA/m²
              </span>
            </div>
          </div>

          <!-- Content -->
          <div class="p-5 md:p-6 flex flex-col flex-grow justify-between">
            <div>
              <div class="text-[10px] font-mono-data text-on-surface-variant font-bold uppercase tracking-wider mb-1">
                {{ terrain.refCode }}
              </div>

              <h3 class="text-lg md:text-xl font-bold text-primary line-clamp-1 mb-2 group-hover:text-secondary transition-colors">
                {{ terrain.title }}
              </h3>

              <div class="flex flex-col gap-1.5 mb-4 text-xs text-on-surface-variant">
                <div class="flex items-center gap-2">
                  <span class="material-symbols-outlined text-secondary text-base shrink-0">location_on</span>
                  <span class="truncate">{{ terrain.location }}</span>
                </div>
                <div class="flex items-center gap-2">
                  <span class="material-symbols-outlined text-secondary text-base shrink-0">aspect_ratio</span>
                  <span class="font-bold text-primary">{{ terrain.sizeLabel }}</span>
                </div>
              </div>

              <div class="space-y-1.5 mb-6 border-t border-outline-variant/20 pt-3.5 text-xs">
                <div v-for="(point, idx) in terrain.points" :key="idx" class="flex items-start gap-2 text-on-surface">
                  <span class="material-symbols-outlined text-green-600 text-sm shrink-0 mt-0.5">check_circle</span>
                  <span class="line-clamp-1">{{ point }}</span>
                </div>
              </div>
            </div>

            <!-- Action Button vers page dédiée -->
            <NuxtLink 
              :to="`/terrains/${terrain.id}`"
              class="w-full py-3 border border-outline-variant hover:bg-primary hover:text-on-primary hover:border-primary text-primary font-label-caps text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm mt-auto"
            >
              <span>VOIR LA FICHE COMPLÈTE</span>
              <span class="material-symbols-outlined text-sm">arrow_forward</span>
            </NuxtLink>
          </div>
        </article>

      </div>

      <!-- Empty State -->
      <div v-else class="bg-surface-container-low rounded-2xl p-12 text-center max-w-lg mx-auto border border-outline-variant/30 my-8">
        <span class="material-symbols-outlined text-5xl text-on-surface-variant/50 mb-3 block">search_off</span>
        <h3 class="font-bold text-lg text-primary mb-1">Aucun terrain ne correspond à ces critères</h3>
        <p class="text-xs text-on-surface-variant mb-5">Modifiez vos filtres ou contactez nos géomètres pour une recherche ciblée.</p>
        <button 
          @click="selectedLocation = 'Toutes'; selectedSize = 'Toute'; selectedStatus = 'Tous'; selectedPrice = 'Tous'; searchQuery = ''"
          class="bg-secondary text-on-secondary px-5 py-2.5 rounded-lg font-label-caps text-xs font-bold cursor-pointer"
        >
          Afficher tous les terrains
        </button>
      </div>
    </section>

    <!-- Section Processus d'Achat Sécurisé (5 Steps) -->
    <section class="bg-surface-container-low py-14 md:py-18 mt-6 border-y border-outline-variant/30">
      <div class="max-w-container-max mx-auto px-4 md:px-margin-desktop w-full">
        
        <div class="text-center mb-12 max-w-2xl mx-auto">
          <span class="font-label-caps text-xs text-secondary font-bold uppercase tracking-wider block mb-1">TRANSPARENCE TOTALE</span>
          <h2 class="text-2xl sm:text-3xl lg:text-[32px] font-bold text-primary mb-2">Processus d'Achat Sécurisé</h2>
          <p class="text-on-surface-variant text-xs md:text-sm leading-relaxed">Un protocole en 5 étapes pour garantir la sécurité juridique absolue de votre acquisition.</p>
        </div>

        <div class="relative">
          <!-- Connecting Line Desktop -->
          <div class="hidden lg:block absolute top-1/2 left-[8%] w-[84%] h-[2px] bg-outline-variant/40 -translate-y-1/2 z-0"></div>
          
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 relative z-10">
            
            <div class="flex flex-col items-center text-center bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/30 shadow-sm">
              <div class="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold mb-3 shadow text-sm">1</div>
              <h5 class="font-bold text-xs md:text-sm text-primary uppercase mb-1">1. Contact & Choix</h5>
              <p class="text-xs text-on-surface-variant leading-relaxed">Prise de contact et sélection des parcelles selon votre projet.</p>
            </div>

            <div class="flex flex-col items-center text-center bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/30 shadow-sm">
              <div class="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold mb-3 shadow text-sm">2</div>
              <h5 class="font-bold text-xs md:text-sm text-primary uppercase mb-1">2. Descente Terrain</h5>
              <p class="text-xs text-on-surface-variant leading-relaxed">Visite sur site avec géomètre pour vérifier les bornes réelles.</p>
            </div>

            <div class="flex flex-col items-center text-center bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/30 shadow-sm">
              <div class="w-11 h-11 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-bold mb-3 shadow text-sm">3</div>
              <h5 class="font-bold text-xs md:text-sm text-primary uppercase mb-1">3. Audit Cadastral</h5>
              <p class="text-xs text-on-surface-variant leading-relaxed">Contrôle du certificat de propriété auprès du MINDCAF.</p>
            </div>

            <div class="flex flex-col items-center text-center bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/30 shadow-sm">
              <div class="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold mb-3 shadow text-sm">4</div>
              <h5 class="font-bold text-xs md:text-sm text-primary uppercase mb-1">4. Acte Notarié</h5>
              <p class="text-xs text-on-surface-variant leading-relaxed">Signature de l'acte authentique devant notaire assermenté.</p>
            </div>

            <div class="flex flex-col items-center text-center bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/30 shadow-sm">
              <div class="w-11 h-11 rounded-full bg-[#F59E0B] text-primary-container flex items-center justify-center font-bold mb-3 shadow text-sm">5</div>
              <h5 class="font-bold text-xs md:text-sm text-primary uppercase mb-1">5. Mutation Titre</h5>
              <p class="text-xs text-on-surface-variant leading-relaxed">Suivi du transfert du titre foncier final à votre nom.</p>
            </div>

          </div>
        </div>

      </div>
    </section>

    <!-- FAQ Transactions Foncières -->
    <section class="py-14 md:py-20 max-w-container-max mx-auto px-4 md:px-margin-desktop w-full">
      <div class="max-w-3xl mx-auto">
        <div class="text-center mb-10">
          <h2 class="text-2xl sm:text-3xl lg:text-[32px] font-bold text-primary mb-2">Questions Fréquentes</h2>
          <p class="text-on-surface-variant text-xs md:text-sm">Tout ce que vous devez savoir pour investir sereinement au Cameroun.</p>
        </div>

        <div class="space-y-4">
          <details class="group bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-5 shadow-sm cursor-pointer">
            <summary class="flex justify-between items-center font-bold text-sm md:text-base text-primary list-none">
              <span>Comment garantissez-vous qu'il n'y a pas de double vente ?</span>
              <span class="transition group-open:rotate-180 material-symbols-outlined text-secondary">expand_more</span>
            </summary>
            <p class="text-on-surface-variant text-xs md:text-sm mt-3 pt-3 border-t border-outline-variant/20 leading-relaxed">
              Avant toute mise en vente, nos géomètres-experts procèdent à un audit exhaustif sur le terrain et auprès du cadastre. Nous vérifions l'historique complet du titre foncier et assurons la traçabilité juridique jusqu'à l'acte notarié.
            </p>
          </details>

          <details class="group bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-5 shadow-sm cursor-pointer">
            <summary class="flex justify-between items-center font-bold text-sm md:text-base text-primary list-none">
              <span>Quels sont les frais liés au transfert du Titre Foncier ?</span>
              <span class="transition group-open:rotate-180 material-symbols-outlined text-secondary">expand_more</span>
            </summary>
            <p class="text-on-surface-variant text-xs md:text-sm mt-3 pt-3 border-t border-outline-variant/20 leading-relaxed">
              Les frais dépendent de la superficie et de la valeur de la parcelle. Ils incluent les honoraires du notaire, les droits d'enregistrement domaniaux et les redevances foncières. Nous vous fournissons un devis transparent avant toute transaction.
            </p>
          </details>

          <details class="group bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-5 shadow-sm cursor-pointer">
            <summary class="flex justify-between items-center font-bold text-sm md:text-base text-primary list-none">
              <span>Comment se déroulent les visites des terrains ?</span>
              <span class="transition group-open:rotate-180 material-symbols-outlined text-secondary">expand_more</span>
            </summary>
            <p class="text-on-surface-variant text-xs md:text-sm mt-3 pt-3 border-t border-outline-variant/20 leading-relaxed">
              Les descentes sur site sont organisées sur rendez-vous. Un géomètre-topographe de notre bureau vous accompagne personnellement sur le terrain avec son matériel pour vous montrer les bornes physiques et vérifier les limites exactes.
            </p>
          </details>
        </div>
      </div>
    </section>

    <!-- CTA Final & Formulaire de Recherche Sur-Mesure -->
    <section class="bg-primary-container text-on-primary py-14 md:py-20 relative overflow-hidden">
      <div class="max-w-container-max mx-auto px-4 md:px-margin-desktop relative z-10 flex flex-col lg:flex-row gap-10 lg:gap-12 items-center">
        
        <!-- Left text -->
        <div class="w-full lg:w-1/2">
          <span class="text-secondary-fixed font-mono-data text-xs uppercase font-bold tracking-wider block mb-2">SERVICE DE CHASSE FONCIÈRE SUR-MESURE</span>
          <h2 class="text-2xl sm:text-4xl lg:text-[40px] font-bold mb-4 leading-tight">
            Vous ne trouvez pas le terrain idéal ?
          </h2>
          <p class="font-body-lg text-primary-fixed-dim opacity-90 mb-8 text-xs md:text-sm leading-relaxed max-w-lg">
            Faites-nous part de vos critères spécifiques. Notre cellule de géomètres prospecte et audite pour vous la parcelle sécurisée qui correspond à votre projet d'investissement.
          </p>

          <div class="flex flex-col sm:flex-row gap-3">
            <a 
              href="https://wa.me/237698827952?text=Bonjour%20Global%20Service%20Corp%2C%20je%20recherche%20un%20terrain%20avec%20des%20crit%C3%A8res%20sp%C3%A9cifiques." 
              target="_blank"
              class="px-6 py-4 bg-[#25D366] text-white font-label-caps text-xs font-bold rounded-lg hover:bg-[#1ebe57] transition-colors flex items-center justify-center gap-2 shadow-lg w-fit"
            >
              <span class="material-symbols-outlined text-xl">chat</span>
              <span>DISCUTER SUR WHATSAPP (+237 698 827 952)</span>
            </a>
          </div>
        </div>

        <!-- Right: Formulaire "Je cherche un terrain" -->
        <div class="w-full lg:w-1/2">
          <div class="bg-surface-container-lowest p-6 md:p-8 rounded-2xl border border-outline-variant/30 shadow-2xl text-on-surface">
            <h3 class="text-xl font-bold text-primary mb-1">Je cherche un terrain</h3>
            <p class="text-xs text-on-surface-variant mb-5">Décrivez votre besoin pour recevoir des propositions exclusives.</p>

            <form @submit.prevent="submitCustomHunt" class="space-y-4">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label class="font-label-caps text-[11px] text-on-surface-variant block mb-1">Nom complet</label>
                  <input 
                    v-model="customHuntForm.name"
                    class="w-full px-4 py-2.5 border border-outline-variant/60 rounded-lg bg-surface text-on-surface text-xs md:text-sm focus:border-secondary focus:ring-1 focus:ring-secondary outline-none" 
                    placeholder="Ex: Roger Mballa" 
                    type="text"
                    required
                  />
                </div>
                <div>
                  <label class="font-label-caps text-[11px] text-on-surface-variant block mb-1">Téléphone</label>
                  <input 
                    v-model="customHuntForm.phone"
                    class="w-full px-4 py-2.5 border border-outline-variant/60 rounded-lg bg-surface text-on-surface text-xs md:text-sm focus:border-secondary focus:ring-1 focus:ring-secondary outline-none font-mono-data" 
                    placeholder="+237 6XX XX XX XX" 
                    type="tel"
                    required
                  />
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label class="font-label-caps text-[11px] text-on-surface-variant block mb-1">Ville souhaitée</label>
                  <select 
                    v-model="customHuntForm.city"
                    class="w-full px-4 py-2.5 border border-outline-variant/60 rounded-lg bg-surface text-on-surface text-xs md:text-sm focus:border-secondary focus:ring-1 focus:ring-secondary outline-none"
                  >
                    <option value="">Sélectionnez la ville</option>
                    <option value="Douala">Douala</option>
                    <option value="Yaoundé">Yaoundé</option>
                    <option value="Kribi">Kribi</option>
                    <option value="Région Centre">Région Centre (Obala)</option>
                    <option value="Autre région">Autre région</option>
                  </select>
                </div>
                <div>
                  <label class="font-label-caps text-[11px] text-on-surface-variant block mb-1">Budget estimé (FCFA)</label>
                  <input 
                    v-model="customHuntForm.budget"
                    class="w-full px-4 py-2.5 border border-outline-variant/60 rounded-lg bg-surface text-on-surface text-xs md:text-sm focus:border-secondary focus:ring-1 focus:ring-secondary outline-none" 
                    placeholder="Ex: 15 000 000 FCFA" 
                    type="text"
                  />
                </div>
              </div>

              <div>
                <label class="font-label-caps text-[11px] text-on-surface-variant block mb-1">Description de votre projet</label>
                <textarea 
                  v-model="customHuntForm.details"
                  class="w-full px-4 py-2.5 border border-outline-variant/60 rounded-lg bg-surface text-on-surface text-xs md:text-sm focus:border-secondary focus:ring-1 focus:ring-secondary outline-none resize-none" 
                  placeholder="Usage résidentiel, commercial, superficie souhaitée, zone préférée..." 
                  rows="3"
                ></textarea>
              </div>

              <button 
                type="submit" 
                :disabled="isSubmittingHunt"
                class="w-full py-3.5 bg-secondary text-on-secondary font-label-caps text-xs font-bold rounded-lg hover:bg-secondary/90 transition-colors cursor-pointer shadow-md disabled:opacity-50"
              >
                <span v-if="isSubmittingHunt" class="material-symbols-outlined text-sm animate-spin mr-1">sync</span>
                <span>{{ isSubmittingHunt ? 'ENVOI EN COURS...' : 'ENVOYER MA DEMANDE DE RECHERCHE' }}</span>
              </button>

              <div v-if="huntSubmitStatus === 'success'" class="p-3 bg-green-50 border border-green-200 text-green-800 rounded-lg text-xs flex items-center gap-2">
                <span class="material-symbols-outlined text-green-600 text-sm">check_circle</span>
                <span>Votre recherche a bien été enregistrée. Nos experts vont vous proposer des opportunités ciblées.</span>
              </div>
            </form>
          </div>
        </div>

      </div>
    </section>

  </div>
</template>

<style scoped>
/* Page Vente de Terrains Original Hero */
</style>
