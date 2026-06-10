<template>
  <svg class="svg-icon">
    <use :href="prefix + name"></use>
  </svg>
</template>

<script setup lang="ts">
const props=defineProps({
  prefix: {
    type: String,
    default: "#icon-",
  },
  name: {
    type: String,
    default:'message',
  },
  color:{
     type:String,
     default:'black',
  }
});
</script>

<style scoped>
.svg-icon{
  fill: v-bind("props.color") !important;
}
</style>
