<template>
  <transition name="dock-slide">
    <nav
      v-if="showDock"
      id="warmleaf-floating-dock"
      class="fixed left-3.5 right-3.5 z-40 mx-auto max-w-md pointer-events-auto"
      :style="{ bottom: 'max(12px, env(safe-area-inset-bottom))' }"
      aria-label="Primary Navigation"
    >
      <div class="liquid-glass-dock rounded-[26px] p-1.5 flex items-center justify-between gap-1">
        <nuxt-link
          v-for="item in items"
          :key="item.to"
          :to="item.to"
          class="liquid-press flex-1 min-w-0 h-12 rounded-[20px] flex flex-col items-center justify-center gap-0.5 transition-all duration-200 relative overflow-hidden"
          :class="isActive(item) ? 'bg-terracotta text-white shadow-md' : 'text-fg-muted hover:text-fg'"
          @click.native="onTap"
        >
          <span
            class="material-symbols leading-none transition-transform duration-200"
            :class="isActive(item) ? 'text-[20px] fill scale-105' : 'text-[22px]'"
          >{{ item.icon }}</span>
          <span
            class="leading-none truncate max-w-full px-1 font-medium"
            style="font-size: 10px"
            :class="isActive(item) ? 'font-semibold opacity-100' : 'opacity-80'"
          >{{ item.text }}</span>
        </nuxt-link>
      </div>
    </nav>
  </transition>
</template>

<script>
export default {
  computed: {
    isPlayerFullscreen() {
      return this.$store.state.playerIsFullscreen
    },
    showReader() {
      return this.$store.state.showReader
    },
    routeName() {
      return this.$route.name || ''
    },
    user() {
      return this.$store.state.user.user
    },
    isPodcast() {
      return this.$store.getters['libraries/getCurrentLibraryMediaType'] === 'podcast'
    },
    offlineRoute() {
      return this.$platform === 'ios' ? '/downloads' : '/localMedia/folders'
    },
    showDock() {
      if (this.isPlayerFullscreen || this.showReader) return false
      if (this.routeName === 'connect') return false
      // Hide on deep item/reader views? Keep on primary navigation views + downloads/search for fluid jumping
      return (
        this.routeName === 'index' ||
        this.routeName.startsWith('bookshelf') ||
        this.routeName === 'search' ||
        this.routeName === 'downloads' ||
        this.routeName === 'downloading' ||
        this.routeName.startsWith('localMedia-folders')
      )
    },
    items() {
      if (!this.user) {
        return [
          {
            to: '/bookshelf',
            match: (r) => r === 'bookshelf' || r === 'index',
            icon: 'home',
            text: this.$strings.ButtonHome || 'Home'
          },
          {
            to: this.offlineRoute,
            match: (r) => r === 'downloads' || r === 'downloading' || r.startsWith('localMedia'),
            icon: 'offline_pin',
            text: this.$strings.HeaderDownloads || 'Offline'
          },
          {
            to: '/connect',
            match: (r) => r === 'connect',
            icon: 'cloud_queue',
            text: this.$strings.ButtonConnect || 'Connect'
          }
        ]
      }

      if (this.isPodcast) {
        return [
          {
            to: '/bookshelf',
            match: (r) => r === 'bookshelf' || r === 'index',
            icon: 'home',
            text: this.$strings.ButtonHome || 'Home'
          },
          {
            to: '/bookshelf/latest',
            match: (r) => r === 'bookshelf-latest',
            icon: 'schedule',
            text: this.$strings.ButtonLatest || 'Latest'
          },
          {
            to: '/bookshelf/library',
            match: (r) => r === 'bookshelf-library',
            icon: 'podcasts',
            text: this.$strings.ButtonLibrary || 'Shows'
          },
          {
            to: '/search',
            match: (r) => r === 'search',
            icon: 'search',
            text: this.$strings.ButtonSearch || 'Search'
          },
          {
            to: this.offlineRoute,
            match: (r) => r === 'downloads' || r === 'downloading' || r.startsWith('localMedia'),
            icon: 'offline_pin',
            text: this.$strings.HeaderDownloads || 'Offline'
          }
        ]
      }

      return [
        {
          to: '/bookshelf',
          match: (r) => r === 'bookshelf' || r === 'index',
          icon: 'home',
          text: this.$strings.ButtonHome || 'Home'
        },
        {
          to: '/bookshelf/library',
          match: (r) => r === 'bookshelf-library' || r === 'bookshelf-collections' || r === 'bookshelf-authors' || r === 'bookshelf-playlists',
          icon: 'auto_stories',
          text: this.$strings.ButtonLibrary || 'Library'
        },
        {
          to: '/bookshelf/series',
          match: (r) => r.startsWith('bookshelf-series'),
          icon: 'layers',
          text: this.$strings.ButtonSeries || 'Series'
        },
        {
          to: '/search',
          match: (r) => r === 'search',
          icon: 'search',
          text: this.$strings.ButtonSearch || 'Search'
        },
        {
          to: this.offlineRoute,
          match: (r) => r === 'downloads' || r === 'downloading' || r.startsWith('localMedia'),
          icon: 'offline_pin',
          text: this.$strings.HeaderDownloads || 'Offline'
        }
      ]
    }
  },
  methods: {
    isActive(item) {
      return item.match(this.routeName)
    },
    async onTap() {
      await this.$hapticsImpact()
    }
  }
}
</script>

<style scoped>
.dock-slide-enter-active,
.dock-slide-leave-active {
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease;
}
.dock-slide-enter,
.dock-slide-leave-to {
  transform: translateY(120%);
  opacity: 0;
}
</style>
