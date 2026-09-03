<script setup>
import { ref, onMounted } from 'vue'

const isOpen = ref(false)
const isExpandedPill = ref(true)

// Fermer automatiquement le pill après quelques secondes pour ne pas gêner
onMounted(() => {
  setTimeout(() => {
    isExpandedPill.value = false
  }, 8000)
})

const quickMessages = [
  { text: '📐 Renseignement Topographie & Bornage', query: 'Bonjour Geomatic Surveys, je souhaite des informations sur un bornage ou un titre foncier.' },
  { text: '🏡 Visite ou Achat de Terrain', query: 'Bonjour Geomatic Surveys, je suis intéressé par l\'achat d\'un terrain sécurisé.' },
  { text: '🏗️ Projet Génie Civil / VRD / Plans', query: 'Bonjour Geomatic Surveys, j\'ai un projet de construction ou d\'infrastructure à chiffrer.' },
  { text: '🛸 Survol Drone & Cartographie SIG', query: 'Bonjour Geomatic Surveys, je souhaite un devis pour un levé par drone ou modélisation 3D.' }
]

const startChat = (customText = '') => {
  const message = customText || 'Bonjour Geomatic Surveys, je vous contacte depuis votre site web pour un projet.'
  const url = `https://wa.me/237698827952?text=${encodeURIComponent(message)}`
  window.open(url, '_blank')
  isOpen.value = false
}
</script>

<template>
  <div class="fixed bottom-16 lg:bottom-6 right-3 sm:right-5 z-40 flex flex-col items-end pointer-events-auto select-none font-body-md">
    
    <!-- Mini Popup Dialogue WhatsApp -->
    <Transition name="popup-scale">
      <div 
        v-if="isOpen" 
        class="mb-3 w-[calc(100vw-24px)] sm:w-[350px] bg-surface-container-lowest border border-outline-variant/40 rounded-2xl shadow-2xl overflow-hidden text-on-surface"
      >
        <!-- En-tête du Chat -->
        <div class="bg-[#121c2a] p-4 text-white flex items-center justify-between relative">
          <div class="flex items-center gap-3">
            <div class="relative">
              <div class="w-10 h-10 rounded-full bg-white p-1 flex items-center justify-center border-2 border-white/30 overflow-hidden shadow shrink-0">
                <img src="/logo-emblem.png" alt="Geomatic Surveys" class="h-full w-auto object-contain" />
              </div>
              <span class="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-[#25D366] border-2 border-[#121c2a]"></span>
            </div>
            <div>
              <div class="font-bold text-sm leading-tight">Geomatic Surveys</div>
              <div class="text-[11px] text-[#84d5ce] flex items-center gap-1 mt-0.5">
                <span class="w-1.5 h-1.5 rounded-full bg-[#25D366] animate-pulse"></span>
                <span>Géomètre & Ingénieur en ligne</span>
              </div>
            </div>
          </div>

          <button 
            @click="isOpen = false" 
            class="text-white/70 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors"
            aria-label="Fermer"
          >
            <span class="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        <!-- Corps de la bulle -->
        <div class="p-4 bg-surface-container-low/60 flex flex-col gap-3 max-h-[360px] overflow-y-auto">
          
          <!-- Message d'accueil -->
          <div class="bg-surface-container-lowest p-3.5 rounded-2xl rounded-tl-sm border border-outline-variant/20 shadow-sm text-xs leading-relaxed text-on-surface">
            <p class="font-semibold text-primary mb-1">Bienvenue chez Geomatic Surveys ! 👋</p>
            <p class="text-on-surface-variant">
              Comment pouvons-nous vous accompagner aujourd'hui ? Choisissez un sujet ci-dessous pour échanger avec notre équipe technique basée à Bonamoussadi, Douala.
            </p>
            <span class="text-[10px] text-outline font-mono-data mt-2 block text-right">Réponse habituelle : &lt; 5 min</span>
          </div>

          <!-- Choix rapides -->
          <div class="flex flex-col gap-1.5 pt-1">
            <div class="text-[10px] font-label-caps text-on-surface-variant font-bold uppercase tracking-wider">
              Accès direct par sujet :
            </div>
            <button 
              v-for="(item, idx) in quickMessages" 
              :key="idx"
              @click="startChat(item.query)"
              class="text-left text-xs bg-surface-container-lowest hover:bg-secondary/10 hover:text-secondary hover:border-secondary/30 p-2.5 rounded-xl border border-outline-variant/30 text-on-surface transition-all flex items-center justify-between group shadow-2xs"
            >
              <span class="truncate pr-2 font-medium">{{ item.text }}</span>
              <span class="material-symbols-outlined text-sm text-outline group-hover:text-secondary group-hover:translate-x-0.5 transition-all">arrow_forward</span>
            </button>
          </div>

        </div>

        <!-- Footer / Bouton d'action direct -->
        <div class="p-3.5 bg-surface-container-lowest border-t border-outline-variant/30 flex flex-col gap-2">
          <button 
            @click="startChat()"
            class="w-full py-2.5 px-4 bg-[#25D366] hover:bg-[#1ebe57] text-white font-label-caps text-xs font-bold rounded-xl flex items-center justify-center gap-2 shadow-md transition-all active:scale-98"
          >
            <span class="material-symbols-outlined text-lg">chat</span>
            <span>OUVRIR LA DISCUSSION WHATSAPP</span>
          </button>
          
          <div class="text-center text-[11px] text-on-surface-variant">
            Ou appel direct : <a href="tel:+237698827952" class="font-bold text-secondary hover:underline">+237 698 827 952</a>
          </div>
        </div>

      </div>
    </Transition>

    <!-- Bouton Déclencheur Principal (Capsule Ergonomique & Fluide) -->
    <div class="flex items-center gap-2">
      
      <!-- Pilule d'accroche extensible -->
      <Transition name="fade-slide">
        <div 
          v-if="!isOpen && isExpandedPill"
          @click="isOpen = true"
          class="hidden md:flex items-center gap-2 bg-surface-container-lowest/95 backdrop-blur-md border border-outline-variant/40 px-3.5 py-2 rounded-full shadow-lg text-xs font-bold text-primary cursor-pointer hover:border-secondary/40 hover:bg-surface-container transition-all"
        >
          <span class="w-2 h-2 rounded-full bg-[#25D366] animate-ping"></span>
          <span>Besoin d'un conseil immédiat ?</span>
          <span class="text-secondary font-bold">Discutez en direct</span>
          <button 
            @click.stop="isExpandedPill = false"
            class="ml-1 text-on-surface-variant hover:text-primary"
            title="Masquer"
          >
            <span class="material-symbols-outlined text-xs">close</span>
          </button>
        </div>
      </Transition>

      <!-- Bouton Rond Flottant Principal -->
      <button 
        @click="isOpen = !isOpen"
        :class="isOpen ? 'bg-[#121c2a] text-white rotate-90' : 'bg-[#25D366] text-white hover:scale-105 shadow-xl'"
        class="w-13 h-13 sm:w-14 sm:h-14 rounded-full flex items-center justify-center transition-all duration-300 relative cursor-pointer group"
        aria-label="Discussion WhatsApp avec Geomatic Surveys"
        :title="isOpen ? 'Fermer le dialogue' : 'Discuter avec un géomètre sur WhatsApp'"
      >
        <!-- Badge point vert en ligne -->
        <span v-if="!isOpen" class="absolute top-0 right-0 w-3.5 h-3.5 bg-white rounded-full flex items-center justify-center">
          <span class="w-2.5 h-2.5 rounded-full bg-green-500"></span>
        </span>

        <span class="material-symbols-outlined text-2xl sm:text-3xl transition-transform duration-300">
          {{ isOpen ? 'close' : 'chat' }}
        </span>
      </button>

    </div>

  </div>
</template>

<style scoped>
.popup-scale-enter-active,
.popup-scale-leave-active {
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  transform-origin: bottom right;
}

.popup-scale-enter-from,
.popup-scale-leave-to {
  opacity: 0;
  transform: scale(0.85) translateY(12px);
}

.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.2s ease;
}

.fade-slide-enter-from,
.fade-slide-leave-to {
  opacity: 0;
  transform: translateX(10px);
}
</style>
