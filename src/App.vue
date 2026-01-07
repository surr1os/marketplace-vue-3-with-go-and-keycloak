<script setup lang="ts">
import Header from '@/components/core/UI/Header.vue'
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <Header></Header>
    <div class="main flex flex-grow">
      <router-view></router-view>
    </div>
  </div>
</template>
<style>

</style>
