<template>
  <div class="w-full h-full relative">
    <div id="bookshelf-wrapper" class="main-content w-full h-full overflow-y-auto overflow-x-hidden relative glass-scroll-pad">
      <home-bookshelf-toolbar v-show="!hideToolbar" />
      <nuxt-child />
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {}
  },
  computed: {
    hideToolbar() {
      return this.isHome || this.isLatest || this.isPodcastSearch
    },
    isHome() {
      return this.$route.name === 'bookshelf'
    },
    isLatest() {
      return this.$route.name === 'bookshelf-latest'
    },
    isPodcastSearch() {
      return this.$route.name === 'bookshelf-add-podcast'
    }
  }
}
</script>

<style>
.main-content {
  height: 100%;
  max-height: 100%;
  min-height: 100%;
  max-width: 100vw;
}
</style>