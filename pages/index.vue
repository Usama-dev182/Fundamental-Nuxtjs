<script setup lang="ts">
import { HomepageCard } from '#components';

</script>

<template>
  <h1>Home Page</h1>
  <p>{{ $store.getters.doubleCounter }}</p>
  <button @click="$store.commit('increment')">Add</button>
  <Homepage />
 <HomepageCard />
</template>
