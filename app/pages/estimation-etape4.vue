<script setup>
import { computed, ref } from 'vue'

useHead({
  title: 'Finalisation du Devis & Envoi du Dossier (Étape 4)'
})

useSeoMeta({
  title: 'Finalisation du Devis & Envoi du Dossier (Étape 4)',
  description: 'Étape 4 du simulateur de devis topographique : indiquez vos coordonnées pour recevoir votre devis chiffré par email et WhatsApp.',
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

const contact = ref({
  fullName: '',
  company: '',
  email: '',
  phone: '',
  notes: ''
})

const isSubmitting = ref(false)
const submitStatus = ref(null)
const referenceNumber = ref('GEO-' + Math.floor(100000 + Math.random() * 900000))

const submitEstimation = async () => {
    isSubmitting.value = true
    submitStatus.value = null
    try {
        await $fetch('/api/contact', {
            method: 'POST',
            body: {
                type: 'estimation',
                reference: referenceNumber.value,
                contact: contact.value,
                estimation: form.value
            }
        })
        submitStatus.value = 'success'
    } catch (error) {
        // Mode dégradé bienveillant si SMTP offline
        submitStatus.value = 'fallback'
    } finally {
        isSubmitting.value = false
    }
}

const formattedProjectType = computed(() => {
    const map = {
        'topographie': 'Topographie & Bornage',
        'scan3d': 'Scan 3D & Bâtiment (BIM)',
        'photogrammetrie': 'Drone & Vue Aérienne',
        'geniecivil': 'Génie Civil & VRD'
    }
    return map[form.value.projectType] || 'Non spécifié'
})

const formattedTerrain = computed(() => {
    const map = {
        'flat': 'Terrain Plat / Viabilisé',
        'hilly': 'Relief accidenté / Colline / Pente',
        'urban': 'Zone Urbaine dense',
        'wetland': 'Zone marécageuse / Bord d\'eau',
        'industrial': 'Zone industrielle / Chantier'
    }
    return map[form.value.terrainType] || 'Non spécifié'
})

const formattedDeliverables = computed(() => {
    const map = {
        '2d_plans': 'Plans 2D & Bornage',
        '3d_models': 'Modèles 3D & BIM',
        'orthophotos': 'Photos Aériennes par Drone',
        'tech_reports': 'Rapport & Visa Technique'
    }
    return form.value.deliverables.map(d => map[d] || d)
})

const formattedUrgency = computed(() => {
    return form.value.urgency === 'express' ? 'Express Prioritaire (48h-72h)' : 'Standard (5 à 7 jours)'
})

const whatsappSuccessUrl = computed(() => {
    const msg = `Bonjour, je viens d'effectuer une demande d'estimation (Réf : ${referenceNumber.value}) pour mon projet de ${formattedProjectType.value}.`
    return `https://wa.me/237698827952?text=${encodeURIComponent(msg)}`
})

const whatsappFallbackUrl = computed(() => {
    const loc = form.value.address || 'Cameroun'
    const msg = `Bonjour Geomatic, je souhaite finaliser mon estimation pour : ${formattedProjectType.value} à ${loc}.`
    return `https://wa.me/237698827952?text=${encodeURIComponent(msg)}`
})

const printSummary = () => {
    if (typeof window !== 'undefined') {
        window.print()
    }
}
</script>

<template>
  <div class="bg-surface text-on-surface min-h-screen flex flex-col font-body-md antialiased">
    <!-- Main Content Canvas -->
    <main class="flex-grow pt-8 pb-stack-xl px-4 md:px-margin-desktop max-w-container-max mx-auto w-full">
        
        <!-- Header Section -->
        <div class="mb-6">
            <div class="inline-flex items-center gap-2 mb-2 bg-secondary/10 text-secondary px-2.5 py-1 rounded text-xs font-semibold">
                <span class="w-2 h-2 rounded-full bg-secondary"></span>
                <span>ÉTAPE 4 SUR 4 • FINALISATION & CONTACT</span>
            </div>
            <h1 class="font-headline-md text-headline-md text-primary font-bold">
                Où devons-nous vous transmettre votre devis technique ?
            </h1>
            <p class="font-body-md text-on-surface-variant max-w-2xl text-sm md:text-base">
                Renseignez vos coordonnées pour recevoir l'évaluation complète par email et être contacté par notre ingénieur chargé d'affaires.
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
            <!-- Step 3 -->
            <NuxtLink to="/estimation-etape3" class="flex items-center gap-2 text-secondary font-semibold whitespace-nowrap hover:underline">
                <span class="w-6 h-6 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-mono-data text-xs">
                    <span class="material-symbols-outlined text-[14px]">check</span>
                </span>
                <span class="text-xs md:text-sm font-label-caps uppercase">3. Livrables</span>
            </NuxtLink>
            <div class="h-px w-6 md:w-12 bg-secondary shrink-0"></div>
            <!-- Step 4 (Active) -->
            <div class="flex items-center gap-2 text-secondary font-semibold border-b-2 border-secondary pb-1 whitespace-nowrap">
                <span class="w-6 h-6 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-mono-data text-xs">4</span>
                <span class="text-xs md:text-sm font-label-caps uppercase">Devis & Contact</span>
            </div>
        </div>

        <!-- Two Column Layout -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            <!-- Lead Capture Form (Left Column, 8 cols) -->
            <div class="lg:col-span-8 bg-surface-container-lowest rounded p-6 md:p-8 border border-outline-variant shadow-sm">
                
                <!-- Success State -->
                <div v-if="submitStatus === 'success'" class="space-y-6 text-center py-6">
                    <div class="w-16 h-16 bg-green-100 text-green-700 rounded-full flex items-center justify-center mx-auto">
                        <span class="material-symbols-outlined text-4xl">check_circle</span>
                    </div>
                    <div>
                        <h2 class="font-headline-md text-2xl font-bold text-primary mb-2">Demande d'estimation transmise avec succès !</h2>
                        <p class="font-body-md text-on-surface-variant max-w-lg mx-auto">
                            Merci pour votre confiance. Votre dossier porte la référence <strong class="text-secondary font-mono-data">{{ referenceNumber }}</strong>. Un ingénieur géomaticien analyse vos paramètres et vous répond sous 24h.
                        </p>
                    </div>

                    <div class="p-4 bg-surface rounded border border-outline-variant/60 max-w-md mx-auto text-left space-y-2 text-sm">
                        <div class="flex justify-between"><span class="text-on-surface-variant">Demandeur :</span> <strong class="text-primary">{{ contact.fullName }}</strong></div>
                        <div class="flex justify-between"><span class="text-on-surface-variant">Téléphone :</span> <strong class="text-primary">{{ contact.phone }}</strong></div>
                        <div class="flex justify-between"><span class="text-on-surface-variant">Type d'intervention :</span> <strong class="text-primary">{{ formattedProjectType }}</strong></div>
                    </div>

                    <div class="flex flex-col sm:flex-row justify-center gap-3 pt-4">
                        <a :href="whatsappSuccessUrl" target="_blank" class="bg-green-600 text-white px-6 py-3 rounded font-label-caps text-label-caps hover:bg-green-700 transition-colors inline-flex items-center justify-center gap-2 shadow">
                            <span class="material-symbols-outlined text-[18px]">chat</span>
                            Confirmation WhatsApp Direct
                        </a>
                        <button @click="printSummary" class="border border-outline-variant px-5 py-3 rounded font-label-caps text-label-caps hover:bg-surface-container-low transition-colors flex items-center justify-center gap-2">
                            <span class="material-symbols-outlined text-[18px]">print</span>
                            Imprimer le récapitulatif
                        </button>
                        <NuxtLink to="/" class="bg-primary text-on-primary px-6 py-3 rounded font-label-caps text-label-caps hover:bg-primary-container transition-colors flex items-center justify-center">
                            Retour à l'accueil
                        </NuxtLink>
                    </div>
                </div>

                <!-- Fallback / Alternative Direct Contact State -->
                <div v-else-if="submitStatus === 'fallback'" class="space-y-6 text-center py-6">
                    <div class="w-16 h-16 bg-blue-100 text-secondary rounded-full flex items-center justify-center mx-auto">
                        <span class="material-symbols-outlined text-4xl">contact_phone</span>
                    </div>
                    <div>
                        <h2 class="font-headline-md text-2xl font-bold text-primary mb-2">Prise en charge directe de votre projet</h2>
                        <p class="font-body-md text-on-surface-variant max-w-lg mx-auto">
                            Vos critères d'estimation pour <strong class="text-primary">{{ formattedProjectType }}</strong> sont bien configurés. Pour un traitement immédiat avec devis chiffré en direct :
                        </p>
                    </div>

                    <div class="flex flex-col sm:flex-row justify-center gap-3 pt-2">
                        <a :href="whatsappFallbackUrl" target="_blank" class="bg-green-600 text-white px-6 py-3.5 rounded font-label-caps text-label-caps hover:bg-green-700 transition-colors inline-flex items-center justify-center gap-2 shadow">
                            <span class="material-symbols-outlined text-[18px]">chat</span>
                            Envoyer le récapitulatif via WhatsApp
                        </a>
                        <a href="tel:+237698827952" class="bg-primary text-on-primary px-6 py-3.5 rounded font-label-caps text-label-caps hover:bg-primary-container transition-colors inline-flex items-center justify-center gap-2">
                            <span class="material-symbols-outlined text-[18px]">call</span>
                            Appeler le +237 698 827 952
                        </a>
                    </div>
                </div>

                <!-- Standard Form -->
                <div v-else>
                    <h2 class="font-headline-sm text-headline-sm text-primary mb-5 flex items-center gap-2 pb-3 border-b border-outline-variant">
                        <span class="material-symbols-outlined text-secondary">contact_mail</span>
                        Vos coordonnées de contact
                    </h2>

                    <form @submit.prevent="submitEstimation" class="space-y-4">
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label class="block font-label-caps text-xs text-primary font-bold mb-1.5 uppercase" for="fullName">Nom & Prénom *</label>
                                <input v-model="contact.fullName" class="w-full bg-surface border border-outline-variant rounded px-3.5 py-2.5 text-sm focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors" id="fullName" required placeholder="Ex: Jean Dupont" type="text"/>
                            </div>
                            <div>
                                <label class="block font-label-caps text-xs text-primary font-bold mb-1.5 uppercase" for="company">Entreprise / Particulier *</label>
                                <input v-model="contact.company" class="w-full bg-surface border border-outline-variant rounded px-3.5 py-2.5 text-sm focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors" id="company" required placeholder="Ex: Société XYZ ou Particulier" type="text"/>
                            </div>
                        </div>
                        
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label class="block font-label-caps text-xs text-primary font-bold mb-1.5 uppercase" for="email">Adresse Email professionnelle / personnelle *</label>
                                <input v-model="contact.email" class="w-full bg-surface border border-outline-variant rounded px-3.5 py-2.5 text-sm focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors" id="email" required placeholder="jean@example.com" type="email"/>
                            </div>
                            <div>
                                <label class="block font-label-caps text-xs text-primary font-bold mb-1.5 uppercase" for="phone">Numéro de Téléphone (WhatsApp actif) *</label>
                                <input v-model="contact.phone" class="w-full bg-surface border border-outline-variant rounded px-3.5 py-2.5 text-sm focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors" id="phone" required placeholder="+237 6XX XX XX XX" type="tel"/>
                            </div>
                        </div>

                        <div>
                            <label class="block font-label-caps text-xs text-primary font-bold mb-1.5 uppercase" for="notes">Précisions supplémentaires / Notes sur le projet (Optionnel)</label>
                            <textarea v-model="contact.notes" class="w-full bg-surface border border-outline-variant rounded px-3.5 py-2.5 text-sm focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors resize-none" id="notes" rows="3" placeholder="Ex: terrain situé à proximité du carrefour, besoin d'un bornage contradictoire..."></textarea>
                        </div>

                        <div class="pt-4 flex flex-col-reverse sm:flex-row items-center justify-between gap-4 border-t border-outline-variant mt-6">
                            <NuxtLink to="/estimation-etape3" class="w-full sm:w-auto justify-center font-label-caps text-label-caps text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1.5 py-3 sm:py-0">
                                <span class="material-symbols-outlined text-[18px]">arrow_back</span>
                                Retour aux livrables (Étape 3)
                            </NuxtLink>
                            <button :disabled="isSubmitting" class="w-full sm:w-auto justify-center px-8 py-3.5 bg-primary text-on-primary font-label-caps text-label-caps rounded hover:bg-secondary transition-all flex items-center gap-2 shadow hover:shadow-md disabled:opacity-50 cursor-pointer" type="submit">
                                <span>{{ isSubmitting ? 'Transmission en cours...' : 'Envoyer ma Demande de Devis' }}</span>
                                <span v-if="!isSubmitting" class="material-symbols-outlined text-[18px]">send</span>
                                <span v-else class="material-symbols-outlined text-[18px] animate-spin">sync</span>
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            <!-- Summary Sidebar (Right Column, 4 cols) -->
            <div class="lg:col-span-4 space-y-4">
                <div class="bg-surface-container-low rounded p-5 md:p-6 border border-outline-variant shadow-sm">
                    <h3 class="font-headline-sm text-base font-bold text-primary mb-4 flex items-center gap-2 pb-2 border-b border-outline-variant">
                        <span class="material-symbols-outlined text-secondary">summarize</span>
                        Récapitulatif de votre Projet
                    </h3>
                    
                    <div class="space-y-3.5 text-sm">
                        <!-- Project Type -->
                        <div class="pb-2.5 border-b border-outline-variant/60">
                            <p class="text-xs font-label-caps text-on-surface-variant uppercase">Type d'intervention</p>
                            <p class="font-bold text-primary mt-0.5">{{ formattedProjectType }}</p>
                        </div>
                        
                        <!-- Site Details -->
                        <div class="pb-2.5 border-b border-outline-variant/60">
                            <p class="text-xs font-label-caps text-on-surface-variant uppercase">Localisation & Terrain</p>
                            <p class="font-medium text-primary mt-0.5">{{ form.address || 'Non spécifiée' }}</p>
                            <div class="flex items-center gap-2 mt-1 text-xs text-on-surface-variant">
                                <span>Surface: <strong>{{ form.areaValue ? form.areaValue + ' ' + form.areaUnit : 'À définir' }}</strong></span>
                                <span>•</span>
                                <span>{{ formattedTerrain }}</span>
                            </div>
                        </div>

                        <!-- Deliverables -->
                        <div class="pb-2.5 border-b border-outline-variant/60">
                            <p class="text-xs font-label-caps text-on-surface-variant uppercase mb-1">Livrables demandés</p>
                            <ul class="space-y-1">
                                <li v-for="d in formattedDeliverables" :key="d" class="flex items-center gap-1.5 text-xs text-primary font-medium">
                                    <span class="material-symbols-outlined text-secondary text-sm">check_circle</span>
                                    <span>{{ d }}</span>
                                </li>
                            </ul>
                        </div>

                        <!-- Urgency -->
                        <div>
                            <p class="text-xs font-label-caps text-on-surface-variant uppercase">Délai souhaité</p>
                            <p class="font-bold text-secondary text-xs mt-0.5">{{ formattedUrgency }}</p>
                        </div>
                    </div>
                </div>

                <!-- Trust Callout -->
                <div class="bg-surface-container-highest rounded p-4 border border-outline-variant flex items-start gap-3 text-xs text-on-surface-variant">
                    <span class="material-symbols-outlined text-secondary text-lg mt-0.5">verified_user</span>
                    <div>
                        <strong class="text-primary block mb-0.5">Engagement de Confidentialité</strong>
                        Vos données et coordonnées sont protégées et restent strictement confidentielles.
                    </div>
                </div>
            </div>
        </div>
    </main>
  </div>
</template>

<style scoped>
/* Page Estimation Etape 4 */
</style>


