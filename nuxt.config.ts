// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    smtpUser: process.env.SMTP_USER,
    smtpPass: process.env.SMTP_PASS,
    public: {
      siteUrl: 'https://geomaticsurveys.com'
    }
  },
  app: {
    head: {
      titleTemplate: '%s | Geomatic Surveys Cameroun',
      title: 'Cabinet de Géomètre-Expert, Topographie & Ingénierie à Douala',
      htmlAttrs: { lang: 'fr', class: 'light' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { 
          name: 'description', 
          content: 'Cabinet de géomètres-experts et ingénierie au Cameroun et en zone CEMAC. Bornage de terrain, plans de masse pour permis de bâtir, relevés par drone, scan 3D BIM et études de génie civil.' 
        },
        { 
          name: 'keywords', 
          content: 'géomètre expert douala, bornage terrain cameroun, titre foncier cameroun, topographe douala yaoundé, drone lidar cameroun, calcul cubatures carrières, scan 3d bâtiment bim, génie civil vrd cameroun, délimitation parcelle, permis de construire douala, cabinet géomatique afrique centrale' 
        },
        { name: 'author', content: 'Geomatic Surveys - Global Service Corp' },
        { name: 'robots', content: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1' },
        
        // SEO Local Cameroun
        { name: 'geo.region', content: 'CM-LT' },
        { name: 'geo.placename', content: 'Douala' },
        { name: 'geo.position', content: '4.0511;9.7679' },
        { name: 'ICBM', content: '4.0511, 9.7679' },

        // Open Graph
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'Geomatic Surveys' },
        { property: 'og:image', content: 'https://geomaticsurveys.com/images/hero.png' },
        { property: 'og:locale', content: 'fr_FR' },

        // Twitter Card
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:image', content: 'https://geomaticsurveys.com/images/hero.png' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/png', href: '/favicon.png' },
        { rel: 'apple-touch-icon', href: '/favicon.png' },
        { rel: 'canonical', href: 'https://geomaticsurveys.com' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&display=swap' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap' }
      ],
      script: [
        {
          type: 'application/ld+json',
          children: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ProfessionalService',
            'name': 'Geomatic Surveys - Global Service Corp',
            'image': 'https://geomaticsurveys.com/images/hero.png',
            'logo': 'https://geomaticsurveys.com/logo.png',
            'url': 'https://geomaticsurveys.com',
            'telephone': '+237698827952',
            'email': 'contact@globalservicecorp.com',
            'taxID': 'M052014589214X',
            'address': {
              '@type': 'PostalAddress',
              'streetAddress': 'PK12',
              'addressLocality': 'Douala',
              'addressRegion': 'Littoral',
              'addressCountry': 'CM'
            },
            'geo': {
              '@type': 'GeoCoordinates',
              'latitude': 4.0511,
              'longitude': 9.7679
            },
            'openingHoursSpecification': [
              {
                '@type': 'OpeningHoursSpecification',
                'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
                'opens': '08:00',
                'closes': '18:00'
              }
            ],
            'areaServed': [
              { '@type': 'Country', 'name': 'Cameroun' },
              { '@type': 'AdministrativeArea', 'name': 'Afrique Centrale (CEMAC)' }
            ],
            'priceRange': 'FCFA',
            'hasOfferCatalog': {
              '@type': 'OfferCatalog',
              'name': 'Services Topographiques et Géomatiques',
              'itemListElement': [
                {
                  '@type': 'Offer',
                  'itemOffered': {
                    '@type': 'Service',
                    'name': 'Topographie & Bornage de terrain',
                    'description': 'Bornage contradictoire, pose de bornes et dossiers techniques pour titres fonciers et permis de construire.'
                  }
                },
                {
                  '@type': 'Offer',
                  'itemOffered': {
                    '@type': 'Service',
                    'name': 'Photogrammétrie par Drone & LiDAR',
                    'description': 'Orthophotos haute résolution, MNT et calcul de cubatures pour carrières et mines.'
                  }
                },
                {
                  '@type': 'Offer',
                  'itemOffered': {
                    '@type': 'Service',
                    'name': 'Génie Civil & VRD',
                    'description': 'Dimensionnement de voiries, réseaux d\'assainissement, calcul de structures et suivi de chantier.'
                  }
                },
                {
                  '@type': 'Offer',
                  'itemOffered': {
                    '@type': 'Service',
                    'name': 'Scan 3D Laser & Modélisation BIM',
                    'description': 'Relevé d\'intérieurs et extérieurs de bâtiments avec nuages de points 3D pour architectes.'
                  }
                }
              ]
            }
          })
        }
      ]
    }
  }
})