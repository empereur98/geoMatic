<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'

const route = useRoute()

const isMobileMenuOpen = ref(false)
const isServicesDropdownOpen = ref(false)
const showBackToTop = ref(false)

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

// Bloquer le défilement de l'arrière-plan quand le menu plein écran est ouvert
watch(isMobileMenuOpen, (isOpen) => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = isOpen ? 'hidden' : ''
  }
})

// Fermer automatiquement le menu lors d'un changement de page
watch(() => route.path, () => {
  closeMobileMenu()
})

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
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
})
</script>

<template>
  <div class="min-h-screen flex flex-col bg-background font-body-md text-on-background">
    <!-- TopNavBar Header -->
    <header class="fixed top-0 w-full z-40 bg-surface-container-lowest/95 backdrop-blur-md border-b border-outline-variant/30 shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
        <div class="h-16 md:h-20 max-w-container-max mx-auto px-4 md:px-margin-desktop flex items-center justify-between">
            
            <!-- Brand Logo -->
            <NuxtLink to="/" class="flex items-center gap-2.5 sm:gap-3 focus:outline-none rounded group py-1" aria-label="Geomatic Surveys Accueil">
                <img src="/logo-emblem.png" alt="Logo Geomatic Surveys" class="h-9 sm:h-10 md:h-11 w-auto object-contain shrink-0 transition-transform group-hover:scale-105" />
                <div class="flex flex-col">
                    <span class="font-headline-sm text-sm sm:text-base md:text-lg font-black tracking-tight text-primary leading-none">GEOMATIC</span>
                    <span class="font-label-caps text-[9px] sm:text-[10px] md:text-xs text-secondary font-bold uppercase tracking-widest mt-0.5">Surveys</span>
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

            <!-- Actions Desktop -->
            <div class="hidden md:flex items-center gap-3">
                <NuxtLink to="/vente-de-terrains" class="bg-secondary text-on-secondary font-label-caps text-xs font-bold px-4 py-2.5 rounded hover:bg-secondary/90 transition-all shadow-sm flex items-center gap-1.5 active:scale-95">
                    <span class="material-symbols-outlined text-[16px]">real_estate_agent</span>
                    <span>Terrains Sécurisés</span>
                </NuxtLink>
            </div>

            <!-- Mobile Menu Toggle Button (Touch Ergonomique 44px) -->
            <button 
                class="lg:hidden w-11 h-11 rounded-xl bg-surface-container hover:bg-surface-container-high border border-outline-variant/50 flex items-center justify-center text-primary transition-all active:scale-90 cursor-pointer shadow-sm relative" 
                @click="toggleMobileMenu"
                :aria-expanded="isMobileMenuOpen"
                aria-label="Menu principal"
            >
                <span class="material-symbols-outlined text-2xl transition-transform duration-300" :class="isMobileMenuOpen ? 'rotate-90 text-secondary' : ''">
                  {{ isMobileMenuOpen ? 'close' : 'menu' }}
                </span>
            </button>
        </div>
    </header>

    <!-- Menu Plein Écran Téléporté à la Racine du Body (Garantit 100% de Visibilité et Zéro Conflit) -->
    <Teleport to="body">
      <Transition name="menu-fullscreen">
        <div 
          v-if="isMobileMenuOpen" 
          class="lg:hidden fixed inset-0 z-[100] bg-[#000a18] text-white flex flex-col justify-between p-5 sm:p-7 overflow-y-auto overscroll-contain"
        >
          <!-- Éléments d'arrière-plan technique subtil -->
          <div class="absolute inset-0 bg-[radial-gradient(#006a65_1.5px,transparent_1.5px)] [background-size:24px_24px] opacity-25 pointer-events-none"></div>
          <div class="absolute top-0 right-0 w-80 h-80 bg-[#006a65]/20 rounded-full blur-3xl pointer-events-none"></div>
          <div class="absolute bottom-0 left-0 w-80 h-80 bg-[#F59E0B]/15 rounded-full blur-3xl pointer-events-none"></div>

          <!-- 1. En-tête du Menu Plein Écran (Proportions Harmonieuses) -->
          <div class="flex items-center justify-between pb-3.5 border-b border-white/15 relative z-10">
            <div class="flex items-center gap-2.5">
              <img src="/logo-emblem.png" alt="Logo Geomatic Surveys" class="h-9 w-auto object-contain shrink-0 drop-shadow" />
              <div class="flex flex-col">
                <span class="font-headline-sm text-sm font-black tracking-tight text-white leading-none">GEOMATIC</span>
                <span class="font-label-caps text-[9px] text-[#79f6ed] font-bold uppercase tracking-widest mt-0.5">Surveys Cameroun</span>
              </div>
            </div>

            <!-- Bouton Fermer Compact & Tactile -->
            <button 
              @click="closeMobileMenu" 
              class="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 flex items-center justify-center text-white active:scale-90 transition-all cursor-pointer shadow-lg"
              aria-label="Fermer le menu"
            >
              <span class="material-symbols-outlined text-xl">close</span>
            </button>
          </div>

          <!-- 2. Corps du Menu : Typographies Équilibrées & Pôles Visibles Directement -->
          <div class="py-3.5 space-y-4 relative z-10 flex-grow">
            
            <!-- Rubriques Principales avec Typographie Raffinée (text-base / lg au lieu de 2xl) -->
            <nav class="flex flex-col space-y-1" aria-label="Navigation mobile">
              
              <!-- 01. Accueil -->
              <NuxtLink 
                to="/" 
                @click="closeMobileMenu"
                class="flex items-center justify-between py-2 px-3 rounded-xl hover:bg-white/10 transition-colors group"
                active-class="bg-white/15 !text-[#79f6ed]"
              >
                <div class="flex items-center gap-3">
                  <span class="w-6 h-6 rounded-md bg-white/10 text-[#79f6ed] font-mono-data text-[11px] font-bold flex items-center justify-center shrink-0">01</span>
                  <span class="text-base font-bold tracking-tight text-white group-hover:text-[#79f6ed] transition-colors">Accueil</span>
                </div>
                <span class="material-symbols-outlined text-base text-white/40 group-hover:text-[#79f6ed] group-hover:translate-x-0.5 transition-all">chevron_right</span>
              </NuxtLink>

              <!-- 02. Terrains Sécurisés -->
              <NuxtLink 
                to="/vente-de-terrains" 
                @click="closeMobileMenu"
                class="flex items-center justify-between py-2 px-3 rounded-xl bg-secondary/25 border border-secondary/40 text-white hover:bg-secondary/35 transition-all group shadow-sm"
                active-class="!bg-secondary !border-secondary"
              >
                <div class="flex items-center gap-3">
                  <span class="w-6 h-6 rounded-md bg-secondary text-white font-mono-data text-[11px] font-bold flex items-center justify-center shrink-0">02</span>
                  <span class="text-base font-bold tracking-tight text-white">Terrains Sécurisés</span>
                </div>
                <span class="bg-secondary text-white text-[10px] font-bold font-label-caps uppercase px-2 py-0.5 rounded-full shadow">
                  Titrés & Bornés
                </span>
              </NuxtLink>

              <!-- 03. Nos Réalisations -->
              <NuxtLink 
                to="/projets" 
                @click="closeMobileMenu"
                class="flex items-center justify-between py-2 px-3 rounded-xl hover:bg-white/10 transition-colors group"
                active-class="bg-white/15 !text-[#79f6ed]"
              >
                <div class="flex items-center gap-3">
                  <span class="w-6 h-6 rounded-md bg-white/10 text-[#79f6ed] font-mono-data text-[11px] font-bold flex items-center justify-center shrink-0">03</span>
                  <span class="text-base font-bold tracking-tight text-white group-hover:text-[#79f6ed] transition-colors">Nos Réalisations</span>
                </div>
                <span class="text-[11px] text-white/70 font-mono-data bg-white/10 px-2 py-0.5 rounded">13 Chantiers</span>
              </NuxtLink>

              <!-- 04. Contact & Devis -->
              <NuxtLink 
                to="/contact" 
                @click="closeMobileMenu"
                class="flex items-center justify-between py-2 px-3 rounded-xl hover:bg-white/10 transition-colors group"
                active-class="bg-white/15 !text-[#79f6ed]"
              >
                <div class="flex items-center gap-3">
                  <span class="w-6 h-6 rounded-md bg-white/10 text-[#79f6ed] font-mono-data text-[11px] font-bold flex items-center justify-center shrink-0">04</span>
                  <span class="text-base font-bold tracking-tight text-white group-hover:text-[#79f6ed] transition-colors">Contact & Devis</span>
                </div>
                <span class="material-symbols-outlined text-base text-white/40 group-hover:text-[#79f6ed] group-hover:translate-x-0.5 transition-all">chevron_right</span>
              </NuxtLink>

            </nav>

            <!-- Pôles d'Expertise Visibles Directement (Format Compact & Ergonomique) -->
            <div class="pt-3 border-t border-white/15 space-y-2">
              <div class="flex items-center justify-between px-1">
                <span class="text-[10px] font-mono-data text-[#79f6ed] font-bold uppercase tracking-wider">
                  PÔLES D'EXPERTISE TECHNIQUE
                </span>
                <span class="text-[10px] text-white/50 uppercase font-mono-data">Cabinet Agréé</span>
              </div>

              <div class="grid grid-cols-1 gap-1.5">
                
                <!-- 1. Topographie & Foncier -->
                <NuxtLink 
                  to="/topographie" 
                  @click="closeMobileMenu"
                  class="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 transition-all group"
                  active-class="!bg-[#006a65]/40 !border-[#79f6ed]/50"
                >
                  <div class="flex items-center gap-2.5">
                    <div class="w-8 h-8 rounded-lg bg-[#006a65]/40 text-[#79f6ed] flex items-center justify-center shrink-0 border border-[#79f6ed]/30">
                      <span class="material-symbols-outlined text-lg">satellite_alt</span>
                    </div>
                    <div class="flex flex-col text-left">
                      <span class="text-xs sm:text-sm font-bold text-white group-hover:text-[#79f6ed] transition-colors">Topographie & Foncier</span>
                      <span class="text-[10px] text-slate-300">Bornage contradictoire, Titres, Morcellement</span>
                    </div>
                  </div>
                  <span class="material-symbols-outlined text-sm text-white/40 group-hover:text-white transition-colors">chevron_right</span>
                </NuxtLink>

                <!-- 2. Géomatique & Drones -->
                <NuxtLink 
                  to="/geomatique" 
                  @click="closeMobileMenu"
                  class="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 transition-all group"
                  active-class="!bg-[#F59E0B]/30 !border-[#F59E0B]/60"
                >
                  <div class="flex items-center gap-2.5">
                    <div class="w-8 h-8 rounded-lg bg-[#F59E0B]/20 text-[#F59E0B] flex items-center justify-center shrink-0 border border-[#F59E0B]/30">
                      <span class="material-symbols-outlined text-lg">flight_takeoff</span>
                    </div>
                    <div class="flex flex-col text-left">
                      <span class="text-xs sm:text-sm font-bold text-white group-hover:text-[#F59E0B] transition-colors">Géomatique & Drones</span>
                      <span class="text-[10px] text-slate-300">Survols RTK, Orthophoto 4K, MNT 3D</span>
                    </div>
                  </div>
                  <span class="material-symbols-outlined text-sm text-white/40 group-hover:text-white transition-colors">chevron_right</span>
                </NuxtLink>

                <!-- 3. Génie Civil & VRD -->
                <NuxtLink 
                  to="/genie-civil" 
                  @click="closeMobileMenu"
                  class="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 transition-all group"
                  active-class="!bg-blue-600/30 !border-blue-400/60"
                >
                  <div class="flex items-center gap-2.5">
                    <div class="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0 border border-blue-400/30">
                      <span class="material-symbols-outlined text-lg">architecture</span>
                    </div>
                    <div class="flex flex-col text-left">
                      <span class="text-xs sm:text-sm font-bold text-white group-hover:text-blue-400 transition-colors">Génie Civil & VRD</span>
                      <span class="text-[10px] text-slate-300">Voiries, Permis de Bâtir, Assainissement</span>
                    </div>
                  </div>
                  <span class="material-symbols-outlined text-sm text-white/40 group-hover:text-white transition-colors">chevron_right</span>
                </NuxtLink>

              </div>
            </div>

          </div>

          <!-- 3. Pied de Menu Épuré : Boutons d'Action Rapides en Grille 2 Colonnes -->
          <div class="pt-3 border-t border-white/15 grid grid-cols-2 gap-2 relative z-10">
            <a 
              href="tel:+237698827952" 
              class="bg-white/10 hover:bg-white/15 border border-white/25 text-white py-2.5 px-3 rounded-xl text-xs font-bold font-label-caps flex items-center justify-center gap-1.5 active:scale-95 transition-all shadow"
            >
              <span class="material-symbols-outlined text-base text-[#79f6ed]">call</span>
              <span>Appel Direct</span>
            </a>
            
            <a 
              href="https://wa.me/237698827952" 
              target="_blank" 
              class="bg-[#25D366] hover:bg-[#20bd5a] text-white py-2.5 px-3 rounded-xl text-xs font-bold font-label-caps flex items-center justify-center gap-1.5 active:scale-95 transition-all shadow-lg"
            >
              <span class="material-symbols-outlined text-base">chat</span>
              <span>WhatsApp</span>
            </a>
          </div>

        </div>
      </Transition>
    </Teleport>

    <!-- Main Page Slot (offset by responsive header height & bottom bar on mobile) -->
    <main class="flex-grow pt-16 md:pt-20 pb-16 lg:pb-0">
      <slot />
    </main>

    <!-- Barre de Navigation Rapide Bas d'Écran (Masquée quand le menu est ouvert) -->
    <nav 
      v-show="!isMobileMenuOpen"
      class="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-surface-container-lowest/95 backdrop-blur-lg border-t border-outline-variant/30 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] px-2 py-1.5 flex items-center justify-around select-none"
      aria-label="Navigation rapide mobile"
    >
      <!-- Accueil -->
      <NuxtLink 
        to="/" 
        class="flex flex-col items-center justify-center w-14 py-1 text-on-surface-variant hover:text-secondary transition-colors"
        active-class="!text-secondary font-bold"
      >
        <span class="material-symbols-outlined text-[22px]">home</span>
        <span class="text-[10px] font-medium mt-0.5">Accueil</span>
      </NuxtLink>

      <!-- Terrains -->
      <NuxtLink 
        to="/vente-de-terrains" 
        class="flex flex-col items-center justify-center w-14 py-1 text-on-surface-variant hover:text-secondary transition-colors relative"
        active-class="!text-secondary font-bold"
      >
        <span class="material-symbols-outlined text-[22px]">real_estate_agent</span>
        <span class="text-[10px] font-medium mt-0.5">Terrains</span>
        <span class="absolute top-1 right-2 w-2 h-2 rounded-full bg-secondary"></span>
      </NuxtLink>

      <!-- Bouton Central Devis / Contact -->
      <NuxtLink 
        to="/contact" 
        class="flex flex-col items-center justify-center -mt-5 bg-secondary text-on-secondary w-12 h-12 rounded-full shadow-lg shadow-secondary/30 active:scale-90 transition-transform"
        aria-label="Demander un devis ou une descente terrain"
      >
        <span class="material-symbols-outlined text-2xl">draw</span>
      </NuxtLink>

      <!-- Réalisations -->
      <NuxtLink 
        to="/projets" 
        class="flex flex-col items-center justify-center w-14 py-1 text-on-surface-variant hover:text-secondary transition-colors"
        active-class="!text-secondary font-bold"
      >
        <span class="material-symbols-outlined text-[22px]">explore</span>
        <span class="text-[10px] font-medium mt-0.5">Projets</span>
      </NuxtLink>

      <!-- Menu Déroulant Trigger -->
      <button 
        @click="toggleMobileMenu" 
        class="flex flex-col items-center justify-center w-14 py-1 text-on-surface-variant hover:text-secondary transition-colors cursor-pointer"
        :class="isMobileMenuOpen ? '!text-secondary font-bold' : ''"
        aria-label="Ouvrir le menu complet"
      >
        <span class="material-symbols-outlined text-[22px]">{{ isMobileMenuOpen ? 'close' : 'menu' }}</span>
        <span class="text-[10px] font-medium mt-0.5">Menu</span>
      </button>
    </nav>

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
              <span>Siège : Bonamoussadi - Douala, Cameroun</span>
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
              <a href="mailto:contact@geomaticsurveys.com" class="hover:text-secondary">contact@geomaticsurveys.com</a>
            </p>
          </div>
        </div>
      </div>

      <div class="max-w-container-max mx-auto px-4 md:px-margin-desktop mt-8 pt-6 border-t border-outline-variant/10 text-center opacity-70 font-body-sm text-xs flex flex-col sm:flex-row justify-between items-center gap-2">
        <span>© 2024 Geomatic Surveys. Précision et Excellence.</span>
        <span>Douala (Bonamoussadi) • Yaoundé • Kribi • Zone CEMAC</span>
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
