<script setup>
import { ref, computed } from 'vue'

useHead({
  title: 'Nos Réalisations sur le Terrain au Cameroun : Projets Topographie, Drone & Génie Civil'
})

useSeoMeta({
  title: 'Nos Réalisations sur le Terrain au Cameroun | Geomatic Surveys',
  description: 'Découvrez nos réalisations en topographie, géomatique par drone et génie civil au Cameroun : Viaduc de Douala, Port de Kribi, lotissements à Yaoundé, cubatures et SIG.',
  ogTitle: 'Chantiers et Projets Réalisés au Cameroun | Geomatic Surveys',
  ogDescription: 'Plus de 350 missions d\'ingénierie et de sécurisation foncière menées avec succès à Douala, Yaoundé, Kribi et en zone CEMAC.',
  ogImage: 'https://geomaticsurveys.com/images/drone_survey_cameroun.jpg'
})

// Filtres actifs
const activeCategory = ref('Tous')
const activeRegion = ref('Toutes')
const searchQuery = ref('')

const categories = [
  'Tous',
  'Topographie & Foncier',
  'Géomatique & Drones',
  'Génie Civil & VRD',
  'Aménagement & Lotissements'
]

const regions = [
  'Toutes',
  'Douala (Littoral)',
  'Yaoundé (Centre)',
  'Kribi (Sud)',
  'Région Centre (Obala)'
]

// Hero Showcase Interactif (Projets Phares)
const featuredIndex = ref(0)
const featuredProjects = [
  {
    tag: 'AMÉNAGEMENT & LOTISSEMENT',
    title: 'Tracé & Viabilisation d\'un Grand Lotissement sur Axe Lourd',
    city: 'Douala (Axe Lourd PK24)',
    coords: '3°58\'44"N, 9°47\'12"E',
    metric: '65 Hectares',
    metricLabel: '180 Lots Viabilisés',
    image: '/images/lotissement_axe_lourd.jpg',
    highlight: 'Ouverture de 5 km de voies, nivellement mécanique et découpage parcellaire au millimètre.'
  },
  {
    tag: 'GÉNIE CIVIL & INFRASTRUCTURES',
    title: 'Implantation & Contrôle Géométrique des Voies d\'Accès',
    city: 'Douala (Littoral)',
    coords: '4°03\'12"N, 9°42\'55"E',
    metric: 'Tolérance < 2mm',
    metricLabel: 'Précision d\'Implantation',
    image: '/images/hero_excavator.jpg',
    highlight: 'Contrôle millimétrique des alignements routiers en milieu urbain dense.'
  },
  {
    tag: 'GÉOMATIQUE & DRONES',
    title: 'Survol Photogrammétrique & MNT 3D de la Zone Portuaire',
    city: 'Kribi (Sud)',
    coords: '2°54\'18"N, 9°53\'42"E',
    metric: '1.5 cm/px',
    metricLabel: 'Résolution GSD 4K',
    image: '/images/drone_survey_cameroun.jpg',
    highlight: 'Modélisation 3D de 120 hectares et calcul des cubatures de remblais.'
  },
  {
    tag: 'TOPOGRAPHIE & SÉCURISATION FONCIÈRE',
    title: 'Bornage Contradictoire & Plan de Lotissement Sécurisé',
    city: 'Yaoundé (Nkolbisson)',
    coords: '3°52\'01"N, 11°27\'19"E',
    metric: '45 Hectares',
    metricLabel: '120 Lots Délimités',
    image: '/images/surveyor_cameroun.jpg',
    highlight: 'Pose de 480 bornes homologuées et dossiers cadastraux délivrés.'
  }
]

const currentFeatured = computed(() => featuredProjects[featuredIndex.value])

// Modal projet
const selectedProject = ref(null)

const openProjectModal = (proj) => {
  selectedProject.value = proj
}

const closeProjectModal = () => {
  selectedProject.value = null
}

// Base de données complète des projets réels
const allProjects = ref([
  {
    id: 1,
    title: 'Implantation & Contrôle Géométrique des Voies d\'Accès',
    category: 'Génie Civil & VRD',
    categoryIcon: 'architecture',
    location: 'Douala, Axe Lourd & Voiries Urbaines',
    region: 'Douala (Littoral)',
    year: '2023 - 2024',
    image: '/images/hero_excavator.jpg',
    metric: 'Tolérance < 2mm',
    desc: 'Levé topographique de haute précision, implantation d\'axes routiers et contrôle continu des déformations structurelles lors de la construction des voies de raccordement.',
    client: 'Entreprise BTP & Partenaires Institutionnels',
    challenge: 'Garantir l\'alignement au millimètre des appuis en milieu urbain dense avec un trafic routier ininterrompu.',
    equipments: 'Station Totale Robotisée Trimble, GNSS RTK Bi-fréquence, Logiciels Civil 3D & Mensura',
    deliverables: [
      'Plans de récolement as-built homologués (DWG & PDF)',
      'Profils en long et en travers géoréférencés',
      'Rapports de contrôle d\'aplomb et de nivellement de précision'
    ]
  },
  {
    id: 2,
    title: 'Survol Photogrammétrique & MNT 3D de la Zone Portuaire',
    category: 'Géomatique & Drones',
    categoryIcon: 'flight_takeoff',
    location: 'Kribi, Zone Portuaire & Axe Lolabé',
    region: 'Kribi (Sud)',
    year: '2024',
    image: '/images/drone_survey_cameroun.jpg',
    metric: 'Résolution GSD 1.5 cm/px',
    desc: 'Modélisation 3D haute définition par drone, cartographie centimétrique et calcul des cubatures de remblais pour l\'extension de plateformes logistiques.',
    client: 'Opérateur Portuaire & Sociétés Logistiques',
    challenge: 'Couvrir 120 hectares en bordure littorale avec des contraintes de vent fort et respecter les couloirs de vol autorisés par la CCAA.',
    equipments: 'Drone DJI Enterprise RTK, Cibles au sol GCP géo-marquées, Pix4D Mapper & Global Mapper',
    deliverables: [
      'Orthophotoplan 4K géoréférencé en coordonnées nationales',
      'Modèle Numérique de Terrain (MNT) et de Surface (MNS)',
      'Calcul volumétrique certifié des déblais/remblais'
    ]
  },
  {
    id: 3,
    title: 'Bornage Contradictoire & Plan de Lotissement Sécurisé (45 Ha)',
    category: 'Topographie & Foncier',
    categoryIcon: 'satellite_alt',
    location: 'Yaoundé, Nkolbisson & Périphérie',
    region: 'Yaoundé (Centre)',
    year: '2023 - 2024',
    image: '/images/surveyor_cameroun.jpg',
    metric: '45 Hectares (120 Lots)',
    desc: 'Délimitation parcellaire, pose de 480 bornes physiques certifiées, confection du dossier technique cadastral et assistance pour l\'obtention des titres fonciers.',
    client: 'Collectivité Coutumière & Promoteur Privé',
    challenge: 'Résoudre les contestations de limites riveraines par une commission de bornage contradictoire en présence des autorités locales.',
    equipments: 'Récepteurs GNSS GNSS-RTK, Jalons, Niveaux optiques automatiques, AutoCAD Map 3D',
    deliverables: [
      'Procès-verbal de bornage contradictoire signé',
      'Plan de lotissement homologué par le Cadastre / MINDCAF',
      'Fiches de parcelles individuelles prêtes pour morcellement'
    ]
  },
  {
    id: 4,
    title: 'Audit Topographique & Cubatures de Carrière d\'Extraction',
    category: 'Géomatique & Drones',
    categoryIcon: 'landscape',
    location: 'Région du Sud (Kribi - Campo)',
    region: 'Kribi (Sud)',
    year: '2024',
    image: '/images/terrain_borne_cadastre.jpg',
    metric: '320 000 m³ calculés',
    desc: 'Scan 3D du front de taille, suivi topographique de l\'avancement d\'extraction et calcul mensuel des volumes de roche extraits.',
    client: 'Exploitant de Carrière BTP',
    challenge: 'Sécuriser l\'accès aux zones escarpées et dangereuses grâce à la captation drone sans interrompre l\'exploitation.',
    equipments: 'Drones LiDAR & Photogrammétrie, Stations Totales, Logiciels de cubature volumétrique',
    deliverables: [
      'Rapport certifié de cubatures déblais/remblais',
      'Courbes de niveau et profils de talus',
      'Cartographie des zones à risque d\'éboulement'
    ]
  },
  {
    id: 5,
    title: 'Étude d\'Exécution VRD & Assainissement Résidentiel',
    category: 'Génie Civil & VRD',
    categoryIcon: 'architecture',
    location: 'Douala, Secteur Yassa - Logbaba',
    region: 'Douala (Littoral)',
    year: '2023',
    image: '/images/engineer_blueprints_cameroun.jpg',
    metric: '3.2 km de voiries',
    desc: 'Dimensionnement du réseau d\'évacuation pluviale (dalots et caniveaux béton), tracé des voies de circulation et plans de coffrage/ferraillage.',
    client: 'Société Immobilière & Particuliers',
    challenge: 'Gérer les fortes précipitations tropicales de Douala pour éliminer tout risque d\'inondation sur le lotissement.',
    equipments: 'Logiciels de calcul hydraulique, Robot Structural Analysis, AutoCAD Civil 3D',
    deliverables: [
      'Plans d\'exécution de voiries et profils hydrauliques',
      'Bordereau des Prix Unitaires (BPU) et Devis Quantitatif Estimatif (DQE)',
      'Cahier des Clauses Techniques Particulières (CCTP)'
    ]
  },
  {
    id: 6,
    title: 'Cartographie Numérique & Système SIG Agro-Forestier (50 Ha)',
    category: 'Aménagement & Lotissements',
    categoryIcon: 'agriculture',
    location: 'Obala, Région Centre',
    region: 'Région Centre (Obala)',
    year: '2024',
    image: '/images/terrain_obala_agricole.jpg',
    metric: '50 Hectares numérisés',
    desc: 'Création d\'un SIG dédié à la gestion d\'une exploitation agricole : zonage des cultures, délimitation des parcelles d\'irrigation et intégration cadastre.',
    client: 'Investisseur Agro-Industriel',
    challenge: 'Géoréférencer l\'ensemble du domaine et les cours d\'eau pour optimiser le plan d\'irrigation et les accès pistes.',
    equipments: 'QGIS, ArcGIS Pro, Récepteurs GNSS différentiels, Imagerie satellitaire haute résolution',
    deliverables: [
      'Base de données géospatiale SIG interactive (Shapefiles, GeoJSON)',
      'Cartes thématiques de fertilité et pentes',
      'Dossier technique de délimitation foncière'
    ]
  },
  {
    id: 7,
    title: 'Aménagement Global & Viabilisation de Lotissement sur Axe Lourd',
    category: 'Aménagement & Lotissements',
    categoryIcon: 'alt_route',
    location: 'Douala, Axe Lourd PK24 / Yassa',
    region: 'Douala (Littoral)',
    year: '2024',
    image: '/images/lotissement_axe_lourd.jpg',
    metric: '65 Hectares • 180 Lots',
    desc: 'Transformation d\'une vaste emprise brute en un éco-lotissement moderne et hautement attractif en bordure immédiate de l\'axe routier national : ouverture mécanique de boulevards de 15m, voiries secondaires maillées, décapage et découpage géométrique de parcelles individuelles prêtes à bâtir.',
    client: 'Consortium Immobilier Privé & Collectivité Coutumière',
    challenge: 'Créer un raccordement routier direct et sécurisé à l\'axe lourd national tout en nivelant 65 hectares avec un équilibre parfait des cubatures et un écoulement gravitaire anti-inondation.',
    equipments: 'Survol LiDAR par drone, GNSS RTK Bi-fréquence, Nivellement numérique laser, AutoCAD Civil 3D & Mensura',
    deliverables: [
      'Plan de masse général d\'urbanisme approuvé par le Cadastre / MINDCAF',
      'Plans d\'exécution de voiries (profils en long, profils en travers)',
      'Dossiers techniques cadastraux de morcellement individuel avec NUI',
      'Rapport d\'assainissement pluvial et dimensionnement des dalots béton'
    ]
  },
  {
    id: 8,
    title: 'Découpage Parcellaire de Haute Précision & Plan d\'Urbanisme (Vue Drone)',
    category: 'Aménagement & Lotissements',
    categoryIcon: 'grid_view',
    location: 'Yaoundé, Périphérie Sud & Ouest',
    region: 'Yaoundé (Centre)',
    year: '2023 - 2024',
    image: '/images/lotissement_drone_orthogonal.jpg',
    metric: 'Orthophoto 4K • 100% Borné',
    desc: 'Conception géométrique et matérialisation au sol d\'un maillage parcellaire régulier d\'une clarté exemplaire : chaque lot possède une façade réglementaire calibrée, un accès carrossable direct et des bornes géodésiques inaltérables gravées au sol.',
    client: 'Promoteur Foncier Agréé & Association de Propriétaires',
    challenge: 'Maximiser la surface commercialisable utile (+18% de rendement foncier) sans sacrifier la largeur des servitudes de voiries ni l\'aération du futur quartier.',
    equipments: 'Drone Photogrammétrique 4K professionnel, Cibles au sol calées sur le réseau géodésique national, Bornes béton armé gravées',
    deliverables: [
      'Orthophotoplan 4K haute résolution géoréférencé UTM WGS84',
      'Plan parcellaire d\'ensemble conforme aux règles d\'urbanisme',
      'Fiches de bornage parcellaires individuelles avec coordonnées précises',
      'Procès-verbal de délimitation et bornage contradictoire approuvé'
    ]
  },
  {
    id: 9,
    title: 'Étude d\'Aménagement Urbain Littoral & Plan Directeur Fluvio-Maritime',
    category: 'Aménagement & Lotissements',
    categoryIcon: 'domain',
    location: 'Kribi, Façade Maritime & Bassin Versant',
    region: 'Kribi (Sud)',
    year: '2024',
    image: '/images/amenagement_urbain_littoral.jpg',
    metric: '250 Hectares Cartographiés',
    desc: 'Cartographie territoriale stratégique par drone pour la structuration d\'une nouvelle zone d\'extension urbaine et résidentielle : identification des fronts d\'urbanisation, modélisation hydraulique des crues du fleuve et protection de la bande des 100m du Domaine Public Maritime.',
    client: 'Collectivité Territoriale & Investisseurs Hôteliers',
    challenge: 'Sécuriser durablement les investissements fonciers contre tout aléa de remontée des eaux ou d\'érosion côtière grâce à une altimétrie centimétrique.',
    equipments: 'Drones longue portée à voilure fixe, Sondeur bathymétrique de rive, Récepteurs GNSS différentiels, SIG ArcGIS Pro',
    deliverables: [
      'Plan d\'Occupation des Sols (POS) et zonage réglementaire',
      'Modèle Numérique de Terrain (MNT 3D) et atlas des zones inondables',
      'Dossier de délimitation officielle des servitudes du Domaine Public Maritime'
    ]
  },
  {
    id: 10,
    title: 'Ouverture Mécanique de Voies & Terrassement Lourd par Bulldozer',
    category: 'Aménagement & Lotissements',
    categoryIcon: 'construction',
    location: 'Région du Littoral & Périphérie de Douala',
    region: 'Douala (Littoral)',
    year: '2024',
    image: '/images/terrassement_bulldozer_chantier.jpg',
    metric: '4.8 km de voies ouvertes',
    desc: 'Exécution d\'opérations lourdes de viabilisation et d\'ouverture d\'accès : décapage végétal, dessouchage mécanique, reprofilage des voies de circulation et décaissement de plateformes résidentielles sous contrôle topographique continu en régie.',
    client: 'Aménageur Foncier & Société de Travaux Publics',
    challenge: 'Ouvrir les emprises sur sols meubles et latéritiques en respectant rigoureusement le piquetage d\'axe sans déplacer les bornes limites périphériques.',
    equipments: 'Bulldozers Caterpillar D6/D7, Stations totales robotisées de guidage, Niveaux optiques de haute précision, Jalons RTK',
    deliverables: [
      'Plans de récolement de plateformes et voiries après terrassement',
      'Procès-verbal de réception de fond de forme et de nivellement',
      'Rapport certifié des cubatures réelles déblayées et remblayées'
    ]
  },
  {
    id: 11,
    title: 'Création de Ceinture Viaire & Délimitation d\'Îlots Résidentiels',
    category: 'Aménagement & Lotissements',
    categoryIcon: 'share_location',
    location: 'Obala - Axe Périphérique Nord',
    region: 'Région Centre (Obala)',
    year: '2023 - 2024',
    image: '/images/ouverture_voies_lotissement.jpg',
    metric: '32 Hectares • Boucle 12m',
    desc: 'Désenclavement stratégique et valorisation marchande d\'un domaine foncier en pleine expansion : traçage et terrassement d\'une voie périphérique circulaire garantissant une distribution optimale des îlots résidentiels et une desserte aisée pour les futurs acquéreurs.',
    client: 'GIE Foncier & Propriétaires Associés',
    challenge: 'Maintenir des pentes longitudinales douces et régulières sur un relief vallonné avec une répartition optimale des déblais pour limiter les coûts de voirie.',
    equipments: 'GNSS RTK bi-fréquence, Conception géométrique routière 3D, Compacteurs et engins de nivellement',
    deliverables: [
      'Plan de piquetage d\'axe et d\'emprise viaire 12 mètres',
      'Dossier de viabilisation primaire pour autorisations communales',
      'Procès-verbal de réception d\'alignement et d\'incorporation au réseau de voirie'
    ]
  },
  {
    id: 12,
    title: 'Modélisation 3D & Photogrammétrie Urbaine par Drone (Akwa - Bonanjo)',
    category: 'Géomatique & Drones',
    categoryIcon: 'flight_takeoff',
    location: 'Douala, Centre Urbain & Quartiers d\'Affaires',
    region: 'Douala (Littoral)',
    year: '2024',
    image: '/images/drone_photogrammetrie_urbaine_douala.jpg',
    metric: 'Résolution GSD 1.2 cm/px',
    desc: 'Numérisation haute fidélité du tissu urbain de la capitale économique : survol photogrammétrique par drone multi-rotors RTK pour la constitution d\'un jumeau numérique 3D complet, l\'inventaire du bâti et le contrôle des hauteurs d\'immeubles.',
    client: 'Communauté Urbaine de Douala & Cabinets d\'Architecture',
    challenge: 'Opérer en milieu urbain dense sous couloir aérien réglementé par la CCAA, avec fortes interférences électromagnétiques et gestion des ombres portées des tours.',
    equipments: 'Drone DJI Matrice 350 RTK avec capteur plein format 45MP, Station GNSS D-RTK 2, Logiciels DJI Terra & Bentley ContextCapture',
    deliverables: [
      'Orthophotoplan 4K centimétrique géoréférencé UTM Fuseau 32N',
      'Nuage de points 3D haute densité (format LAS / E57)',
      'Modèle Numérique de Surface (MNS) et Modèle 3D maillé texturé (OBJ/FBX)',
      'Protocole d\'autorisations de survol CCAA en zone peuplée'
    ]
  },
  {
    id: 13,
    title: 'Audit Foncier Aérien & Cadastre Numérique par Drone Multi-Échelle',
    category: 'Géomatique & Drones',
    categoryIcon: 'travel_explore',
    location: 'Douala, Zone Mixte Commerciale & Résidentielle',
    region: 'Douala (Littoral)',
    year: '2023 - 2024',
    image: '/images/survol_drone_cadastre_urbain.jpg',
    metric: '85 Hectares Numérisés',
    desc: 'Le cadastre nouvelle génération vu du ciel : détection instantanée des limites réelles d\'occupation, identification des bâtis non répertoriés, audit des empiètements sur les emprises de voiries et intégration directe au SIG communal.',
    client: 'Aménageurs Urbains & Collectivités Publiques',
    challenge: 'Cartographier avec une précision centimétrique un quartier hétérogène (entrepôts industriels, immeubles et concessions) sans perturber l\'activité quotidienne riveraine.',
    equipments: 'Captation drone double grille oblique, Géocodage direct RTK, Vectorisation assistée sous QGIS & ArcGIS Pro',
    deliverables: [
      'Base de données géospatiale vectorisée (bâtiments, voiries, clôtures)',
      'Rapport d\'audit foncier : limites réelles versus titres fonciers officiels',
      'Cartographie thématique des servitudes de voiries et zones non constructibles',
      'Fiches parcellaires d\'identification des occupants pour régularisation'
    ]
  }
])

// Projets filtrés
const filteredProjects = computed(() => {
  return allProjects.value.filter(proj => {
    const matchCat = activeCategory.value === 'Tous' || proj.category === activeCategory.value
    const matchReg = activeRegion.value === 'Toutes' || proj.region === activeRegion.value
    
    let matchSearch = true
    if (searchQuery.value.trim() !== '') {
      const q = searchQuery.value.toLowerCase()
      matchSearch = proj.title.toLowerCase().includes(q) || 
                    proj.location.toLowerCase().includes(q) ||
                    proj.client.toLowerCase().includes(q)
    }

    return matchCat && matchReg && matchSearch
  })
})
</script>

<template>
  <div class="flex flex-col w-full bg-background font-body-md text-on-background antialiased pb-20">
    
    <!-- Hero Original "Observatoire Géospatial & Vitrine Interactive des Chantiers" -->
    <section class="relative w-full bg-[#000613] text-white pt-10 pb-12 md:pt-14 md:pb-16 border-b border-white/10 overflow-hidden">
      
      <!-- Background Technical Mesh & Glow Elements -->
      <div class="absolute inset-0 bg-[radial-gradient(#006a65_1px,transparent_1px)] [background-size:24px_24px] opacity-20 pointer-events-none"></div>
      <div class="absolute -top-24 -left-24 w-96 h-96 bg-secondary/20 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute -bottom-24 -right-24 w-96 h-96 bg-[#F59E0B]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div class="max-w-container-max mx-auto px-4 md:px-margin-desktop w-full relative z-10">
        
        <!-- En-tête Top Bar : Ticker Coordonnées & Badge -->
        <div class="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-white/10 text-xs text-on-surface-variant font-mono-data">
          <div class="flex items-center gap-2 text-secondary-fixed">
            <span class="w-2 h-2 rounded-full bg-[#25D366] animate-pulse"></span>
            <span class="font-bold">OBSERVATOIRE DES CHANTIERS • CAMEROUN</span>
          </div>

          <div class="hidden sm:flex items-center gap-4 text-white/60">
            <span>RÉF : GEO-OPS-2024</span>
            <span>•</span>
            <span>PRÉCISION GNSS : ± 2 MM</span>
            <span>•</span>
            <span class="text-white font-bold">100% HOMOLOGUÉ MINDCAF</span>
          </div>
        </div>

        <!-- Titre & Pitch Central -->
        <div class="pt-8 pb-8 max-w-3xl">
          <h1 class="text-3xl sm:text-4xl lg:text-[46px] lg:leading-[54px] font-bold tracking-tight text-white mb-4">
            L'empreinte de notre précision <br class="hidden sm:inline"/>
            <span class="text-secondary-fixed">sur les grands projets du Cameroun</span>
          </h1>
          <p class="text-sm md:text-base text-white/80 leading-relaxed max-w-2xl">
            Explorez notre observatoire interactif de réalisations : plus de 350 missions d'ingénierie, de bornages certifiés et de relevés 3D menées avec rigueur à Douala, Yaoundé, Kribi et en zone CEMAC.
          </p>
        </div>

        <!-- Vitrine Interactive 4-Piliers Spotlight (Originalité UX & Dynamisme) -->
        <div class="bg-surface-container-lowest/10 backdrop-blur-xl border border-white/15 rounded-2xl p-4 sm:p-6 shadow-2xl">
          
          <!-- Tab Selectors -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 mb-5 border-b border-white/10 pb-4">
            <button 
              v-for="(feat, idx) in featuredProjects" 
              :key="idx"
              @click="featuredIndex = idx"
              :class="featuredIndex === idx ? 'bg-secondary text-white shadow-lg border-secondary' : 'bg-white/5 hover:bg-white/10 text-white/70 border-white/10'"
              class="p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between group"
            >
              <div class="flex flex-col">
                <span class="text-[10px] font-label-caps uppercase font-bold tracking-wider" :class="featuredIndex === idx ? 'text-white' : 'text-secondary-fixed'">
                  {{ feat.city }}
                </span>
                <span class="text-xs font-bold text-white truncate group-hover:text-white">{{ feat.title }}</span>
              </div>
              <span class="material-symbols-outlined text-sm shrink-0 ml-2" :class="featuredIndex === idx ? 'text-white' : 'text-white/40'">
                {{ featuredIndex === idx ? 'radio_button_checked' : 'arrow_forward' }}
              </span>
            </button>
          </div>

          <!-- Featured Panel Content Viewport -->
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            
            <!-- Image & Overlay Info (7 cols) -->
            <div class="lg:col-span-7 h-[240px] sm:h-[300px] rounded-xl overflow-hidden relative border border-white/15 group shadow-inner">
              <img 
                :src="currentFeatured.image" 
                :alt="currentFeatured.title" 
                class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              
              <div class="absolute top-3 left-3 bg-[#000613]/85 backdrop-blur-md px-3 py-1 rounded-md text-[10px] font-mono-data text-secondary-fixed font-bold border border-white/10">
                GPS : {{ currentFeatured.coords }}
              </div>

              <div class="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs">
                <span class="bg-secondary/90 text-white px-2.5 py-1 rounded font-bold font-label-caps text-[10px]">
                  {{ currentFeatured.tag }}
                </span>
                <span class="text-white/90 font-mono-data font-bold bg-black/60 px-2 py-0.5 rounded text-[11px]">
                  {{ currentFeatured.city }}
                </span>
              </div>
            </div>

            <!-- Highlights & Stats (5 cols) -->
            <div class="lg:col-span-5 flex flex-col justify-between gap-4">
              <div>
                <span class="text-[11px] font-label-caps text-secondary-fixed font-bold uppercase tracking-wider block mb-1">
                  Projet Phare Sélectionné
                </span>
                <h3 class="text-lg sm:text-xl font-bold text-white mb-2 leading-snug">
                  {{ currentFeatured.title }}
                </h3>
                <p class="text-xs text-white/80 leading-relaxed mb-4">
                  {{ currentFeatured.highlight }}
                </p>

                <div class="bg-white/5 border border-white/10 p-3.5 rounded-xl flex items-center justify-between">
                  <div>
                    <div class="text-[10px] text-white/60 uppercase font-bold">{{ currentFeatured.metricLabel }}</div>
                    <div class="text-xl font-bold text-secondary-fixed font-mono-data">{{ currentFeatured.metric }}</div>
                  </div>
                  <div class="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center text-secondary-fixed">
                    <span class="material-symbols-outlined text-2xl">verified</span>
                  </div>
                </div>
              </div>

              <div class="flex items-center gap-3 pt-1">
                <a 
                  href="#catalogue"
                  class="flex-1 py-2.5 bg-secondary hover:bg-secondary/90 text-white text-center font-label-caps text-xs font-bold rounded-lg transition-colors shadow"
                >
                  EXPLORER TOUS LES PROJETS
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>

    <!-- Barre de Filtres & Recherche Interactive -->
    <section class="max-w-container-max mx-auto px-4 md:px-margin-desktop w-full pt-10 pb-4 scroll-mt-20" id="catalogue">
      
      <!-- Filtres par Pôle Métier -->
      <div class="flex flex-wrap items-center gap-2 mb-4">
        <button 
          v-for="cat in categories" 
          :key="cat"
          @click="activeCategory = cat"
          :class="activeCategory === cat ? 'bg-secondary text-on-secondary shadow-sm font-bold' : 'bg-surface-container-low hover:bg-surface-container text-on-surface border border-outline-variant/30'"
          class="px-4 py-2 rounded-full text-xs transition-all cursor-pointer"
        >
          {{ cat }}
        </button>
      </div>

      <!-- Filtre Région & Barre de Recherche -->
      <div class="bg-surface-container-low p-4 rounded-xl border border-outline-variant/30 flex flex-col sm:flex-row items-center justify-between gap-3">
        
        <div class="flex items-center gap-2 w-full sm:w-auto">
          <span class="text-xs font-bold text-on-surface-variant uppercase tracking-wider shrink-0 font-label-caps">Région :</span>
          <select 
            v-model="activeRegion"
            class="w-full sm:w-auto px-3 py-2 bg-surface-container-lowest border border-outline-variant/60 rounded-lg text-xs font-medium focus:border-secondary focus:outline-none cursor-pointer"
          >
            <option v-for="reg in regions" :key="reg" :value="reg">{{ reg }}</option>
          </select>
        </div>

        <div class="relative w-full sm:w-72">
          <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-base">search</span>
          <input 
            v-model="searchQuery" 
            type="text" 
            placeholder="Rechercher un projet, une ville..." 
            class="w-full pl-9 pr-3 py-2 bg-surface-container-lowest border border-outline-variant/60 rounded-lg text-xs focus:border-secondary focus:outline-none"
          />
        </div>

        <div class="text-xs font-bold text-secondary shrink-0">
          {{ filteredProjects.length }} réalisation(s) affichée(s)
        </div>

      </div>
    </section>

    <!-- Grille des Projets -->
    <section class="max-w-container-max mx-auto px-4 md:px-margin-desktop w-full py-6">
      
      <div v-if="filteredProjects.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        <article 
          v-for="proj in filteredProjects" 
          :key="proj.id"
          class="group bg-surface-container-lowest border border-outline-variant/30 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col hover:-translate-y-1"
        >
          <!-- Image & Badges -->
          <div class="relative h-56 overflow-hidden bg-surface-container">
            <img 
              :src="proj.image" 
              :alt="proj.title" 
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
            />
            
            <div class="absolute top-3 left-3 bg-[#121c2a]/90 backdrop-blur text-white px-3 py-1 rounded-md text-[11px] font-bold tracking-wide flex items-center gap-1.5 shadow">
              <span class="material-symbols-outlined text-sm text-secondary-fixed">{{ proj.categoryIcon }}</span>
              <span>{{ proj.category }}</span>
            </div>

            <div class="absolute bottom-3 right-3 bg-surface-container-lowest/95 backdrop-blur px-2.5 py-1 rounded-md border border-outline-variant/30 text-xs font-mono-data font-bold text-secondary shadow-sm">
              {{ proj.metric }}
            </div>
          </div>

          <!-- Content -->
          <div class="p-5 flex flex-col flex-grow justify-between gap-4">
            <div>
              <div class="flex items-center justify-between text-xs text-on-surface-variant mb-1.5">
                <span class="flex items-center gap-1">
                  <span class="material-symbols-outlined text-secondary text-sm">location_on</span>
                  <span class="truncate">{{ proj.location }}</span>
                </span>
                <span class="font-mono-data text-[11px] font-bold">{{ proj.year }}</span>
              </div>

              <h3 class="text-base sm:text-lg font-bold text-primary group-hover:text-secondary transition-colors line-clamp-2 leading-snug mb-2">
                {{ proj.title }}
              </h3>

              <p class="text-xs text-on-surface-variant line-clamp-2 leading-relaxed mb-3">
                {{ proj.desc }}
              </p>

              <!-- Deliverable Badges -->
              <div class="border-t border-outline-variant/20 pt-3 space-y-1">
                <div class="text-[10px] font-label-caps text-on-surface-variant font-bold uppercase">Livrables Clés :</div>
                <div class="text-xs text-on-surface flex items-center gap-1.5 truncate">
                  <span class="material-symbols-outlined text-green-600 text-sm shrink-0">check_circle</span>
                  <span class="truncate">{{ proj.deliverables[0] }}</span>
                </div>
              </div>
            </div>

            <!-- Action Button -->
            <button 
              @click="openProjectModal(proj)"
              class="w-full py-2.5 border border-outline-variant hover:bg-primary hover:text-on-primary hover:border-primary text-primary font-label-caps text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm mt-auto"
            >
              <span>DÉCOUVRIR L'ÉTUDE DE CAS</span>
              <span class="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>
        </article>

      </div>

      <!-- Empty State -->
      <div v-else class="bg-surface-container-low rounded-2xl p-12 text-center max-w-lg mx-auto border border-outline-variant/30 my-8">
        <span class="material-symbols-outlined text-5xl text-on-surface-variant/50 mb-3 block">search_off</span>
        <h3 class="font-bold text-lg text-primary mb-1">Aucune réalisation trouvée</h3>
        <p class="text-xs text-on-surface-variant mb-5">Modifiez vos critères de recherche ou réinitialisez les filtres.</p>
        <button 
          @click="activeCategory = 'Tous'; activeRegion = 'Toutes'; searchQuery = ''"
          class="bg-secondary text-on-secondary px-5 py-2.5 rounded-lg font-label-caps text-xs font-bold cursor-pointer"
        >
          Afficher tous les projets
        </button>
      </div>

    </section>

    <!-- Piliers d'Accréditation & Normes Techniques -->
    <section class="bg-surface-container-low py-12 md:py-16 mt-10 border-y border-outline-variant/30">
      <div class="max-w-container-max mx-auto px-4 md:px-margin-desktop w-full">
        
        <div class="text-center mb-10 max-w-2xl mx-auto">
          <span class="font-label-caps text-xs text-secondary font-bold uppercase tracking-wider block mb-1">QUALITÉ & CONFORMITÉ CAMEROUN</span>
          <h2 class="text-2xl sm:text-3xl font-bold text-primary mb-2">Homologations & Normes Professionnelles</h2>
          <p class="text-xs md:text-sm text-on-surface-variant">Toutes nos missions respectent scrupuleusement le cadre légal et technique en vigueur au Cameroun.</p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
          
          <div class="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/30 shadow-sm flex flex-col items-center text-center">
            <div class="w-12 h-12 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center mb-3">
              <span class="material-symbols-outlined text-2xl">verified</span>
            </div>
            <h4 class="font-bold text-sm text-primary mb-1">Cadastre & MINDCAF</h4>
            <p class="text-xs text-on-surface-variant leading-relaxed">
              Plans topographiques et procès-verbaux de bornage visés par des géomètres assermentés conformes aux normes cadastrales nationales.
            </p>
          </div>

          <div class="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/30 shadow-sm flex flex-col items-center text-center">
            <div class="w-12 h-12 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center mb-3">
              <span class="material-symbols-outlined text-2xl">engineering</span>
            </div>
            <h4 class="font-bold text-sm text-primary mb-1">Agrément ONIGC</h4>
            <p class="text-xs text-on-surface-variant leading-relaxed">
              Études de structures, plans de coffrage et suivi de chantier réalisés par des ingénieurs inscrits à l'Ordre National des Ingénieurs de Génie Civil.
            </p>
          </div>

          <div class="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/30 shadow-sm flex flex-col items-center text-center">
            <div class="w-12 h-12 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center mb-3">
              <span class="material-symbols-outlined text-2xl">flight</span>
            </div>
            <h4 class="font-bold text-sm text-primary mb-1">Vols Drones Agréés CCAA</h4>
            <p class="text-xs text-on-surface-variant leading-relaxed">
              Télépilotes professionnels certifiés opérant avec les autorisations de survol délivrées par l'Autorité Aéronautique du Cameroun.
            </p>
          </div>

        </div>

      </div>
    </section>

    <!-- Section CTA Devis / WhatsApp Projet -->
    <section class="bg-primary-container text-on-primary py-12 md:py-16 relative overflow-hidden">
      <div class="max-w-container-max mx-auto px-4 md:px-margin-desktop text-center relative z-10">
        <span class="text-secondary-fixed font-mono-data text-xs uppercase font-bold tracking-wider block mb-2">VOTRE PROJET SUR-MESURE</span>
        <h2 class="text-2xl sm:text-4xl font-bold mb-4 leading-tight">
          Vous avez un chantier ou un terrain à auditer ?
        </h2>
        <p class="text-primary-fixed-dim text-xs md:text-sm max-w-xl mx-auto mb-8 leading-relaxed">
          Nos ingénieurs se déplacent sur l'ensemble du territoire pour analyser vos besoins et établir une proposition technique détaillée sous 24h.
        </p>

        <div class="flex flex-wrap items-center justify-center gap-4">
          <a 
            href="https://wa.me/237698827952?text=Bonjour%20Global%20Service%20Corp%2C%20je%20souhaite%20un%20devis%20pour%20une%20mission%20technique." 
            target="_blank"
            class="px-6 py-3.5 bg-[#25D366] hover:bg-[#1ebe57] text-white font-label-caps text-xs font-bold rounded-lg transition-colors flex items-center gap-2 shadow-lg"
          >
            <span class="material-symbols-outlined text-xl">chat</span>
            <span>CONTACTER UN INGÉNIEUR SUR WHATSAPP</span>
          </a>

          <NuxtLink 
            to="/contact" 
            class="px-6 py-3.5 border border-white/40 hover:bg-white/10 text-white font-label-caps text-xs font-bold rounded-lg transition-colors flex items-center gap-2"
          >
            <span class="material-symbols-outlined text-xl">event</span>
            <span>PRENDRE RENDEZ-VOUS À L'AGENCE (BONAMOUSSADI)</span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Modale Détail Étude de Cas -->
    <Transition name="modal">
      <div v-if="selectedProject" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" @click.self="closeProjectModal">
        <div class="bg-surface rounded-2xl max-w-2xl w-full p-6 md:p-8 shadow-2xl border border-outline-variant/30 relative text-on-surface max-h-[90vh] overflow-y-auto">
          
          <button @click="closeProjectModal" class="absolute top-4 right-4 text-on-surface-variant hover:text-primary p-1" aria-label="Fermer">
            <span class="material-symbols-outlined">close</span>
          </button>

          <div class="inline-flex items-center gap-2 bg-secondary/10 text-secondary text-xs font-bold px-3 py-1 rounded-full mb-3">
            <span class="material-symbols-outlined text-sm">{{ selectedProject.categoryIcon }}</span>
            <span>{{ selectedProject.category }}</span>
          </div>

          <h3 class="text-xl sm:text-2xl font-bold text-primary mb-2">{{ selectedProject.title }}</h3>
          <p class="text-xs text-on-surface-variant flex items-center gap-1.5 mb-5">
            <span class="material-symbols-outlined text-secondary text-base">location_on</span>
            <span>{{ selectedProject.location }} • Réalisé en {{ selectedProject.year }}</span>
          </p>

          <div class="space-y-4 text-xs md:text-sm">
            
            <div class="bg-surface-container-low p-4 rounded-xl border border-outline-variant/20">
              <div class="font-label-caps text-[11px] text-on-surface-variant font-bold uppercase mb-1">Client & Bénéficiaire :</div>
              <div class="font-bold text-primary">{{ selectedProject.client }}</div>
            </div>

            <div>
              <div class="font-label-caps text-[11px] text-secondary font-bold uppercase mb-1">Défi Technique & Contexte :</div>
              <p class="text-on-surface-variant leading-relaxed">{{ selectedProject.challenge }}</p>
            </div>

            <div>
              <div class="font-label-caps text-[11px] text-secondary font-bold uppercase mb-1">Matériel & Méthodologie :</div>
              <p class="text-on-surface-variant leading-relaxed">{{ selectedProject.equipments }}</p>
            </div>

            <div class="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/30">
              <div class="font-label-caps text-[11px] text-primary font-bold uppercase mb-2">Livrables Homologués Remis au Client :</div>
              <ul class="space-y-1.5">
                <li v-for="(deliv, dIdx) in selectedProject.deliverables" :key="dIdx" class="flex items-start gap-2">
                  <span class="material-symbols-outlined text-green-600 text-sm mt-0.5">check_circle</span>
                  <span class="text-on-surface">{{ deliv }}</span>
                </li>
              </ul>
            </div>

          </div>

          <div class="mt-6 pt-4 border-t border-outline-variant/20 flex flex-col sm:flex-row gap-3">
            <a 
              :href="`https://wa.me/237698827952?text=Bonjour%20Geomatic%20Surveys%2C%20je%20souhaite%20des%20informations%20ou%20un%20devis%20similaire%20au%20projet%20%3A%20${encodeURIComponent(selectedProject.title)}`"
              target="_blank"
              class="flex-1 py-3 bg-[#25D366] text-white font-label-caps text-xs font-bold rounded-lg flex items-center justify-center gap-2 hover:bg-[#1ebe57] transition-colors shadow"
            >
              <span class="material-symbols-outlined text-base">chat</span>
              <span>DEMANDER UNE ÉTUDE SIMILAIRE</span>
            </a>
            
            <button 
              @click="closeProjectModal"
              class="py-3 px-5 border border-outline-variant/60 rounded-lg font-label-caps text-xs font-bold hover:bg-surface-container transition-colors"
            >
              Fermer
            </button>
          </div>

        </div>
      </div>
    </Transition>

  </div>
</template>

<style scoped>
/* Observatoire Géospatial & Projets Geomatic Surveys */
</style>
