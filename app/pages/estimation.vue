<script setup>
import { computed } from 'vue'

useHead({
  title: 'Simulateur d\'Estimation & Devis Topographique en Ligne'
})

useSeoMeta({
  title: 'Simulateur d\'Estimation & Devis Topographique en Ligne',
  description: 'Simulateur d\'estimation en ligne pour vos travaux de bornage de terrain, topographie, relevés par drone et génie civil au Cameroun. Devis sous 24h.',
  ogTitle: 'Estimation de Projet en Ligne | Geomatic Surveys Cameroun',
  ogDescription: 'Évaluez votre projet foncier ou BTP en 4 étapes simples et recevez une offre chiffrée.'
})

// État réactif partagé pour tout le tunnel d'estimation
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

// Options de projets claires et compréhensibles par tous
const projectTypes = [
    {
        id: 'topographie',
        title: 'Topographie & Bornage',
        badge: 'Le plus demandé',
        desc: 'Relevé des limites réelles de votre terrain, implantation de bornes, plan de masse pour titre foncier, permis de construire ou vente.',
        icon: 'landscape'
    },
    {
        id: 'scan3d',
        title: 'Scan 3D & Bâtiment (BIM)',
        badge: 'Haute technologie',
        desc: 'Numérisation laser millimétrique de bâtiments, façades et structures existantes pour rénovation, extension ou modélisation 3D.',
        icon: 'radar'
    },
    {
        id: 'photogrammetrie',
        title: 'Drone & Vue Aérienne',
        badge: 'Grandes surfaces',
        desc: 'Prise de vue aérienne par drone pour cartographier de grands terrains, calculer des volumes de terre (déblais/remblais) et orthophotos.',
        icon: 'flight_takeoff'
    },
    {
        id: 'geniecivil',
        title: 'Génie Civil & VRD',
        badge: 'Infrastructures',
        desc: 'Études techniques préalables pour la construction de routes, ponts, caniveaux, réseaux d\'assainissement et terrassements.',
        icon: 'architecture'
    }
]

const canContinue = computed(() => form.value.projectType !== null && form.value.projectType !== '')
</script>

<template>
  <div class="bg-surface text-on-surface font-body-md antialiased min-h-screen flex flex-col">
    <!-- Main Content Canvas -->
    <main class="flex-grow pt-8 pb-stack-xl">
        <!-- Page Header -->
        <header class="bg-surface-container-lowest border-b border-outline-variant py-stack-md relative overflow-hidden">
            <div class="absolute inset-0 topo-bg opacity-30"></div>
            <div class="max-w-container-max mx-auto px-4 md:px-margin-desktop relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <div class="inline-flex items-center gap-2 mb-2 bg-secondary/10 text-secondary px-2.5 py-1 rounded text-xs font-semibold">
                        <span class="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                        <span>SIMULATEUR DE DEVIS EN LIGNE • GRATUIT & RAPIDE</span>
                    </div>
                    <h1 class="font-display-lg-mobile md:font-headline-md text-primary font-bold">Simulateur de Devis & Estimation Topographique en Ligne</h1>
                    <p class="font-body-md text-on-surface-variant max-w-2xl text-sm md:text-base">
                        Configurez votre besoin en quelques clics pour recevoir une évaluation technique et financière claire et transparente.
                    </p>
                </div>
                <div class="hidden lg:flex items-center space-x-2 text-secondary bg-secondary-fixed/20 px-4 py-2 rounded border border-secondary/20 shrink-0">
                    <span class="material-symbols-outlined text-sm">verified_user</span>
                    <span class="font-mono-data text-xs font-semibold">ASSISTANCE DISPONIBLE</span>
                </div>
            </div>
        </header>

        <div class="max-w-container-max mx-auto px-4 md:px-margin-desktop mt-stack-md">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
                <!-- Main Form Area -->
                <div class="lg:col-span-8 space-y-stack-md">
                    <!-- Unified Stepper Progress Bar -->
                    <div class="bg-surface-container-lowest border border-outline-variant rounded p-3 md:p-4 flex items-center justify-between overflow-x-auto shadow-sm">
                        <!-- Step 1 (Active) -->
                        <div class="flex items-center gap-2 text-secondary font-semibold border-b-2 border-secondary pb-1 whitespace-nowrap">
                            <span class="w-6 h-6 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-mono-data text-xs">1</span>
                            <span class="text-xs md:text-sm font-label-caps uppercase">Type de Projet</span>
                        </div>
                        <div class="h-px w-6 md:w-12 bg-outline-variant shrink-0"></div>
                        <!-- Step 2 -->
                        <div class="flex items-center gap-2 text-on-surface-variant/70 whitespace-nowrap">
                            <span class="w-6 h-6 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center font-mono-data text-xs">2</span>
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

                    <!-- Step 1 View: Selection Cards -->
                    <div class="bg-surface-container-lowest border border-outline-variant rounded p-5 md:p-6 shadow-sm">
                        <div class="mb-5 pb-3 border-b border-outline-variant/60">
                            <h2 class="font-headline-sm text-headline-sm text-primary">Quel est l'objectif principal de votre demande ?</h2>
                            <p class="font-body-sm text-on-surface-variant mt-1">Sélectionnez la catégorie correspondant le mieux à vos besoins actuels.</p>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            
                            <!-- Dynamic Cards based on Data Array -->
                            <label 
                                v-for="pt in projectTypes" 
                                :key="pt.id" 
                                class="cursor-pointer relative block group"
                            >
                                <input 
                                    v-model="form.projectType" 
                                    :value="pt.id" 
                                    class="sr-only" 
                                    name="project_type" 
                                    type="radio"
                                />
                                
                                <div :class="[
                                    'bento-card border rounded p-4 md:p-5 h-full flex flex-col transition-all',
                                    form.projectType === pt.id 
                                        ? 'border-secondary border-t-4 bg-secondary/5 shadow-md ring-1 ring-secondary/30' 
                                        : 'border-outline-variant hover:border-secondary/60 bg-surface-container-lowest'
                                ]">
                                    <div class="flex justify-between items-start mb-3">
                                        <!-- Icon Container -->
                                        <div :class="[
                                            'p-2.5 rounded border transition-colors',
                                            form.projectType === pt.id
                                                ? 'bg-secondary text-on-secondary border-secondary'
                                                : 'bg-surface-container-low border-outline-variant text-primary group-hover:text-secondary'
                                        ]">
                                            <span class="material-symbols-outlined text-2xl">{{ pt.icon }}</span>
                                        </div>
                                        
                                        <!-- Badges & Checkmark -->
                                        <div class="flex items-center gap-2">
                                            <span v-if="pt.badge" class="font-label-caps text-[10px] uppercase px-2 py-0.5 rounded bg-surface-container-high text-on-surface-variant">
                                                {{ pt.badge }}
                                            </span>
                                            <div :class="[
                                                'w-6 h-6 rounded-full border flex items-center justify-center transition-colors',
                                                form.projectType === pt.id
                                                    ? 'border-secondary bg-secondary text-on-secondary'
                                                    : 'border-outline-variant bg-transparent'
                                            ]">
                                                <span :class="['material-symbols-outlined text-[16px] transition-opacity', form.projectType === pt.id ? 'opacity-100' : 'opacity-0']">check</span>
                                            </div>
                                        </div>
                                    </div>
                                    <h3 class="font-headline-sm text-[18px] text-primary font-bold mb-2">{{ pt.title }}</h3>
                                    <p class="font-body-sm text-body-sm text-on-surface-variant flex-grow leading-relaxed">{{ pt.desc }}</p>
                                </div>
                            </label>

                        </div>
                    </div>
                    
                    <!-- Navigation Buttons -->
                    <div class="flex flex-col-reverse sm:flex-row justify-between items-center gap-4 pt-2 w-full">
                        <NuxtLink to="/" class="w-full sm:w-auto justify-center px-6 py-3.5 border border-outline-variant text-primary font-label-caps text-label-caps rounded hover:bg-surface-container-low transition-colors inline-flex items-center space-x-2">
                            <span class="material-symbols-outlined text-[18px]">arrow_back</span>
                            <span>Retour à l'accueil</span>
                        </NuxtLink>
                        
                        <NuxtLink 
                            :to="canContinue ? '/estimation-etape2' : ''" 
                            :class="[
                                'w-full sm:w-auto justify-center px-8 py-3.5 rounded font-label-caps text-label-caps flex items-center space-x-2 transition-all inline-flex shadow-sm',
                                canContinue ? 'bg-primary text-on-primary hover:bg-secondary cursor-pointer hover:shadow-md' : 'bg-surface-variant text-on-surface-variant opacity-50 cursor-not-allowed'
                            ]"
                            @click="(e) => { if (!canContinue) e.preventDefault() }"
                        >
                            <span>Continuer (Étape 2/4)</span>
                            <span class="material-symbols-outlined text-[18px]">arrow_forward</span>
                        </NuxtLink>
                    </div>
                </div>

                <!-- Sidebar -->
                <div class="lg:col-span-4 space-y-stack-md mt-6 lg:mt-0">
                    <div class="bg-surface-container-lowest border border-outline-variant rounded p-6 sticky top-24 shadow-sm">
                        <h3 class="font-headline-sm text-headline-sm text-primary mb-4 flex items-center gap-2 pb-3 border-b border-outline-variant">
                            <span class="material-symbols-outlined text-secondary">verified_user</span>
                            Pourquoi Geomatic Surveys ?
                        </h3>
                        <div class="space-y-5">
                            <div class="flex items-start">
                                <div class="bg-surface-container-low p-2 rounded border border-outline-variant mr-3 mt-0.5 text-secondary">
                                    <span class="material-symbols-outlined text-[20px]">workspace_premium</span>
                                </div>
                                <div>
                                    <h4 class="font-label-caps text-label-caps text-primary mb-1">Agrément & Conformité</h4>
                                    <p class="font-body-sm text-xs text-on-surface-variant">Plans certifiés conformes au cadastre et aux exigences juridiques pour sécuriser vos titres fonciers.</p>
                                </div>
                            </div>
                            <div class="flex items-start">
                                <div class="bg-surface-container-low p-2 rounded border border-outline-variant mr-3 mt-0.5 text-secondary">
                                    <span class="material-symbols-outlined text-[20px]">speed</span>
                                </div>
                                <div>
                                    <h4 class="font-label-caps text-label-caps text-primary mb-1">Précision & Rapidité</h4>
                                    <p class="font-body-sm text-xs text-on-surface-variant">Déploiement sous 48h sur vos sites à Douala, Yaoundé et dans toute la région avec équipement GNSS RTK.</p>
                                </div>
                            </div>
                            <div class="flex items-start">
                                <div class="bg-surface-container-low p-2 rounded border border-outline-variant mr-3 mt-0.5 text-secondary">
                                    <span class="material-symbols-outlined text-[20px]">support_agent</span>
                                </div>
                                <div>
                                    <h4 class="font-label-caps text-label-caps text-primary mb-1">Assistance Technique Directe</h4>
                                    <p class="font-body-sm text-xs text-on-surface-variant">Un ingénieur dédié vous conseille sur la faisabilité et les optimisations possibles.</p>
                                </div>
                            </div>
                        </div>

                        <!-- Direct WhatsApp Box -->
                        <div class="mt-6 pt-4 border-t border-outline-variant">
                            <a href="https://wa.me/237698827952" target="_blank" class="w-full bg-green-50 border border-green-200 text-green-800 p-3 rounded flex items-center justify-center gap-2 text-xs font-semibold hover:bg-green-100 transition-colors">
                                <span class="material-symbols-outlined text-green-600 text-sm">chat</span>
                                <span>Une question ? WhatsApp au +237 698 827 952</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </main>
  </div>
</template>

<style scoped>
/* Page Estimation */
</style>


