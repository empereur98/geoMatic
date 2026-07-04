<script setup>
import { ref } from 'vue'

const contact = ref({
  name: '',
  company: '',
  email: '',
  phone: '',
  subject: 'Étude Topographique',
  message: ''
})

const isSubmitting = ref(false)
const submitStatus = ref(null)

const submitContact = async () => {
    isSubmitting.value = true
    submitStatus.value = null
    try {
        await $fetch('/api/contact', {
            method: 'POST',
            body: {
                type: 'contact',
                ...contact.value
            }
        })
        submitStatus.value = 'success'
        // Reset form
        contact.value = { name: '', company: '', email: '', phone: '', subject: 'Étude Topographique', message: '' }
    } catch (error) {
        submitStatus.value = 'error'
    } finally {
        isSubmitting.value = false
    }
}
</script>

<template>
  <div class="flex-grow bg-surface pb-stack-xl">
    <!-- Header Section -->
    <section class="relative pt-stack-lg pb-stack-lg md:pt-32 md:pb-32 px-margin-mobile md:px-margin-desktop topo-grid overflow-hidden border-b border-outline-variant/30">
      <div class="max-w-container-max mx-auto relative z-10">
        <h1 class="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-primary mb-stack-sm">Contactez nos experts</h1>
        <p class="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
          Précision en ingénierie et disponibilité. Notre équipe technique est prête à vous
          accompagner dans la réalisation de vos projets géospatiaux et d'infrastructure.
        </p>
      </div>
    </section>

    <!-- Main Content -->
    <section class="py-stack-lg px-margin-mobile md:px-margin-desktop -mt-16 md:-mt-20 relative z-20">
      <div class="max-w-container-max mx-auto">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          
          <!-- Left Column: Contact Form -->
          <div class="lg:col-span-7">
            <div class="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 md:p-8 border-t-4 border-t-secondary shadow-sm">
              <div class="flex justify-between items-center mb-6 pb-4 border-b border-outline-variant">
                <h2 class="font-headline-sm text-headline-sm text-primary">Requête de Projet</h2>
                <span class="material-symbols-outlined text-secondary">support_agent</span>
              </div>
              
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
                      <p class="text-sm">Veuillez vérifier votre connexion ou réessayer plus tard.</p>
                  </div>
              </div>

              <form class="space-y-6" @submit.prevent="submitContact">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div class="space-y-2">
                    <label class="block font-label-caps text-label-caps text-on-surface-variant">NOM COMPLET</label>
                    <input v-model="contact.name" required type="text" class="w-full bg-surface-container-lowest border border-outline-variant rounded-sm px-3 py-2 font-body-sm text-body-sm text-on-surface focus:border-secondary focus:border-2 focus:outline-none transition-colors" placeholder="Jean Dupont">
                  </div>
                  <div class="space-y-2">
                    <label class="block font-label-caps text-label-caps text-on-surface-variant">ENTREPRISE</label>
                    <input v-model="contact.company" type="text" class="w-full bg-surface-container-lowest border border-outline-variant rounded-sm px-3 py-2 font-body-sm text-body-sm text-on-surface focus:border-secondary focus:border-2 focus:outline-none transition-colors" placeholder="Société XYZ">
                  </div>
                </div>
                
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div class="space-y-2">
                    <label class="block font-label-caps text-label-caps text-on-surface-variant">EMAIL PROFESSIONNEL</label>
                    <input v-model="contact.email" required type="email" class="w-full bg-surface-container-lowest border border-outline-variant rounded-sm px-3 py-2 font-body-sm text-body-sm text-on-surface focus:border-secondary focus:border-2 focus:outline-none transition-colors" placeholder="jean@societexyz.com">
                  </div>
                  <div class="space-y-2">
                    <label class="block font-label-caps text-label-caps text-on-surface-variant">TÉLÉPHONE</label>
                    <input v-model="contact.phone" required type="tel" class="w-full bg-surface-container-lowest border border-outline-variant rounded-sm px-3 py-2 font-body-sm text-body-sm text-on-surface focus:border-secondary focus:border-2 focus:outline-none transition-colors" placeholder="+237...">
                  </div>
                </div>

                <div class="space-y-2 relative">
                  <label class="block font-label-caps text-label-caps text-on-surface-variant">SUJET</label>
                  <select v-model="contact.subject" class="w-full bg-surface-container-lowest border border-outline-variant rounded-sm px-3 py-2 font-body-sm text-body-sm text-on-surface focus:border-secondary focus:border-2 focus:outline-none transition-colors appearance-none">
                    <option value="Étude Topographique">Étude Topographique</option>
                    <option value="Lotissement">Lotissement</option>
                    <option value="Immatriculation Foncière">Immatriculation Foncière</option>
                    <option value="Autre">Autre</option>
                  </select>
                  <span class="material-symbols-outlined absolute right-3 top-9 text-outline-variant pointer-events-none">expand_more</span>
                </div>

                <div class="space-y-2">
                  <label class="block font-label-caps text-label-caps text-on-surface-variant">MESSAGE</label>
                  <textarea v-model="contact.message" required rows="5" class="w-full bg-surface-container-lowest border border-outline-variant rounded-sm px-3 py-2 font-body-sm text-body-sm text-on-surface focus:border-secondary focus:border-2 focus:outline-none transition-colors resize-none" placeholder="Détaillez vos spécifications techniques..."></textarea>
                </div>

                <button :disabled="isSubmitting" type="submit" class="w-full bg-primary text-on-primary font-body-md text-body-md py-3 rounded-sm hover:bg-primary-container transition-colors flex items-center justify-center gap-2 disabled:opacity-50">
                  {{ isSubmitting ? 'Envoi...' : 'Soumettre la requête' }}
                  <span v-if="!isSubmitting" class="material-symbols-outlined text-sm">send</span>
                  <span v-else class="material-symbols-outlined text-sm animate-spin">sync</span>
                </button>
              </form>
            </div>
          </div>

          <!-- Right Column: Info & Map -->
          <div class="lg:col-span-5 space-y-gutter">
            <!-- Contact Info -->
            <div class="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 md:p-8 shadow-sm">
              <h2 class="font-headline-sm text-headline-sm text-primary mb-6 pb-4 border-b border-outline-variant">Coordonnées</h2>
              
              <ul class="space-y-6">
                <li class="flex gap-4">
                  <span class="material-symbols-outlined text-secondary mt-1">location_on</span>
                  <div>
                    <h4 class="font-label-caps text-label-caps text-on-surface-variant mb-1">SIÈGE SOCIAL</h4>
                    <p class="font-body-sm text-body-sm text-on-surface">PK12 - Douala, Cameroun</p>
                  </div>
                </li>
                <li class="flex gap-4">
                  <span class="material-symbols-outlined text-secondary mt-1">call</span>
                  <div>
                    <h4 class="font-label-caps text-label-caps text-on-surface-variant mb-1">TÉLÉPHONES</h4>
                    <p class="font-body-sm text-body-sm text-on-surface font-mono-data text-mono-data">+237 698 827 952<br>+237 670 730 035</p>
                  </div>
                </li>
                <li class="flex gap-4">
                  <span class="material-symbols-outlined text-secondary mt-1">mail</span>
                  <div>
                    <h4 class="font-label-caps text-label-caps text-on-surface-variant mb-1">EMAIL</h4>
                    <p class="font-body-sm text-body-sm text-on-surface">contact@globalservicecorp.com</p>
                  </div>
                </li>
                <li class="flex gap-4">
                  <span class="material-symbols-outlined text-secondary mt-1">schedule</span>
                  <div>
                    <h4 class="font-label-caps text-label-caps text-on-surface-variant mb-1">HEURES D'OUVERTURE</h4>
                    <p class="font-body-sm text-body-sm text-on-surface">Lun - Ven, 08h00 - 17h00</p>
                  </div>
                </li>
              </ul>

              <!-- Map Placeholder -->
              <div class="mt-8 relative h-48 rounded-lg overflow-hidden border border-outline-variant bg-surface-variant">
                <img src="/images/urban.png" alt="Map" class="w-full h-full object-cover opacity-60 mix-blend-multiply filter grayscale">
                <div class="absolute inset-0 flex items-center justify-center">
                  <div class="bg-surface-container-lowest/90 backdrop-blur px-3 py-2 rounded-full border border-outline-variant/50 font-mono-data text-mono-data text-xs text-primary flex items-center gap-2 shadow-sm">
                    <span class="material-symbols-outlined text-[16px] text-secondary">my_location</span>
                    4.0511° N, 9.7679° E
                  </div>
                </div>
              </div>
            </div>

            <!-- Client Portal Block -->
            <div class="bg-primary text-on-primary border border-primary-container rounded-xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 class="font-headline-sm text-headline-sm mb-1 text-on-primary">Déjà Client ?</h3>
                <p class="font-body-sm text-body-sm text-on-primary-container">Accédez à vos données géospatiales en temps réel.</p>
              </div>
              <button class="shrink-0 border border-outline-variant/30 hover:border-secondary text-secondary px-4 py-2 rounded-sm font-label-caps text-label-caps flex items-center gap-2 transition-colors">
                Client Portal
                <span class="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="py-stack-lg px-margin-mobile md:px-margin-desktop bg-surface mt-stack-md">
      <div class="max-w-container-max mx-auto md:max-w-4xl">
        <div class="flex items-center gap-3 mb-8 pb-4 border-b border-outline-variant">
          <h2 class="font-headline-md text-headline-md text-primary">Questions Fréquentes</h2>
          <span class="material-symbols-outlined text-secondary text-2xl">help</span>
        </div>
        
        <div class="space-y-4">
          <!-- FAQ 1 -->
          <details class="group bg-surface-container-lowest border border-outline-variant rounded-lg [&_summary::-webkit-details-marker]:hidden">
            <summary class="flex items-center justify-between p-5 cursor-pointer font-body-md text-body-md text-on-surface">
              Quels sont vos délais d'intervention typiques ?
              <span class="material-symbols-outlined text-outline transition-transform group-open:rotate-180">expand_more</span>
            </summary>
            <div class="px-5 pb-5 font-body-sm text-body-sm text-on-surface-variant">
              Nos délais varient selon l'envergure du projet, mais nous pouvons généralement mobiliser une équipe sur le terrain sous 48h à 72h pour les urgences.
            </div>
          </details>

          <!-- FAQ 2 -->
          <details class="group bg-surface-container-lowest border border-outline-variant rounded-lg [&_summary::-webkit-details-marker]:hidden">
            <summary class="flex items-center justify-between p-5 cursor-pointer font-body-md text-body-md text-on-surface">
              Proposez-vous des services en dehors du Cameroun ?
              <span class="material-symbols-outlined text-outline transition-transform group-open:rotate-180">expand_more</span>
            </summary>
            <div class="px-5 pb-5 font-body-sm text-body-sm text-on-surface-variant">
              Oui, nous intervenons dans toute la sous-région CEMAC selon les spécificités et l'envergure des projets.
            </div>
          </details>

          <!-- FAQ 3 -->
          <details class="group bg-surface-container-lowest border border-outline-variant rounded-lg [&_summary::-webkit-details-marker]:hidden">
            <summary class="flex items-center justify-between p-5 cursor-pointer font-body-md text-body-md text-on-surface">
              Quelles technologies utilisez-vous pour la topographie ?
              <span class="material-symbols-outlined text-outline transition-transform group-open:rotate-180">expand_more</span>
            </summary>
            <div class="px-5 pb-5 font-body-sm text-body-sm text-on-surface-variant">
              Nous utilisons des stations totales robotisées, des récepteurs GNSS RTK de pointe, des drones pour la photogrammétrie et le LiDAR, ainsi que des logiciels spécialisés pour le traitement.
            </div>
          </details>

          <!-- FAQ 4 -->
          <details class="group bg-surface-container-lowest border border-outline-variant rounded-lg [&_summary::-webkit-details-marker]:hidden">
            <summary class="flex items-center justify-between p-5 cursor-pointer font-body-md text-body-md text-on-surface">
              Comment puis-je accéder à mes données de projet ?
              <span class="material-symbols-outlined text-outline transition-transform group-open:rotate-180">expand_more</span>
            </summary>
            <div class="px-5 pb-5 font-body-sm text-body-sm text-on-surface-variant">
              Via notre Client Portal sécurisé, vous pouvez suivre l'avancement, télécharger les livrables (DWG, MNT, PDF) et interagir avec l'équipe projet en temps réel.
            </div>
          </details>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.topo-grid {
  background-image: 
    linear-gradient(to right, rgba(0, 31, 63, 0.05) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(0, 31, 63, 0.05) 1px, transparent 1px);
  background-size: 40px 40px;
}
</style>
