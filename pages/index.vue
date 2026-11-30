<script setup>
definePageMeta({ layout: "gabel" });

const { event } = await useEvent();

const standorte = [
  {
    stadt: "Essen",
    ort: "Ruhr Museum",
    url: "https://eskalation-essen.de",
    bild: "/images/essen.jpg",
    position: "50% 40%",
  },
  {
    stadt: "Frankfurt",
    ort: "MyZeil",
    url: "https://eskalation-frankfurt.de",
    bild: "/images/frankfurt.jpg",
    position: "50% 70%",
  },
];
</script>

<template>
  <div class="gabel">
    <h1 class="logo">
      <span class="logo-name">Eskalation</span>
      <span class="logo-claim">Rise Against the Machine</span>
    </h1>

    <div class="tabs is-fullwidth is-boxed">
      <ul>
        <li
          v-for="s in standorte"
          :key="s.stadt"
          :style="{
            'background-image': `url(${s.bild})`,
            'background-position': s.position,
          }"
        >
          <a :href="s.url">
            <span class="stadt">{{ s.stadt }}</span>
            <span class="ort">{{ s.ort }}</span>
          </a>
        </li>
      </ul>
    </div>

    <p class="sr-only">{{ event.description }}</p>
  </div>
</template>

<style scoped>
.gabel {
  position: relative;
}

.logo {
  position: absolute;
  z-index: 1;
  left: 50%;
  transform: translateX(-50%);
  background: #000;
  color: #fff;
  padding: 14px 20px;
  text-align: center;
  line-height: 1.1;
}

.logo-name {
  display: block;
  font-size: 1.4rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.logo-claim {
  display: block;
  font-size: 0.65rem;
  letter-spacing: 0.04em;
  opacity: 0.8;
}

.tabs {
  margin-bottom: 0 !important;
}

.tabs ul {
  border-bottom: none;
}

.tabs li {
  background-size: cover;
}

.tabs a {
  flex-direction: column;
  justify-content: flex-start;
  border: none !important;
  border-radius: 0 !important;
  background-color: rgba(255, 255, 255, 0.5) !important;
  /* labels sit at 3/4 of the image height */
  min-height: 80vh;
  padding-top: 60vh;
  padding-bottom: 1rem;
  color: #000;
  transition: background-color 0.2s;
}

.tabs a:hover,
.tabs a:focus-visible {
  background-color: rgba(255, 255, 255, 0) !important;
}

.stadt {
  font-size: 1.5rem;
  font-weight: 800;
}

.ort {
  font-size: 0.85rem;
}

.stadt,
.ort {
  background: #fff;
  padding: 0 0.4rem;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
}
</style>
