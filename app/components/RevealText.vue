<!-- Paragraph whose words light up one by one as it scrolls through the screen.
     Without motion every word is simply fully visible. -->
<script setup lang="ts">
const props = defineProps<{ text: string }>()
const words = computed(() => props.text.split(' '))

const root = ref<HTMLElement | null>(null)
const { active } = useScrollFrame(root, (el, r, vh) => {
  // 0 when the paragraph top enters the lower fifth, 1 when its bottom reaches the middle
  el.style.setProperty('--p', range(vh * 0.8 - r.top, 0, r.height + vh * 0.3).toFixed(4))
})
</script>

<template>
  <p ref="root" :class="{ reveal: active }" :style="{ '--n': words.length }">
    <template v-for="(w, i) in words" :key="i"><span :style="{ '--i': i }">{{ w }}</span>{{ ' ' }}</template>
  </p>
</template>

<style scoped>
/* Each word fades from 0.3 to full as --p passes its position; 0.3 is the floor so the
   paragraph is always faintly readable */
.reveal span {
  opacity: calc(0.3 + 0.7 * clamp(0, calc((var(--p, 0) * (var(--n) + 4) - var(--i)) / 4), 1));
}
</style>
