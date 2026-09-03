<script setup>
import { ref } from 'vue'

useHead({
  title: 'Contact & Devis : Bureau d\'Études à Douala (Bonamoussadi)'
})

useSeoMeta({
  title: 'Contact & Devis : Bureau d\'Études à Douala (Bonamoussadi)',
  description: 'Prenez contact avec nos géomètres-experts et ingénieurs à Douala (Bonamoussadi). Conseils personnalisés, devis gratuit sous 24h et assistance directe par WhatsApp.',
  ogTitle: 'Contact & Coordonnées | Geomatic Surveys Douala Cameroun',
  ogDescription: 'Téléphone : +237 698 827 952 / +237 670 730 035. Siège à Douala Bonamoussadi.'
})

const contact = ref({
  name: '',
  company: '',
  email: '',
  phone: '',
  subject: 'Topographie & Bornage de terrain',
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
        contact.value = { name: '', company: '', email: '', phone: '', subject: 'Topographie & Bornage de terrain', message: '' }
    } catch (error) {
        submitStatus.value = 'fallback'
    } finally {
        isSubmitting.value = false
    }
}
</script>

<template>
  <div class="flex-grow bg-surface pb-stack-xl">
    <!-- Header Section -->
    <section class="relative pt-12 md:pt-20 pb-16 px-4 md:px-margin-desktop topo-grid overflow-hidden border-b border-outline-variant/30">
      <div class="max-w-container-max mx-auto relative z-10 text-center md:text-left">
        <div class="inline-flex items-center gap-2 mb-3 bg-secondary/10 text-secondary px-3 py-1 rounded text-xs font-semibold uppercase">
          <span class="material-symbols-outlined text-sm">support_agent</span>
          <span>À VOTRE ÉCOUTE AU CAMEROUN & EN ZONE CEMAC</span>
        </div>
        <h1 class="font-display-lg-mobile md:font-display-lg text-primary mb-3 font-bold">
          Contactez notre Bureau d'Études Topographiques à Douala (Bonamoussadi)
        </h1>

        <p class="font-body-lg text-on-surface-variant max-w-2xl text-sm md:text-base leading-relaxed">
          Une question sur votre terrain, un besoin de devis ou une mission urgente ? Notre équipe technique vous répond sous 24h avec des conseils adaptés.
        </p>
      </div>
    </section>

    <!-- Main Content -->
    <section class="py-8 px-4 md:px-margin-desktop -mt-6 md:-mt-8 relative z-20">
      <div class="max-w-container-max mx-auto">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          <!-- Left Column: Contact Form (7 cols) -->
          <div class="lg:col-span-7">
            <div class="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 md:p-8 border-t-4 border-t-secondary shadow-sm">
              <div class="flex justify-between items-center mb-6 pb-3 border-b border-outline-variant">
                <h2 class="font-headline-sm text-lg md:text-xl font-bold text-primary">Envoyez-nous un Message</h2>
                <span class="material-symbols-outlined text-secondary">mail</span>
              </div>
              
              <!-- Success Message -->
              <div v-if="submitStatus === 'success'" class="mb-6 p-4 bg-green-50 border border-green-200 text-green-900 rounded-lg flex items-start gap-3">
                  <span class="material-symbols-outlined text-green-600 text-2xl">check_circle</span>
                  <div class="space-y-1">
                      <p class="font-bold text-sm md:text-base">Merci ! Votre message a bien été envoyé.</p>
                      <p class="text-xs md:text-sm text-green-800">Notre équipe technique prendra contact avec vous sous 24 heures.</p>
                      <div class="pt-2">
                        <a href="https://wa.me/237698827952" target="_blank" class="inline-flex items-center gap-1.5 text-xs font-bold text-green-700 underline">
                          Échanger également sur WhatsApp &rarr;
                        </a>
                      </div>
                  </div>
              </div>

              <!-- Fallback Direct Contact -->
              <div v-if="submitStatus === 'fallback'" class="mb-6 p-4 bg-blue-50 border border-secondary/30 text-primary rounded-lg flex items-start gap-3">
                  <span class="material-symbols-outlined text-secondary text-2xl">contact_phone</span>
                  <div class="space-y-2">
                      <p class="font-bold text-sm">Prise en charge directe de votre message :</p>
                      <p class="text-xs text-on-surface-variant">Pour un échange immédiat avec notre équipe technique, contactez-nous directement :</p>
                      <div class="flex flex-wrap gap-2 pt-1">
                        <a href="https://wa.me/237698827952" target="_blank" class="bg-green-600 text-white px-3 py-1.5 rounded text-xs font-bold flex items-center gap-1">
                          <span class="material-symbols-outlined text-sm">chat</span> WhatsApp (+237 698 827 952)
                        </a>
                        <a href="tel:+237698827952" class="bg-primary text-on-primary px-3 py-1.5 rounded text-xs font-bold flex items-center gap-1">
                          <span class="material-symbols-outlined text-sm">call</span> Appeler
                        </a>
                      </div>
                  </div>
              </div>

              <form class="space-y-4" @submit.prevent="submitContact">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div class="space-y-1">
                    <label class="block font-label-caps text-xs text-primary font-bold uppercase">Votre Nom Complet *</label>
                    <input v-model="contact.name" required type="text" class="w-full bg-surface border border-outline-variant rounded px-3 py-2.5 text-sm focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none transition-colors" placeholder="Ex: Jean Dupont">
                  </div>
                  <div class="space-y-1">
                    <label class="block font-label-caps text-xs text-primary font-bold uppercase">Entreprise ou Particulier</label>
                    <input v-model="contact.company" type="text" class="w-full bg-surface border border-outline-variant rounded px-3 py-2.5 text-sm focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none transition-colors" placeholder="Société ou Particulier">
                  </div>
                </div>
                
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div class="space-y-1">
                    <label class="block font-label-caps text-xs text-primary font-bold uppercase">Adresse Email *</label>
                    <input v-model="contact.email" required type="email" class="w-full bg-surface border border-outline-variant rounded px-3 py-2.5 text-sm focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none transition-colors" placeholder="jean@example.com">
                  </div>
                  <div class="space-y-1">
                    <label class="block font-label-caps text-xs text-primary font-bold uppercase">Numéro de Téléphone *</label>
                    <input v-model="contact.phone" required type="tel" class="w-full bg-surface border border-outline-variant rounded px-3 py-2.5 text-sm focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none transition-colors" placeholder="+237 6XX XX XX XX">
                  </div>
                </div>

                <div class="space-y-1">
                  <label class="block font-label-caps text-xs text-primary font-bold uppercase">Sujet de votre Demande</label>
                  <select v-model="contact.subject" class="w-full bg-surface border border-outline-variant rounded px-3 py-2.5 text-sm focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none transition-colors">
                    <option value="Topographie & Bornage de terrain">Topographie & Bornage de terrain</option>
                    <option value="Dossier de Titre Foncier / Morcellement">Dossier de Titre Foncier / Morcellement</option>
                    <option value="Scan 3D & Modélisation de Bâtiment (BIM)">Scan 3D & Modélisation de Bâtiment (BIM)</option>
                    <option value="Cartographie par Drone & Cubatures">Cartographie par Drone & Cubatures</option>
                    <option value="Étude de Génie Civil & VRD">Étude de Génie Civil & VRD</option>
                    <option value="Autre demande">Autre demande</option>
                  </select>
                </div>

                <div class="space-y-1">
                  <label class="block font-label-caps text-xs text-primary font-bold uppercase">Détails de votre Message *</label>
                  <textarea v-model="contact.message" required rows="4" class="w-full bg-surface border border-outline-variant rounded px-3 py-2.5 text-sm focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none transition-colors resize-none" placeholder="Précisez la localisation du terrain, la superficie estimée ou toute autre précision utile..."></textarea>
                </div>

                <button :disabled="isSubmitting" type="submit" class="w-full bg-primary text-on-primary font-label-caps text-xs font-bold py-3.5 rounded hover:bg-secondary transition-all flex items-center justify-center gap-2 shadow disabled:opacity-50 cursor-pointer">
                  <span>{{ isSubmitting ? 'Envoi en cours...' : 'Envoyer mon message' }}</span>
                  <span v-if="!isSubmitting" class="material-symbols-outlined text-sm">send</span>
                  <span v-else class="material-symbols-outlined text-sm animate-spin">sync</span>
                </button>
              </form>
            </div>
          </div>

          <!-- Right Column: Info & Map (5 cols) -->
          <div class="lg:col-span-5 space-y-6">
            <!-- Contact Info -->
            <div class="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 md:p-7 shadow-sm">
              <div class="flex items-center justify-between mb-4 pb-3 border-b border-outline-variant">
                <div class="flex items-center gap-3">
                  <img src="/logo-emblem.png" alt="Geomatic Surveys Logo" class="h-9 w-auto object-contain shrink-0" />
                  <div>
                    <h2 class="font-headline-sm text-base md:text-lg font-black text-primary leading-none">GEOMATIC SURVEYS</h2>
                    <span class="font-label-caps text-[10px] text-secondary font-bold uppercase tracking-wider">Siège & Bureau d'Études Bonamoussadi</span>
                  </div>
                </div>
              </div>
              
              <ul class="space-y-4">
                <li class="flex gap-3">
                  <span class="material-symbols-outlined text-secondary text-xl mt-0.5">location_on</span>
                  <div>
                    <h4 class="font-label-caps text-xs text-on-surface-variant font-bold uppercase">SIÈGE & BUREAU D'ÉTUDES</h4>
                    <p class="font-body-sm text-sm text-on-surface font-medium">Bonamoussadi - Douala, Cameroun</p>
                    <p class="text-xs text-on-surface-variant">Interventions dans tout le Cameroun et la sous-région CEMAC</p>
                  </div>
                </li>
                <li class="flex gap-3">
                  <span class="material-symbols-outlined text-secondary text-xl mt-0.5">call</span>
                  <div>
                    <h4 class="font-label-caps text-xs text-on-surface-variant font-bold uppercase">TÉLÉPHONES DIRECTS</h4>
                    <div class="flex flex-col gap-1 mt-0.5">
                      <a href="tel:+237698827952" class="text-sm font-mono-data font-semibold text-primary hover:text-secondary flex items-center gap-1">
                        <span>+237 698 827 952</span>
                        <span class="text-[10px] bg-secondary/10 text-secondary px-1.5 py-0.2 rounded font-sans font-bold">Orange / WhatsApp</span>
                      </a>
                      <a href="tel:+237670730035" class="text-sm font-mono-data font-semibold text-primary hover:text-secondary flex items-center gap-1">
                        <span>+237 670 730 035</span>
                        <span class="text-[10px] bg-yellow-100 text-yellow-800 px-1.5 py-0.2 rounded font-sans font-bold">MTN</span>
                      </a>
                    </div>
                  </div>
                </li>
                <li class="flex gap-3">
                  <span class="material-symbols-outlined text-secondary text-xl mt-0.5">mail</span>
                  <div>
                    <h4 class="font-label-caps text-xs text-on-surface-variant font-bold uppercase">EMAIL PROFESSIONNEL</h4>
                    <a href="mailto:contact@geomaticsurveys.com" class="text-sm text-primary font-medium hover:text-secondary hover:underline">contact@geomaticsurveys.com</a>
                  </div>
                </li>
                <li class="flex gap-3">
                  <span class="material-symbols-outlined text-secondary text-xl mt-0.5">schedule</span>
                  <div>
                    <h4 class="font-label-caps text-xs text-on-surface-variant font-bold uppercase">HORAIRES D'OUVERTURE</h4>
                    <p class="text-sm text-on-surface">Lundi au Vendredi : 08h00 - 18h00</p>
                    <p class="text-xs text-on-surface-variant">Permanence technique le Samedi sur rendez-vous</p>
                  </div>
                </li>
              </ul>

              <!-- WhatsApp Quick Banner -->
              <div class="mt-6 pt-4 border-t border-outline-variant">
                <a href="https://wa.me/237698827952" target="_blank" class="w-full bg-green-600 hover:bg-green-700 text-white p-3 rounded-lg flex items-center justify-center gap-2 text-xs font-bold transition-all shadow">
                  <span class="material-symbols-outlined text-sm">chat</span>
                  <span>Discuter instantanément sur WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Page Contact */
</style>


