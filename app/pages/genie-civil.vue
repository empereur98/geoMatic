<script setup>
import { ref } from 'vue'

useHead({
  title: 'Génie Civil, BTP & Plans de Permis au Cameroun : Études ONIGC & VRD'
})

useSeoMeta({
  title: 'Génie Civil, BTP & Plans de Permis au Cameroun : Études ONIGC & VRD | Geomatic Surveys',
  description: 'Bureau d\'études agréé en Génie Civil à Douala (Bonamoussadi). Conception de plans, calculs de structures ONIGC, suivi de chantier, routes, ponts et permis de construire.',
  ogTitle: 'Génie Civil & VRD au Cameroun : Plans, Permis & Suivi de Chantier | Geomatic Surveys',
  ogDescription: 'De l\'idée aux fondations : plans d\'architecte, calculs de structures certifiés ONIGC, suivi de chantier et VRD au Cameroun.',
  ogImage: 'https://geomaticsurveys.com/images/engineer_blueprints_cameroun.jpg'
})

// Formulaire "Demander un rappel d'un ingénieur"
const callbackForm = ref({
  name: '',
  phone: '',
  need: ''
})

const isSubmitting = ref(false)
const submitStatus = ref(null)

const submitCallback = async () => {
  if (!callbackForm.value.phone) return
  isSubmitting.value = true
  submitStatus.value = null
  try {
    await $fetch('/api/contact', {
      method: 'POST',
      body: {
        type: 'callback_genie_civil',
        name: callbackForm.value.name,
        phone: callbackForm.value.phone,
        subject: `Demande de rappel Génie Civil : ${callbackForm.value.need || 'Étude de plans / Suivi'}`
      }
    })
    submitStatus.value = 'success'
    callbackForm.value = { name: '', phone: '', need: '' }
  } catch (error) {
    submitStatus.value = 'fallback'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div class="flex flex-col w-full bg-background relative overflow-hidden font-body-md text-on-background antialiased">
    
    <!-- Hero Section -->
    <section class="relative pt-12 pb-14 md:pt-20 md:pb-24 px-4 md:px-margin-desktop max-w-container-max mx-auto w-full flex flex-col lg:flex-row items-center gap-8 lg:gap-12 z-10">
      
      <!-- Left Content -->
      <div class="flex-1 flex flex-col gap-5 z-10">
        <div class="flex items-center gap-2">
          <div class="w-10 h-1 bg-secondary"></div>
          <span class="font-label-caps text-xs text-secondary uppercase tracking-widest font-bold">Expertise Pôle</span>
        </div>

        <h1 class="text-3xl sm:text-4xl lg:text-[48px] lg:leading-[56px] text-on-background font-bold tracking-tight leading-tight max-w-[800px]">
          De l'idée aux fondations : <br/>
          <span class="text-secondary">plans, permis, chantier maîtrisé</span>
        </h1>

        <p class="font-body-lg text-base md:text-lg text-on-surface-variant max-w-2xl leading-relaxed mt-1">
          Garantissez l'intégrité structurelle de vos projets et la sérénité administrative. Une ingénierie de précision, du sol à l'élévation, assurée par des experts.
        </p>

        <div class="flex flex-wrap items-center gap-3 mt-2">
          <a 
            href="https://wa.me/237698827952?text=Bonjour%20Global%20Service%20Corp%2C%20je%20souhaite%20parler%20%C3%A0%20un%20ing%C3%A9nieur%20en%20g%C3%A9nie%20civil%20pour%20mon%20projet." 
            target="_blank"
            class="bg-secondary text-on-primary font-label-caps text-xs font-bold px-6 py-4 rounded shadow-md hover:bg-secondary/90 transition-all flex items-center gap-2 active:scale-95 text-center"
          >
            <span class="material-symbols-outlined text-[18px]">chat</span>
            <span>PARLER À UN INGÉNIEUR SUR WHATSAPP</span>
          </a>
        </div>

        <!-- Badges d'agrément ONIGC -->
        <div class="flex flex-wrap items-center gap-3 pt-2">
          <div class="flex items-center gap-2 px-3.5 py-2 bg-surface-container rounded-full border border-outline-variant/30 text-xs md:text-sm">
            <span class="material-symbols-outlined text-secondary text-base">verified</span>
            <span class="font-mono-data text-on-surface font-semibold">Ingénieurs inscrits à l'ONIGC</span>
          </div>
          <div class="flex items-center gap-2 px-3.5 py-2 bg-surface-container rounded-full border border-outline-variant/30 text-xs md:text-sm">
            <span class="material-symbols-outlined text-secondary text-base">foundation</span>
            <span class="font-mono-data text-on-surface font-semibold">Architectes Agréés</span>
          </div>
        </div>
      </div>

      <!-- Right Image & Floating Badge -->
      <div class="flex-1 relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-outline-variant/30">
        <div class="absolute inset-0 bg-secondary/10 mix-blend-multiply z-10 pointer-events-none"></div>
        <img 
          class="w-full h-full object-cover relative z-0 transform hover:scale-105 transition-transform duration-700 ease-in-out" 
          src="/images/engineer_blueprints_cameroun.jpg" 
          alt="Ingénieur en génie civil analysant les plans de structure au Cameroun"
        />
        <div class="absolute bottom-6 left-6 right-6 bg-surface-container-lowest/90 backdrop-blur-md p-4 rounded-xl flex items-center justify-between z-20 shadow-lg border border-outline-variant/30">
          <div class="flex flex-col">
            <span class="font-label-caps text-[11px] text-on-surface-variant uppercase font-bold">PROJET EN COURS</span>
            <span class="font-bold text-sm md:text-base text-on-surface">Viaduc & Ouvrages d'Art BTP</span>
          </div>
          <div class="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-on-secondary shadow">
            <span class="material-symbols-outlined text-lg">arrow_forward</span>
          </div>
        </div>
      </div>

    </section>

    <!-- Section 2: "Dans quelle situation nous solliciter ?" -->
    <section class="py-14 md:py-20 bg-surface-container-low px-4 md:px-margin-desktop relative border-y border-outline-variant/30">
      <div class="max-w-container-max mx-auto relative z-10">
        
        <div class="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-12 gap-4">
          <div>
            <h2 class="text-2xl sm:text-3xl lg:text-[32px] lg:leading-[40px] text-on-background font-bold">
              Dans quelle situation nous solliciter ?
            </h2>
            <p class="font-body-md text-sm md:text-base text-on-surface-variant max-w-xl mt-2 leading-relaxed">
              Découvrez nos domaines d'expertise et trouvez l'accompagnement technique adapté à votre projet de construction.
            </p>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <!-- Card 1 -->
          <a href="#plans" class="group bg-surface-container-lowest p-6 rounded-xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full border border-outline-variant/30 relative overflow-hidden cursor-pointer">
            <div class="absolute top-0 left-0 w-full h-1 bg-secondary transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
            <div class="w-12 h-12 bg-secondary/10 flex items-center justify-center rounded-lg mb-4 text-secondary">
              <span class="material-symbols-outlined text-2xl">home_work</span>
            </div>
            <h3 class="text-lg font-bold text-on-surface mb-2">Construction de maison</h3>
            <p class="text-xs md:text-sm text-on-surface-variant flex-grow leading-relaxed">
              Conception des plans architecturaux et structurels, étude de sol, et constitution du dossier complet pour l'obtention de votre permis de construire.
            </p>
            <div class="mt-4 pt-3 border-t border-outline-variant/20 flex flex-col gap-1">
              <span class="font-label-caps text-xs text-secondary uppercase font-bold">Plan + Permis</span>
            </div>
          </a>

          <!-- Card 2 -->
          <a href="#controle" class="group bg-surface-container-lowest p-6 rounded-xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full border border-outline-variant/30 relative overflow-hidden cursor-pointer">
            <div class="absolute top-0 left-0 w-full h-1 bg-secondary transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
            <div class="w-12 h-12 bg-secondary/10 flex items-center justify-center rounded-lg mb-4 text-secondary">
              <span class="material-symbols-outlined text-2xl">engineering</span>
            </div>
            <h3 class="text-lg font-bold text-on-surface mb-2">Contrôle de chantier</h3>
            <p class="text-xs md:text-sm text-on-surface-variant flex-grow leading-relaxed">
              Supervision rigoureuse de l'exécution des travaux, vérification de la conformité aux plans, respect des normes de sécurité et validation des étapes clés.
            </p>
            <div class="mt-4 pt-3 border-t border-outline-variant/20 flex flex-col gap-1">
              <span class="font-label-caps text-xs text-secondary uppercase font-bold">Suivi technique</span>
            </div>
          </a>

          <!-- Card 3 -->
          <a href="#ouvrages" class="group bg-surface-container-lowest p-6 rounded-xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full border border-outline-variant/30 relative overflow-hidden cursor-pointer">
            <div class="absolute top-0 left-0 w-full h-1 bg-secondary transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
            <div class="w-12 h-12 bg-secondary/10 flex items-center justify-center rounded-lg mb-4 text-secondary">
              <span class="material-symbols-outlined text-2xl">bridge</span>
            </div>
            <h3 class="text-lg font-bold text-on-surface mb-2">Infrastructures VRD</h3>
            <p class="text-xs md:text-sm text-on-surface-variant flex-grow leading-relaxed">
              Études, dimensionnement et maîtrise d'œuvre pour la réalisation de routes, ponts, réseaux d'assainissement et autres ouvrages d'art complexes.
            </p>
            <div class="mt-4 pt-3 border-t border-outline-variant/20 flex flex-col gap-1">
              <span class="font-label-caps text-xs text-secondary uppercase font-bold">Routes, Ponts, Ouvrages d'art</span>
            </div>
          </a>

          <!-- Card 4 -->
          <a href="#plans" class="group bg-surface-container-lowest p-6 rounded-xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full border border-outline-variant/30 relative overflow-hidden cursor-pointer">
            <div class="absolute top-0 left-0 w-full h-1 bg-[#F59E0B] transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
            <div class="w-12 h-12 bg-[#F59E0B]/15 flex items-center justify-center rounded-lg mb-4 text-[#B45309]">
              <span class="material-symbols-outlined text-2xl">assignment_late</span>
            </div>
            <h3 class="text-lg font-bold text-on-surface mb-2">Correction de dossier</h3>
            <p class="text-xs md:text-sm text-on-surface-variant flex-grow leading-relaxed">
              Analyse des motifs de refus, mise aux normes des plans et des études techniques, et accompagnement pour la régularisation de votre demande de permis.
            </p>
            <div class="mt-4 pt-3 border-t border-outline-variant/20 flex flex-col gap-1">
              <span class="font-label-caps text-xs text-[#B45309] uppercase font-bold">Permis rejeté</span>
            </div>
          </a>

        </div>
      </div>
    </section>

    <!-- Section 3: "L'expertise au cœur de vos projets" -->
    <section class="py-14 md:py-20 px-4 md:px-margin-desktop bg-surface relative">
      <div class="max-w-container-max mx-auto relative z-10">
        
        <div class="flex flex-col items-center text-center mb-12">
          <h2 class="text-2xl sm:text-3xl lg:text-[32px] lg:leading-[40px] text-on-background font-bold">
            L'expertise au cœur de vos projets
          </h2>
          <p class="font-body-md text-sm md:text-base text-on-surface-variant max-w-2xl mt-2 leading-relaxed">
            Une approche structurée et des livrables conformes aux exigences réglementaires et du génie civil au Cameroun.
          </p>
        </div>

        <div class="flex flex-col gap-8 max-w-[1000px] mx-auto">
          
          <!-- Service 1: Conception et étude des plans -->
          <div class="bg-surface-container-lowest p-6 md:p-8 rounded-2xl shadow-sm border border-outline-variant/30 flex flex-col md:flex-row gap-6 scroll-mt-28" id="plans">
            <div class="flex-1 flex flex-col gap-3">
              <h3 class="text-xl font-bold text-on-surface flex items-center gap-2">
                <span class="material-symbols-outlined text-secondary">architecture</span>
                <span>Conception et étude des plans</span>
              </h3>
              <p class="text-xs md:text-sm text-on-surface-variant leading-relaxed">
                Notre processus rigoureux garantit des bases solides pour votre projet, de l'expression du besoin jusqu'à la constitution du dossier final.
              </p>
              <div class="flex flex-wrap gap-2 mt-2">
                <div class="flex items-center gap-1 bg-surface-container px-3 py-1 rounded-full text-primary font-mono-data text-xs border border-outline-variant/30">
                  <span class="material-symbols-outlined text-[14px]">arrow_right_alt</span> Besoin
                </div>
                <div class="flex items-center gap-1 bg-surface-container px-3 py-1 rounded-full text-primary font-mono-data text-xs border border-outline-variant/30">
                  <span class="material-symbols-outlined text-[14px]">arrow_right_alt</span> Étude
                </div>
                <div class="flex items-center gap-1 bg-surface-container px-3 py-1 rounded-full text-primary font-mono-data text-xs border border-outline-variant/30">
                  <span class="material-symbols-outlined text-[14px]">arrow_right_alt</span> Plans
                </div>
                <div class="flex items-center gap-1 bg-secondary text-on-secondary px-3 py-1 rounded-full font-mono-data text-xs font-bold">
                  <span class="material-symbols-outlined text-[14px]">done</span> Géotechnique
                </div>
              </div>
            </div>

            <div class="flex-1 bg-surface-container-low p-5 rounded-xl flex flex-col gap-2 border border-outline-variant/20">
              <span class="font-label-caps text-xs text-secondary font-bold uppercase tracking-wider">Livrables & Permis</span>
              <ul class="flex flex-col gap-2 text-xs md:text-sm text-on-surface leading-relaxed">
                <li class="flex items-start gap-2">
                  <span class="material-symbols-outlined text-secondary text-base mt-0.5">check_circle</span>
                  <span>Plans de masse et d'exécution détaillés (AutoCAD DWG & PDF).</span>
                </li>
                <li class="flex items-start gap-2">
                  <span class="material-symbols-outlined text-secondary text-base mt-0.5">check_circle</span>
                  <span>Dossiers structurels signés et visés par des ingénieurs ONIGC.</span>
                </li>
                <li class="flex items-start gap-2">
                  <span class="material-symbols-outlined text-secondary text-base mt-0.5">check_circle</span>
                  <span>Constitution du dossier Permis de Construire (délai légal de 45 jours).</span>
                </li>
              </ul>
            </div>
          </div>

          <!-- Service 2: Suivi et contrôle des travaux -->
          <div class="bg-surface-container-lowest p-6 md:p-8 rounded-2xl shadow-sm border border-outline-variant/30 flex flex-col md:flex-row gap-6 scroll-mt-28" id="controle">
            <div class="flex-1 flex flex-col gap-3">
              <h3 class="text-xl font-bold text-on-surface flex items-center gap-2">
                <span class="material-symbols-outlined text-secondary">verified</span>
                <span>Suivi et contrôle des travaux</span>
              </h3>
              <p class="text-xs md:text-sm text-on-surface-variant leading-relaxed">
                Un accompagnement de bout en bout avec un contrat de <strong>Maîtrise d'œuvre</strong> pour assurer la qualité et la sécurité du chantier.
              </p>
            </div>

            <div class="flex-1 bg-surface-container-low p-5 rounded-xl flex flex-col gap-2 border border-outline-variant/20">
              <span class="font-label-caps text-xs text-secondary font-bold uppercase tracking-wider">Points Clés de Contrôle</span>
              <ul class="flex flex-col gap-2 text-xs md:text-sm text-on-surface leading-relaxed">
                <li class="flex items-start gap-2">
                  <span class="material-symbols-outlined text-secondary text-base mt-0.5">visibility</span>
                  <span>Visites de chantier régulières et inspections inopinées.</span>
                </li>
                <li class="flex items-start gap-2">
                  <span class="material-symbols-outlined text-secondary text-base mt-0.5">shield</span>
                  <span>Contrôle strict de la conformité des armatures avant coulage.</span>
                </li>
                <li class="flex items-start gap-2">
                  <span class="material-symbols-outlined text-secondary text-base mt-0.5">assignment_turned_in</span>
                  <span>Essais de résistance des bétons et validation des phases d'exécution.</span>
                </li>
              </ul>
            </div>
          </div>

          <!-- Service 3: Ouvrages d'art (B2B / Public) -->
          <div class="bg-surface-container-lowest p-6 md:p-8 rounded-2xl shadow-sm border border-outline-variant/30 flex flex-col md:flex-row gap-6 scroll-mt-28" id="ouvrages">
            <div class="flex-1 flex flex-col gap-3">
              <h3 class="text-xl font-bold text-on-surface flex items-center gap-2">
                <span class="material-symbols-outlined text-secondary">domain</span>
                <span>Ouvrages d'art (B2B / Public)</span>
              </h3>
              <p class="text-xs md:text-sm text-on-surface-variant leading-relaxed">
                Expertise technique dédiée aux grands projets d'infrastructure pour le secteur public et les entreprises privées au Cameroun.
              </p>
            </div>

            <div class="flex-1 bg-surface-container-low p-5 rounded-xl flex flex-col gap-2 border border-outline-variant/20">
              <span class="font-label-caps text-xs text-secondary font-bold uppercase tracking-wider">Domaines d'intervention</span>
              <ul class="flex flex-col gap-2 text-xs md:text-sm text-on-surface leading-relaxed">
                <li class="flex items-start gap-2">
                  <span class="material-symbols-outlined text-secondary text-base mt-0.5">add_road</span>
                  <span>Construction et réhabilitation de routes et voiries VRD.</span>
                </li>
                <li class="flex items-start gap-2">
                  <span class="material-symbols-outlined text-secondary text-base mt-0.5">bridge</span>
                  <span>Conception, modélisation et dimensionnement de ponts et dalots.</span>
                </li>
                <li class="flex items-start gap-2">
                  <span class="material-symbols-outlined text-secondary text-base mt-0.5">water_drop</span>
                  <span>Réseaux d'assainissement pluvial et hydraulique urbaine.</span>
                </li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- Section 4: Notre Méthodologie (6 Steps) -->
    <section class="py-14 md:py-20 px-4 md:px-margin-desktop bg-surface-container-low relative border-y border-outline-variant/30">
      <div class="max-w-container-max mx-auto">
        <div class="text-center mb-12">
          <h2 class="text-2xl sm:text-3xl lg:text-[32px] lg:leading-[40px] text-on-background font-bold">
            Notre Méthodologie
          </h2>
          <p class="font-body-md text-sm md:text-base text-on-surface-variant mt-2">
            Un processus en 6 étapes pour garantir la réussite technique de votre projet.
          </p>
        </div>

        <div class="relative">
          <!-- Connecting line for desktop -->
          <div class="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-outline-variant/30 -translate-y-1/2 z-0"></div>
          
          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-4 relative z-10">
            
            <div class="flex flex-col items-center text-center bg-surface-container-lowest p-4 rounded-xl md:bg-transparent md:p-0 md:rounded-none border border-outline-variant/30 md:border-0">
              <div class="w-12 h-12 bg-primary text-on-primary rounded-full flex items-center justify-center font-bold mb-3 shadow-md z-10 text-sm">1</div>
              <h4 class="font-label-caps text-xs font-bold text-on-surface uppercase">Consultation</h4>
            </div>

            <div class="flex flex-col items-center text-center bg-surface-container-lowest p-4 rounded-xl md:bg-transparent md:p-0 md:rounded-none border border-outline-variant/30 md:border-0">
              <div class="w-12 h-12 bg-primary text-on-primary rounded-full flex items-center justify-center font-bold mb-3 shadow-md z-10 text-sm">2</div>
              <h4 class="font-label-caps text-xs font-bold text-on-surface uppercase">Étude Technique</h4>
            </div>

            <div class="flex flex-col items-center text-center bg-surface-container-lowest p-4 rounded-xl md:bg-transparent md:p-0 md:rounded-none border border-outline-variant/30 md:border-0">
              <div class="w-12 h-12 bg-primary text-on-primary rounded-full flex items-center justify-center font-bold mb-3 shadow-md z-10 text-sm">3</div>
              <h4 class="font-label-caps text-xs font-bold text-on-surface uppercase">Dépôt Permis</h4>
            </div>

            <div class="flex flex-col items-center text-center bg-surface-container-lowest p-4 rounded-xl md:bg-transparent md:p-0 md:rounded-none border border-outline-variant/30 md:border-0">
              <div class="w-12 h-12 bg-primary text-on-primary rounded-full flex items-center justify-center font-bold mb-3 shadow-md z-10 text-sm">4</div>
              <h4 class="font-label-caps text-xs font-bold text-on-surface uppercase">Suivi Administratif</h4>
            </div>

            <div class="flex flex-col items-center text-center bg-surface-container-lowest p-4 rounded-xl md:bg-transparent md:p-0 md:rounded-none border border-outline-variant/30 md:border-0">
              <div class="w-12 h-12 bg-primary text-on-primary rounded-full flex items-center justify-center font-bold mb-3 shadow-md z-10 text-sm">5</div>
              <h4 class="font-label-caps text-xs font-bold text-on-surface uppercase">Supervision Chantier</h4>
            </div>

            <div class="flex flex-col items-center text-center bg-surface-container-lowest p-4 rounded-xl md:bg-transparent md:p-0 md:rounded-none border border-outline-variant/30 md:border-0">
              <div class="w-12 h-12 bg-secondary text-on-primary rounded-full flex items-center justify-center font-bold mb-3 shadow-md z-10 text-sm">6</div>
              <h4 class="font-label-caps text-xs text-secondary font-bold uppercase">Livraison</h4>
            </div>

          </div>
        </div>
      </div>
    </section>

    <!-- Section 5: Checklists Privé vs Institutionnel -->
    <section class="py-14 md:py-20 bg-surface px-4 md:px-margin-desktop">
      <div class="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        
        <!-- Private Checklist -->
        <div class="bg-surface-container p-6 md:p-8 rounded-2xl border border-outline-variant/30 shadow-sm">
          <div class="flex items-center gap-3 mb-4">
            <div class="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-on-primary">
              <span class="material-symbols-outlined text-xl">person</span>
            </div>
            <h3 class="text-xl font-bold text-on-surface">Projets Privés</h3>
          </div>
          <p class="text-xs md:text-sm text-on-surface-variant mb-5 leading-relaxed">
            Checklist pour la construction de résidences individuelles, villas et petits immeubles collectifs.
          </p>
          <ul class="flex flex-col gap-3 text-xs md:text-sm text-on-surface">
            <li class="flex items-start gap-2.5">
              <span class="material-symbols-outlined text-secondary text-lg">check_box</span>
              <span>Titre de propriété ou Attestation villageoise officielle.</span>
            </li>
            <li class="flex items-start gap-2.5">
              <span class="material-symbols-outlined text-secondary text-lg">check_box</span>
              <span>Levés topographiques de précision du terrain.</span>
            </li>
            <li class="flex items-start gap-2.5">
              <span class="material-symbols-outlined text-secondary text-lg">check_box</span>
              <span>Esquisse architecturale ou programme des besoins.</span>
            </li>
            <li class="flex items-start gap-2.5">
              <span class="material-symbols-outlined text-secondary text-lg">check_box</span>
              <span>Budget prévisionnel et calendrier souhaité.</span>
            </li>
          </ul>
        </div>

        <!-- Institutional Checklist -->
        <div class="bg-primary-container p-6 md:p-8 rounded-2xl border border-outline-variant/10 text-on-primary shadow-xl">
          <div class="flex items-center gap-3 mb-4">
            <div class="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-on-secondary">
              <span class="material-symbols-outlined text-xl">account_balance</span>
            </div>
            <h3 class="text-xl font-bold text-on-primary">Projets Institutionnels & B2B</h3>
          </div>
          <p class="text-xs md:text-sm text-on-primary-container mb-5 leading-relaxed">
            Checklist pour les marchés publics, promoteurs et grands projets d'infrastructure.
          </p>
          <ul class="flex flex-col gap-3 text-xs md:text-sm text-on-primary">
            <li class="flex items-start gap-2.5">
              <span class="material-symbols-outlined text-secondary-fixed text-lg">check_box</span>
              <span>Cahier des charges technique (CCTP / CCAP).</span>
            </li>
            <li class="flex items-start gap-2.5">
              <span class="material-symbols-outlined text-secondary-fixed text-lg">check_box</span>
              <span>Études de faisabilité géotechnique et environnementale.</span>
            </li>
            <li class="flex items-start gap-2.5">
              <span class="material-symbols-outlined text-secondary-fixed text-lg">check_box</span>
              <span>Note de calcul de structure préliminaire.</span>
            </li>
            <li class="flex items-start gap-2.5">
              <span class="material-symbols-outlined text-secondary-fixed text-lg">check_box</span>
              <span>Autorisations administratives et visas ministériels.</span>
            </li>
          </ul>
        </div>

      </div>
    </section>

    <!-- Section 6: Section "Complexité. Maîtrisée." (Ingénierie Structurale) -->
    <section class="py-16 md:py-24 px-4 md:px-margin-desktop bg-primary text-on-primary overflow-hidden relative">
      <div class="max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        
        <div class="flex flex-col gap-5">
          <div class="font-label-caps text-xs text-secondary-fixed uppercase font-bold tracking-widest">Ingénierie Structurale</div>
          <h2 class="text-3xl sm:text-4xl lg:text-[48px] lg:leading-[56px] text-on-primary font-bold leading-tight">
            Complexité.<br/>Maîtrisée.
          </h2>
          <p class="font-body-lg text-sm md:text-base text-primary-fixed-dim leading-relaxed max-w-lg">
            Nos équipes d'ingénieurs utilisent les dernières technologies de modélisation pour garantir l'intégrité structurelle des ouvrages d'art les plus ambitieux. L'implication d'<strong>ingénieurs inscrits à l'ONIGC</strong> et d'<strong>architectes agréés</strong> est notre argument décisif pour l'approbation de vos permis.
          </p>

          <div class="flex flex-col gap-4 mt-2 border-t border-outline-variant/20 pt-4">
            <div>
              <div class="flex items-center justify-between text-xs md:text-sm mb-1.5">
                <span class="text-on-primary">Capacité Portante Moyenne</span>
                <span class="font-mono-data text-secondary-fixed font-bold">15,000 kN/m²</span>
              </div>
              <div class="w-full bg-primary-container h-2 rounded-full overflow-hidden">
                <div class="bg-secondary h-full w-[85%] rounded-full"></div>
              </div>
            </div>

            <div>
              <div class="flex items-center justify-between text-xs md:text-sm mb-1.5">
                <span class="text-on-primary">Tolérance d'Exécution</span>
                <span class="font-mono-data text-secondary-fixed font-bold">± 2 mm</span>
              </div>
              <div class="w-full bg-primary-container h-2 rounded-full overflow-hidden">
                <div class="bg-secondary h-full w-[95%] rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-4 h-[420px] sm:h-[480px]">
          <div class="col-span-1 h-full rounded-xl overflow-hidden shadow-2xl relative border border-outline-variant/20">
            <img 
              class="w-full h-full object-cover" 
              src="/images/hero_excavator.jpg" 
              alt="Chantier de génie civil et structures au Cameroun" 
            />
          </div>

          <div class="col-span-1 grid grid-rows-2 gap-4 h-full">
            <div class="row-span-1 rounded-xl overflow-hidden shadow-lg relative border border-outline-variant/20">
              <img 
                class="w-full h-full object-cover" 
                src="/images/engineer_blueprints_cameroun.jpg" 
                alt="Plans de ferraillage béton armé" 
              />
            </div>
            <div class="row-span-1 bg-surface-container-lowest text-on-surface p-5 rounded-xl flex flex-col justify-center shadow-lg relative overflow-hidden group border border-outline-variant/30">
              <div class="absolute -right-6 -bottom-6 w-28 h-28 bg-secondary/10 rounded-full group-hover:scale-150 transition-transform duration-500"></div>
              <span class="text-3xl lg:text-4xl text-secondary font-bold font-headline-md">140+</span>
              <span class="text-sm font-bold text-on-surface mt-1">Ouvrages & Chantiers</span>
              <span class="text-xs text-on-surface-variant mt-0.5">Supervisés avec succès au Cameroun.</span>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- Section 7: FAQ Questions Fréquentes -->
    <section class="py-14 md:py-20 bg-surface px-4 md:px-margin-desktop">
      <div class="max-w-3xl mx-auto">
        <h2 class="text-2xl sm:text-3xl lg:text-[32px] font-bold text-center mb-10 text-on-surface">
          Questions Fréquentes
        </h2>
        
        <div class="flex flex-col gap-4">
          <details class="group bg-surface-container p-5 rounded-xl cursor-pointer border border-outline-variant/30 shadow-sm">
            <summary class="text-base font-bold text-on-surface flex justify-between items-center list-none">
              <span>Quels sont les délais pour l'obtention d'un permis de construire ?</span>
              <span class="material-symbols-outlined text-secondary group-open:rotate-180 transition-transform">expand_more</span>
            </summary>
            <p class="text-xs md:text-sm text-on-surface-variant mt-3 pt-3 border-t border-outline-variant/20 leading-relaxed">
              Le délai légal d'instruction d'un permis de construire au Cameroun est généralement de 45 jours à compter du dépôt du dossier complet en mairie. Nous nous chargeons de la conformité intégrale pour éviter tout rejet.
            </p>
          </details>

          <details class="group bg-surface-container p-5 rounded-xl cursor-pointer border border-outline-variant/30 shadow-sm">
            <summary class="text-base font-bold text-on-surface flex justify-between items-center list-none">
              <span>Quels sont les risques de construire sans permis ?</span>
              <span class="material-symbols-outlined text-secondary group-open:rotate-180 transition-transform">expand_more</span>
            </summary>
            <p class="text-xs md:text-sm text-on-surface-variant mt-3 pt-3 border-t border-outline-variant/20 leading-relaxed">
              Construire sans permis expose à l'arrêt immédiat du chantier par les services municipaux, des amendes forfaitaires lourdes, l'impossibilité de souscrire une assurance dommage-ouvrage et des risques de démolition.
            </p>
          </details>

          <details class="group bg-surface-container p-5 rounded-xl cursor-pointer border border-outline-variant/30 shadow-sm">
            <summary class="text-base font-bold text-on-surface flex justify-between items-center list-none">
              <span>L'étude de sol (géotechnique) est-elle obligatoire ?</span>
              <span class="material-symbols-outlined text-secondary group-open:rotate-180 transition-transform">expand_more</span>
            </summary>
            <p class="text-xs md:text-sm text-on-surface-variant mt-3 pt-3 border-t border-outline-variant/20 leading-relaxed">
              Oui, elle est indispensable pour déterminer la capacité portante du sol et dimensionner précisément les fondations et les armatures, évitant ainsi les fissures, les tassements différentiels et les effondrements.
            </p>
          </details>
        </div>
      </div>
    </section>

    <!-- Section 8: CTA Final & Formulaire de Rappel -->
    <section class="py-14 md:py-20 bg-primary-container text-on-primary px-4 md:px-margin-desktop relative overflow-hidden">
      <div class="max-w-container-max mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        
        <div class="lg:col-span-6">
          <h2 class="text-2xl sm:text-4xl lg:text-[44px] lg:leading-[52px] text-on-primary font-bold mb-4">
            Un projet de construction ou d'infrastructure ?
          </h2>
          <p class="font-body-lg text-primary-fixed-dim opacity-90 mb-8 text-sm md:text-base leading-relaxed max-w-lg">
            Confiez vos études techniques, plans de coffrage et suivi de chantier à nos ingénieurs agréés ONIGC.
          </p>
          
          <div class="flex flex-col sm:flex-row gap-3">
            <a 
              class="bg-[#25D366] hover:bg-[#1ebe57] text-white px-6 py-4 rounded font-label-caps text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-lg w-fit" 
              href="https://wa.me/237698827952?text=Bonjour%20Global%20Service%20Corp%2C%20je%20souhaite%20un%20devis%20pour%20une%20%C3%A9tude%20de%20g%C3%A9nie%20civil." 
              target="_blank"
            >
              <span class="material-symbols-outlined text-[20px]">chat</span>
              <span>MESSAGE WHATSAPP (+237 698 827 952)</span>
            </a>
          </div>
        </div>

        <div class="lg:col-span-6">
          <div class="bg-surface rounded-2xl p-6 md:p-8 shadow-2xl border border-outline-variant/30 text-on-surface">
            <h3 class="text-xl font-bold text-on-surface mb-2">Demander une étude technique</h3>
            <p class="text-xs text-on-surface-variant mb-6">Réponse rapide et devis personnalisé par un ingénieur.</p>
            
            <form @submit.prevent="submitCallback" class="flex flex-col gap-4">
              <div>
                <label class="font-label-caps text-[11px] text-on-surface-variant block mb-1">Votre Nom Complet</label>
                <input 
                  v-model="callbackForm.name"
                  class="w-full bg-surface-container-lowest border border-outline-variant/50 rounded-lg px-4 py-3 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-secondary" 
                  placeholder="Ex: Emmanuel Kamga" 
                  type="text"
                  required
                />
              </div>

              <div>
                <label class="font-label-caps text-[11px] text-on-surface-variant block mb-1">Numéro de Téléphone</label>
                <input 
                  v-model="callbackForm.phone"
                  class="w-full bg-surface-container-lowest border border-outline-variant/50 rounded-lg px-4 py-3 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-secondary font-mono-data" 
                  placeholder="+237 6XX XX XX XX" 
                  type="tel"
                  required
                />
              </div>

              <div>
                <label class="font-label-caps text-[11px] text-on-surface-variant block mb-1">Votre Projet</label>
                <select 
                  v-model="callbackForm.need"
                  class="w-full bg-surface-container-lowest border border-outline-variant/50 rounded-lg px-4 py-3 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-secondary"
                >
                  <option value="">Sélectionnez le type de projet</option>
                  <option value="Conception de plans & Permis">Conception de plans & Permis</option>
                  <option value="Calculs de structures & Béton armé">Calculs de structures & Béton armé</option>
                  <option value="Suivi & Contrôle de chantier">Suivi & Contrôle de chantier</option>
                  <option value="Infrastructures VRD & Routes">Infrastructures VRD & Routes</option>
                  <option value="Autre étude technique">Autre étude technique</option>
                </select>
              </div>

              <button 
                type="submit" 
                :disabled="isSubmitting"
                class="w-full bg-secondary text-white py-3.5 rounded-lg font-label-caps text-xs font-bold hover:bg-secondary/90 transition-colors mt-2 flex items-center justify-center gap-2 cursor-pointer shadow-md disabled:opacity-50"
              >
                <span v-if="isSubmitting" class="material-symbols-outlined text-sm animate-spin">sync</span>
                <span>{{ isSubmitting ? 'ENVOI EN COURS...' : 'DEMANDER MON DEVIS GRATUIT' }}</span>
              </button>

              <div v-if="submitStatus === 'success'" class="p-3 bg-green-50 border border-green-200 text-green-800 rounded-lg text-xs flex items-center gap-2">
                <span class="material-symbols-outlined text-green-600 text-sm">check_circle</span>
                <span>Merci ! Votre demande a été enregistrée, un ingénieur va vous contacter.</span>
              </div>
            </form>
          </div>
        </div>

      </div>
    </section>

  </div>
</template>

<style scoped>
/* Page Génie Civil Conforme Maquette */
</style>
