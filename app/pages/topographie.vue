<script setup>
import { ref } from 'vue'

useHead({
  title: 'Topographie & Foncier au Cameroun : Bornage, Titre Foncier & Immatriculation'
})

useSeoMeta({
  title: 'Topographie & Foncier au Cameroun : Bornage, Titre Foncier & Immatriculation | Geomatic Surveys',
  description: 'Bureau d\'études et géomètres-experts agréés à Douala (Bonamoussadi). Sécurisez votre terrain, bornage certifié, constitution de dossiers techniques pour titre foncier au Cameroun.',
  ogTitle: 'Sécurisez votre terrain & Obtenez votre Titre Foncier | Geomatic Surveys',
  ogDescription: 'Travaux topographiques de précision, lotissement, bornage, accompagnement pour titre foncier et suivi de dossiers au Cameroun.',
  ogImage: 'https://geomaticsurveys.com/images/surveyor_cameroun.jpg'
})

// Formulaire "Demander un rappel"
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
        type: 'callback',
        name: callbackForm.value.name,
        phone: callbackForm.value.phone,
        subject: `Demande de rappel : ${callbackForm.value.need || 'Topographie & Foncier'}`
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
  <div class="flex flex-col w-full relative overflow-hidden bg-surface font-body-md text-on-background antialiased">
    
    <!-- Hero Section -->
    <section class="relative pt-12 pb-14 md:pt-20 md:pb-24 px-4 md:px-margin-desktop w-full max-w-container-max mx-auto z-10">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        
        <!-- Left Text (6 cols) -->
        <div class="lg:col-span-6 flex flex-col gap-5 z-20">
          <div class="inline-flex items-center gap-2">
            <span class="w-8 h-[2px] bg-secondary"></span>
            <span class="font-label-caps text-xs text-secondary uppercase tracking-widest font-bold">Expertise Foncière & Topographique</span>
          </div>

          <h1 class="text-3xl sm:text-4xl lg:text-[48px] lg:leading-[56px] font-bold text-on-surface tracking-tight leading-tight">
            Sécurisez votre terrain, obtenez votre <span class="text-secondary">titre foncier</span> en toute confiance.
          </h1>

          <p class="font-body-lg text-base md:text-lg text-on-surface-variant max-w-lg leading-relaxed mt-1">
            Travaux topographiques de précision, lotissement, bornage, accompagnement pour titre foncier et suivi de dossiers. Nous vous accompagnons de bout en bout pour protéger votre patrimoine au Cameroun.
          </p>

          <div class="flex flex-col sm:flex-row gap-3 mt-2">
            <a 
              href="https://wa.me/237698827952?text=Bonjour%20Global%20Service%20Corp%2C%20je%20souhaite%20parler%20%C3%A0%20un%20g%C3%A9om%C3%A8tre%20pour%20mon%20terrain." 
              target="_blank"
              class="bg-[#f97316] hover:bg-[#ea580c] text-white px-6 py-4 rounded font-label-caps text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-lg w-fit text-center"
            >
              <span class="material-symbols-outlined text-[20px]">chat</span>
              <span>PARLER À UN GÉOMÈTRE MAINTENANT</span>
            </a>
          </div>
        </div>

        <!-- Right Hero Image with Floating Precision Badge (6 cols) -->
        <div class="lg:col-span-6 relative h-[340px] sm:h-[400px] lg:h-[480px] w-full rounded-xl overflow-hidden shadow-xl mt-4 lg:mt-0">
          <div class="absolute inset-0 bg-primary/10 z-10 mix-blend-overlay"></div>
          <img 
            src="/images/surveyor_cameroun.jpg" 
            alt="Ingénieur géomètre topographe sur le terrain au Cameroun" 
            class="w-full h-full object-cover"
          />
          <div class="absolute bottom-4 left-4 z-20 bg-surface/95 backdrop-blur-sm p-4 rounded-lg shadow-sm border border-outline-variant/30 flex items-center gap-4">
            <div class="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
              <span class="material-symbols-outlined text-2xl">satellite_alt</span>
            </div>
            <div>
              <div class="font-label-caps text-[11px] text-on-surface-variant font-bold uppercase">PRÉCISION RÉSEAU</div>
              <div class="font-mono-data text-xs md:text-sm text-on-surface font-bold">± 2mm RTK GNSS</div>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- Section 2: "Dans quelle situation faire appel à nous ?" -->
    <section class="w-full bg-surface-container py-14 md:py-20 relative border-y border-outline-variant/30">
      <div class="max-w-container-max mx-auto px-4 md:px-margin-desktop relative z-10">
        
        <div class="flex flex-col gap-2 mb-10 text-center items-center max-w-2xl mx-auto">
          <h2 class="text-2xl sm:text-3xl lg:text-[32px] lg:leading-[40px] text-on-surface font-bold">
            Dans quelle situation faire appel à nous ?
          </h2>
          <p class="font-body-md text-sm md:text-base text-on-surface-variant">
            Identifiez votre besoin pour accéder rapidement à nos solutions expertes.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          
          <!-- Situation 1 -->
          <a href="#accompagnement" class="group bg-surface-container-lowest rounded-xl p-6 shadow-sm hover:shadow-md transition-all border border-outline-variant/30 flex flex-col items-center text-center gap-3.5 hover:-translate-y-0.5">
            <div class="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center text-secondary group-hover:scale-110 transition-transform">
              <span class="material-symbols-outlined text-2xl">verified_user</span>
            </div>
            <h3 class="font-bold text-sm md:text-base text-on-surface">Achat d'un terrain</h3>
            <p class="text-xs text-on-surface-variant leading-relaxed">Vérification de conformité avant acquisition.</p>
          </a>

          <!-- Situation 2 -->
          <a href="#lotissement" class="group bg-surface-container-lowest rounded-xl p-6 shadow-sm hover:shadow-md transition-all border border-outline-variant/30 flex flex-col items-center text-center gap-3.5 hover:-translate-y-0.5">
            <div class="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center text-secondary group-hover:scale-110 transition-transform">
              <span class="material-symbols-outlined text-2xl">contract</span>
            </div>
            <h3 class="font-bold text-sm md:text-base text-on-surface">Obtention Titre Foncier</h3>
            <p class="text-xs text-on-surface-variant leading-relaxed">Procédure complète de création de titre.</p>
          </a>

          <!-- Situation 3 -->
          <a href="#bornage" class="group bg-surface-container-lowest rounded-xl p-6 shadow-sm hover:shadow-md transition-all border border-outline-variant/30 flex flex-col items-center text-center gap-3.5 hover:-translate-y-0.5">
            <div class="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center text-secondary group-hover:scale-110 transition-transform">
              <span class="material-symbols-outlined text-2xl">wrong_location</span>
            </div>
            <h3 class="font-bold text-sm md:text-base text-on-surface">Bornes Disparues / Litige</h3>
            <p class="text-xs text-on-surface-variant leading-relaxed">Reconstitution et règlement de conflits.</p>
          </a>

          <!-- Situation 4 -->
          <a href="#lotissement" class="group bg-surface-container-lowest rounded-xl p-6 shadow-sm hover:shadow-md transition-all border border-outline-variant/30 flex flex-col items-center text-center gap-3.5 hover:-translate-y-0.5">
            <div class="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center text-secondary group-hover:scale-110 transition-transform">
              <span class="material-symbols-outlined text-2xl">dashboard_customize</span>
            </div>
            <h3 class="font-bold text-sm md:text-base text-on-surface">Lotissement / Subdivision</h3>
            <p class="text-xs text-on-surface-variant leading-relaxed">Morcellement de grands domaines.</p>
          </a>

          <!-- Situation 5 -->
          <a href="#suivi" class="group bg-surface-container-lowest rounded-xl p-6 shadow-sm hover:shadow-md transition-all border border-outline-variant/30 flex flex-col items-center text-center gap-3.5 hover:-translate-y-0.5">
            <div class="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center text-secondary group-hover:scale-110 transition-transform">
              <span class="material-symbols-outlined text-2xl">pending_actions</span>
            </div>
            <h3 class="font-bold text-sm md:text-base text-on-surface">Dossier Bloqué</h3>
            <p class="text-xs text-on-surface-variant leading-relaxed">Suivi et relance administrative.</p>
          </a>

        </div>
      </div>
    </section>

    <!-- Section 3: Detailed Services List -->
    <section class="w-full bg-surface py-14 md:py-20 relative">
      <div class="max-w-[1000px] mx-auto px-4 md:px-margin-desktop flex flex-col gap-14 md:gap-20">
        
        <!-- Service 1: Travaux Topographiques de Précision -->
        <div class="flex flex-col md:flex-row gap-6 md:gap-8 items-start scroll-mt-28" id="topo">
          <div class="w-16 h-16 shrink-0 bg-primary text-on-primary rounded-xl flex items-center justify-center shadow-md">
            <span class="material-symbols-outlined text-3xl">satellite_alt</span>
          </div>
          <div class="flex flex-col gap-3 w-full">
            <h3 class="text-2xl font-bold text-on-surface">Travaux Topographiques de Précision</h3>
            <p class="font-body-lg text-sm md:text-base text-on-surface-variant leading-relaxed">
              Levés réguliers, plans de situation et implantation d'ouvrages réalisés avec des équipements de dernière génération (GPS RTK GNSS).
            </p>
            <div class="bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-6 mt-2 shadow-sm">
              <h4 class="font-label-caps text-xs font-bold text-secondary mb-4 uppercase tracking-wider">Processus d'intervention</h4>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs md:text-sm">
                <div class="flex items-center gap-2.5">
                  <span class="material-symbols-outlined text-secondary text-base">check_circle</span>
                  <span>1. Préparation et collecte de données</span>
                </div>
                <div class="flex items-center gap-2.5">
                  <span class="material-symbols-outlined text-secondary text-base">check_circle</span>
                  <span>2. Levé sur le terrain via GPS RTK</span>
                </div>
                <div class="flex items-center gap-2.5">
                  <span class="material-symbols-outlined text-secondary text-base">check_circle</span>
                  <span>3. Traitement informatique des données</span>
                </div>
                <div class="flex items-center gap-2.5">
                  <span class="material-symbols-outlined text-secondary text-base">check_circle</span>
                  <span>4. Édition et remise du livrable</span>
                </div>
              </div>
              <div class="mt-5 p-3.5 bg-primary-container/5 rounded-lg border-l-4 border-primary text-xs md:text-sm">
                <strong class="font-bold text-on-surface">Livrable principal :</strong> 
                <span class="text-on-surface-variant"> Plan topographique coté, géo-référencé et signé par le géomètre.</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Service 2: Lotissement & Obtention de Titre Foncier -->
        <div class="flex flex-col md:flex-row gap-6 md:gap-8 items-start scroll-mt-28" id="lotissement">
          <div class="w-16 h-16 shrink-0 bg-secondary text-on-primary rounded-xl flex items-center justify-center shadow-md">
            <span class="material-symbols-outlined text-3xl">foundation</span>
          </div>
          <div class="flex flex-col gap-3 w-full">
            <h3 class="text-2xl font-bold text-on-surface">Lotissement & Obtention de Titre Foncier</h3>
            <p class="font-body-lg text-sm md:text-base text-on-surface-variant leading-relaxed">
              Accompagnement complet pour la sécurisation juridique de vos terres, de la conception du plan de lotissement jusqu'à la délivrance du titre foncier.
            </p>
            <div class="bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-6 mt-2 shadow-sm">
              <h4 class="font-label-caps text-xs font-bold text-secondary mb-4 uppercase tracking-wider">Parcours d'obtention (Procédure simplifiée)</h4>
              <ol class="list-decimal list-inside space-y-2 text-xs md:text-sm text-on-surface-variant mb-6 ml-1 leading-relaxed">
                <li><strong>Constitution du dossier :</strong> Rassemblement des pièces requises.</li>
                <li><strong>Dépôt & Instruction :</strong> Soumission aux services départementaux du cadastre (MINDCAF).</li>
                <li><strong>Descente sur le terrain :</strong> Constat d'occupation et levé de bornage contradictoire.</li>
                <li><strong>Publication :</strong> Avis dans le journal officiel / affichage public.</li>
                <li><strong>Visa & Signature :</strong> Validation par le Conservateur Foncier.</li>
                <li><strong>Délivrance :</strong> Remise officielle du Titre Foncier.</li>
              </ol>
              
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="p-4 bg-surface-container-low rounded-lg">
                  <h5 class="font-label-caps text-xs text-on-surface mb-3 uppercase font-bold">Documents Requis (Checklist)</h5>
                  <ul class="space-y-1.5 text-xs md:text-sm text-on-surface-variant">
                    <li class="flex items-center gap-2"><span class="material-symbols-outlined text-base text-green-600">done</span> Copie CNI valide</li>
                    <li class="flex items-center gap-2"><span class="material-symbols-outlined text-base text-green-600">done</span> Croquis de situation</li>
                    <li class="flex items-center gap-2"><span class="material-symbols-outlined text-base text-green-600">done</span> Certificat d'imposition</li>
                    <li class="flex items-center gap-2"><span class="material-symbols-outlined text-base text-green-600">done</span> Demande timbrée</li>
                  </ul>
                </div>

                <div class="p-4 bg-orange-50 rounded-lg border border-orange-200">
                  <h5 class="font-label-caps text-xs text-orange-800 mb-2 uppercase font-bold flex items-center gap-1.5">
                    <span class="material-symbols-outlined text-base">schedule</span> 
                    <span>Délais estimatifs</span>
                  </h5>
                  <p class="text-xs md:text-sm text-orange-900 leading-relaxed">
                    Le délai légal indicatif varie de <strong>6 à 12 mois</strong>. La durée réelle peut fluctuer selon la disponibilité des commissions et les vérifications d'usage.
                  </p>
                </div>
              </div>

              <!-- Encart Réalisation Réelle en Aménagement & Lotissement -->
              <div class="mt-5 p-4 rounded-xl border border-secondary/20 bg-secondary/5 flex flex-col sm:flex-row gap-4 items-center">
                <img src="/images/lotissement_axe_lourd.jpg" alt="Chantier de lotissement réel réalisé par Geomatic Surveys" class="w-full sm:w-48 h-32 object-cover rounded-lg shrink-0 shadow-sm border border-outline-variant/30" />
                <div class="flex flex-col gap-1.5">
                  <div class="inline-flex items-center gap-1 text-[10px] font-label-caps font-bold text-secondary uppercase tracking-wider">
                    <span class="w-2 h-2 rounded-full bg-secondary"></span>
                    <span>Réalisation Concrète sur le Terrain</span>
                  </div>
                  <h5 class="font-bold text-sm md:text-base text-primary">Aménagement & Viabilisation d'un Grand Lotissement (65 Ha)</h5>
                  <p class="text-xs text-on-surface-variant leading-relaxed">
                    Ouverture mécanique des boulevards de 15m, découpage géométrique de 180 lots viabilisés et raccordement direct à l'axe routier national.
                  </p>
                  <NuxtLink to="/projets" class="inline-flex items-center gap-1 text-xs font-bold text-secondary hover:underline">
                    Découvrir nos 5 chantiers d'aménagement en images &rarr;
                  </NuxtLink>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Service 3: Reconstitution de Bornes & Litiges -->
        <div class="flex flex-col md:flex-row gap-6 md:gap-8 items-start scroll-mt-28" id="bornage">
          <div class="w-16 h-16 shrink-0 bg-primary text-on-primary rounded-xl flex items-center justify-center shadow-md">
            <span class="material-symbols-outlined text-3xl">flag</span>
          </div>
          <div class="flex flex-col gap-3 w-full">
            <h3 class="text-2xl font-bold text-on-surface">Reconstitution de Bornes & Litiges</h3>
            <p class="font-body-lg text-sm md:text-base text-on-surface-variant leading-relaxed">
              Intervention d'expert pour rétablir les limites exactes de votre propriété suite à des disparitions de bornes ou des conflits de voisinage.
            </p>
            <div class="bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-5 mt-2 flex items-start gap-4 shadow-sm">
              <span class="material-symbols-outlined text-secondary text-2xl mt-0.5 shrink-0">gavel</span>
              <p class="text-xs md:text-sm text-on-surface-variant leading-relaxed">
                Nous réalisons une étude comparative entre les titres existants, les plans cadastraux et la réalité du terrain pour dresser un <strong>Procès-Verbal de Bornage contradictoire</strong> faisant foi juridiquement.
              </p>
            </div>
          </div>
        </div>

        <!-- Service 4: Accompagnement Achat / Vente -->
        <div class="flex flex-col md:flex-row gap-6 md:gap-8 items-start scroll-mt-28" id="accompagnement">
          <div class="w-16 h-16 shrink-0 bg-surface-tint text-white rounded-xl flex items-center justify-center shadow-md">
            <span class="material-symbols-outlined text-3xl">fact_check</span>
          </div>
          <div class="flex flex-col gap-3 w-full">
            <h3 class="text-2xl font-bold text-on-surface">Accompagnement Achat / Vente</h3>
            <p class="font-body-lg text-sm md:text-base text-on-surface-variant leading-relaxed">
              Sécurisez votre transaction immobilière avec notre audit technique préalable. <span class="italic text-xs opacity-80">(Note : Nous agissons en tant qu'experts techniques indépendants)</span>.
            </p>
            <ul class="list-disc list-inside space-y-2 text-xs md:text-sm text-on-surface-variant bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/30 shadow-sm leading-relaxed">
              <li>Vérification des coordonnées GPS du terrain par rapport au titre foncier présenté.</li>
              <li>Analyse des empiétements éventuels, servitudes de passage et zones inondables.</li>
              <li>Vérification de l'authenticité du certificat de propriété auprès de la conservation foncière.</li>
            </ul>
          </div>
        </div>

        <!-- Service 5: Suivi de Dossiers Techniques Bloqués -->
        <div class="flex flex-col md:flex-row gap-6 md:gap-8 items-start scroll-mt-28" id="suivi">
          <div class="w-16 h-16 shrink-0 bg-primary-muted text-white rounded-xl flex items-center justify-center shadow-md">
            <span class="material-symbols-outlined text-3xl">folder_managed</span>
          </div>
          <div class="flex flex-col gap-3 w-full">
            <h3 class="text-2xl font-bold text-on-surface">Suivi de Dossiers Techniques Bloqués</h3>
            <p class="font-body-lg text-sm md:text-base text-on-surface-variant leading-relaxed">
              Votre dossier de demande de titre foncier ou de morcellement n'avance plus ? Nous prenons le relais.
            </p>
            <p class="text-xs md:text-sm text-on-surface-variant bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/30 shadow-sm leading-relaxed">
              Audit de l'état d'avancement, identification des points de blocage administratifs ou techniques, et relances stratégiques auprès des administrations compétentes pour faire aboutir votre procédure.
            </p>
          </div>
        </div>

      </div>
    </section>

    <!-- Section 4: Notre Méthodologie (6 Steps) -->
    <section class="w-full bg-surface-container-low py-14 md:py-20 relative border-y border-outline-variant/30">
      <div class="max-w-container-max mx-auto px-4 md:px-margin-desktop">
        
        <div class="flex flex-col gap-2 mb-12 text-center items-center max-w-2xl mx-auto">
          <h2 class="text-2xl sm:text-3xl lg:text-[32px] lg:leading-[40px] text-on-surface font-bold">
            Notre Méthodologie
          </h2>
          <p class="font-body-md text-sm md:text-base text-on-surface-variant">
            Un parcours structuré pour mener à bien votre projet foncier en toute sérénité.
          </p>
        </div>

        <!-- Desktop 6 Steps Bar -->
        <div class="hidden lg:flex justify-between items-center relative py-8">
          <div class="absolute left-10 right-10 h-1 bg-outline-variant/40 top-1/2 -translate-y-1/2 z-0"></div>
          
          <div class="flex flex-col items-center z-10 w-36 relative text-center">
            <div class="w-13 h-13 rounded-full bg-primary text-white flex items-center justify-center font-bold mb-3 shadow-md ring-4 ring-surface-container-low">
              <span class="material-symbols-outlined text-xl">call</span>
            </div>
            <h3 class="text-xs font-bold">1. Contact</h3>
          </div>

          <div class="flex flex-col items-center z-10 w-36 relative text-center">
            <div class="w-13 h-13 rounded-full bg-primary text-white flex items-center justify-center font-bold mb-3 shadow-md ring-4 ring-surface-container-low">
              <span class="material-symbols-outlined text-xl">search</span>
            </div>
            <h3 class="text-xs font-bold">2. Diagnostic gratuit</h3>
          </div>

          <div class="flex flex-col items-center z-10 w-36 relative text-center">
            <div class="w-13 h-13 rounded-full bg-secondary text-white flex items-center justify-center font-bold mb-3 shadow-md ring-4 ring-surface-container-low">
              <span class="material-symbols-outlined text-xl">explore</span>
            </div>
            <h3 class="text-xs font-bold">3. Intervention Terrain</h3>
          </div>

          <div class="flex flex-col items-center z-10 w-36 relative text-center">
            <div class="w-13 h-13 rounded-full bg-secondary text-white flex items-center justify-center font-bold mb-3 shadow-md ring-4 ring-surface-container-low">
              <span class="material-symbols-outlined text-xl">folder</span>
            </div>
            <h3 class="text-xs font-bold">4. Constitution Dossier</h3>
          </div>

          <div class="flex flex-col items-center z-10 w-36 relative text-center">
            <div class="w-13 h-13 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-bold mb-3 shadow-md ring-4 ring-surface-container-low">
              <span class="material-symbols-outlined text-xl text-secondary">account_balance</span>
            </div>
            <h3 class="text-xs font-bold">5. Suivi Administratif</h3>
          </div>

          <div class="flex flex-col items-center z-10 w-36 relative text-center">
            <div class="w-13 h-13 rounded-full bg-[#f97316] text-white flex items-center justify-center font-bold mb-3 shadow-md ring-4 ring-surface-container-low">
              <span class="material-symbols-outlined text-xl">task</span>
            </div>
            <h3 class="text-xs font-bold">6. Remise Documents</h3>
          </div>
        </div>

        <!-- Mobile & Tablet Version -->
        <div class="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div class="flex items-center gap-3 bg-surface-container-lowest p-3 rounded-lg border border-outline-variant/30">
            <div class="w-10 h-10 shrink-0 rounded-full bg-primary text-white flex items-center justify-center">
              <span class="material-symbols-outlined text-[18px]">call</span>
            </div>
            <span class="text-xs font-bold">1. Contact & Prise de besoin</span>
          </div>

          <div class="flex items-center gap-3 bg-surface-container-lowest p-3 rounded-lg border border-outline-variant/30">
            <div class="w-10 h-10 shrink-0 rounded-full bg-primary text-white flex items-center justify-center">
              <span class="material-symbols-outlined text-[18px]">search</span>
            </div>
            <span class="text-xs font-bold">2. Diagnostic gratuit</span>
          </div>

          <div class="flex items-center gap-3 bg-surface-container-lowest p-3 rounded-lg border border-outline-variant/30">
            <div class="w-10 h-10 shrink-0 rounded-full bg-secondary text-white flex items-center justify-center">
              <span class="material-symbols-outlined text-[18px]">explore</span>
            </div>
            <span class="text-xs font-bold">3. Intervention Terrain</span>
          </div>

          <div class="flex items-center gap-3 bg-surface-container-lowest p-3 rounded-lg border border-outline-variant/30">
            <div class="w-10 h-10 shrink-0 rounded-full bg-secondary text-white flex items-center justify-center">
              <span class="material-symbols-outlined text-[18px]">folder</span>
            </div>
            <span class="text-xs font-bold">4. Constitution Dossier</span>
          </div>

          <div class="flex items-center gap-3 bg-surface-container-lowest p-3 rounded-lg border border-outline-variant/30">
            <div class="w-10 h-10 shrink-0 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center">
              <span class="material-symbols-outlined text-[18px] text-secondary">account_balance</span>
            </div>
            <span class="text-xs font-bold">5. Suivi Administratif</span>
          </div>

          <div class="flex items-center gap-3 bg-surface-container-lowest p-3 rounded-lg border border-outline-variant/30">
            <div class="w-10 h-10 shrink-0 rounded-full bg-[#f97316] text-white flex items-center justify-center">
              <span class="material-symbols-outlined text-[18px]">task</span>
            </div>
            <span class="text-xs font-bold">6. Remise Documents</span>
          </div>
        </div>

      </div>
    </section>

    <!-- Section 5: 3 Value Pillars (Dark Background) -->
    <section class="w-full bg-primary text-on-primary py-14 md:py-18">
      <div class="max-w-container-max mx-auto px-4 md:px-margin-desktop">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          
          <div class="flex flex-col items-center gap-3">
            <span class="material-symbols-outlined text-4xl text-secondary-fixed">workspace_premium</span>
            <h3 class="text-lg md:text-xl font-bold">Géomètres Agréés</h3>
            <p class="text-xs md:text-sm text-primary-fixed-dim max-w-xs leading-relaxed opacity-85">
              Professionnels assermentés garantissant la validité juridique de toutes nos interventions auprès du Cadastre.
            </p>
          </div>

          <div class="flex flex-col items-center gap-3">
            <span class="material-symbols-outlined text-4xl text-secondary-fixed">my_location</span>
            <h3 class="text-lg md:text-xl font-bold">Matériel Haute Précision</h3>
            <p class="text-xs md:text-sm text-primary-fixed-dim max-w-xs leading-relaxed opacity-85">
              Utilisation de récepteurs GNSS/GPS RTK, stations totales et drones pour une précision millimétrique.
            </p>
          </div>

          <div class="flex flex-col items-center gap-3">
            <span class="material-symbols-outlined text-4xl text-secondary-fixed">public</span>
            <h3 class="text-lg md:text-xl font-bold">Intervention Nationale</h3>
            <p class="text-xs md:text-sm text-primary-fixed-dim max-w-xs leading-relaxed opacity-85">
              Nos équipes déploient leur expertise sur l'ensemble du territoire camerounais (Douala, Yaoundé, Kribi, Bafoussam...).
            </p>
          </div>

        </div>
      </div>
    </section>

    <!-- Section 6: FAQ Accordions -->
    <section class="w-full bg-surface py-14 md:py-20">
      <div class="max-w-[800px] mx-auto px-4 md:px-margin-desktop">
        <h2 class="text-2xl sm:text-3xl lg:text-[32px] font-bold text-center mb-10 text-on-surface">Questions Fréquentes</h2>
        
        <div class="space-y-4">
          
          <details class="bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-5 group cursor-pointer shadow-sm">
            <summary class="text-base md:text-lg font-bold flex justify-between items-center list-none text-on-surface">
              <span>Combien de temps faut-il pour obtenir un Titre Foncier ?</span>
              <span class="material-symbols-outlined text-secondary group-open:rotate-180 transition-transform">expand_more</span>
            </summary>
            <p class="text-xs md:text-sm text-on-surface-variant mt-4 leading-relaxed pt-3 border-t border-outline-variant/20">
              La législation prévoit des délais de 6 à 12 mois. Dans la pratique, cela dépend de la complexité du dossier, des éventuelles oppositions et de la disponibilité des autorités locales. Nous assurons un suivi rigoureux pour minimiser ces délais au maximum.
            </p>
          </details>

          <details class="bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-5 group cursor-pointer shadow-sm">
            <summary class="text-base md:text-lg font-bold flex justify-between items-center list-none text-on-surface">
              <span>Quels sont les frais liés à la création d'un titre foncier ?</span>
              <span class="material-symbols-outlined text-secondary group-open:rotate-180 transition-transform">expand_more</span>
            </summary>
            <p class="text-xs md:text-sm text-on-surface-variant mt-4 leading-relaxed pt-3 border-t border-outline-variant/20">
              Les frais varient selon la superficie du terrain, sa localisation et la nature de la procédure (immatriculation directe, morcellement...). Ils incluent nos honoraires techniques, les frais de descente de la commission, et les redevances domaniales. Un devis transparent vous est fourni après diagnostic.
            </p>
          </details>

          <details class="bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-5 group cursor-pointer shadow-sm">
            <summary class="text-base md:text-lg font-bold flex justify-between items-center list-none text-on-surface">
              <span>Comment vérifier qu'un terrain n'est pas litigieux avant l'achat ?</span>
              <span class="material-symbols-outlined text-secondary group-open:rotate-180 transition-transform">expand_more</span>
            </summary>
            <p class="text-xs md:text-sm text-on-surface-variant mt-4 leading-relaxed pt-3 border-t border-outline-variant/20">
              Il faut exiger le Certificat de Propriété récent (moins de 3 mois) délivré par la conservation foncière, et faire réaliser par nos géomètres un "levé de vérification" pour s'assurer que les limites physiques correspondent exactement aux coordonnées du Titre Foncier.
            </p>
          </details>

        </div>
      </div>
    </section>

    <!-- Section 7: Final Conversion Section & Callback Form -->
    <section class="w-full bg-primary-container py-14 md:py-20 relative overflow-hidden" id="contact">
      <div class="absolute inset-0 bg-cover bg-center opacity-15 mix-blend-overlay" style="background-image: url('/images/hero_excavator.jpg')"></div>
      
      <div class="max-w-container-max mx-auto px-4 md:px-margin-desktop relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        
        <!-- Left text -->
        <div class="lg:col-span-6">
          <h2 class="text-2xl sm:text-4xl lg:text-[44px] lg:leading-[52px] text-on-primary font-bold mb-4">
            Prêt à sécuriser votre patrimoine ?
          </h2>
          <p class="font-body-lg text-primary-fixed-dim opacity-90 mb-8 text-sm md:text-base leading-relaxed max-w-lg">
            Discutons de votre projet foncier. Nos experts géomètres sont à votre disposition pour une consultation initiale sans engagement.
          </p>
          
          <div class="flex flex-col sm:flex-row gap-3">
            <a 
              class="bg-[#25D366] hover:bg-[#1ebe57] text-white px-6 py-4 rounded font-label-caps text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-lg w-fit" 
              href="https://wa.me/237698827952?text=Bonjour%20Global%20Service%20Corp%2C%20je%20souhaite%20une%20consultation%20pour%20mon%20terrain." 
              target="_blank"
            >
              <span class="material-symbols-outlined text-[20px]">chat</span>
              <span>MESSAGE WHATSAPP (+237 698 827 952)</span>
            </a>
          </div>
        </div>

        <!-- Right: Callback Request Form -->
        <div class="lg:col-span-6">
          <div class="bg-surface rounded-2xl p-6 md:p-8 shadow-2xl border border-outline-variant/30">
            <h3 class="text-xl font-bold text-on-surface mb-2">Demander un rappel</h3>
            <p class="text-xs text-on-surface-variant mb-6">Un ingénieur géomètre vous rappelle sous 2 heures ouvrées.</p>
            
            <form @submit.prevent="submitCallback" class="flex flex-col gap-4">
              <div>
                <label class="font-label-caps text-[11px] text-on-surface-variant block mb-1">Votre Nom Complet</label>
                <input 
                  v-model="callbackForm.name"
                  class="w-full bg-surface-container-lowest border border-outline-variant/50 rounded-lg px-4 py-3 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-secondary" 
                  placeholder="Ex: Paul Mbia" 
                  type="text"
                  required
                />
              </div>

              <div>
                <label class="font-label-caps text-[11px] text-on-surface-variant block mb-1">Numéro de Téléphone (Orange ou MTN)</label>
                <input 
                  v-model="callbackForm.phone"
                  class="w-full bg-surface-container-lowest border border-outline-variant/50 rounded-lg px-4 py-3 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-secondary font-mono-data" 
                  placeholder="+237 6XX XX XX XX" 
                  type="tel"
                  required
                />
              </div>

              <div>
                <label class="font-label-caps text-[11px] text-on-surface-variant block mb-1">Votre Besoin Principal</label>
                <select 
                  v-model="callbackForm.need"
                  class="w-full bg-surface-container-lowest border border-outline-variant/50 rounded-lg px-4 py-3 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-secondary"
                >
                  <option value="">Sélectionnez votre besoin</option>
                  <option value="Vérification avant achat">Vérification avant achat</option>
                  <option value="Procédure Titre Foncier">Procédure Titre Foncier</option>
                  <option value="Litige / Bornage">Litige / Bornage</option>
                  <option value="Lotissement / Morcellement">Lotissement / Morcellement</option>
                  <option value="Autre demande technique">Autre demande technique</option>
                </select>
              </div>

              <button 
                type="submit" 
                :disabled="isSubmitting"
                class="w-full bg-secondary text-white py-3.5 rounded-lg font-label-caps text-xs font-bold hover:bg-secondary/90 transition-colors mt-2 flex items-center justify-center gap-2 cursor-pointer shadow-md disabled:opacity-50"
              >
                <span v-if="isSubmitting" class="material-symbols-outlined text-sm animate-spin">sync</span>
                <span>{{ isSubmitting ? 'ENVOI EN COURS...' : 'ÊTRE RAPPELÉ GRATUITEMENT' }}</span>
              </button>

              <div v-if="submitStatus === 'success'" class="p-3 bg-green-50 border border-green-200 text-green-800 rounded-lg text-xs flex items-center gap-2">
                <span class="material-symbols-outlined text-green-600 text-sm">check_circle</span>
                <span>Merci ! Votre demande a été enregistrée, un géomètre va vous contacter.</span>
              </div>

              <div v-if="submitStatus === 'fallback'" class="p-3 bg-orange-50 border border-orange-200 text-orange-800 rounded-lg text-xs">
                <span>Demande reçue. Vous pouvez aussi nous joindre directement au <a href="tel:+237698827952" class="font-bold underline">+237 698 827 952</a>.</span>
              </div>
            </form>
          </div>
        </div>

      </div>
    </section>

  </div>
</template>

<style scoped>
/* Page Topographie Complète selon Maquette */
</style>
