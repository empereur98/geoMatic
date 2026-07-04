<script setup>
import { computed } from 'vue'

// Define reactive state globally across the estimation flow
const form = useState('estimation-form', () => ({
  projectType: 'scan3d',
  address: '',
  gps: '',
  terrainType: '',
  areaValue: '',
  areaUnit: 'ha'
}))

// Project Type Options
const projectTypes = [
    {
        id: 'topographie',
        title: 'Topographie',
        desc: 'Relevés terrestres haute précision, implantations, et modélisation de terrain existant.',
        icon: 'landscape'
    },
    {
        id: 'scan3d',
        title: 'Scan 3D LiDAR',
        desc: 'Acquisition de nuages de points denses pour environnements complexes et as-built.',
        icon: 'radar'
    },
    {
        id: 'photogrammetrie',
        title: 'Photogrammétrie',
        desc: 'Captation aérienne par drone pour orthophotoplans et modèles numériques de surface.',
        icon: 'flight_takeoff'
    },
    {
        id: 'geniecivil',
        title: 'Étude de Génie Civil',
        desc: 'Conception d\'infrastructures, calculs de volumes, et planification spatiale.',
        icon: 'architecture'
    }
]

const canContinue = computed(() => form.value.projectType !== null && form.value.projectType !== '')

</script>

<template>
  <div class="bg-surface text-on-surface font-body-md antialiased min-h-screen flex flex-col">

    <!-- Main Content Canvas -->
    <main class="flex-grow pt-[80px] pb-stack-xl">
        <!-- Page Header -->
        <header class="bg-surface-container-lowest border-b border-outline-variant py-stack-lg relative overflow-hidden">
            <div class="absolute inset-0 topo-bg opacity-30"></div>
            <div class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative z-10 flex items-center justify-between">
                <div>
                    <h1 class="font-display-lg text-display-lg md:text-display-lg font-bold text-primary mb-stack-xs">Estimation de Projet</h1>
                    <p class="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">Configurez vos besoins en ingénierie de précision pour obtenir une évaluation technique préliminaire.</p>
                </div>
                <div class="hidden lg:flex items-center space-x-2 text-secondary bg-secondary-fixed/20 px-4 py-2 rounded-sm border border-secondary/20">
                    <div class="w-2 h-2 rounded-full bg-secondary pulse-dot"></div>
                    <span class="font-mono-data text-mono-data">SYSTÈME ACTIF</span>
                </div>
            </div>
        </header>

        <div class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mt-stack-md lg:mt-stack-xl">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
                <!-- Main Form Area -->
                <div class="lg:col-span-8 space-y-stack-md">
                    <!-- Progress Bar -->
                    <div class="bg-surface-container-lowest border border-outline-variant rounded-sm p-4 flex justify-between items-center overflow-x-auto">
                        <div class="flex items-center space-x-2 step-active px-2 pb-1 whitespace-nowrap">
                            <span class="w-6 h-6 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-label-caps text-[10px]">1</span>
                            <span class="font-label-caps text-label-caps">Type de Projet</span>
                        </div>
                        <div class="h-[1px] w-8 bg-outline-variant hidden sm:block"></div>
                        <div class="flex items-center space-x-2 step-inactive px-2 pb-1 whitespace-nowrap">
                            <span class="w-6 h-6 rounded-full bg-surface-variant text-on-surface-variant flex items-center justify-center font-label-caps text-[10px]">2</span>
                            <span class="font-label-caps text-label-caps">Détails du Site</span>
                        </div>
                        <div class="h-[1px] w-8 bg-outline-variant hidden sm:block"></div>
                        <div class="flex items-center space-x-2 step-inactive px-2 pb-1 whitespace-nowrap">
                            <span class="w-6 h-6 rounded-full bg-surface-variant text-on-surface-variant flex items-center justify-center font-label-caps text-[10px]">3</span>
                            <span class="font-label-caps text-label-caps">Services</span>
                        </div>
                        <div class="h-[1px] w-8 bg-outline-variant hidden sm:block"></div>
                        <div class="flex items-center space-x-2 step-inactive px-2 pb-1 whitespace-nowrap">
                            <span class="w-6 h-6 rounded-full bg-surface-variant text-on-surface-variant flex items-center justify-center font-label-caps text-[10px]">4</span>
                            <span class="font-label-caps text-label-caps">Contact</span>
                        </div>
                    </div>

                    <!-- Step 1 View: Selection Cards -->
                    <div class="bg-surface-container-lowest border border-outline-variant rounded-sm p-stack-md">
                        <h2 class="font-headline-sm text-headline-sm mb-6">Sélectionnez la nature principale de l'intervention</h2>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            
                            <!-- Dynamic Cards based on Data Array -->
                            <label 
                                v-for="pt in projectTypes" 
                                :key="pt.id" 
                                class="cursor-pointer relative"
                            >
                                <input 
                                    v-model="form.projectType" 
                                    :value="pt.id" 
                                    class="sr-only" 
                                    name="project_type" 
                                    type="radio"
                                />
                                
                                <div :class="[
                                    'bento-card border rounded-sm p-4 h-full flex flex-col',
                                    form.projectType === pt.id 
                                        ? 'border-secondary border-t-4 bg-secondary-fixed/5 shadow-sm' 
                                        : 'border-outline-variant border-t-1 bg-surface-container-lowest'
                                ]">
                                    <div class="flex justify-between items-start mb-4">
                                        <!-- Icon Container -->
                                        <div :class="[
                                            'p-2 rounded-sm border transition-colors',
                                            form.projectType === pt.id
                                                ? 'bg-secondary-fixed border-secondary text-on-secondary-fixed'
                                                : 'bg-surface-container-low border-outline-variant text-primary'
                                        ]">
                                            <span class="material-symbols-outlined">{{ pt.icon }}</span>
                                        </div>
                                        <!-- Checkmark -->
                                        <div :class="[
                                            'w-5 h-5 rounded-full border flex items-center justify-center transition-colors',
                                            form.projectType === pt.id
                                                ? 'border-secondary bg-secondary'
                                                : 'border-outline-variant bg-transparent'
                                        ]">
                                            <span :class="['material-symbols-outlined text-on-secondary text-[14px] transition-opacity', form.projectType === pt.id ? 'opacity-100' : 'opacity-0']">check</span>
                                        </div>
                                    </div>
                                    <h3 class="font-headline-sm text-headline-sm text-primary mb-2">{{ pt.title }}</h3>
                                    <p class="font-body-sm text-body-sm text-on-surface-variant flex-grow">{{ pt.desc }}</p>
                                </div>
                            </label>

                        </div>
                    </div>
                    
                    <!-- Navigation Buttons -->
                    <div class="flex flex-col-reverse sm:flex-row justify-between items-center gap-4 pt-4 w-full">
                        <NuxtLink to="/solutions" class="w-full sm:w-auto justify-center px-6 py-4 sm:py-3 border border-outline-variant text-primary font-label-caps text-label-caps rounded-sm hover:bg-surface-container-low transition-colors inline-flex items-center space-x-2">
                            <span class="material-symbols-outlined text-[18px]">arrow_back</span>
                            <span>Précédent</span>
                        </NuxtLink>
                        
                        <NuxtLink 
                            :to="canContinue ? '/estimation-etape2' : ''" 
                            :class="[
                                'w-full sm:w-auto justify-center px-6 py-4 sm:py-3 rounded-sm font-label-caps text-label-caps flex items-center space-x-2 transition-colors inline-flex',
                                canContinue ? 'bg-primary text-on-primary hover:bg-secondary cursor-pointer' : 'bg-surface-variant text-on-surface-variant opacity-50 cursor-not-allowed'
                            ]"
                            @click="(e) => { if (!canContinue) e.preventDefault() }"
                        >
                            <span>Continuer</span>
                            <span class="material-symbols-outlined text-[18px]" data-icon="arrow_forward">arrow_forward</span>
                        </NuxtLink>
                    </div>
                </div>

                <!-- Sidebar -->
                <div class="lg:col-span-4 space-y-stack-md mt-8 lg:mt-0">
                    <div class="bg-surface-container-lowest border border-outline-variant rounded-sm p-6 sticky top-24">
                        <h3 class="font-headline-sm text-headline-sm text-primary mb-6 flex items-center">
                            <span class="material-symbols-outlined mr-2 text-secondary" data-icon="shield">shield</span>
                            Pourquoi GSC ?
                        </h3>
                        <div class="space-y-6">
                            <div class="flex items-start">
                                <div class="bg-surface-container-low p-1 rounded-sm border border-outline-variant mr-3 mt-1">
                                    <span class="material-symbols-outlined text-primary text-[20px]" data-icon="verified">verified</span>
                                </div>
                                <div>
                                    <h4 class="font-label-caps text-label-caps text-primary mb-1">Certifications ISO</h4>
                                    <p class="font-body-sm text-body-sm text-on-surface-variant">Conformité stricte aux normes ISO 9001 et 14001 pour la gestion de la qualité et l'environnement.</p>
                                </div>
                            </div>
                            <div class="flex items-start">
                                <div class="bg-surface-container-low p-1 rounded-sm border border-outline-variant mr-3 mt-1">
                                    <span class="material-symbols-outlined text-primary text-[20px]" data-icon="my_location">my_location</span>
                                </div>
                                <div>
                                    <h4 class="font-label-caps text-label-caps text-primary mb-1">Précision Millimétrique</h4>
                                    <p class="font-body-sm text-body-sm text-on-surface-variant">Équipements de pointe garantissant une exactitude géospatiale sans compromis.</p>
                                </div>
                            </div>
                            <div class="flex items-start">
                                <div class="bg-surface-container-low p-1 rounded-sm border border-outline-variant mr-3 mt-1">
                                    <span class="material-symbols-outlined text-primary text-[20px]" data-icon="timer">timer</span>
                                </div>
                                <div>
                                    <h4 class="font-label-caps text-label-caps text-primary mb-1">Exécution Rapide</h4>
                                    <p class="font-body-sm text-body-sm text-on-surface-variant">Processus optimisés pour des livrables data rapides, respectant les calendriers critiques.</p>
                                </div>
                            </div>
                        </div>
                        <div class="mt-8 pt-6 border-t border-outline-variant">
                            <img class="w-full h-32 object-cover rounded-sm border border-outline-variant opacity-80 mix-blend-multiply" alt="Geospatial mapping" src="/images/urban.png"/>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </main>
  </div>
</template>

<style scoped>
.topo-bg {
    background-image: repeating-linear-gradient(45deg, rgba(116, 119, 127, 0.1) 0, rgba(116, 119, 127, 0.1) 1px, transparent 0, transparent 50%);
    background-size: 10px 10px;
}

.pulse-dot {
    animation: pulse 2s infinite;
}
@keyframes pulse {
    0% { box-shadow: 0 0 0 0 rgba(0, 106, 101, 0.4); }
    70% { box-shadow: 0 0 0 6px rgba(0, 106, 101, 0); }
    100% { box-shadow: 0 0 0 0 rgba(0, 106, 101, 0); }
}

.bento-card {
    transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out, border 0.2s ease-in-out, background-color 0.2s ease-in-out;
}
.bento-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 10px 25px -5px rgba(0, 31, 63, 0.1);
    /* The top border is now handled dynamically in Vue via classes, 
       but we can still enforce the accent color on hover if not selected */
    border-color: #006a65; 
}

.step-active {
    border-bottom: 2px solid #006a65;
    color: #006a65;
}
.step-inactive {
    color: #44474c;
}
</style>
