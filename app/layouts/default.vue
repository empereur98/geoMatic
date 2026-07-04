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
        <div v-if="isMobileMenuOpen" class="md:hidden fixed inset-0 bg-surface z-40 flex flex-col items-center justify-center space-y-8">
            <nav class="flex flex-col items-center gap-6 font-headline-sm text-headline-sm w-full px-8">
                <NuxtLink class="nav-link w-full text-center py-4" to="/" @click="toggleMobileMenu">Accueil</NuxtLink>
                <NuxtLink class="nav-link w-full text-center py-4" to="/secteurs" @click="toggleMobileMenu">Secteurs</NuxtLink>
                <NuxtLink class="nav-link w-full text-center py-4" to="/expertises" @click="toggleMobileMenu">Expertises</NuxtLink>
                <NuxtLink class="nav-link w-full text-center py-4" to="/projets" @click="toggleMobileMenu">Projets</NuxtLink>
                <NuxtLink class="nav-link w-full text-center py-4" to="/a-propos" @click="toggleMobileMenu">À Propos</NuxtLink>
            </nav>
            <NuxtLink to="/contact" @click="toggleMobileMenu" class="bg-primary text-on-primary font-body-lg text-body-lg px-8 py-4 rounded-lg hover:bg-on-primary-fixed-variant transition-colors mt-8">
                Contact Us
            </NuxtLink>
        </div>
    </header>
    <main>
      <slot />
    </main>
    <!-- Footer -->
    <footer class="bg-surface-container-highest dark:bg-tertiary-container w-full border-t border-outline-variant dark:border-outline relative z-10">
      <div class="w-full px-4 md:px-margin-desktop py-stack-lg max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-3 gap-gutter">
        <div class="space-y-stack-sm">
          <div class="mb-4">
            <img src="/logo.png" alt="Geomatic Surveys" class="h-24 w-auto object-contain" />
          </div>
          <p class="font-body-sm text-body-sm text-on-surface-variant dark:text-outline-variant">
            NUI: [Numéro d'Identifiant Unique]
          </p>
          <p class="font-body-sm text-body-sm text-on-surface-variant dark:text-outline-variant mt-stack-md">
            © Geomatic Surveys.
          </p>
        </div>
        <div class="space-y-stack-sm">
          <h4 class="font-label-caps text-label-caps text-on-surface dark:text-on-tertiary-container">Contact</h4>
          <ul class="space-y-2 font-body-sm text-body-sm text-on-surface-variant dark:text-outline-variant">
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
        <div class="space-y-stack-sm flex flex-col md:items-end justify-center">
          <button class="bg-primary text-on-primary font-label-caps text-label-caps px-6 py-3 rounded-DEFAULT hover:bg-primary-container transition-colors">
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
</style>
