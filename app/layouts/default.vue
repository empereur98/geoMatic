<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const isMobileMenuOpen = ref(false)
const isServicesDropdownOpen = ref(false)
const isMobileServicesOpen = ref(true)
const showBackToTop = ref(false)

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

const handleKeydown = (e) => {
  if (e.key === 'Escape') {
    closeMobileMenu()
    isServicesDropdownOpen.value = false
  }
}

const handleScroll = () => {
  if (typeof window !== 'undefined') {
    showBackToTop.value = window.scrollY > 400
  }
}

const scrollToTop = () => {
  if (typeof window !== 'undefined') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <div class="min-h-screen flex flex-col bg-background font-body-md text-on-background">
    <!-- TopNavBar Header -->
    <header class="fixed top-0 w-full z-50 bg-surface-container-lowest/95 backdrop-blur-md border-b border-outline-variant/30 shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
        <div class="h-20 max-w-container-max mx-auto px-4 md:px-margin-desktop flex items-center justify-between">
            
            <!-- Brand Logo -->
            <NuxtLink to="/" class="flex items-center gap-3 focus:outline-none rounded group py-1" aria-label="Geomatic Surveys Accueil">
                <img src="/logo-emblem.png" alt="Logo Geomatic Surveys" class="h-10 md:h-11 w-auto object-contain shrink-0 transition-transform group-hover:scale-105" />
                <div class="flex flex-col">
                    <span class="font-headline-sm text-base md:text-lg font-black tracking-tight text-primary leading-none">GEOMATIC</span>
                    <span class="font-label-caps text-[10px] md:text-xs text-secondary font-bold uppercase tracking-widest mt-0.5">Surveys</span>
                </div>
            </NuxtLink>
            
            <!-- Desktop Navigation -->
            <nav class="hidden lg:flex items-center gap-6 xl:gap-8 font-label-caps text-xs font-semibold uppercase tracking-wider" aria-label="Navigation principale">
                <NuxtLink class="nav-link" to="/">Accueil</NuxtLink>
                
                <!-- Services Dropdown Menu -->
                <div 
                  class="relative" 
                  @mouseenter="isServicesDropdownOpen = true" 
                  @mouseleave="isServicesDropdownOpen = false"
                >
                  <button 
                    class="nav-link flex items-center gap-1 cursor-pointer focus:outline-none"
                    @click="isServicesDropdownOpen = !isServicesDropdownOpen"
                    :aria-expanded="isServicesDropdownOpen"
                  >
                    <span>NOS SERVICES</span>
                    <span class="material-symbols-outlined text-base transition-transform duration-200" :class="{ 'rotate-180': isServicesDropdownOpen }">expand_more</span>
                  </button>

                  <!-- Dropdown Panel -->
                  <Transition name="fade">
                    <div 
                      v-if="isServicesDropdownOpen" 
                      class="absolute top-full left-0 w-72 bg-surface-container-lowest border border-outline-variant/40 rounded-xl shadow-xl p-2 z-50 mt-1 flex flex-col gap-1"
                    >
                      <NuxtLink 
                        to="/topographie" 
                        @click="isServicesDropdownOpen = false"
                        class="flex items-center gap-3 p-3 rounded-lg hover:bg-surface-container transition-colors group"
                      >
                        <div class="w-9 h-9 rounded-md bg-secondary/10 text-secondary flex items-center justify-center shrink-0 group-hover:bg-secondary group-hover:text-on-secondary transition-colors">
                          <span class="material-symbols-outlined text-lg">satellite_alt</span>
                        </div>
                        <div class="flex flex-col">
                          <span class="font-bold text-xs text-primary group-hover:text-secondary transition-colors">Topographie & Foncier</span>
                          <span class="text-[11px] text-on-surface-variant font-normal normal-case">Bornage, lotissement, titres</span>
                        </div>
                      </NuxtLink>

                      <NuxtLink 
                        to="/geomatique" 
                        @click="isServicesDropdownOpen = false"
                        class="flex items-center gap-3 p-3 rounded-lg hover:bg-surface-container transition-colors group"
                      >
                        <div class="w-9 h-9 rounded-md bg-[#F59E0B]/15 text-[#B45309] flex items-center justify-center shrink-0 group-hover:bg-[#F59E0B] group-hover:text-white transition-colors">
                          <span class="material-symbols-outlined text-lg">flight_takeoff</span>
                        </div>
                        <div class="flex flex-col">
                          <span class="font-bold text-xs text-primary group-hover:text-[#B45309] transition-colors">Géomatique & Drones</span>
                          <span class="text-[11px] text-on-surface-variant font-normal normal-case">Survols RTK, 3D, SIG</span>
                        </div>
                      </NuxtLink>

                      <NuxtLink 
                        to="/genie-civil" 
                        @click="isServicesDropdownOpen = false"
                        class="flex items-center gap-3 p-3 rounded-lg hover:bg-surface-container transition-colors group"
                      >
                        <div class="w-9 h-9 rounded-md bg-secondary/10 text-secondary flex items-center justify-center shrink-0 group-hover:bg-secondary group-hover:text-on-secondary transition-colors">
                          <span class="material-symbols-outlined text-lg">architecture</span>
                        </div>
                        <div class="flex flex-col">
                          <span class="font-bold text-xs text-primary group-hover:text-secondary transition-colors">Génie Civil & VRD</span>
                          <span class="text-[11px] text-on-surface-variant font-normal normal-case">Plans, contrôle, voiries</span>
                        </div>
                      </NuxtLink>
                    </div>
                  </Transition>
                </div>

                <NuxtLink class="bg-secondary/10 text-secondary hover:bg-secondary hover:text-on-secondary px-3 py-1.5 rounded transition-all font-bold border border-secondary/20" to="/vente-de-terrains">
                    Vente de Terrains
                </NuxtLink>
                <NuxtLink class="nav-link" to="/projets">Réalisations</NuxtLink>
                <NuxtLink class="nav-link" to="/contact">Contact</NuxtLink>
            </nav>

            <!-- Actions -->
            <div class="hidden md:flex items-center gap-3">
                <NuxtLink to="/vente-de-terrains" class="bg-secondary text-on-secondary font-label-caps text-xs font-bold px-4 py-2.5 rounded hover:bg-secondary/90 transition-all shadow-sm flex items-center gap-1.5 active:scale-95">
                    <span class="material-symbols-outlined text-[16px]">real_estate_agent</span>
                    <span>Terrains Sécurisés</span>
                </NuxtLink>
            </div>

            <!-- Mobile Menu Toggle Button -->
            <button 
                class="lg:hidden p-2 text-on-surface focus:outline-none rounded" 
                @click="toggleMobileMenu"
                :aria-expanded="isMobileMenuOpen"
                aria-label="Menu principal"
            >
                <span class="material-symbols-outlined text-2xl">{{ isMobileMenuOpen ? 'close' : 'menu' }}</span>
            </button>
        </div>

        <!-- Mobile Navigation Overlay -->
        <Transition name="fade">
            <div 
                v-if="isMobileMenuOpen" 
                class="lg:hidden fixed inset-0 backdrop-blur-md bg-surface/98 z-40 flex flex-col justify-between p-6 pt-20 h-screen w-screen overflow-y-auto"
                @click.self="closeMobileMenu"
            >
                <div class="flex items-center gap-3 pb-4 border-b border-outline-variant/30 w-full justify-center">
                  <img src="/logo-emblem.png" alt="Logo Geomatic Surveys" class="h-10 w-auto object-contain shrink-0" />
                  <div class="flex flex-col text-left">
                    <span class="font-headline-sm text-base font-black tracking-tight text-primary leading-none">GEOMATIC</span>
                    <span class="font-label-caps text-[11px] text-secondary font-bold uppercase tracking-widest mt-0.5">Surveys</span>
                  </div>
                </div>

                <nav class="flex flex-col items-center gap-2 font-headline-sm text-base w-full mt-3">
                    <NuxtLink class="nav-link-mobile w-full text-center py-2.5" to="/" @click="closeMobileMenu">Accueil</NuxtLink>
                    
                    <!-- Mobile Services Accordion -->
                    <div class="w-full bg-surface-container-low rounded-xl p-3 my-1">
                      <div class="font-label-caps text-xs font-bold text-secondary text-center uppercase tracking-wider mb-2">
                        Nos Services Techniques
                      </div>
                      <div class="flex flex-col gap-1.5">
                        <NuxtLink class="text-sm font-semibold py-2 px-3 rounded text-on-surface hover:bg-surface-container flex items-center gap-2" to="/topographie" @click="closeMobileMenu">
                          <span class="material-symbols-outlined text-secondary text-base">satellite_alt</span>
                          <span>Topographie & Foncier</span>
                        </NuxtLink>
                        <NuxtLink class="text-sm font-semibold py-2 px-3 rounded text-on-surface hover:bg-surface-container flex items-center gap-2" to="/geomatique" @click="closeMobileMenu">
                          <span class="material-symbols-outlined text-[#B45309] text-base">flight_takeoff</span>
                          <span>Géomatique & Drones</span>
                        </NuxtLink>
                        <NuxtLink class="text-sm font-semibold py-2 px-3 rounded text-on-surface hover:bg-surface-container flex items-center gap-2" to="/genie-civil" @click="closeMobileMenu">
                          <span class="material-symbols-outlined text-secondary text-base">architecture</span>
                          <span>Génie Civil & VRD</span>
                        </NuxtLink>
                      </div>
                    </div>

                    <NuxtLink class="nav-link-mobile w-full text-center py-2.5 text-secondary font-bold bg-secondary/10 rounded" to="/vente-de-terrains" @click="closeMobileMenu">Vente de Terrains</NuxtLink>
                    <NuxtLink class="nav-link-mobile w-full text-center py-2.5" to="/projets" @click="closeMobileMenu">Réalisations</NuxtLink>
                    <NuxtLink class="nav-link-mobile w-full text-center py-2.5" to="/contact" @click="closeMobileMenu">Contact</NuxtLink>
                </nav>

                <div class="flex flex-col gap-3 w-full max-w-sm mx-auto mt-6 pb-6">
                    <NuxtLink to="/vente-de-terrains" @click="closeMobileMenu" class="bg-secondary text-on-secondary font-label-caps text-xs font-bold w-full text-center py-3.5 rounded shadow flex items-center justify-center gap-2">
                        <span class="material-symbols-outlined text-[18px]">real_estate_agent</span>
                        Consulter les terrains sécurisés
                    </NuxtLink>
                    <a href="https://wa.me/237698827952" target="_blank" class="bg-green-600 text-white font-label-caps text-xs font-bold w-full text-center py-3.5 rounded shadow flex items-center justify-center gap-2">
                        <span class="material-symbols-outlined text-[18px]">chat</span>
                        WhatsApp Direct (+237 698 827 952)
                    </a>
                </div>
            </div>
        </Transition>
    </header>

    <!-- Main Page Slot (offset by header height) -->
    <main class="flex-grow pt-20">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="w-full bg-primary-container text-on-primary-container py-12 md:py-16 border-t border-outline-variant/10">
      <div class="max-w-container-max mx-auto px-4 md:px-margin-desktop grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-gutter">
        <!-- Col 1: Brand -->
        <div class="flex flex-col gap-3">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-white/10 rounded-xl p-1.5 flex items-center justify-center border border-white/15 shrink-0">
              <img src="/logo-emblem.png" alt="Logo Geomatic Surveys" class="h-full w-auto object-contain" />
            </div>
            <div class="flex flex-col">
              <span class="font-headline-sm text-lg text-on-primary font-black tracking-tight leading-none">GEOMATIC</span>
              <span class="font-label-caps text-xs text-secondary-fixed font-bold uppercase tracking-widest mt-0.5">Surveys</span>
            </div>
          </div>
          <p class="font-body-sm text-xs md:text-sm text-on-primary-container opacity-80 leading-relaxed max-w-sm">
            Bureau d'études agréé en Topographie, Géomatique et Génie Civil. Expertise technique certifiée de haute précision au Cameroun et en zone CEMAC.
          </p>
          <div class="text-[11px] font-mono-data text-secondary-fixed">NUI : M052014589214X</div>
        </div>

        <!-- Col 2: Navigation Rapide -->
        <div class="flex flex-col gap-3">
          <div class="font-label-caps text-xs font-bold text-secondary uppercase">Services & Navigation</div>
          <nav class="flex flex-col gap-2 text-xs md:text-sm">
            <NuxtLink class="hover:text-secondary transition-colors" to="/topographie">Topographie & Foncier</NuxtLink>
            <NuxtLink class="hover:text-secondary transition-colors" to="/geomatique">Géomatique & Drones</NuxtLink>
            <NuxtLink class="hover:text-secondary transition-colors" to="/genie-civil">Génie Civil & VRD</NuxtLink>
            <NuxtLink class="hover:text-secondary transition-colors" to="/vente-de-terrains">Vente de Terrains Sécurisés</NuxtLink>
            <NuxtLink class="hover:text-secondary transition-colors" to="/projets">Nos Réalisations sur le Terrain</NuxtLink>
            <NuxtLink class="hover:text-secondary transition-colors" to="/contact">Prendre Rendez-vous</NuxtLink>
          </nav>
        </div>

        <!-- Col 3: Contact Direct Cameroun -->
        <div class="flex flex-col gap-3">
          <div class="font-label-caps text-xs font-bold text-secondary uppercase">Contact Direct Cameroun</div>
          <div class="space-y-1.5 text-xs md:text-sm">
            <p class="flex items-center gap-2 text-on-primary">
              <span class="material-symbols-outlined text-secondary text-sm">location_on</span>
              <span>Siège : PK12 - Douala, Cameroun</span>
            </p>
            <p class="flex items-center gap-2">
              <span class="material-symbols-outlined text-secondary text-sm">call</span>
              <a href="tel:+237698827952" class="font-mono-data hover:text-secondary">+237 698 827 952 (Orange / WhatsApp)</a>
            </p>
            <p class="flex items-center gap-2">
              <span class="material-symbols-outlined text-secondary text-sm">call</span>
              <a href="tel:+237670730035" class="font-mono-data hover:text-secondary">+237 670 730 035 (MTN)</a>
            </p>
            <p class="flex items-center gap-2">
              <span class="material-symbols-outlined text-secondary text-sm">mail</span>
              <a href="mailto:contact@globalservicecorp.com" class="hover:text-secondary">contact@globalservicecorp.com</a>
            </p>
          </div>
        </div>
      </div>

      <div class="max-w-container-max mx-auto px-4 md:px-margin-desktop mt-8 pt-6 border-t border-outline-variant/10 text-center opacity-70 font-body-sm text-xs flex flex-col sm:flex-row justify-between items-center gap-2">
        <span>© 2024 Global Service Corporation. Précision et Excellence.</span>
        <span>Douala • Yaoundé • Kribi • Zone CEMAC</span>
      </div>
    </footer>

    <!-- Floating WhatsApp Widget (Ergonomique, Moderne & Contextuel) -->
    <WhatsAppWidget />

    <!-- Floating Back to Top Button -->
    <Transition name="fade">
      <button 
        v-if="showBackToTop"
        @click="scrollToTop"
        class="fixed bottom-24 right-6 w-11 h-11 bg-surface-container-lowest/90 backdrop-blur border border-outline-variant text-primary rounded-full shadow-lg flex items-center justify-center hover:bg-secondary hover:text-on-secondary transition-all z-40"
        aria-label="Retour en haut"
        title="Retour en haut de page"
      >
        <span class="material-symbols-outlined text-xl">arrow_upward</span>
      </button>
    </Transition>

  </div>
</template>

<style scoped>
/* Layout Principal avec Menu Services Déroulant */
</style>
