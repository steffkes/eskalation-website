<script setup>
const { event } = await useEvent();

useSiteHead(event);
</script>

<template>
  <div>
    <slot />

    <CompetitionsFooter
      :event="event"
      name="Eskalation"
      class="px-6 pb-6"
    />
  </div>
</template>

<style>
@import url("bulma");
</style>
