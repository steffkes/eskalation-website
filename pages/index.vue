<script setup>
definePageMeta({ layout: "gabel" });

const { event, subline } = await useEvent();

useSeoMeta({ title: subline });

const ziele = [
  {
    titel: "Essen",
    text: "Ruhr Museum",
    url: "https://eskalation-essen.de",
    bild: "/images/essen.jpg",
    position: "50% 40%",
  },
  {
    titel: "Frankfurt",
    text: "MyZeil",
    url: "https://eskalation-frankfurt.de",
    bild: "/images/frankfurt.jpg",
    position: "50% 70%",
  },
];
</script>

<template>
  <!-- ohne subline: die Zeile steckt schon im Logo -->
  <CompetitionsGabel
    :event="event"
    :ziele="ziele"
    logo="/images/logo.svg"
  />
</template>
