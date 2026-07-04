<script setup>
import { computed, ref } from 'vue'

const form = useState('estimation-form', () => ({
  projectType: 'scan3d',
  address: '',
  gps: '',
  terrainType: '',
  areaValue: '',
  areaUnit: 'ha',
  deliverables: ['3d_models'],
  urgency: 'standard'
}))

const contact = ref({
  fullName: '',
  company: '',
  email: '',
  phone: '',
  notes: ''
})

const isSubmitting = ref(false)
const submitStatus = ref(null)

const submitEstimation = async () => {
    isSubmitting.value = true
    submitStatus.value = null
    try {
        await $fetch('/api/contact', {
            method: 'POST',
            body: {
                type: 'estimation',
                contact: contact.value,
                estimation: form.value
            }
        })
        submitStatus.value = 'success'
    } catch (error) {
        submitStatus.value = 'error'
    } finally {
        isSubmitting.value = false
    }
}

const formattedProjectType = computed(() => {
    const map = {
        'topographie': 'Topographie',
        'scan3d': 'Scan 3D LiDAR',
        'photogrammetrie': 'Photogrammétrie',
        'geniecivil': 'Étude de Génie Civil'
    }
    return map[form.value.projectType] || 'Non spécifié'
})

const formattedTerrain = computed(() => {
    const map = {
        'flat': 'Plat / Aménagé',
        'hilly': 'Accidenté / Relief complexe',
        'urban': 'Urbain Dense',
        'industrial': 'Zone Industrielle'
    }
    return map[form.value.terrainType] || 'Non spécifié'
})

const formattedDeliverables = computed(() => {
    const map = {
        '2d_plans': 'Plans 2D',
        '3d_models': 'Modèles 3D (BIM)',
        'orthophotos': 'Orthophotos',
        'tech_reports': 'Rapports Techniques'
    }
    return form.value.deliverables.map(d => map[d] || d)
})
</script>

<template>
  <div class="bg-background text-on-background min-h-screen flex flex-col font-body-md antialiased topo-bg">
    <!-- Main Content Canvas -->
    <main class="flex-grow pt-24 pb-stack-xl px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
        <!-- Header Section -->
        <div class="mb-stack-lg">
            <div class="flex items-center gap-2 mb-stack-xs">
                <span class="w-2 h-2 rounded-full bg-secondary pulse-dot"></span>
                <span class="font-mono-data text-mono-data text-secondary uppercase tracking-wider">Step 04 / 04</span>
            </div>
            <h1 class="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-primary mb-stack-sm">
                Finalize Project Details
            </h1>
            <p class="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
                Please provide your contact information to receive the comprehensive geospatial engineering estimate.
            </p>
        </div>

        <!-- Stepper -->
        <div class="w-full mb-stack-lg">
            <div class="flex items-center justify-between relative">
                <div class="absolute left-0 top-1/2 -translate-y-1/2 w-full h-px bg-outline-variant -z-10"></div>
                <div class="absolute left-0 top-1/2 -translate-y-1/2 w-3/4 h-[2px] bg-secondary -z-10"></div>
                <div class="flex flex-col items-center gap-2 bg-background px-2">
                    <div class="w-8 h-8 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-label-caps text-label-caps">
                        <span class="material-symbols-outlined text-[16px]">check</span>
                    </div>
                    <span class="font-label-caps text-label-caps text-on-surface-variant hidden md:block">Project Type</span>
                </div>
                <div class="flex flex-col items-center gap-2 bg-background px-2">
                    <div class="w-8 h-8 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-label-caps text-label-caps">
                        <span class="material-symbols-outlined text-[16px]">check</span>
                    </div>
                    <span class="font-label-caps text-label-caps text-on-surface-variant hidden md:block">Site Details</span>
                </div>
                <div class="flex flex-col items-center gap-2 bg-background px-2">
                    <div class="w-8 h-8 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-label-caps text-label-caps">
                        <span class="material-symbols-outlined text-[16px]">check</span>
                    </div>
                    <span class="font-label-caps text-label-caps text-on-surface-variant hidden md:block">Services</span>
                </div>
                <div class="flex flex-col items-center gap-2 bg-background px-2">
                    <div class="w-8 h-8 rounded-full border-2 border-secondary bg-surface-container-lowest text-secondary flex items-center justify-center font-label-caps text-label-caps">
                        04
                    </div>
                    <span class="font-label-caps text-label-caps text-secondary hidden md:block">Contact</span>
                </div>
            </div>
        </div>

        <!-- Two Column Layout -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
            <!-- Lead Capture Form (Left Column, 8 cols) -->
            <div class="lg:col-span-8 bento-card bg-surface-container-lowest rounded-lg p-stack-md border border-outline-variant">
                <h2 class="font-headline-sm text-headline-sm text-primary mb-stack-md flex items-center gap-2">
                    <span class="material-symbols-outlined text-secondary">contact_mail</span>
                    Contact Information
                </h2>
                
                <div v-if="submitStatus === 'success'" class="mb-6 p-4 bg-primary-fixed/20 border border-primary text-primary rounded flex items-start gap-3">
                    <span class="material-symbols-outlined">check_circle</span>
                    <div>
                        <p class="font-bold">Merci ! Votre demande a été envoyée avec succès.</p>
                        <p class="text-sm">Notre équipe d'experts l'analysera et vous contactera dans les plus brefs délais.</p>
                    </div>
                </div>

                <div v-if="submitStatus === 'error'" class="mb-6 p-4 bg-error/10 border border-error text-error rounded flex items-start gap-3">
                    <span class="material-symbols-outlined">error</span>
                    <div>
                        <p class="font-bold">Une erreur est survenue.</p>
                        <p class="text-sm">Veuillez vérifier votre connexion ou réessayer plus tard. (Assurez-vous que le serveur SMTP est bien configuré).</p>
                    </div>
                </div>

                <form v-if="submitStatus !== 'success'" @submit.prevent="submitEstimation" class="space-y-stack-md">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-gutter">
                        <div>
                            <label class="block font-label-caps text-label-caps text-on-surface-variant mb-stack-xs transition-colors" for="fullName">Full Name *</label>
                            <input v-model="contact.fullName" class="w-full bg-surface-bright border border-outline-variant rounded-DEFAULT px-4 py-3 font-body-md text-on-surface focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors" id="fullName" required type="text"/>
                        </div>
                        <div>
                            <label class="block font-label-caps text-label-caps text-on-surface-variant mb-stack-xs transition-colors" for="company">Company Name *</label>
                            <input v-model="contact.company" class="w-full bg-surface-bright border border-outline-variant rounded-DEFAULT px-4 py-3 font-body-md text-on-surface focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors" id="company" required type="text"/>
                        </div>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-gutter">
                        <div>
                            <label class="block font-label-caps text-label-caps text-on-surface-variant mb-stack-xs transition-colors" for="email">Professional Email *</label>
                            <input v-model="contact.email" class="w-full bg-surface-bright border border-outline-variant rounded-DEFAULT px-4 py-3 font-body-md text-on-surface focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors" id="email" required type="email"/>
                        </div>
                        <div>
                            <label class="block font-label-caps text-label-caps text-on-surface-variant mb-stack-xs transition-colors" for="phone">Phone Number *</label>
                            <input v-model="contact.phone" class="w-full bg-surface-bright border border-outline-variant rounded-DEFAULT px-4 py-3 font-body-md text-on-surface focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors" id="phone" required type="tel"/>
                        </div>
                    </div>
                    <div>
                        <label class="block font-label-caps text-label-caps text-on-surface-variant mb-stack-xs transition-colors" for="notes">Additional Project Notes (Optional)</label>
                        <textarea v-model="contact.notes" class="w-full bg-surface-bright border border-outline-variant rounded-DEFAULT px-4 py-3 font-body-md text-on-surface focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors resize-none" id="notes" rows="4"></textarea>
                    </div>
                    <div class="pt-stack-xs flex flex-col-reverse sm:flex-row items-center justify-between gap-4 border-t border-outline-variant mt-stack-md w-full">
                        <NuxtLink to="/estimation-etape3" class="w-full sm:w-auto justify-center font-label-caps text-label-caps text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1 py-4 sm:py-0">
                            <span class="material-symbols-outlined text-[18px]">arrow_back</span>
                            Back to Services
                        </NuxtLink>
                        <button :disabled="isSubmitting" class="w-full sm:w-auto justify-center px-6 py-4 sm:py-3 bg-primary text-on-primary font-label-caps text-label-caps rounded-DEFAULT hover:bg-inverse-surface transition-all flex items-center gap-2 shadow-sm hover:shadow-md disabled:opacity-50 cursor-pointer" type="submit">
                            {{ isSubmitting ? 'Envoi...' : 'Soumettre la Demande' }}
                            <span v-if="!isSubmitting" class="material-symbols-outlined text-[18px]">send</span>
                            <span v-else class="material-symbols-outlined text-[18px] animate-spin">sync</span>
                        </button>
                    </div>
                </form>
            </div>

            <!-- Summary Sidebar (Right Column, 4 cols) -->
            <div class="lg:col-span-4 space-y-gutter">
                <div class="bento-card bg-surface-container-low rounded-lg p-stack-md border border-outline-variant">
                    <h3 class="font-headline-sm text-headline-sm text-primary mb-stack-sm flex items-center gap-2">
                        <span class="material-symbols-outlined text-secondary">summarize</span>
                        Project Summary
                    </h3>
                    <div class="space-y-stack-sm">
                        <!-- Project Type Summary -->
                        <div class="pb-stack-xs border-b border-outline-variant">
                            <p class="font-label-caps text-label-caps text-on-surface-variant mb-1">Type de Projet</p>
                            <p class="font-body-md text-body-md text-on-surface font-semibold flex items-center gap-2">
                                <span class="material-symbols-outlined text-outline text-[20px]">architecture</span>
                                {{ formattedProjectType }}
                            </p>
                        </div>
                        <!-- Site Details Summary -->
                        <div class="pb-stack-xs border-b border-outline-variant">
                            <p class="font-label-caps text-label-caps text-on-surface-variant mb-1">Détails du Site</p>
                            <div class="grid grid-cols-2 gap-2 mt-2">
                                <div class="bg-surface-bright p-2 rounded-sm border border-outline-variant">
                                    <span class="block font-mono-data text-mono-data text-on-surface-variant text-xs">SUPERFICIE</span>
                                    <span class="font-body-sm text-body-sm font-semibold">{{ form.areaValue ? form.areaValue + ' ' + form.areaUnit : 'Non spécifié' }}</span>
                                </div>
                                <div class="bg-surface-bright p-2 rounded-sm border border-outline-variant">
                                    <span class="block font-mono-data text-mono-data text-on-surface-variant text-xs">TERRAIN</span>
                                    <span class="font-body-sm text-body-sm font-semibold">{{ formattedTerrain }}</span>
                                </div>
                            </div>
                        </div>
                        <!-- Services Summary -->
                        <div>
                            <p class="font-label-caps text-label-caps text-on-surface-variant mb-2">Livrables Choisis</p>
                            <ul class="space-y-2">
                                <li v-for="d in formattedDeliverables" :key="d" class="flex items-start gap-2">
                                    <span class="material-symbols-outlined text-secondary text-[20px]">check_circle</span>
                                    <span class="font-body-sm text-body-sm text-on-surface">{{ d }}</span>
                                </li>
                                <li v-if="formattedDeliverables.length === 0" class="text-on-surface-variant italic text-sm">
                                    Aucun livrable sélectionné
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <!-- Trust / Security Callout -->
                <div class="bg-surface-container-highest rounded-lg p-stack-sm border border-outline-variant flex items-start gap-3">
                    <span class="material-symbols-outlined text-primary-muted mt-1">shield_lock</span>
                    <div>
                        <h4 class="font-label-caps text-label-caps text-on-surface font-bold mb-1">Data Confidentiality</h4>
                        <p class="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                            Your information is encrypted and handled in strict accordance with RGPD guidelines. We do not share project specifications with third parties.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </main>
  </div>
</template>

<style scoped>
.topo-bg {
    background-image: repeating-linear-gradient(45deg, rgba(116, 119, 127, 0.1) 0, rgba(116, 119, 127, 0.1) 1px, transparent 1px, transparent 10px);
}

.pulse-dot {
    animation: pulse 2s infinite;
}
@keyframes pulse {
    0% { box-shadow: 0 0 0 0 rgba(0, 106, 101, 0.4); }
    70% { box-shadow: 0 0 0 6px rgba(0, 106, 101, 0); }
    100% { box-shadow: 0 0 0 0 rgba(0, 106, 101, 0); }
}

/* Micro-interaction focus logic from script converted to pure CSS via focus-within */
.grid > div:focus-within > label {
    color: #006a65;
}
</style>
