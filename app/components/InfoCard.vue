<!-- One card layout for projects and certifications: text on the left, small image on the right -->
<script setup lang="ts">
defineProps<{
  org: string
  title: string
  image: string | null
  // a short silent clip that loops like a GIF; image is shown as its poster until it plays
  video?: string
  logo?: string
  period?: string
  description?: string
  tags?: string[]
  links?: { label: string, url: string }[]
  // logos must not be cropped, so they are fitted inside the square instead of filling it
  contain?: boolean
}>()
</script>

<template>
  <article class="flex gap-6 p-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl shadow-sm hover:shadow-md transition">
    <div class="flex-1 min-w-0">
      <div class="flex items-center gap-3 mb-3">
        <img v-if="logo" :src="logo" alt="" class="w-8 h-8 rounded object-contain" />
        <div v-else class="w-8 h-8 rounded bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-sm font-semibold text-gray-500 dark:text-gray-400">
          {{ org.charAt(0) }}
        </div>
        <span class="text-sm text-gray-600 dark:text-gray-400">{{ org }}</span>
      </div>
      <h3 class="text-xl font-semibold mb-1">{{ title }}</h3>
      <p v-if="period" class="text-sm text-gray-500 dark:text-gray-400">{{ period }}</p>
      <p v-if="description" class="text-gray-600 dark:text-gray-400 mt-3">{{ description }}</p>
      <div v-if="tags?.length" class="flex flex-wrap gap-2 mt-4">
        <span v-for="tag in tags" :key="tag" class="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-sm">
          {{ tag }}
        </span>
      </div>
      <div v-if="links?.length" class="flex flex-wrap gap-x-6 gap-y-2 mt-5">
        <a
          v-for="link in links"
          :key="link.url"
          :href="link.url"
          target="_blank"
          rel="noopener noreferrer"
          class="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
        >
          {{ link.label }} →
        </a>
      </div>
    </div>
    <video
      v-if="video"
      :src="video"
      :poster="image ?? undefined"
      autoplay
      muted
      loop
      playsinline
      aria-hidden="true"
      class="w-24 h-24 sm:w-32 sm:h-32 rounded-lg object-cover shrink-0"
    />
    <img v-else-if="image" :src="image" :alt="title" class="w-24 h-24 sm:w-32 sm:h-32 rounded-lg shrink-0" :class="contain ? 'object-contain p-2' : 'object-cover'" />
    <div v-else class="w-24 h-24 sm:w-32 sm:h-32 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center shrink-0">
      <span class="text-gray-400 dark:text-gray-500 text-xs">Image</span>
    </div>
  </article>
</template>
