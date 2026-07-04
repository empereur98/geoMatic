<script setup>
import { ref } from 'vue'

const isMobileMenuOpen = ref(false)

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}
</script>

<template>
  <div>
    <!-- TopNavBar Shared Component -->
    <header class="bg-surface border-b border-outline-variant sticky w-full top-0 z-50">
        <div class="flex justify-between items-center px-4 md:px-margin-desktop py-4 w-full max-w-container-max mx-auto">
            
            <NuxtLink to="/" class="z-50 relative block">
                <img src="/logo.png" alt="Geomatic Surveys" class="h-16 md:h-20 w-auto object-contain" />
            </NuxtLink>
            
            <!-- Desktop Nav -->
            <nav class="hidden md:flex gap-gutter font-body-md text-body-md items-center">
                <NuxtLink class="nav-link" to="/">Accueil</NuxtLink>
                <NuxtLink class="nav-link" to="/secteurs">Secteurs</NuxtLink>
                <NuxtLink class="nav-link" to="/expertises">Expertises</NuxtLink>
                <NuxtLink class="nav-link" to="/projets">Projets</NuxtLink>
                <NuxtLink class="nav-link" to="/a-propos">À Propos</NuxtLink>
            </nav>

            <div class="hidden md:block">
                <NuxtLink to="/contact" class="bg-primary text-on-primary font-body-md text-body-md px-4 py-2 rounded-lg hover:bg-on-primary-fixed-variant transition-colors cursor-pointer active:opacity-80">
                    Contact Us
                </NuxtLink>
            </div>

            <!-- Mobile Menu Button -->
            <button class="md:hidden p-2 text-on-surface z-50 relative" @click="toggleMobileMenu">
                <span class="material-symbols-outlined">{{ isMobileMenuOpen ? 'close' : 'menu' }}</span>
            </button>
        </div>

        <!-- Mobile Nav Overlay -->
        <Transition name="fade">
            <div v-if="isMobileMenuOpen" class="md:hidden fixed inset-0 backdrop-blur-md bg-surface/95 z-40 flex flex-col items-center justify-center space-y-8 h-screen w-screen">
                <nav class="flex flex-col items-center gap-4 font-headline-md text-headline-md w-full px-8">
                    <NuxtLink class="nav-link-mobile w-full text-center py-4" to="/" @click="toggleMobileMenu">Accueil</NuxtLink>
                    <NuxtLink class="nav-link-mobile w-full text-center py-4" to="/secteurs" @click="toggleMobileMenu">Secteurs</NuxtLink>
                    <NuxtLink class="nav-link-mobile w-full text-center py-4" to="/expertises" @click="toggleMobileMenu">Expertises</NuxtLink>
                    <NuxtLink class="nav-link-mobile w-full text-center py-4" to="/projets" @click="toggleMobileMenu">Projets</NuxtLink>
                    <NuxtLink class="nav-link-mobile w-full text-center py-4" to="/a-propos" @click="toggleMobileMenu">À Propos</NuxtLink>
                </nav>
                <NuxtLink to="/contact" @click="toggleMobileMenu" class="bg-primary text-on-primary font-body-lg text-body-lg w-[80%] text-center py-4 rounded-lg hover:bg-primary/90 shadow-lg transition-colors mt-8">
                    Contactez-nous
                </NuxtLink>
            </div>
        </Transition>
    </header>
    <main>
      <slot />
    </main>
    <!-- Footer -->
    <footer class="bg-surface-container-highest dark:bg-tertiary-container w-full border-t border-outline-variant dark:border-outline relative z-10">
      <div class="w-full px-4 md:px-margin-desktop py-stack-lg max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-gutter text-center md:text-left">
        <div class="space-y-stack-sm flex flex-col items-center md:items-start">
          <div class="mb-4">
            <NuxtLink to="/">
              <img src="/logo.png" alt="Geomatic Surveys" class="h-24 w-auto object-contain" />
            </NuxtLink>
          </div>
          <p class="font-body-sm text-body-sm text-on-surface-variant dark:text-outline-variant">
            NUI: [Numéro d'Identifiant Unique]
          </p>
          <p class="font-body-sm text-body-sm text-on-surface-variant dark:text-outline-variant mt-stack-md">
            © Geomatic Surveys.
          </p>
        </div>
        <div class="space-y-stack-sm flex flex-col items-center md:items-start">
          <h4 class="font-label-caps text-label-caps text-on-surface dark:text-on-tertiary-container">Contact</h4>
          <ul class="space-y-2 font-body-sm text-body-sm text-on-surface-variant dark:text-outline-variant flex flex-col items-center md:items-start">
            <li class="hover:text-primary dark:hover:text-primary-fixed transition-colors flex items-center gap-2">
              <span class="material-symbols-outlined text-sm">location_on</span>
              PK12 - Douala
            </li>
            <li class="hover:text-primary dark:hover:text-primary-fixed transition-colors flex items-center gap-2">
              <span class="material-symbols-outlined text-sm">phone</span>
              +237 698827952
            </li>
            <li class="hover:text-primary dark:hover:text-primary-fixed transition-colors flex items-center gap-2">
              <span class="material-symbols-outlined text-sm">phone</span>
              +237 670730035
            </li>
          </ul>
        </div>
        <div class="space-y-stack-sm flex flex-col items-center md:items-end justify-center mt-stack-md md:mt-0 pt-6 md:pt-0 border-t border-outline-variant/30 md:border-none w-full">
          <button class="w-full md:w-auto bg-primary text-on-primary font-label-caps text-label-caps px-6 py-4 md:py-3 rounded-DEFAULT hover:bg-primary-container transition-colors shadow-sm">
            Espace Client
          </button>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.nav-link {
  @apply text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition-colors duration-200 cursor-pointer px-2 py-1 rounded border-b-2 border-transparent;
}
.nav-link.router-link-active {
  @apply text-secondary border-secondary rounded-none bg-transparent hover:bg-transparent;
}
.nav-link-mobile {
  @apply text-on-surface-variant hover:text-primary transition-colors duration-200 cursor-pointer rounded-lg hover:bg-surface-container-low;
}
.nav-link-mobile.router-link-active {
  @apply text-secondary font-bold bg-secondary/10;
}

/* Transitions pour le menu mobile */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease, backdrop-filter 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  backdrop-filter: blur(0px);
}
</style>
