<script setup>
import { computed, ref } from 'vue'

useHead({
  title: 'Localisation & Superficie de votre Terrain (Étape 2)'
})

useSeoMeta({
  title: 'Localisation & Superficie de votre Terrain (Étape 2)',
  description: 'Étape 2 du simulateur de devis topographique : indiquez l\'emplacement et la superficie de votre terrain au Cameroun.',
  robots: 'noindex, follow'
})

const form = useState('estimation-form', () => ({
  projectType: 'topographie',
  address: '',
  gps: '4.0511° N, 9.7679° E (Douala)',
  terrainType: 'flat',
  areaValue: '',
  areaUnit: 'm2',
  deliverables: ['2d_plans'],
  urgency: 'standard'
}))

// Position du marqueur sur la carte simulée (en %)
const markerPos = ref({ x: 50, y: 50 })
const mapFeedback = ref('Cliquez sur la carte ou choisissez une ville pour ajuster la position du terrain.')

// Villes rapides camerounaises
const setQuickLocation = (cityName, lat, lng, x, y) => {
  form.value.gps = `Lat: ${lat}, Long: ${lng} (${cityName})`
  if (!form.value.address) {
    form.value.address = `${cityName}, Cameroun`
  }
  markerPos.value = { x, y }
  mapFeedback.value = `Repère placé sur : ${cityName}`
}

const handleMapClick = (event) => {
  const rect = event.currentTarget.getBoundingClientRect()
  const x = Math.round(((event.clientX - rect.left) / rect.width) * 100)
  const y = Math.round(((event.clientY - rect.top) / rect.height) * 100)
  
  markerPos.value = { x, y }
  // Simulation de coordonnées précises autour de la zone
  const simulatedLat = (4.0511 + (50 - y) * 0.005).toFixed(4)
  const simulatedLng = (9.7679 + (x - 50) * 0.005).toFixed(4)
  
  form.value.gps = `Lat: ${simulatedLat}° N, Long: ${simulatedLng}° E`
  mapFeedback.value = `Position GPS actualisée : ${form.value.gps}`
}

// Conseil dynamique clair selon le projet
const projectTypeHint = computed(() => {
    switch(form.value.projectType) {
        case 'scan3d': return "Pour un scan 3D ou relevé de bâtiment, la précision de l'adresse et le nombre de niveaux (R+...) nous aideront à calibrer le nombre de stations laser."
        case 'photogrammetrie': return "Pour une captation par drone, la superficie estimée et la présence d'arbres denses permettent de prévoir l'autonomie et les autorisations de vol nécessaires."
        case 'topographie': return "Pour un bornage ou levé topographique, l'accessibilité du site (routes praticables) est un élément clé de rapidité d'intervention."
        case 'geniecivil': return "Pour les études de génie civil et VRD, la superficie globale et la nature du sol permettront de dimensionner les sondages géotechniques."
        default: return ""
    }
})
</script>

<template>
  <div class="bg-surface text-on-surface font-body-md min-h-screen flex flex-col antialiased">
    <!-- Main Content Canvas -->
    <main class="flex-grow pt-8 pb-stack-xl px-4 md:px-margin-desktop w-full max-w-container-max mx-auto">
        
        <!-- Header -->
        <div class="mb-6">
            <div class="inline-flex items-center gap-2 mb-2 bg-secondary/10 text-secondary px-2.5 py-1 rounded text-xs font-semibold">
                <span class="w-2 h-2 rounded-full bg-secondary"></span>
                <span>ÉTAPE 2 SUR 4 • LOCALISATION & TERRAIN</span>
            </div>
            <h1 class="font-headline-md text-headline-md text-primary font-bold">Où se situe votre terrain ou chantier ?</h1>
            <p class="font-body-md text-on-surface-variant max-w-2xl text-sm md:text-base">
                Renseignez la ville, le quartier ou positionnez le repère sur la carte pour nous aider à évaluer la logistique sur place.
            </p>
        </div>

        <!-- Unified Stepper Progress Bar -->
        <div class="bg-surface-container-lowest border border-outline-variant rounded p-3 md:p-4 mb-6 flex items-center justify-between overflow-x-auto shadow-sm">
            <!-- Step 1 (Completed) -->
            <NuxtLink to="/estimation" class="flex items-center gap-2 text-secondary font-semibold whitespace-nowrap hover:underline">
                <span class="w-6 h-6 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-mono-data text-xs">
                    <span class="material-symbols-outlined text-[14px]">check</span>
                </span>
                <span class="text-xs md:text-sm font-label-caps uppercase">1. Type de Projet</span>
            </NuxtLink>
            <div class="h-px w-6 md:w-12 bg-secondary shrink-0"></div>
            <!-- Step 2 (Active) -->
            <div class="flex items-center gap-2 text-secondary font-semibold border-b-2 border-secondary pb-1 whitespace-nowrap">
                <span class="w-6 h-6 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-mono-data text-xs">2</span>
                <span class="text-xs md:text-sm font-label-caps uppercase">Détails du Terrain</span>
            </div>
            <div class="h-px w-6 md:w-12 bg-outline-variant shrink-0"></div>
            <!-- Step 3 -->
            <div class="flex items-center gap-2 text-on-surface-variant/70 whitespace-nowrap">
                <span class="w-6 h-6 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center font-mono-data text-xs">3</span>
                <span class="text-xs md:text-sm font-label-caps uppercase">Livrables & Délais</span>
            </div>
            <div class="h-px w-6 md:w-12 bg-outline-variant shrink-0"></div>
            <!-- Step 4 -->
            <div class="flex items-center gap-2 text-on-surface-variant/70 whitespace-nowrap">
                <span class="w-6 h-6 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center font-mono-data text-xs">4</span>
                <span class="text-xs md:text-sm font-label-caps uppercase">Devis & Contact</span>
            </div>
        </div>

        <!-- Form Area -->
        <div class="bg-surface-container-lowest border border-outline-variant p-6 md:p-8 rounded shadow-sm">
            
            <!-- Dynamic Hint -->
            <div v-if="projectTypeHint" class="mb-6 p-3.5 bg-secondary/10 border border-secondary/20 rounded flex items-start gap-2.5">
                <span class="material-symbols-outlined text-secondary text-base mt-0.5">lightbulb</span>
                <span class="font-body-sm text-xs md:text-sm text-secondary font-medium">{{ projectTypeHint }}</span>
            </div>
            
            <form class="grid grid-cols-1 md:grid-cols-2 gap-6" @submit.prevent>
                <!-- Location Info -->
                <div class="flex flex-col gap-2">
                    <label class="font-label-caps text-xs text-primary font-bold flex items-center gap-1.5 uppercase">
                        <span class="material-symbols-outlined text-sm text-secondary">location_on</span>
                        Ville, Quartier ou Lieu-dit *
                    </label>
                    <input 
                        v-model="form.address" 
                        class="w-full bg-surface border border-outline-variant rounded px-3.5 py-2.5 text-sm focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-colors" 
                        placeholder="Ex: Douala PK14, Yaoundé Bastos, Kribi..." 
                        type="text"
                        required
                    />
                </div>

                <div class="flex flex-col gap-2">
                    <label class="font-label-caps text-xs text-primary font-bold flex items-center gap-1.5 uppercase">
                        <span class="material-symbols-outlined text-sm text-secondary">my_location</span>
                        Coordonnées GPS (automatique ou manuel)
                    </label>
                    <input 
                        v-model="form.gps" 
                        class="w-full bg-surface border border-outline-variant rounded px-3.5 py-2.5 font-mono-data text-xs focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-colors" 
                        placeholder="Ex: 4.0511° N, 9.7679° E" 
                        type="text"
                    />
                </div>

                <!-- Terrain & Area -->
                <div class="flex flex-col gap-2">
                    <label class="font-label-caps text-xs text-primary font-bold flex items-center gap-1.5 uppercase">
                        <span class="material-symbols-outlined text-sm text-secondary">landscape</span>
                        Relief et Type de Terrain
                    </label>
                    <select v-model="form.terrainType" class="w-full bg-surface border border-outline-variant rounded px-3.5 py-2.5 text-sm focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-colors">
                        <option value="flat">Terrain Plat / Facile d'accès</option>
                        <option value="hilly">Relief accidenté / Colline / Pente forte</option>
                        <option value="urban">Zone Urbaine dense / Bâtiments mitoyens</option>
                        <option value="wetland">Zone marécageuse / Bas-fond / Bord d'eau</option>
                        <option value="industrial">Zone industrielle / Chantier actif</option>
                    </select>
                </div>

                <div class="flex flex-col gap-2">
                    <label class="font-label-caps text-xs text-primary font-bold flex items-center gap-1.5 uppercase">
                        <span class="material-symbols-outlined text-sm text-secondary">square_foot</span>
                        Superficie Approximative (si connue)
                    </label>
                    <div class="flex border border-outline-variant rounded focus-within:border-secondary focus-within:ring-1 focus-within:ring-secondary transition-colors bg-surface overflow-hidden">
                        <input 
                            v-model="form.areaValue" 
                            class="w-full bg-transparent border-none px-3.5 py-2.5 font-mono-data text-sm focus:ring-0 focus:outline-none" 
                            placeholder="Ex: 500 ou 2" 
                            type="number"
                            step="any"
                        />
                        <select v-model="form.areaUnit" class="bg-surface-container-high border-l border-outline-variant px-3 py-2 text-xs font-semibold text-on-surface-variant focus:outline-none">
                            <option value="m2">Mètres carrés (m²)</option>
                            <option value="ha">Hectares (ha)</option>
                            <option value="lots">Lots (de 500m²)</option>
                        </select>
                    </div>
                </div>

                <!-- Interactive Map Picker -->
                <div class="col-span-1 md:col-span-2 mt-2">
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                        <label class="font-label-caps text-xs text-primary font-bold flex items-center gap-1.5 uppercase">
                            <span class="material-symbols-outlined text-sm text-secondary">map</span>
                            Localisation sur la carte (cliquez pour pointer votre site)
                        </label>
                        <div class="flex items-center gap-1.5 flex-wrap">
                            <span class="text-xs text-on-surface-variant mr-1">Raccourcis :</span>
                            <button type="button" @click="setQuickLocation('Douala (Bonamoussadi)', '4.0811° N', '9.7379° E', 45, 55)" class="px-2 py-1 text-xs rounded bg-surface-container-high hover:bg-secondary hover:text-on-secondary transition-colors">Douala</button>
                            <button type="button" @click="setQuickLocation('Yaoundé', '3.8480° N', '11.5021° E', 60, 40)" class="px-2 py-1 text-xs rounded bg-surface-container-high hover:bg-secondary hover:text-on-secondary transition-colors">Yaoundé</button>
                            <button type="button" @click="setQuickLocation('Kribi', '2.9375° N', '9.9077° E', 40, 75)" class="px-2 py-1 text-xs rounded bg-surface-container-high hover:bg-secondary hover:text-on-secondary transition-colors">Kribi</button>
                            <button type="button" @click="setQuickLocation('Bafoussam', '5.4777° N', '10.4176° E', 50, 25)" class="px-2 py-1 text-xs rounded bg-surface-container-high hover:bg-secondary hover:text-on-secondary transition-colors">Bafoussam</button>
                        </div>
                    </div>

                    <div 
                        @click="handleMapClick"
                        class="w-full h-56 md:h-64 border border-outline-variant rounded overflow-hidden relative bg-surface-container-highest flex items-center justify-center cursor-crosshair group shadow-inner"
                    >
                        <!-- Simulated map background -->
                        <div class="absolute inset-0 bg-cover bg-center opacity-70 mix-blend-multiply transition-transform group-hover:scale-[1.01]" style="background-image: url('/images/urban.png')"></div>
                        <div class="absolute inset-0 bg-primary/10"></div>
                        
                        <!-- Dynamic Pin Marker placed on Click -->
                        <div 
                            class="absolute -translate-x-1/2 -translate-y-full transition-all duration-300 pointer-events-none z-20 flex flex-col items-center"
                            :style="{ left: `${markerPos.x}%`, top: `${markerPos.y}%` }"
                        >
                            <div class="bg-primary text-on-primary text-[10px] font-bold px-2 py-0.5 rounded shadow whitespace-nowrap mb-1 flex items-center gap-1 border border-secondary">
                                <span class="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse"></span>
                                Site sélectionné
                            </div>
                            <span class="material-symbols-outlined text-secondary text-3xl drop-shadow-md">location_on</span>
                        </div>
                        
                        <div class="absolute bottom-3 left-3 right-3 flex justify-between items-center z-10">
                            <div class="bg-surface-container-lowest/95 backdrop-blur border border-outline-variant px-3 py-1.5 rounded text-xs font-mono-data text-primary shadow-sm flex items-center gap-2">
                                <span class="material-symbols-outlined text-secondary text-sm">radar</span>
                                <span>{{ form.gps }}</span>
                            </div>
                            <div class="bg-surface-container-lowest/90 backdrop-blur border border-outline-variant px-2.5 py-1 rounded text-[11px] text-on-surface-variant hidden sm:block">
                                Cliquez n'importe où pour déplacer le repère
                            </div>
                        </div>
                    </div>
                    <p class="font-body-sm text-xs text-on-surface-variant mt-2 text-right italic">{{ mapFeedback }}</p>
                </div>
            </form>
        </div>

        <!-- Action Buttons -->
        <div class="w-full flex flex-col-reverse sm:flex-row justify-between items-center gap-4 mt-6">
            <NuxtLink to="/estimation" class="w-full sm:w-auto justify-center px-6 py-3.5 border border-outline-variant text-primary font-label-caps text-label-caps rounded hover:bg-surface-container-low transition-colors flex items-center gap-2">
                <span class="material-symbols-outlined text-[18px]">arrow_back</span> Étape 1 (Type de Projet)
            </NuxtLink>
            <NuxtLink to="/estimation-etape3" class="w-full sm:w-auto justify-center px-8 py-3.5 bg-primary text-on-primary font-label-caps text-label-caps rounded hover:bg-secondary transition-all flex items-center gap-2 shadow-sm">
                Continuer vers les Livrables (Étape 3/4)
                <span class="material-symbols-outlined text-[18px]">arrow_forward</span>
            </NuxtLink>
        </div>
    </main>
  </div>
</template>

<style scoped>
/* Page Estimation Etape 2 */
</style>


