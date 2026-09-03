<script setup>
useHead({
  title: 'Sélection des Livrables & Délais d\'Étude (Étape 3)'
})

useSeoMeta({
  title: 'Sélection des Livrables & Délais d\'Étude (Étape 3)',
  description: 'Étape 3 du simulateur de devis topographique : choisissez vos plans 2D, 3D, relevés drones et délais souhaités.',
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

const deliverablesOptions = [
  {
    id: '2d_plans',
    title: 'Plans 2D & Bornage',
    desc: 'Plans de masse cotés, délimitation des bornes et plans cadastraux indispensables pour permis de bâtir et notaires.',
    icon: 'architecture',
    badge: 'Standard'
  },
  {
    id: '3d_models',
    title: 'Modèle 3D & Maquette BIM',
    desc: 'Nuage de points 3D et maquette numérique pour architectes, ingénieurs et suivi de bâtiment (DWG, Revit, IFC).',
    icon: 'domain',
    badge: 'Haute précision'
  },
  {
    id: 'orthophotos',
    title: 'Photos Aériennes par Drone',
    desc: 'Orthophotographie aérienne haute résolution géoréférencée pour visualiser l\'ensemble du terrain à l\'échelle.',
    icon: 'map',
    badge: 'Vue d\'ensemble'
  },
  {
    id: 'tech_reports',
    title: 'Rapport & Visa Technique',
    desc: 'Rapport d\'expertise certifié avec calcul de volumes (déblais/remblais), contrôle de nivellement et conformité.',
    icon: 'description',
    badge: 'Certification'
  }
]

const toggleDeliverable = (id) => {
  const index = form.value.deliverables.indexOf(id)
  if (index > -1) {
    if (form.value.deliverables.length > 1) {
      form.value.deliverables.splice(index, 1)
    }
  } else {
    form.value.deliverables.push(id)
  }
}
</script>

<template>
  <div class="bg-surface text-on-surface font-body-md min-h-screen flex flex-col antialiased">
    <!-- Main Content -->
    <main class="flex-grow pt-8 pb-stack-xl px-4 md:px-margin-desktop w-full max-w-container-max mx-auto">
        
        <!-- Header -->
        <div class="mb-6">
            <div class="inline-flex items-center gap-2 mb-2 bg-secondary/10 text-secondary px-2.5 py-1 rounded text-xs font-semibold">
                <span class="w-2 h-2 rounded-full bg-secondary"></span>
                <span>ÉTAPE 3 SUR 4 • DOCUMENTS & DÉLAIS</span>
            </div>
            <h1 class="font-headline-md text-headline-md text-primary font-bold">Quels documents et livrables souhaitez-vous recevoir ?</h1>
            <p class="font-body-md text-on-surface-variant max-w-2xl text-sm md:text-base">
                Sélectionnez un ou plusieurs formats de livrables nécessaires pour votre dossier (plans de géomètre, maquette 3D, rapport technique).
            </p>
        </div>

        <!-- Unified Stepper -->
        <div class="bg-surface-container-lowest border border-outline-variant rounded p-3 md:p-4 mb-6 flex items-center justify-between overflow-x-auto shadow-sm">
            <!-- Step 1 -->
            <NuxtLink to="/estimation" class="flex items-center gap-2 text-secondary font-semibold whitespace-nowrap hover:underline">
                <span class="w-6 h-6 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-mono-data text-xs">
                    <span class="material-symbols-outlined text-[14px]">check</span>
                </span>
                <span class="text-xs md:text-sm font-label-caps uppercase">1. Projet</span>
            </NuxtLink>
            <div class="h-px w-6 md:w-12 bg-secondary shrink-0"></div>
            <!-- Step 2 -->
            <NuxtLink to="/estimation-etape2" class="flex items-center gap-2 text-secondary font-semibold whitespace-nowrap hover:underline">
                <span class="w-6 h-6 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-mono-data text-xs">
                    <span class="material-symbols-outlined text-[14px]">check</span>
                </span>
                <span class="text-xs md:text-sm font-label-caps uppercase">2. Terrain</span>
            </NuxtLink>
            <div class="h-px w-6 md:w-12 bg-secondary shrink-0"></div>
            <!-- Step 3 (Active) -->
            <div class="flex items-center gap-2 text-secondary font-semibold border-b-2 border-secondary pb-1 whitespace-nowrap">
                <span class="w-6 h-6 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-mono-data text-xs">3</span>
                <span class="text-xs md:text-sm font-label-caps uppercase">Livrables & Délais</span>
            </div>
            <div class="h-px w-6 md:w-12 bg-outline-variant shrink-0"></div>
            <!-- Step 4 -->
            <div class="flex items-center gap-2 text-on-surface-variant/70 whitespace-nowrap">
                <span class="w-6 h-6 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center font-mono-data text-xs">4</span>
                <span class="text-xs md:text-sm font-label-caps uppercase">Devis & Contact</span>
            </div>
        </div>

        <!-- Section: Deliverables -->
        <section class="mb-8">
            <div class="flex items-center justify-between mb-4">
                <h2 class="font-headline-sm text-[18px] font-bold text-primary flex items-center gap-2">
                    <span class="material-symbols-outlined text-secondary">folder_zip</span>
                    1. Choix des livrables (sélection multiple possible)
                </h2>
                <span class="text-xs text-on-surface-variant font-medium">Cliquez pour cocher / décocher</span>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div 
                    v-for="deliv in deliverablesOptions" 
                    :key="deliv.id"
                    @click="toggleDeliverable(deliv.id)"
                    :class="[
                        'bento-card border rounded p-4 md:p-5 cursor-pointer flex flex-col justify-between transition-all select-none',
                        form.deliverables.includes(deliv.id) 
                            ? 'border-secondary border-t-4 bg-secondary/5 shadow-md ring-1 ring-secondary/30' 
                            : 'border-outline-variant hover:border-secondary/60 bg-surface-container-lowest'
                    ]"
                >
                    <div>
                        <div class="flex justify-between items-start mb-3">
                            <div :class="[
                                'p-2.5 rounded border transition-colors',
                                form.deliverables.includes(deliv.id) ? 'bg-secondary text-on-secondary border-secondary' : 'bg-surface-container-low border-outline-variant text-primary'
                            ]">
                                <span class="material-symbols-outlined text-2xl">{{ deliv.icon }}</span>
                            </div>
                            
                            <div :class="[
                                'w-6 h-6 rounded border flex items-center justify-center transition-colors',
                                form.deliverables.includes(deliv.id) ? 'border-secondary bg-secondary text-on-secondary' : 'border-outline-variant bg-transparent'
                            ]">
                                <span :class="['material-symbols-outlined text-[16px] transition-opacity', form.deliverables.includes(deliv.id) ? 'opacity-100' : 'opacity-0']">check</span>
                            </div>
                        </div>
                        <h3 class="font-headline-sm text-[16px] font-bold text-primary mb-2">{{ deliv.title }}</h3>
                        <p class="font-body-sm text-xs text-on-surface-variant leading-relaxed">{{ deliv.desc }}</p>
                    </div>

                    <div class="mt-4 pt-3 border-t border-outline-variant/40 flex items-center justify-between">
                        <span class="text-[11px] font-mono-data text-secondary font-semibold">{{ deliv.badge }}</span>
                        <span :class="['text-xs font-semibold', form.deliverables.includes(deliv.id) ? 'text-secondary' : 'text-on-surface-variant']">
                            {{ form.deliverables.includes(deliv.id) ? 'Sélectionné' : 'Ajouter' }}
                        </span>
                    </div>
                </div>
            </div>
        </section>

        <!-- Section: Urgency -->
        <section class="mb-8 bg-surface-container-lowest border border-outline-variant rounded p-6 shadow-sm">
            <h2 class="font-headline-sm text-[18px] font-bold text-primary mb-4 flex items-center gap-2">
                <span class="material-symbols-outlined text-secondary">schedule</span>
                2. Quel est votre niveau d'urgence pour cette intervention ?
            </h2>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <!-- Standard -->
                <label class="relative cursor-pointer block">
                    <input v-model="form.urgency" class="sr-only" name="urgency" type="radio" value="standard"/>
                    <div :class="[
                        'border rounded p-4 flex items-start gap-3 transition-all',
                        form.urgency === 'standard' ? 'border-secondary border-l-4 bg-secondary/5 ring-1 ring-secondary/20' : 'border-outline-variant hover:border-secondary/50'
                    ]">
                        <div class="w-5 h-5 rounded-full border-2 mt-0.5 flex items-center justify-center shrink-0" :class="form.urgency === 'standard' ? 'border-secondary' : 'border-outline-variant'">
                            <div class="w-2.5 h-2.5 rounded-full bg-secondary" v-if="form.urgency === 'standard'"></div>
                        </div>
                        <div>
                            <div class="flex items-center gap-2">
                                <h3 class="font-headline-sm text-base font-bold text-primary">Délai Standard (Recommandé)</h3>
                                <span class="bg-surface-container-high text-on-surface-variant text-[11px] px-2 py-0.5 rounded font-medium">5 à 7 jours</span>
                            </div>
                            <p class="font-body-sm text-xs text-on-surface-variant mt-1">Planification normale avec notre équipe de terrain et remise des plans complets après traitement.</p>
                        </div>
                    </div>
                </label>

                <!-- Express -->
                <label class="relative cursor-pointer block">
                    <input v-model="form.urgency" class="sr-only" name="urgency" type="radio" value="express"/>
                    <div :class="[
                        'border rounded p-4 flex items-start gap-3 transition-all',
                        form.urgency === 'express' ? 'border-secondary border-l-4 bg-secondary/5 ring-1 ring-secondary/20' : 'border-outline-variant hover:border-secondary/50'
                    ]">
                        <div class="w-5 h-5 rounded-full border-2 mt-0.5 flex items-center justify-center shrink-0" :class="form.urgency === 'express' ? 'border-secondary' : 'border-outline-variant'">
                            <div class="w-2.5 h-2.5 rounded-full bg-secondary" v-if="form.urgency === 'express'"></div>
                        </div>
                        <div>
                            <div class="flex items-center gap-2">
                                <h3 class="font-headline-sm text-base font-bold text-primary">Intervention Express Prioritaire</h3>
                                <span class="bg-secondary/20 text-secondary text-[11px] px-2 py-0.5 rounded font-bold">48h à 72h</span>
                            </div>
                            <p class="font-body-sm text-xs text-on-surface-variant mt-1">Mobilisation d'urgence pour démarrage immédiat de chantier ou signature notariée imminente.</p>
                        </div>
                    </div>
                </label>
            </div>
        </section>

        <!-- Navigation Actions -->
        <div class="flex flex-col-reverse sm:flex-row justify-between items-center gap-4">
            <NuxtLink to="/estimation-etape2" class="w-full sm:w-auto justify-center px-6 py-3.5 border border-outline-variant rounded text-on-surface font-label-caps text-label-caps hover:bg-surface-container-low transition-colors flex items-center gap-2">
                <span class="material-symbols-outlined text-[18px]">arrow_back</span>
                Étape 2 (Détails du Terrain)
            </NuxtLink>
            <NuxtLink to="/estimation-etape4" class="w-full sm:w-auto justify-center px-8 py-3.5 bg-primary text-on-primary rounded font-label-caps text-label-caps hover:bg-secondary transition-all shadow-sm flex items-center gap-2">
                Finaliser et Recevoir mon Devis (Étape 4/4)
                <span class="material-symbols-outlined text-[18px]">arrow_forward</span>
            </NuxtLink>
        </div>
    </main>
  </div>
</template>

<style scoped>
/* Page Estimation Etape 3 */
</style>


