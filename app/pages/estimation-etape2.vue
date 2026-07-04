<script setup>
import { computed } from 'vue'

definePageMeta({
  layout: false
})

const form = useState('estimation-form', () => ({
  projectType: 'scan3d',
  address: '',
  gps: '',
  terrainType: '',
  areaValue: '',
  areaUnit: 'ha'
}))

// Compute a dynamic hint based on the selected project type from step 1
const projectTypeHint = computed(() => {
    switch(form.value.projectType) {
        case 'scan3d': return "Pour un scan 3D LiDAR, la nature du relief et l'encombrement sont essentiels pour évaluer le temps de captation."
        case 'photogrammetrie': return "Pour la photogrammétrie par drone, veuillez vérifier si le site est situé dans une zone de survol réglementée (aéroport, zone urbaine dense)."
        case 'topographie': return "Pour la topographie classique, l'accessibilité globale du site et la densité de la végétation sont des facteurs clés."
        case 'geniecivil': return "Pour l'étude de génie civil, la superficie exacte et le type de sol nous aideront à pré-dimensionner l'intervention."
        default: return ""
    }
})
</script>

<template>
  <div class="bg-surface-bright text-on-surface font-body-md min-h-screen flex flex-col antialiased topo-bg">
    <!-- Top Navigation -->
    <header class="bg-surface-bright dark:bg-inverse-surface w-full border-b border-outline-variant shadow-sm z-50">
        <div class="flex justify-between items-center h-16 px-gutter max-w-container-max mx-auto">
            <div class="flex items-center gap-2">
                <NuxtLink to="/">
                    <img src="/logo.png" alt="Geomatic Surveys" class="h-16 md:h-20 w-auto object-contain" />
                </NuxtLink>
            </div>
            <div class="text-on-surface-variant text-label-caps font-label-caps flex items-center gap-2">
                <span class="material-symbols-outlined text-sm">lock</span> Secure Session
            </div>
        </div>
    </header>

    <!-- Main Content Canvas -->
    <main class="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-stack-xl flex flex-col items-center">
        <!-- Stepper -->
        <div class="w-full max-w-3xl mb-stack-lg">
            <div class="flex items-center justify-between relative">
                <div class="absolute left-0 top-1/2 -translate-y-1/2 w-full h-px bg-outline-variant z-0"></div>
                <div class="absolute left-0 top-1/2 -translate-y-1/2 w-1/3 h-[2px] bg-secondary z-0"></div>
                <!-- Step 1 (Completed) -->
                <div class="relative z-10 flex flex-col items-center gap-2">
                    <div class="w-8 h-8 rounded-full bg-secondary text-on-secondary flex items-center justify-center">
                        <span class="material-symbols-outlined text-sm">check</span>
                    </div>
                    <span class="font-label-caps text-label-caps text-on-surface">Client Info</span>
                </div>
                <!-- Step 2 (Active) -->
                <div class="relative z-10 flex flex-col items-center gap-2">
                    <div class="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center pulse-dot">
                        <span class="font-mono-data text-mono-data">2</span>
                    </div>
                    <span class="font-label-caps text-label-caps text-primary">Détails du Site</span>
                </div>
                <!-- Step 3 (Pending) -->
                <div class="relative z-10 flex flex-col items-center gap-2">
                    <div class="w-8 h-8 rounded-full bg-surface-container-highest text-on-surface-variant flex items-center justify-center border border-outline-variant">
                        <span class="font-mono-data text-mono-data">3</span>
                    </div>
                    <span class="font-label-caps text-label-caps text-on-surface-variant">Services</span>
                </div>
                <!-- Step 4 (Pending) -->
                <div class="relative z-10 flex flex-col items-center gap-2">
                    <div class="w-8 h-8 rounded-full bg-surface-container-highest text-on-surface-variant flex items-center justify-center border border-outline-variant">
                        <span class="font-mono-data text-mono-data">4</span>
                    </div>
                    <span class="font-label-caps text-label-caps text-on-surface-variant">Devis</span>
                </div>
            </div>
        </div>

        <!-- Form Area -->
        <div class="w-full max-w-4xl bg-surface-container-lowest bento-card p-stack-md rounded-lg">
            <div class="mb-stack-md border-b border-outline-variant pb-stack-sm">
                <h1 class="font-headline-md text-headline-md text-primary mb-2">Détails du Site d'Intervention</h1>
                <p class="font-body-md text-body-md text-on-surface-variant">
                    Veuillez fournir les coordonnées précises et les caractéristiques topographiques du site pour une évaluation géospatiale préliminaire.
                </p>
                <!-- Dynamic Hint from Step 1 Choice -->
                <div v-if="projectTypeHint" class="mt-4 p-3 bg-secondary-fixed/10 border border-secondary/20 rounded-sm flex items-start gap-2">
                    <span class="material-symbols-outlined text-secondary text-sm mt-0.5">info</span>
                    <span class="font-body-sm text-body-sm text-secondary">{{ projectTypeHint }}</span>
                </div>
            </div>
            
            <form class="grid grid-cols-1 md:grid-cols-2 gap-stack-md">
                <!-- Location Info -->
                <div class="col-span-1 md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-stack-md">
                    <div class="flex flex-col gap-2">
                        <label class="font-label-caps text-label-caps text-primary flex items-center gap-2">
                            <span class="material-symbols-outlined text-sm">location_on</span> Adresse du Projet
                        </label>
                        <input v-model="form.address" class="w-full bg-surface border border-outline-variant rounded-sm px-4 py-2 font-body-md text-body-md focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-colors" placeholder="Ex: ZI Nord, Secteur B..." type="text"/>
                    </div>
                    <div class="flex flex-col gap-2">
                        <label class="font-label-caps text-label-caps text-primary flex items-center gap-2">
                            <span class="material-symbols-outlined text-sm">my_location</span> Coordonnées GPS (Optionnel)
                        </label>
                        <input v-model="form.gps" class="w-full bg-surface border border-outline-variant rounded-sm px-4 py-2 font-mono-data text-mono-data focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-colors" placeholder="Lat: 48.8566, Long: 2.3522" type="text"/>
                    </div>
                </div>

                <!-- Terrain & Area -->
                <div class="flex flex-col gap-2">
                    <label class="font-label-caps text-label-caps text-primary flex items-center gap-2">
                        <span class="material-symbols-outlined text-sm">landscape</span> Type de Terrain
                    </label>
                    <select v-model="form.terrainType" class="w-full bg-surface border border-outline-variant rounded-sm px-4 py-2 font-body-md text-body-md focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-colors appearance-none">
                        <option value="">Sélectionner un type...</option>
                        <option value="flat">Plat / Aménagé</option>
                        <option value="hilly">Accidenté / Relief complexe</option>
                        <option value="urban">Urbain Dense</option>
                        <option value="industrial">Zone Industrielle (avec obstacles)</option>
                    </select>
                </div>
                <div class="flex flex-col gap-2">
                    <label class="font-label-caps text-label-caps text-primary flex items-center gap-2">
                        <span class="material-symbols-outlined text-sm">square_foot</span> Superficie Estimatée
                    </label>
                    <div class="flex border border-outline-variant rounded-sm focus-within:border-secondary focus-within:ring-1 focus-within:ring-secondary transition-colors bg-surface">
                        <input v-model="form.areaValue" class="w-full bg-transparent border-none px-4 py-2 font-mono-data text-mono-data focus:ring-0" placeholder="0.00" type="number"/>
                        <select v-model="form.areaUnit" class="bg-surface-container-high border-l border-outline-variant px-3 py-2 font-label-caps text-label-caps text-on-surface-variant focus:outline-none">
                            <option value="ha">Hectares (ha)</option>
                            <option value="m2">Mètres carrés (m²)</option>
                        </select>
                    </div>
                </div>

                <!-- Map Placeholder -->
                <div class="col-span-1 md:col-span-2 mt-4">
                    <label class="font-label-caps text-label-caps text-primary mb-2 flex items-center gap-2">
                        <span class="material-symbols-outlined text-sm">map</span> Aperçu Cartographique
                    </label>
                    <div class="w-full h-64 border border-outline-variant rounded-sm overflow-hidden relative bg-surface-container-highest flex items-center justify-center group cursor-crosshair">
                        <!-- Simulated map background -->
                        <div class="absolute inset-0 bg-cover bg-center opacity-60 mix-blend-multiply" style="background-image: url('/images/urban.png')"></div>
                        
                        <!-- Crosshair UI -->
                        <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div class="w-8 h-8 border-2 border-secondary rounded-full opacity-50"></div>
                            <div class="absolute w-12 h-px bg-secondary opacity-50"></div>
                            <div class="absolute h-12 w-px bg-secondary opacity-50"></div>
                            <div class="w-2 h-2 bg-secondary rounded-full"></div>
                        </div>
                        
                        <div class="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                            <div class="bg-surface-container-lowest/90 backdrop-blur border border-outline-variant px-3 py-1 rounded-sm font-mono-data text-[10px] text-on-surface-variant">
                                LAT: --.---- | LNG: --.----
                            </div>
                            <button class="bg-secondary text-on-primary rounded-sm p-2 flex items-center justify-center hover:bg-opacity-90 transition-opacity shadow-sm" type="button">
                                <span class="material-symbols-outlined text-sm">center_focus_strong</span>
                            </button>
                        </div>
                    </div>
                    <p class="font-body-sm text-body-sm text-on-surface-variant mt-2 text-right">Cliquez sur la carte pour définir les limites du site.</p>
                </div>
            </form>
        </div>

        <!-- Action Buttons -->
        <div class="w-full max-w-4xl flex flex-col-reverse sm:flex-row justify-between items-center gap-4 mt-stack-md">
            <NuxtLink to="/estimation" class="w-full sm:w-auto justify-center px-6 py-4 sm:py-3 border border-outline-variant text-primary font-label-caps text-label-caps rounded-sm hover:bg-surface-container-low transition-colors flex items-center gap-2">
                <span class="material-symbols-outlined text-[18px]">arrow_back</span> Précédent
            </NuxtLink>
            <NuxtLink to="/estimation-etape3" class="w-full sm:w-auto justify-center px-6 py-4 sm:py-3 bg-primary text-on-primary font-label-caps text-label-caps rounded-sm hover:bg-opacity-90 transition-colors flex items-center gap-2 shadow-sm inline-flex">
                Continuer <span class="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform" data-icon="arrow_forward">arrow_forward</span>
            </NuxtLink>
        </div>
    </main>

    <!-- Footer -->
    <footer class="bg-surface-container-low dark:bg-tertiary-container w-full border-t border-outline-variant mt-auto">
        <div class="flex flex-col md:flex-row justify-between items-center py-stack-md px-gutter max-w-container-max mx-auto opacity-80 gap-4">
            <div class="font-headline-sm text-headline-sm text-primary mb-4 md:mb-0 flex items-center justify-center gap-2">
                <NuxtLink to="/">
                    <img src="/logo.png" alt="Geomatic Surveys" class="h-16 w-auto object-contain" />
                </NuxtLink>
            </div>
            <div class="text-on-surface dark:text-on-tertiary-container font-body-sm text-body-sm text-center md:text-left mb-4 md:mb-0">
                © 2024 Geomatic Surveys. Geospatial Precision Guaranteed.
            </div>
            <div class="flex flex-wrap justify-center md:justify-end gap-4">
                <a class="text-on-surface-variant hover:underline font-body-sm text-body-sm font-label-caps text-label-caps" href="#">Privacy Policy</a>
                <a class="text-on-surface-variant hover:underline font-body-sm text-body-sm font-label-caps text-label-caps" href="#">Terms of Service</a>
                <a class="text-on-surface-variant hover:underline font-body-sm text-body-sm font-label-caps text-label-caps" href="#">Compliance</a>
                <a class="text-on-surface-variant hover:underline font-body-sm text-body-sm font-label-caps text-label-caps" href="#">Safety</a>
            </div>
        </div>
    </footer>
  </div>
</template>

<style scoped>
.topo-bg {
    background-image: repeating-linear-gradient(45deg, rgba(116, 119, 127, 0.05) 25%, transparent 25%, transparent 75%, rgba(116, 119, 127, 0.05) 75%, rgba(116, 119, 127, 0.05)), repeating-linear-gradient(45deg, rgba(116, 119, 127, 0.05) 25%, transparent 25%, transparent 75%, rgba(116, 119, 127, 0.05) 75%, rgba(116, 119, 127, 0.05));
    background-position: 0 0, 10px 10px;
    background-size: 20px 20px;
}
.bento-card {
    border: 1px solid #c5c6cc;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    position: relative;
    overflow: hidden;
}
.bento-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 10px 25px -5px rgba(0, 31, 63, 0.1);
}
.bento-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 4px;
    background-color: #006a65;
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.3s ease;
}
.bento-card:hover::before {
    transform: scaleX(1);
}
.pulse-dot {
    position: relative;
}
.pulse-dot::after {
    content: '';
    position: absolute;
    top: -4px;
    left: -4px;
    right: -4px;
    bottom: -4px;
    border-radius: 50%;
    background-color: #006a65;
    opacity: 0.4;
    animation: pulse 2s infinite cubic-bezier(0.4, 0, 0.2, 1);
    z-index: -1;
}
@keyframes pulse {
    0% { transform: scale(1); opacity: 0.4; }
    50% { transform: scale(1.5); opacity: 0; }
    100% { transform: scale(1); opacity: 0; }
}
</style>
