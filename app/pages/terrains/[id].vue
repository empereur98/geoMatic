<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const terrainId = computed(() => Number(route.params.id) || 1)

// Base de données des parcelles
const database = {
  1: {
    id: 1,
    refCode: 'REF: KRI-LOB-412',
    title: 'Lotissement Résidentiel Balnéaire',
    cityHighlight: 'Kribi (Lobe)',
    fullLocation: 'Kribi, Secteur Lobe - Axe Plage & Port',
    priceTotalNumber: 15000000,
    priceTotalFormatted: '15 000 000 FCFA',
    pricePerM2: '30 000 FCFA/m²',
    surface: '500 m²',
    surfaceNumber: 500,
    gpsCoords: '2°54\'18.4"N, 9°53\'42.1"E',
    statusBadge: 'TITRE FONCIER DISPONIBLE',
    images: [
      { url: '/images/terrain_kribi_ocean.jpg', label: 'Vue Aérienne & Océan' },
      { url: '/images/terrain_borne_cadastre.jpg', label: 'Bornage Cadastre au Sol' },
      { url: '/images/drone_survey_cameroun.jpg', label: 'Plan Topographique' }
    ],
    description: 'Ce lotissement résidentiel de 500 m² offre un potentiel d\'investissement rare et sécurisé. Situé dans le secteur très prisé de Kribi-Lobe, à proximité immédiate de la côte atlantique, le terrain présente une surface plane en terre battue ferme, prête pour une construction immédiate sans surcoût de terrassement. Bornage officiel contradictoire réalisé avec pose de bornes certifiées.',
    specs: [
      { icon: 'add_road', label: 'Accessibilité', val: '10m Voie Bitumée' },
      { icon: 'electric_bolt', label: 'Énergie', val: 'Raccordement Immédiat' },
      { icon: 'water_drop', label: 'Eau', val: 'Réseau CDE Disponible' },
      { icon: 'foundation', label: 'Nature du Sol', val: 'Ferme / Constructible' }
    ],
    pois: [
      '5 min du Port Autonome de Kribi (PAK)',
      '10 min du Centre-ville et des Chutes de la Lobe',
      'Accès rapide voie principale Kribi - Campo'
    ],
    faqs: [
      {
        q: 'Le terrain est-il viabilisé ?',
        a: 'Le terrain bénéficie d\'un accès direct aux réseaux d\'eau et d\'électricité situés en bordure immédiate de la parcelle. Le raccordement final s\'effectue facilement lors de la construction.'
      },
      {
        q: 'L\'accès est-il praticable en toute saison ?',
        a: 'Oui, la parcelle est située à 10 mètres d\'une voie bitumée principale avec fossés d\'évacuation pluviale, garantissant un accès fluide toute l\'année.'
      },
      {
        q: 'Quelle est la procédure de mutation du Titre Foncier ?',
        a: 'La mutation s\'effectue directement par acte notarié. Notre cabinet fournit le plan de bornage visé et le certificat de propriété pour une inscription rapide à la conservation foncière.'
      }
    ]
  },
  2: {
    id: 2,
    refCode: 'REF: DLA-YAS-890',
    title: 'Zone Industrielle & Commerciale',
    cityHighlight: 'Douala (Yassa)',
    fullLocation: 'Douala, Axe Lourd Yassa - Entrée Est',
    priceTotalNumber: 875000000,
    priceTotalFormatted: '875 000 000 FCFA',
    pricePerM2: '35 000 FCFA/m²',
    surface: '2.5 Hectares (25 000 m²)',
    surfaceNumber: 25000,
    gpsCoords: '4°01\'34.8"N, 9°47\'12.5"E',
    statusBadge: 'TITRE FONCIER DISPONIBLE',
    images: [
      { url: '/images/terrain_douala_yassa.jpg', label: 'Vue Globale Parcelle' },
      { url: '/images/terrain_borne_cadastre.jpg', label: 'Bornes Cadastrales' },
      { url: '/images/hero_excavator.jpg', label: 'Accès Routier' }
    ],
    description: 'Vaste parcelle industrielle et logistique de premier choix, idéalement positionnée sur l\'axe lourd à Douala-Yassa. Terrain viabilisé, compacté, parfaitement desservi pour les convois de semi-remorques et les engins lourds.',
    specs: [
      { icon: 'add_road', label: 'Accessibilité', val: 'Façade Axe Lourd' },
      { icon: 'electric_bolt', label: 'Énergie', val: 'Ligne Haute Tension (HT)' },
      { icon: 'water_drop', label: 'Eau', val: 'Réseau CDE & Forage' },
      { icon: 'foundation', label: 'Nature du Sol', val: 'Compacté & Portant' }
    ],
    pois: [
      'Accès direct axe lourd Douala-Yaoundé',
      '15 min du Port Autonome de Douala',
      'Périmètre industriel sécurisé'
    ],
    faqs: [
      {
        q: 'Le terrain permet-il l\'accès aux camions semi-remorques ?',
        a: 'Oui, la façade principale mesure plus de 120 mètres de large avec une ouverture aménagée pour les semi-remorques.'
      }
    ]
  },
  3: {
    id: 3,
    refCode: 'REF: CEN-OBA-105',
    title: 'Terres Fertiles Agro-Pastorales',
    cityHighlight: 'Obala (Région Centre)',
    fullLocation: 'Obala, Axe Yaoundé - Bafia',
    priceTotalNumber: 225000000,
    priceTotalFormatted: '225 000 000 FCFA',
    pricePerM2: '4 500 FCFA/m²',
    surface: '50 Hectares (500 000 m²)',
    surfaceNumber: 500000,
    gpsCoords: '4°10\'22.0"N, 11°31\'45.0"E',
    statusBadge: 'TITRE FONCIER UNIQUE',
    images: [
      { url: '/images/terrain_obala_agricole.jpg', label: 'Vue Panoramique Domaine' },
      { url: '/images/terrain_borne_cadastre.jpg', label: 'Bornes Cadastrales' },
      { url: '/images/surveyor_cameroun.jpg', label: 'Relevé Géomètre' }
    ],
    description: 'Domaine agricole d\'un seul tenant de 50 hectares, bénéficiant d\'une terre noire arable très fertile et d\'un cours d\'eau permanent pour l\'irrigation. Idéal pour plantations intensives (cacao, palmiers, maïs) ou élevage.',
    specs: [
      { icon: 'water_drop', label: 'Hydrographie', val: 'Rivière Permanente' },
      { icon: 'agriculture', label: 'Type de Sol', val: 'Terre Arable Fertile' },
      { icon: 'add_road', label: 'Piste d\'accès', val: 'Praticable Camions' },
      { icon: 'foundation', label: 'Relief', val: 'Plateau & Bas-fonds' }
    ],
    pois: [
      '45 min du centre de Yaoundé',
      'Proximité marché vivrier Obala',
      'Bordure rivière pour pompage'
    ],
    faqs: [
      {
        q: 'Le titre foncier couvre-t-il la totalité des 50 hectares ?',
        a: 'Oui, il s\'agit d\'un titre foncier unique et global, sans aucun empiètement, vérifié par notre cabinet de géomètres.'
      }
    ]
  }
}

// Terrain courant
const terrain = computed(() => database[terrainId.value] || database[1])

// Gestion de la galerie d'images
const activeImageIndex = ref(0)
const activeImage = computed(() => terrain.value.images[activeImageIndex.value]?.url || terrain.value.images[0].url)

// Copie GPS
const isCopied = ref(false)
const copyGps = () => {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(terrain.value.gpsCoords)
    isCopied.value = true
    setTimeout(() => { isCopied.value = false }, 2500)
  }
}

// Propriétés similaires
const similarProperties = [
  {
    id: 1,
    title: 'Lotissement Balnéaire Kribi',
    size: '500 m²',
    price: '15 000 000 FCFA',
    badge: 'DISPONIBLE',
    image: '/images/terrain_kribi_ocean.jpg'
  },
  {
    id: 2,
    title: 'Zone Logistique Yassa Douala',
    size: '2.5 Ha',
    price: '875 000 000 FCFA',
    badge: 'TITRE DIRECT',
    image: '/images/terrain_douala_yassa.jpg'
  },
  {
    id: 3,
    title: 'Domaine Agro-Pastoral Obala',
    size: '50 Ha',
    price: '225 000 000 FCFA',
    badge: 'AGRICOLE',
    image: '/images/terrain_obala_agricole.jpg'
  }
]

// Modale Planifier une visite
const isVisitModalOpen = ref(false)
const visitForm = ref({
  name: '',
  phone: '',
  date: '',
  time: 'Matin (09h - 12h)'
})
const isSubmittingVisit = ref(false)
const visitSubmitStatus = ref(null)

const submitVisit = async () => {
  if (!visitForm.value.phone) return
  isSubmittingVisit.value = true
  visitSubmitStatus.value = null
  try {
    await $fetch('/api/contact', {
      method: 'POST',
      body: {
        type: 'terrain_visit_booking',
        terrainId: terrain.value.id,
        terrainRef: terrain.value.refCode,
        terrainTitle: terrain.value.title,
        name: visitForm.value.name,
        phone: visitForm.value.phone,
        preferredDate: visitForm.value.date,
        preferredTime: visitForm.value.time,
        subject: `Réservation de visite : ${terrain.value.title} (${terrain.value.refCode})`
      }
    })
    visitSubmitStatus.value = 'success'
    visitForm.value = { name: '', phone: '', date: '', time: 'Matin (09h - 12h)' }
  } catch (error) {
    visitSubmitStatus.value = 'fallback'
  } finally {
    isSubmittingVisit.value = false
  }
}

useHead({
  title: `${terrain.value.title} à ${terrain.value.cityHighlight} - Terrain Sécurisé`
})

useSeoMeta({
  title: `${terrain.value.title} (${terrain.value.refCode}) | Geomatic Surveys Cameroun`,
  description: `${terrain.value.title} à ${terrain.value.fullLocation}. ${terrain.value.surface} avec titre foncier vérifié et bornage officiel. ${terrain.value.priceTotalFormatted}.`,
  ogTitle: `${terrain.value.title} - ${terrain.value.cityHighlight} | Geomatic Surveys`,
  ogDescription: `Terrain sécurisé de ${terrain.value.surface} à ${terrain.value.cityHighlight}. Titre foncier vérifié et bornage officiel.`,
  ogImage: terrain.value.images[0].url
})
</script>

<template>
  <div class="flex flex-col w-full bg-background font-body-md text-on-background antialiased pb-20">
    
    <!-- Breadcrumb & Header Title -->
    <div class="w-full bg-surface-container-lowest border-b border-outline-variant/30 py-4">
      <div class="max-w-container-max mx-auto px-4 md:px-margin-desktop flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        
        <NuxtLink to="/vente-de-terrains" class="inline-flex items-center gap-2 text-xs md:text-sm font-bold text-secondary hover:text-secondary/80 transition-colors">
          <span class="material-symbols-outlined text-base">arrow_back</span>
          <span>Retour au catalogue des terrains</span>
        </NuxtLink>

        <div class="flex items-center gap-2">
          <span class="bg-secondary/10 text-secondary text-[11px] font-bold px-2.5 py-1 rounded border border-secondary/20">
            {{ terrain.statusBadge }}
          </span>
          <span class="font-mono-data text-xs text-on-surface-variant font-bold bg-surface-container px-2.5 py-1 rounded">
            {{ terrain.refCode }}
          </span>
        </div>

      </div>
    </div>

    <!-- Main Hero Presentation Section -->
    <section class="max-w-container-max mx-auto w-full px-4 md:px-margin-desktop pt-6 pb-4">
      
      <!-- Titre & Prix Principal (Clair et Immédiat) -->
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
        <div>
          <h1 class="text-2xl sm:text-3xl lg:text-[36px] font-bold text-primary leading-tight">
            {{ terrain.title }} — <span class="text-secondary">{{ terrain.cityHighlight }}</span>
          </h1>
          <p class="text-xs md:text-sm text-on-surface-variant flex items-center gap-1.5 mt-1">
            <span class="material-symbols-outlined text-secondary text-base">location_on</span>
            <span>{{ terrain.fullLocation }}</span>
          </p>
        </div>

        <!-- Price Block -->
        <div class="bg-surface-container-low p-4 rounded-xl border border-outline-variant/40 flex flex-col lg:items-end shrink-0 shadow-sm">
          <div class="text-[10px] font-label-caps text-on-surface-variant uppercase font-bold tracking-wider">Prix de Vente Total</div>
          <div class="text-2xl lg:text-3xl font-bold text-primary font-headline-md leading-none my-1">
            {{ terrain.priceTotalFormatted }}
          </div>
          <div class="text-xs font-mono-data text-secondary font-bold">
            {{ terrain.surface }} • {{ terrain.pricePerM2 }}
          </div>
        </div>
      </div>

      <!-- Galerie Visuelle Interactive (Sans aucun chevauchement de texte) -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
        
        <!-- Image Principale (8 cols) -->
        <div class="lg:col-span-8 h-[340px] sm:h-[440px] lg:h-[480px] rounded-2xl overflow-hidden relative shadow-lg border border-outline-variant/30 bg-surface-container">
          <img 
            :src="activeImage" 
            :alt="terrain.title" 
            class="w-full h-full object-cover transition-all duration-500" 
          />
          <div class="absolute bottom-3 left-3 bg-surface-container-lowest/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-outline-variant/30 text-xs font-bold text-primary font-mono-data">
            {{ terrain.images[activeImageIndex].label }}
          </div>
        </div>

        <!-- Vignettes & Sélection (4 cols) -->
        <div class="lg:col-span-4 flex flex-row lg:flex-col gap-3 justify-between">
          <button 
            v-for="(img, idx) in terrain.images" 
            :key="idx"
            @click="activeImageIndex = idx"
            :class="activeImageIndex === idx ? 'ring-2 ring-secondary border-transparent' : 'border-outline-variant/40 opacity-75 hover:opacity-100'"
            class="h-24 sm:h-28 lg:h-[150px] flex-1 w-full rounded-xl overflow-hidden relative border shadow-sm transition-all cursor-pointer group"
          >
            <img :src="img.url" :alt="img.label" class="w-full h-full object-cover group-hover:scale-105 transition-transform" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-2">
              <span class="text-[10px] sm:text-xs text-white font-bold truncate">{{ img.label }}</span>
            </div>
          </button>
        </div>

      </div>
    </section>

    <!-- Main Content & Sticky Sidebar Grid -->
    <div class="max-w-container-max mx-auto w-full px-4 md:px-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mt-8">
      
      <!-- Main Content Column (Left, 8 cols) -->
      <div class="lg:col-span-8 flex flex-col gap-10">
        
        <!-- 01. Analyse Technique -->
        <section class="flex flex-col gap-4">
          <div class="flex items-center gap-2 border-b border-outline-variant/20 pb-2">
            <span class="font-mono-data text-secondary text-sm font-bold opacity-60">01</span>
            <h2 class="text-xl font-bold text-on-surface">Analyse Technique du Terrain</h2>
          </div>

          <p class="font-body-md text-xs md:text-sm text-on-surface-variant leading-relaxed">
            {{ terrain.description }}
          </p>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-2">
            <div v-for="(spec, i) in terrain.specs" :key="i" class="bg-surface-container-low p-3.5 rounded-xl flex flex-col gap-1 border border-outline-variant/30 shadow-sm">
              <span class="material-symbols-outlined text-secondary text-xl">{{ spec.icon }}</span>
              <span class="font-label-caps text-[10px] text-on-surface-variant font-bold uppercase">{{ spec.label }}</span>
              <span class="font-bold text-xs text-on-surface">{{ spec.val }}</span>
            </div>
          </div>
        </section>

        <!-- 02. Sécurité Juridique & Cadastre -->
        <section class="flex flex-col gap-4">
          <div class="flex items-center gap-2 border-b border-outline-variant/20 pb-2">
            <span class="font-mono-data text-secondary text-sm font-bold opacity-60">02</span>
            <h2 class="text-xl font-bold text-on-surface flex items-center gap-2">
              <span>Sécurité Juridique & Cadastre</span>
              <span class="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></span>
            </h2>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            <div class="bg-surface-container-lowest p-5 rounded-xl shadow-sm border border-outline-variant/30 relative">
              <div class="flex items-start justify-between mb-2">
                <span class="material-symbols-outlined text-secondary text-2xl">assignment_turned_in</span>
                <span class="text-[10px] font-bold bg-green-100 text-green-800 px-2 py-0.5 rounded">VÉRIFIÉ MINDCAF</span>
              </div>
              <h3 class="font-bold text-sm text-primary mb-1">Titre Foncier Authentique</h3>
              <p class="text-xs text-on-surface-variant leading-relaxed">
                Titre en règle vérifié auprès de la conservation foncière. Mutation directe au nom de l'acquéreur devant notaire, sans aucun litige.
              </p>
            </div>

            <div class="bg-surface-container-lowest p-5 rounded-xl shadow-sm border border-outline-variant/30 relative">
              <div class="flex items-start justify-between mb-2">
                <span class="material-symbols-outlined text-secondary text-2xl">share_location</span>
                <span class="text-[10px] font-bold bg-secondary/15 text-secondary px-2 py-0.5 rounded">CERTIFIÉ GEOMATIC SURVEYS</span>
              </div>
              <h3 class="font-bold text-sm text-primary mb-1">Bornage Physique Certifié</h3>
              <p class="text-xs text-on-surface-variant leading-relaxed">
                Bornage contradictoire officiel. Bornes en béton implantées et géo-référencées par coordonnées GNSS RTK centimétriques.
              </p>
            </div>

          </div>
        </section>

        <!-- 03. Localisation Géospatiale -->
        <section class="flex flex-col gap-3">
          <div class="flex items-center justify-between border-b border-outline-variant/20 pb-2">
            <div class="flex items-center gap-2">
              <span class="font-mono-data text-secondary text-sm font-bold opacity-60">03</span>
              <h2 class="text-xl font-bold text-on-surface">Localisation Géospatiale</h2>
            </div>

            <button 
              @click="copyGps"
              class="inline-flex items-center gap-1.5 px-3 py-1 bg-surface-container hover:bg-surface-container-high rounded-lg text-xs font-mono-data font-semibold text-primary transition-colors border border-outline-variant/40 cursor-pointer"
              title="Copier les coordonnées GPS"
            >
              <span class="material-symbols-outlined text-sm text-secondary">{{ isCopied ? 'done' : 'content_copy' }}</span>
              <span>{{ isCopied ? 'Copié !' : terrain.gpsCoords }}</span>
            </button>
          </div>

          <div class="w-full h-56 sm:h-72 bg-surface-container rounded-xl overflow-hidden shadow-inner relative border border-outline-variant/30">
            <img 
              :src="terrain.images[0].url" 
              alt="Vue cartographique du terrain" 
              class="w-full h-full object-cover filter contrast-110 brightness-95" 
            />
            <div class="absolute top-3 left-3 bg-surface-container-lowest/95 backdrop-blur-md p-3.5 rounded-xl shadow-lg border border-outline-variant/30 max-w-xs">
              <div class="font-label-caps text-[11px] font-bold text-primary uppercase mb-1.5">Points d'Intérêt Clés</div>
              <ul class="text-xs text-on-surface-variant space-y-1">
                <li v-for="(poi, idx) in terrain.pois" :key="idx" class="flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-secondary shrink-0"></span>
                  <span class="truncate">{{ poi }}</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <!-- 04. Processus d'Acquisition -->
        <section class="flex flex-col gap-3">
          <div class="flex items-center gap-2 border-b border-outline-variant/20 pb-2">
            <span class="font-mono-data text-secondary text-sm font-bold opacity-60">04</span>
            <h2 class="text-xl font-bold text-on-surface">Processus d'Acquisition Sécurisé</h2>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-2">
            <div class="bg-surface-container-low p-3.5 rounded-xl border border-outline-variant/30 flex flex-col items-center text-center">
              <div class="w-7 h-7 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-bold text-xs mb-1.5">1</div>
              <span class="font-bold text-xs text-primary">Contact & Visite</span>
              <p class="text-[11px] text-on-surface-variant mt-0.5">Visite accompagnée avec géomètre.</p>
            </div>

            <div class="bg-surface-container-low p-3.5 rounded-xl border border-outline-variant/30 flex flex-col items-center text-center">
              <div class="w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold text-xs mb-1.5">2</div>
              <span class="font-bold text-xs text-primary">Audit Cadastral</span>
              <p class="text-[11px] text-on-surface-variant mt-0.5">Vérification du certificat de propriété.</p>
            </div>

            <div class="bg-surface-container-low p-3.5 rounded-xl border border-outline-variant/30 flex flex-col items-center text-center">
              <div class="w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold text-xs mb-1.5">3</div>
              <span class="font-bold text-xs text-primary">Acte Notarié</span>
              <p class="text-[11px] text-on-surface-variant mt-0.5">Signature de l'acte authentique.</p>
            </div>

            <div class="bg-surface-container-low p-3.5 rounded-xl border border-outline-variant/30 flex flex-col items-center text-center">
              <div class="w-7 h-7 rounded-full bg-[#F59E0B] text-primary-container flex items-center justify-center font-bold text-xs mb-1.5">4</div>
              <span class="font-bold text-xs text-primary">Mutation Titre</span>
              <p class="text-[11px] text-on-surface-variant mt-0.5">Délivrance du titre à votre nom.</p>
            </div>
          </div>
        </section>

        <!-- 05. FAQ -->
        <section class="flex flex-col gap-3">
          <div class="flex items-center gap-2 border-b border-outline-variant/20 pb-2">
            <span class="font-mono-data text-secondary text-sm font-bold opacity-60">05</span>
            <h2 class="text-xl font-bold text-on-surface">Questions Fréquentes sur ce lot</h2>
          </div>

          <div class="space-y-2">
            <details v-for="(faq, fIdx) in terrain.faqs" :key="fIdx" class="group bg-surface-container-low rounded-xl p-3.5 cursor-pointer border border-outline-variant/30">
              <summary class="text-xs md:text-sm font-bold text-primary flex justify-between items-center outline-none list-none">
                <span>{{ faq.q }}</span>
                <span class="material-symbols-outlined text-secondary transition-transform group-open:rotate-180 text-base">expand_more</span>
              </summary>
              <p class="text-xs text-on-surface-variant mt-2.5 pt-2.5 border-t border-outline-variant/20 leading-relaxed">
                {{ faq.a }}
              </p>
            </details>
          </div>
        </section>

      </div>

      <!-- Sticky Sidebar CTA (Right, 4 cols) -->
      <div class="lg:col-span-4 relative">
        <div class="sticky top-24 bg-surface-container-lowest p-6 rounded-2xl shadow-xl border border-outline-variant/30 flex flex-col gap-4">
          
          <div class="flex flex-col gap-1 border-b border-outline-variant/20 pb-3">
            <span class="font-label-caps text-xs text-secondary font-bold uppercase tracking-wider">Acquisition Sécurisée</span>
            <h3 class="text-lg font-bold text-primary">Intéressé par ce terrain ?</h3>
            <p class="text-xs text-on-surface-variant leading-relaxed">
              Consultez le dossier technique complet ou planifiez une visite sur place avec notre géomètre.
            </p>
          </div>

          <div class="flex flex-col gap-2.5">
            <a 
              :href="`https://wa.me/237698827952?text=Bonjour%20Global%20Service%20Corp%2C%20je%20souhaite%20des%20informations%20sur%20le%20terrain%20%3A%20${encodeURIComponent(terrain.title)}%20(${terrain.refCode})`"
              target="_blank"
              class="bg-[#25D366] hover:bg-[#1ebe57] text-white py-3 px-4 rounded-lg font-label-caps text-xs font-bold flex items-center justify-center gap-2 transition-all shadow text-center"
            >
              <span class="material-symbols-outlined text-lg">chat</span>
              <span>ÉCHANGER SUR WHATSAPP</span>
            </a>

            <button 
              @click="isVisitModalOpen = true"
              class="bg-secondary text-on-secondary py-3 px-4 rounded-lg font-label-caps text-xs font-bold flex items-center justify-center gap-2 hover:bg-secondary/90 transition-colors cursor-pointer shadow text-center"
            >
              <span class="material-symbols-outlined text-lg">calendar_month</span>
              <span>PLANIFIER UNE VISITE SUR SITE</span>
            </button>
          </div>

          <div class="bg-surface-container-low p-3.5 rounded-xl border border-outline-variant/20 space-y-1.5">
            <h4 class="font-label-caps text-[11px] text-primary font-bold uppercase">Documents Requis Acquéreur :</h4>
            <ul class="text-xs text-on-surface-variant space-y-1">
              <li class="flex items-start gap-1.5">
                <span class="material-symbols-outlined text-secondary text-sm mt-0.5">check</span>
                <span>Copie CNI ou passeport valide</span>
              </li>
              <li class="flex items-start gap-1.5">
                <span class="material-symbols-outlined text-secondary text-sm mt-0.5">check</span>
                <span>Attestation de capacité de financement</span>
              </li>
            </ul>
          </div>

          <div class="text-center text-xs text-on-surface-variant pt-1">
            Assistance directe : <a href="tel:+237698827952" class="font-bold text-secondary hover:underline">+237 698 827 952</a>
          </div>

        </div>
      </div>

    </div>

    <!-- Similar Properties (Bottom Cross-sell) -->
    <section class="max-w-container-max mx-auto w-full px-4 md:px-margin-desktop mt-16 pt-10 border-t border-outline-variant/20">
      <div class="flex items-end justify-between mb-6">
        <div>
          <span class="font-label-caps text-xs text-secondary tracking-widest uppercase font-bold mb-1 block">PORTEFEUILLE FONCIER</span>
          <h2 class="text-xl sm:text-2xl font-bold text-primary">Propriétés Similaires</h2>
        </div>
        <NuxtLink to="/vente-de-terrains" class="hidden md:inline-flex items-center gap-1 font-label-caps text-xs text-primary font-bold hover:text-secondary transition-colors">
          <span>VOIR TOUT LE CATALOGUE</span>
          <span class="material-symbols-outlined text-base">arrow_forward</span>
        </NuxtLink>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
        <NuxtLink 
          v-for="sim in similarProperties" 
          :key="sim.id"
          :to="`/terrains/${sim.id}`"
          class="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-outline-variant/30 flex flex-col cursor-pointer group hover:-translate-y-0.5"
        >
          <div class="h-44 w-full relative overflow-hidden bg-surface-container">
            <img 
              :src="sim.image" 
              :alt="sim.title" 
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
            />
            <div class="absolute top-2.5 left-2.5 bg-primary text-on-primary font-label-caps px-2 py-0.5 rounded text-[10px] font-bold">
              {{ sim.badge }}
            </div>
          </div>
          <div class="p-4 flex flex-col gap-1.5 flex-grow justify-between">
            <h3 class="text-sm font-bold text-primary truncate group-hover:text-secondary transition-colors">
              {{ sim.title }}
            </h3>
            <div class="flex justify-between items-center text-xs text-on-surface-variant font-medium pt-2 border-t border-outline-variant/20">
              <span>{{ sim.size }}</span>
              <span class="font-mono-data text-secondary font-bold">{{ sim.price }}</span>
            </div>
          </div>
        </NuxtLink>
      </div>
    </section>

    <!-- Modale "Planifier une Visite Terrain" -->
    <Transition name="modal">
      <div v-if="isVisitModalOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm" @click.self="isVisitModalOpen = false">
        <div class="bg-surface rounded-2xl max-w-md w-full p-6 md:p-8 shadow-2xl border border-outline-variant/30 relative text-on-surface">
          
          <button @click="isVisitModalOpen = false" class="absolute top-4 right-4 text-on-surface-variant hover:text-primary p-1" aria-label="Fermer">
            <span class="material-symbols-outlined">close</span>
          </button>

          <h3 class="text-xl font-bold text-primary mb-1">Planifier une Visite sur Site</h3>
          <p class="text-xs text-on-surface-variant mb-5">
            {{ terrain.title }} ({{ terrain.refCode }})
          </p>

          <form @submit.prevent="submitVisit" class="space-y-4">
            <div>
              <label class="font-label-caps text-[11px] text-on-surface-variant block mb-1">Votre Nom Complet</label>
              <input 
                v-model="visitForm.name"
                class="w-full px-4 py-2.5 border border-outline-variant/60 rounded-lg bg-surface-container-lowest text-on-surface text-xs md:text-sm focus:border-secondary focus:ring-1 focus:ring-secondary outline-none" 
                placeholder="Ex: Christian Etoa" 
                type="text"
                required
              />
            </div>

            <div>
              <label class="font-label-caps text-[11px] text-on-surface-variant block mb-1">Numéro de Téléphone (Orange / MTN)</label>
              <input 
                v-model="visitForm.phone"
                class="w-full px-4 py-2.5 border border-outline-variant/60 rounded-lg bg-surface-container-lowest text-on-surface text-xs md:text-sm focus:border-secondary focus:ring-1 focus:ring-secondary outline-none font-mono-data" 
                placeholder="+237 6XX XX XX XX" 
                type="tel"
                required
              />
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="font-label-caps text-[11px] text-on-surface-variant block mb-1">Date Souhaitée</label>
                <input 
                  v-model="visitForm.date"
                  class="w-full px-3 py-2.5 border border-outline-variant/60 rounded-lg bg-surface-container-lowest text-on-surface text-xs focus:border-secondary focus:ring-1 focus:ring-secondary outline-none" 
                  type="date"
                  required
                />
              </div>

              <div>
                <label class="font-label-caps text-[11px] text-on-surface-variant block mb-1">Créneau Horaire</label>
                <select 
                  v-model="visitForm.time"
                  class="w-full px-3 py-2.5 border border-outline-variant/60 rounded-lg bg-surface-container-lowest text-on-surface text-xs focus:border-secondary focus:ring-1 focus:ring-secondary outline-none"
                >
                  <option value="Matin (09h - 12h)">Matin (09h - 12h)</option>
                  <option value="Après-midi (14h - 17h)">Après-midi (14h - 17h)</option>
                </select>
              </div>
            </div>

            <button 
              type="submit" 
              :disabled="isSubmittingVisit"
              class="w-full py-3.5 bg-secondary text-on-secondary font-label-caps text-xs font-bold rounded-lg hover:bg-secondary/90 transition-colors cursor-pointer shadow-md disabled:opacity-50 mt-2"
            >
              <span v-if="isSubmittingVisit" class="material-symbols-outlined text-sm animate-spin mr-1">sync</span>
              <span>{{ isSubmittingVisit ? 'ENREGISTREMENT...' : 'CONFIRMER MA DEMANDE DE VISITE' }}</span>
            </button>

            <div v-if="visitSubmitStatus === 'success'" class="p-3 bg-green-50 border border-green-200 text-green-800 rounded-lg text-xs flex items-center gap-2">
              <span class="material-symbols-outlined text-green-600 text-sm">check_circle</span>
              <span>Rendez-vous pré-enregistré ! Notre géomètre vous contacte pour confirmer.</span>
            </div>
          </form>

        </div>
      </div>
    </Transition>

  </div>
</template>

<style scoped>
/* Page Détail Terrain Ergonomie Optimale */
</style>
