<script setup>
const form = useState('estimation-form', () => ({
  projectType: 'scan3d',
  address: '',
  gps: '',
  terrainType: '',
  areaValue: '',
  areaUnit: 'ha',
  deliverables: ['3d_models'],
  urgency: 'standard'
}))
</script>

<template>
  <div class="bg-surface-bright text-on-surface font-body-md text-body-md min-h-screen flex flex-col antialiased topo-bg">
    <!-- Main Content -->
    <main class="flex-grow pt-24 pb-stack-xl px-margin-mobile md:px-margin-desktop w-full max-w-container-max mx-auto">
        <!-- Stepper -->
        <div class="mb-stack-lg flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-4 w-full max-w-3xl mx-auto">
            <!-- Step 1 -->
            <div class="flex items-center">
                <div class="w-8 h-8 rounded-full bg-surface-variant flex items-center justify-center text-outline-variant border border-outline-variant">
                    <span class="material-symbols-outlined text-[16px]">check</span>
                </div>
                <span class="ml-2 font-label-caps text-label-caps text-on-surface-variant hidden md:block">Site Detail</span>
            </div>
            <div class="h-px w-12 bg-outline-variant hidden md:block"></div>
            <!-- Step 2 -->
            <div class="flex items-center">
                <div class="w-8 h-8 rounded-full bg-surface-variant flex items-center justify-center text-outline-variant border border-outline-variant">
                    <span class="material-symbols-outlined text-[16px]">check</span>
                </div>
                <span class="ml-2 font-label-caps text-label-caps text-on-surface-variant hidden md:block">Scope</span>
            </div>
            <div class="h-px w-12 bg-outline-variant hidden md:block"></div>
            <!-- Step 3 (Active) -->
            <div class="flex items-center">
                <div class="w-8 h-8 rounded-full bg-secondary text-on-primary flex items-center justify-center relative">
                    <span class="font-mono-data text-mono-data">3</span>
                    <div class="absolute -inset-1 rounded-full border border-secondary animate-ping opacity-20"></div>
                </div>
                <span class="ml-2 font-label-caps text-label-caps text-primary">Services &amp; Options</span>
            </div>
            <div class="h-px w-12 bg-outline-variant hidden md:block border-dashed"></div>
            <!-- Step 4 -->
            <div class="flex items-center opacity-50">
                <div class="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-outline border border-outline-variant">
                    <span class="font-mono-data text-mono-data">4</span>
                </div>
                <span class="ml-2 font-label-caps text-label-caps text-on-surface-variant hidden md:block">Review</span>
            </div>
        </div>

        <div class="mb-stack-md">
            <h1 class="font-headline-md text-headline-md text-primary tracking-tight">Configure Deliverables</h1>
            <p class="font-body-md text-body-md text-on-surface-variant mt-2 max-w-2xl">Select the required engineering outputs and specify the project timeline urgency. Multi-selection is supported for outputs.</p>
        </div>

        <!-- Section: Deliverables -->
        <section class="mb-stack-xl">
            <div class="flex items-center justify-between mb-stack-sm">
                <h2 class="font-label-caps text-label-caps text-outline uppercase tracking-widest">Output Formats</h2>
                <span v-if="form.projectType === 'scan3d'" class="text-[10px] font-label-caps text-secondary bg-secondary-fixed/20 px-2 py-1 rounded-sm">Recommandé : Modèles 3D</span>
                <span v-else-if="form.projectType === 'photogrammetrie'" class="text-[10px] font-label-caps text-secondary bg-secondary-fixed/20 px-2 py-1 rounded-sm">Recommandé : Orthophotos</span>
                <span v-else-if="form.projectType === 'topographie'" class="text-[10px] font-label-caps text-secondary bg-secondary-fixed/20 px-2 py-1 rounded-sm">Recommandé : Plans 2D</span>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
                <!-- Card 1 -->
                <label class="relative cursor-pointer group block h-full">
                    <input v-model="form.deliverables" class="peer sr-only bento-input" name="deliverable" type="checkbox" value="2d_plans"/>
                    <div class="bento-card h-full bg-surface-container-lowest border border-outline-variant rounded-sm p-stack-md transition-all duration-300 relative overflow-hidden flex flex-col hover:border-outline hover:bg-surface-container-low">
                        <div class="bento-indicator absolute top-0 left-0 w-full h-1 bg-secondary opacity-0 transition-opacity"></div>
                        <div class="icon-container text-on-surface-variant mb-stack-sm transition-colors">
                            <span class="material-symbols-outlined" data-icon="architecture" style="font-size: 32px;">architecture</span>
                        </div>
                        <h3 class="font-headline-sm text-[18px] leading-snug font-semibold text-primary mb-2">2D Plans</h3>
                        <p class="font-body-sm text-body-sm text-on-surface-variant flex-grow">High-precision CAD floor plans, elevations, and sectional drawings.</p>
                        <div class="mt-4 flex items-center text-outline-variant peer-checked:text-secondary transition-colors">
                            <span class="material-symbols-outlined text-[20px] ml-auto opacity-0 group-hover:opacity-50 peer-checked:opacity-100">check_circle</span>
                        </div>
                    </div>
                </label>
                <!-- Card 2 -->
                <label class="relative cursor-pointer group block h-full">
                    <input v-model="form.deliverables" class="peer sr-only bento-input" name="deliverable" type="checkbox" value="3d_models"/>
                    <div class="bento-card h-full bg-surface-container-lowest border border-outline-variant rounded-sm p-stack-md transition-all duration-300 relative overflow-hidden flex flex-col hover:border-outline hover:bg-surface-container-low">
                        <div class="bento-indicator absolute top-0 left-0 w-full h-1 bg-secondary opacity-0 transition-opacity"></div>
                        <div class="icon-container text-on-surface-variant mb-stack-sm transition-colors">
                            <span class="material-symbols-outlined" data-icon="domain" style="font-size: 32px;">domain</span>
                        </div>
                        <h3 class="font-headline-sm text-[18px] leading-snug font-semibold text-primary mb-2">3D Models (BIM)</h3>
                        <p class="font-body-sm text-body-sm text-on-surface-variant flex-grow">Intelligent Digital Twins with semantic structural data (LOD 300+).</p>
                        <div class="mt-4 flex items-center text-outline-variant peer-checked:text-secondary transition-colors">
                            <span class="material-symbols-outlined text-[20px] ml-auto opacity-0 group-hover:opacity-50 peer-checked:opacity-100">check_circle</span>
                        </div>
                    </div>
                </label>
                <!-- Card 3 -->
                <label class="relative cursor-pointer group block h-full">
                    <input v-model="form.deliverables" class="peer sr-only bento-input" name="deliverable" type="checkbox" value="orthophotos"/>
                    <div class="bento-card h-full bg-surface-container-lowest border border-outline-variant rounded-sm p-stack-md transition-all duration-300 relative overflow-hidden flex flex-col hover:border-outline hover:bg-surface-container-low">
                        <div class="bento-indicator absolute top-0 left-0 w-full h-1 bg-secondary opacity-0 transition-opacity"></div>
                        <div class="icon-container text-on-surface-variant mb-stack-sm transition-colors">
                            <span class="material-symbols-outlined" data-icon="map" style="font-size: 32px;">map</span>
                        </div>
                        <h3 class="font-headline-sm text-[18px] leading-snug font-semibold text-primary mb-2">Orthophotos</h3>
                        <p class="font-body-sm text-body-sm text-on-surface-variant flex-grow">Georeferenced high-resolution aerial imagery mapped to terrain.</p>
                        <div class="mt-4 flex items-center text-outline-variant peer-checked:text-secondary transition-colors">
                            <span class="material-symbols-outlined text-[20px] ml-auto opacity-0 group-hover:opacity-50 peer-checked:opacity-100">check_circle</span>
                        </div>
                    </div>
                </label>
                <!-- Card 4 -->
                <label class="relative cursor-pointer group block h-full">
                    <input v-model="form.deliverables" class="peer sr-only bento-input" name="deliverable" type="checkbox" value="tech_reports"/>
                    <div class="bento-card h-full bg-surface-container-lowest border border-outline-variant rounded-sm p-stack-md transition-all duration-300 relative overflow-hidden flex flex-col hover:border-outline hover:bg-surface-container-low">
                        <div class="bento-indicator absolute top-0 left-0 w-full h-1 bg-secondary opacity-0 transition-opacity"></div>
                        <div class="icon-container text-on-surface-variant mb-stack-sm transition-colors">
                            <span class="material-symbols-outlined" data-icon="description" style="font-size: 32px;">description</span>
                        </div>
                        <h3 class="font-headline-sm text-[18px] leading-snug font-semibold text-primary mb-2">Technical Reports</h3>
                        <p class="font-body-sm text-body-sm text-on-surface-variant flex-grow">Comprehensive analysis, volumetrics, and structural assessments.</p>
                        <div class="mt-4 flex items-center text-outline-variant peer-checked:text-secondary transition-colors">
                            <span class="material-symbols-outlined text-[20px] ml-auto opacity-0 group-hover:opacity-50 peer-checked:opacity-100">check_circle</span>
                        </div>
                    </div>
                </label>
            </div>
        </section>

        <!-- Section: Urgency -->
        <section class="mb-stack-xl">
            <h2 class="font-label-caps text-label-caps text-outline mb-stack-sm uppercase tracking-widest">Processing Urgency</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-gutter max-w-4xl">
                <!-- Option 1 -->
                <label class="relative cursor-pointer group block">
                    <input v-model="form.urgency" class="peer sr-only bento-input" name="urgency" type="radio" value="standard"/>
                    <div class="bento-card bg-surface-container-lowest border border-outline-variant rounded-sm p-stack-md transition-all duration-300 relative overflow-hidden flex items-center hover:border-outline hover:bg-surface-container-low">
                        <div class="bento-indicator absolute top-0 left-0 w-1 h-full bg-secondary opacity-0 transition-opacity"></div>
                        <div class="icon-container text-on-surface-variant mr-stack-md transition-colors">
                            <span class="material-symbols-outlined" data-icon="schedule" style="font-size: 28px;">schedule</span>
                        </div>
                        <div class="flex-grow">
                            <h3 class="font-headline-sm text-[18px] font-semibold text-primary">Standard Processing</h3>
                            <p class="font-body-sm text-body-sm text-on-surface-variant">Estimated delivery within 5-7 business days.</p>
                        </div>
                        <div class="w-5 h-5 rounded-full border-2 border-outline-variant peer-checked:border-secondary flex items-center justify-center transition-colors">
                            <div class="w-2.5 h-2.5 rounded-full bg-secondary opacity-0 peer-checked:opacity-100 transition-opacity"></div>
                        </div>
                    </div>
                </label>
                <!-- Option 2 -->
                <label class="relative cursor-pointer group block">
                    <input v-model="form.urgency" class="peer sr-only bento-input" name="urgency" type="radio" value="express"/>
                    <div class="bento-card bg-surface-container-lowest border border-outline-variant rounded-sm p-stack-md transition-all duration-300 relative overflow-hidden flex items-center hover:border-outline hover:bg-surface-container-low">
                        <div class="bento-indicator absolute top-0 left-0 w-1 h-full bg-secondary opacity-0 transition-opacity"></div>
                        <div class="icon-container text-on-surface-variant mr-stack-md transition-colors">
                            <span class="material-symbols-outlined" data-icon="bolt" style="font-size: 28px;">bolt</span>
                        </div>
                        <div class="flex-grow">
                            <h3 class="font-headline-sm text-[18px] font-semibold text-primary flex items-center gap-2">
                                Express Processing
                                <span class="bg-surface-variant text-on-surface-variant px-2 py-0.5 rounded-sm font-mono-data text-[11px]">+30% Surcharge</span>
                            </h3>
                            <p class="font-body-sm text-body-sm text-on-surface-variant">Priority queue. Delivery within 48 hours.</p>
                        </div>
                        <div class="w-5 h-5 rounded-full border-2 border-outline-variant peer-checked:border-secondary flex items-center justify-center transition-colors">
                            <div class="w-2.5 h-2.5 rounded-full bg-secondary opacity-0 peer-checked:opacity-100 transition-opacity"></div>
                        </div>
                    </div>
                </label>
            </div>
        </section>

        <!-- Navigation Actions -->
        <div class="flex flex-col-reverse sm:flex-row justify-between items-center gap-4 border-t border-outline-variant pt-stack-md mt-stack-xl w-full">
            <NuxtLink to="/estimation-etape2" class="w-full sm:w-auto text-center px-6 py-4 sm:py-3 border border-outline-variant rounded-sm text-on-surface font-label-caps text-label-caps hover:bg-surface-container-low transition-colors duration-200">
                Précédent
            </NuxtLink>
            <NuxtLink to="/estimation-etape4" class="w-full sm:w-auto justify-center px-8 py-4 sm:py-3 bg-primary text-on-primary rounded-sm font-label-caps text-label-caps hover:bg-inverse-surface transition-colors duration-200 shadow-sm flex items-center gap-2 group inline-flex">
                Continuer
                <span class="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform" data-icon="arrow_forward">arrow_forward</span>
            </NuxtLink>
        </div>
    </main>
  </div>
</template>

<style scoped>
.topo-bg {
    background-image: repeating-linear-gradient(45deg, rgba(116, 119, 127, 0.1) 0, rgba(116, 119, 127, 0.1) 1px, transparent 1px, transparent 10px);
}

/* Custom Checkbox/Radio hiding for Bento Cards */
.bento-input:checked + .bento-card {
    border-color: #006a65;
    background-color: #f3f4f5;
    transform: translateY(-4px);
    box-shadow: 0 10px 25px -5px rgba(0, 31, 63, 0.1);
}
.bento-input:checked + .bento-card .bento-indicator {
    opacity: 1;
}
.bento-input:checked + .bento-card .icon-container {
    color: #006a65;
}
</style>
