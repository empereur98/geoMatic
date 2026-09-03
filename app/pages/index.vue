<script setup>
import { ref } from 'vue'

useHead({
  title: 'Geomatic Surveys | Bureau d\'Études, Topographie & Génie Civil à Douala'
})

useSeoMeta({
  title: 'Geomatic Surveys | Bureau d\'Études, Topographie & Génie Civil à Douala',
  description: 'Bureau d\'études et d\'ingénierie agréé à Douala (Bonamoussadi). Topographie, bornage, vente/achat de terrains, géomatique par drone, études et contrôle de travaux en génie civil.',
  ogTitle: 'Geomatic Surveys | Bureau d\'Études et d\'Ingénierie au Cameroun',
  ogDescription: 'Topographie, Géomatique, Génie Civil et Sécurisation Foncière. Adoptez l\'expertise !',
  ogImage: 'https://geomaticsurveys.com/images/hero_excavator.jpg'
})

// Modale de contact direct / appel ingénieur
const isContactModalOpen = ref(false)
</script>

<template>
  <div class="flex flex-col w-full font-body-md text-on-background bg-background antialiased">
    
    <!-- Hero Section -->
    <section class="w-full relative py-16 md:py-24 flex items-center justify-center overflow-hidden bg-primary-container min-h-[580px]">
      
      <!-- Background Graphic & Overlays with Authentic Construction in Cameroon -->
      <div class="absolute inset-0 z-0">
        <img 
          src="/images/hero_excavator.jpg" 
          alt="Chantier de génie civil et terrassement au Cameroun" 
          class="w-full h-full object-cover opacity-40 mix-blend-overlay filter contrast-125 brightness-90"
        />
        <div class="absolute inset-0 bg-gradient-to-r from-primary-container/95 via-primary-container/85 to-primary-container/40"></div>
        <div class="absolute inset-0 bg-[linear-gradient(rgba(0,106,101,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(0,106,101,0.12)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      </div>

      <div class="max-w-container-max w-full mx-auto px-4 md:px-margin-desktop relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        
        <!-- Left Content (7 cols) -->
        <div class="lg:col-span-7 flex flex-col gap-5 text-on-primary-container">
          
          <div class="inline-flex items-center gap-2 bg-secondary/20 border-l-2 border-secondary px-3 py-1.5 w-fit rounded-r shadow-sm backdrop-blur-sm">
            <span class="w-2.5 h-2.5 rounded-full bg-[#F59E0B] animate-pulse"></span>
            <span class="font-label-caps text-xs text-secondary-fixed uppercase tracking-wider font-bold">BUREAU D'ÉTUDES ET D'INGÉNIERIE</span>
          </div>

          <h1 class="text-3xl sm:text-4xl lg:text-[48px] lg:leading-[56px] text-on-primary font-bold tracking-tight leading-tight drop-shadow-sm">
            Sécurisez vos projets <br class="hidden sm:inline" />
            <span class="text-secondary-fixed">immobiliers</span> et <span class="text-[#F59E0B]">fonciers</span> au Cameroun avec des experts.
          </h1>

          <p class="font-body-md md:font-body-lg text-inverse-on-surface/95 max-w-xl bg-primary-container/55 p-4 rounded-lg backdrop-blur-md border border-outline-variant/15 leading-relaxed text-sm md:text-base">
            Expertise de pointe en <strong>Topographie</strong>, <strong>Géomatique</strong> et <strong>Génie Civil</strong>. Nous assurons la conformité technique de vos ouvrages et la protection juridique de votre patrimoine.
          </p>

          <div class="flex flex-col sm:flex-row gap-3 pt-2">
            <NuxtLink 
              to="/topographie" 
              class="bg-[#F59E0B] text-primary-container font-label-caps text-xs font-bold px-6 py-4 rounded shadow-md hover:bg-[#F59E0B]/90 transition-all flex items-center justify-center gap-2 group hover:-translate-y-0.5"
            >
              <span>DÉCOUVRIR NOS SERVICES</span>
              <span class="material-symbols-outlined text-primary-container text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </NuxtLink>

            <button 
              @click="isContactModalOpen = true"
              class="bg-transparent border-2 border-secondary-fixed text-secondary-fixed font-label-caps text-xs font-bold px-6 py-4 rounded hover:bg-secondary-fixed/10 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>PARLER À UN INGÉNIEUR</span>
              <span class="material-symbols-outlined text-base">headset_mic</span>
            </button>
          </div>

          <!-- Telemetry & Coordinates Bar -->
          <div class="flex items-center gap-6 mt-4 pt-3 border-t border-outline-variant/20 font-mono-data text-xs text-inverse-on-surface opacity-80">
            <div class="flex flex-col">
              <span class="text-[#F59E0B] font-bold">LOCALISATION:</span>
              <span>Bonamoussadi - Douala, Cameroun</span>
            </div>
            <div class="w-px h-7 bg-outline-variant/30"></div>
            <div class="flex flex-col">
              <span class="text-secondary-fixed font-bold">DEVISE:</span>
              <span class="italic font-sans font-semibold">« Adoptez l'expertise ! »</span>
            </div>
          </div>
        </div>

        <!-- Right Visual with Hero Excavator Image & Precision Badge (5 cols) -->
        <div class="lg:col-span-5 hidden lg:flex justify-end relative h-[440px] items-center">
          <div class="absolute inset-0 bg-secondary/15 rounded-full blur-[90px]"></div>
          
          <div class="relative w-full max-w-sm rounded-xl overflow-hidden border border-outline-variant/30 shadow-2xl bg-surface-container-low/40 backdrop-blur-sm p-3">
            <img src="/images/hero_excavator.jpg" alt="Chantier de génie civil" class="w-full h-64 object-cover rounded-lg shadow" />
            
            <div class="mt-3 p-3.5 bg-surface-container/95 backdrop-blur-md rounded-lg border border-outline-variant/30 flex items-center gap-3.5 shadow-md">
              <div class="w-12 h-12 bg-white rounded-xl p-1.5 flex items-center justify-center shadow-md border border-outline-variant/30 shrink-0">
                <img src="/logo-emblem.png" alt="Geomatic Surveys" class="h-full w-auto object-contain" />
              </div>
              <div>
                <div class="font-label-caps text-[11px] text-on-surface-variant uppercase font-bold">EXPERTISE CERTIFIÉE</div>
                <div class="font-headline-sm text-sm text-on-surface font-bold">BUREAU D'ÉTUDES AGRÉÉ</div>
                <div class="text-[11px] text-secondary font-mono-data font-semibold">Bonamoussadi - Douala</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- Trust & Credibility Strip -->
    <section class="w-full bg-primary-container border-b border-outline-variant/20 py-4 relative z-20">
      <div class="max-w-container-max mx-auto px-4 md:px-margin-desktop">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-center md:text-left">
          
          <div class="flex items-center justify-center md:justify-start gap-3">
            <div class="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center shrink-0">
              <span class="material-symbols-outlined text-secondary-fixed text-xl">verified</span>
            </div>
            <span class="font-body-md text-sm md:text-base text-on-primary font-medium">Bureau d'études agréé</span>
          </div>

          <div class="flex items-center justify-center md:justify-start gap-3 border-t md:border-t-0 md:border-l border-outline-variant/30 pt-3 md:pt-0 md:pl-6">
            <div class="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center shrink-0">
              <span class="material-symbols-outlined text-secondary-fixed text-xl">location_on</span>
            </div>
            <span class="font-body-md text-sm md:text-base text-on-primary font-medium">Localisé à Bonamoussadi - Douala</span>
          </div>

          <div class="flex items-center justify-center md:justify-start gap-3 border-t md:border-t-0 md:border-l border-outline-variant/30 pt-3 md:pt-0 md:pl-6">
            <div class="w-10 h-10 rounded-full bg-[#F59E0B]/20 flex items-center justify-center shrink-0">
              <span class="material-symbols-outlined text-[#F59E0B] text-xl">gavel</span>
            </div>
            <span class="font-body-md text-sm md:text-base text-on-primary font-medium">Sécurité juridique & Zéro litige</span>
          </div>

        </div>
      </div>
    </section>

    <!-- Services Principaux du Flyer (Topographie, Géomatique, Génie Civil) -->
    <section class="w-full max-w-container-max mx-auto px-4 md:px-margin-desktop py-14 md:py-20 relative z-20">
      
      <div class="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
        <div class="flex flex-col gap-2 max-w-2xl">
          <div class="flex items-center gap-2">
            <span class="w-8 h-0.5 bg-secondary"></span>
            <span class="font-label-caps text-xs text-secondary uppercase tracking-widest font-bold">NOS SERVICES SPÉCIALISÉS</span>
          </div>
          <h2 class="text-2xl sm:text-3xl lg:text-[32px] lg:leading-[40px] text-on-background font-bold">Nos Pôles d'Expertise</h2>
        </div>
        <p class="font-body-md text-sm md:text-base text-on-surface-variant max-w-md text-left md:text-right leading-relaxed">
          Des prestations complètes et conformes aux exigences du cadastre et des chantiers au Cameroun.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        <!-- Pôle 1: TOPOGRAPHIE -->
        <div class="group bg-surface-container-lowest rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden border border-outline-variant/40 flex flex-col justify-between">
          <div>
            <div class="relative h-48 overflow-hidden">
              <img 
                src="/images/surveyor_cameroun.jpg" 
                alt="Topographie et bornage sur le terrain au Cameroun" 
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
              <div class="absolute bottom-3 left-4 flex items-center gap-2 text-white">
                <span class="material-symbols-outlined text-secondary-fixed text-2xl">satellite_alt</span>
                <h3 class="font-headline-sm text-lg md:text-xl font-bold tracking-tight">TOPOGRAPHIE</h3>
              </div>
            </div>
            
            <div class="p-6 space-y-4">
              <p class="text-xs md:text-sm text-on-surface-variant font-medium">
                Sécurisation juridique, délimitation officielle et maîtrise géométrique de vos parcelles.
              </p>
              
              <ul class="space-y-2 text-xs md:text-sm text-on-surface">
                <li class="flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                  <span>Travaux topographiques</span>
                </li>
                <li class="flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                  <span>Lotissements & immatriculation</span>
                </li>
                <li class="flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                  <span>Reconstitution des bornes</span>
                </li>
                <li class="flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                  <span>Vente et achat des terrains</span>
                </li>
                <li class="flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                  <span>Suivi de dossiers techniques</span>
                </li>
              </ul>
            </div>
          </div>

          <div class="p-6 pt-0">
            <NuxtLink 
              to="/topographie" 
              class="w-full bg-secondary/10 hover:bg-secondary text-secondary hover:text-on-secondary py-3 rounded-lg font-label-caps text-xs font-bold transition-colors flex items-center justify-center gap-2"
            >
              <span>CONSULTER LE PÔLE TOPOGRAPHIE</span>
              <span class="material-symbols-outlined text-sm">arrow_forward</span>
            </NuxtLink>
          </div>
        </div>

        <!-- Pôle 2: GÉOMATIQUE -->
        <div class="group bg-surface-container-lowest rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden border border-outline-variant/40 flex flex-col justify-between">
          <div>
            <div class="relative h-48 overflow-hidden">
              <img 
                src="/images/drone_survey_cameroun.jpg" 
                alt="Cartographie par drone au Cameroun" 
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
              <div class="absolute bottom-3 left-4 flex items-center gap-2 text-white">
                <span class="material-symbols-outlined text-[#F59E0B] text-2xl">flight_takeoff</span>
                <h3 class="font-headline-sm text-lg md:text-xl font-bold tracking-tight">GÉOMATIQUE</h3>
              </div>
            </div>
            
            <div class="p-6 space-y-4">
              <p class="text-xs md:text-sm text-on-surface-variant font-medium">
                Imagerie haute définition par drone et traitement numérique des données spatiales.
              </p>
              
              <ul class="space-y-2 text-xs md:text-sm text-on-surface">
                <li class="flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-[#F59E0B]"></span>
                  <span>Lever au drone de haute précision</span>
                </li>
                <li class="flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-[#F59E0B]"></span>
                  <span>Photogrammétrie & MNT</span>
                </li>
                <li class="flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-[#F59E0B]"></span>
                  <span>Cartographie numérique</span>
                </li>
                <li class="flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-[#F59E0B]"></span>
                  <span>Mise en place des SIG</span>
                </li>
              </ul>
            </div>
          </div>

          <div class="p-6 pt-0">
            <NuxtLink 
              to="/geomatique" 
              class="w-full bg-[#F59E0B]/10 hover:bg-[#F59E0B] text-[#B45309] hover:text-white py-3 rounded-lg font-label-caps text-xs font-bold transition-colors flex items-center justify-center gap-2"
            >
              <span>CONSULTER LE PÔLE GÉOMATIQUE</span>
              <span class="material-symbols-outlined text-sm">arrow_forward</span>
            </NuxtLink>
          </div>
        </div>

        <!-- Pôle 3: GÉNIE CIVIL -->
        <div class="group bg-surface-container-lowest rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden border border-outline-variant/40 flex flex-col justify-between">
          <div>
            <div class="relative h-48 overflow-hidden">
              <img 
                src="/images/engineer_blueprints_cameroun.jpg" 
                alt="Plans et études de génie civil au Cameroun" 
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
              <div class="absolute bottom-3 left-4 flex items-center gap-2 text-white">
                <span class="material-symbols-outlined text-secondary-fixed text-2xl">architecture</span>
                <h3 class="font-headline-sm text-lg md:text-xl font-bold tracking-tight">GÉNIE CIVIL</h3>
              </div>
            </div>
            
            <div class="p-6 space-y-4">
              <p class="text-xs md:text-sm text-on-surface-variant font-medium">
                Dimensionnement technique, plans de coffrage/ferraillage et surveillance des chantiers.
              </p>
              
              <ul class="space-y-2 text-xs md:text-sm text-on-surface">
                <li class="flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                  <span>Conception et étude des plans</span>
                </li>
                <li class="flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                  <span>Suivi et contrôle des travaux</span>
                </li>
                <li class="flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                  <span>Routes, ponts et ouvrages d'art</span>
                </li>
              </ul>
            </div>
          </div>

          <div class="p-6 pt-0">
            <NuxtLink 
              to="/genie-civil" 
              class="w-full bg-secondary/10 hover:bg-secondary text-secondary hover:text-on-secondary py-3 rounded-lg font-label-caps text-xs font-bold transition-colors flex items-center justify-center gap-2"
            >
              <span>CONSULTER LE PÔLE GÉNIE CIVIL</span>
              <span class="material-symbols-outlined text-sm">arrow_forward</span>
            </NuxtLink>
          </div>
        </div>

      </div>
    </section>

    <!-- Guide Pratique au Cameroun: Sécurisation Foncière & BTP -->
    <section class="w-full bg-surface-container-low py-14 md:py-20 border-y border-outline-variant/30">
      <div class="max-w-container-max mx-auto px-4 md:px-margin-desktop">
        
        <div class="text-center max-w-3xl mx-auto mb-12">
          <span class="font-label-caps text-xs text-secondary uppercase tracking-widest font-bold block mb-2">VOTRE TRANQUILLITÉ AU QUOTIDIEN</span>
          <h2 class="text-2xl sm:text-3xl lg:text-[32px] lg:leading-[40px] font-bold text-primary mb-3">
            Pourquoi faire appel à nos experts au Cameroun ?
          </h2>
          <p class="font-body-md text-sm md:text-base text-on-surface-variant leading-relaxed">
            Pour tout achat de terrain, demande de titre foncier ou lancement de chantier, notre intervention sécurise votre investissement.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div class="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/50 shadow-sm">
            <div class="w-10 h-10 rounded-full bg-secondary/10 text-secondary font-bold flex items-center justify-center text-sm mb-4 font-mono-data">01</div>
            <h4 class="font-bold text-primary mb-2 text-base">Vérification Avant Achat</h4>
            <p class="text-xs md:text-sm text-on-surface-variant leading-relaxed">
              Contrôle minutieux de l'historique de la parcelle pour éviter les doubles ventes, servitudes et litiges familiaux.
            </p>
          </div>

          <div class="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/50 shadow-sm">
            <div class="w-10 h-10 rounded-full bg-secondary/10 text-secondary font-bold flex items-center justify-center text-sm mb-4 font-mono-data">02</div>
            <h4 class="font-bold text-primary mb-2 text-base">Bornage Contradictoire</h4>
            <p class="text-xs md:text-sm text-on-surface-variant leading-relaxed">
              Implantation des bornes physiques en présence des voisins pour sceller définitivement les limites.
            </p>
          </div>

          <div class="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/50 shadow-sm">
            <div class="w-10 h-10 rounded-full bg-secondary/10 text-secondary font-bold flex items-center justify-center text-sm mb-4 font-mono-data">03</div>
            <h4 class="font-bold text-primary mb-2 text-base">Dossier Titre Foncier</h4>
            <p class="text-xs md:text-sm text-on-surface-variant leading-relaxed">
              Plans de lotissement et de morcellement visés par un géomètre agréé pour l'obtention rapide de votre titre.
            </p>
          </div>

          <div class="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/50 shadow-sm">
            <div class="w-10 h-10 rounded-full bg-secondary/10 text-secondary font-bold flex items-center justify-center text-sm mb-4 font-mono-data">04</div>
            <h4 class="font-bold text-primary mb-2 text-base">Implantation de Bâtiment</h4>
            <p class="text-xs md:text-sm text-on-surface-variant leading-relaxed">
              Positionnement millimétrique des fondations et axes sur le terrain pour des fondations solides et sans empiètement.
            </p>
          </div>
        </div>

      </div>
    </section>

    <!-- Urgence / Banner "Adoptez l'expertise !" -->
    <section class="w-full bg-secondary text-on-primary py-12 md:py-16 relative overflow-hidden">
      <div class="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
      
      <div class="max-w-container-max mx-auto px-4 md:px-margin-desktop relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
        
        <div class="flex flex-col gap-2 max-w-2xl text-center lg:text-left">
          <div class="text-secondary-fixed font-mono-data text-xs uppercase font-bold tracking-wider">GEOMATIC SURVEYS • BONAMOUSSADI DOUALA</div>
          <h2 class="text-2xl sm:text-3xl lg:text-[32px] lg:leading-[40px] text-on-primary font-bold">
            Un projet à étudier ? Adoptez l'expertise !
          </h2>
          <p class="font-body-lg text-secondary-fixed opacity-95 text-sm md:text-base leading-relaxed">
            Contactez notre bureau d'études pour planifier une descente sur le terrain avec nos ingénieurs géomètres.
          </p>
        </div>

        <div class="flex flex-col sm:flex-row gap-3 w-full lg:w-auto shrink-0 justify-center">
          <a 
            class="bg-[#25D366] text-white font-label-caps text-xs font-bold px-8 py-4 rounded shadow-lg hover:bg-[#25D366]/90 transition-all flex items-center justify-center gap-2 hover:-translate-y-0.5 whitespace-nowrap" 
            href="https://wa.me/237698827952?text=Bonjour%20Geomatic%20Surveys%2C%20je%20souhaite%20planifier%20une%20descente%20sur%20le%20terrain%20pour%20mon%20projet." 
            target="_blank"
          >
            <span class="material-symbols-outlined text-xl">chat</span>
            <span>CONTACTER SUR WHATSAPP</span>
          </a>

          <NuxtLink 
            to="/contact" 
            class="bg-primary text-on-primary font-label-caps text-xs font-bold px-7 py-4 rounded hover:bg-primary-container transition-all flex items-center justify-center gap-2 border border-outline-variant/30 text-center"
          >
            <span>PRENDRE RENDEZ-VOUS</span>
            <span class="material-symbols-outlined text-sm">arrow_forward</span>
          </NuxtLink>
        </div>

      </div>
    </section>

    <!-- Modale "Parler à un Ingénieur" -->
    <Transition name="modal">
      <div v-if="isContactModalOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm" @click.self="isContactModalOpen = false">
        <div class="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 md:p-8 max-w-md w-full shadow-2xl relative">
          <button @click="isContactModalOpen = false" class="absolute top-4 right-4 text-on-surface-variant hover:text-primary p-1" aria-label="Fermer">
            <span class="material-symbols-outlined">close</span>
          </button>
          
          <div class="flex items-center gap-3 mb-4 text-secondary">
            <div class="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center">
              <span class="material-symbols-outlined text-2xl">headset_mic</span>
            </div>
            <div>
              <h3 class="font-headline-sm text-lg font-bold text-primary">Parler à un Ingénieur</h3>
              <p class="text-xs text-on-surface-variant">Geomatic Surveys • Bonamoussadi Douala</p>
            </div>
          </div>

          <p class="font-body-sm text-xs md:text-sm text-on-surface-variant mb-5 leading-relaxed">
            Nos ingénieurs géomètres basés à Douala sont à votre écoute pour analyser votre projet et programmer une descente sur site.
          </p>

          <div class="space-y-3 mb-5">
            <a href="tel:+237698827952" class="w-full bg-primary text-on-primary p-3.5 rounded-lg flex items-center justify-between font-label-caps text-xs font-bold hover:bg-secondary transition-colors">
              <span class="flex items-center gap-2">
                <span class="material-symbols-outlined text-lg">call</span>
                <span>Appel Direct : +237 698 827 952</span>
              </span>
              <span class="text-[10px] bg-white/20 px-2 py-0.5 rounded">Orange</span>
            </a>

            <a href="tel:+237670730035" class="w-full bg-surface-container-high text-primary p-3.5 rounded-lg flex items-center justify-between font-label-caps text-xs font-bold hover:bg-surface-container-highest transition-colors border border-outline-variant/50">
              <span class="flex items-center gap-2">
                <span class="material-symbols-outlined text-lg">call</span>
                <span>Appel Direct : +237 670 730 035</span>
              </span>
              <span class="text-[10px] bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded">MTN</span>
            </a>

            <a href="https://wa.me/237698827952" target="_blank" class="w-full bg-green-600 text-white p-3.5 rounded-lg flex items-center justify-between font-label-caps text-xs font-bold hover:bg-green-700 transition-colors">
              <span class="flex items-center gap-2">
                <span class="material-symbols-outlined text-lg">chat</span>
                <span>Discussion WhatsApp Directe</span>
              </span>
              <span class="text-[10px] bg-white/20 px-2 py-0.5 rounded">En ligne</span>
            </a>
          </div>

          <p class="text-[11px] text-center text-on-surface-variant">
            Bureau ouvert du Lundi au Vendredi de 08h à 18h • Bonamoussadi Douala
          </p>
        </div>
      </div>
    </Transition>

  </div>
</template>

<style scoped>
/* Page Index Refonte Flyer */
</style>
