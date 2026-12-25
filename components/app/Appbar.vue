<template>
  <div class="w-full h-16 bg-primary/95 backdrop-blur-md relative z-20 border-b border-border/70">
    <div id="appbar" class="w-full h-full flex items-center px-3 gap-1.5">
      <nuxt-link v-show="!showBack" to="/" class="mr-1.5 flex items-center justify-center rounded-xl p-1 active:scale-95 transition-transform">
        <img src="/Logo.png" class="h-9 w-9 rounded-lg shadow-sm" />
      </nuxt-link>
      <a v-if="showBack" @click="back" aria-label="Back" class="rounded-full h-10 w-10 flex items-center justify-center mr-1 cursor-pointer bg-secondary/70 hover:bg-bg-hover active:scale-95 transition-all">
        <span class="material-symbols text-2xl text-fg">arrow_back</span>
      </a>
      <div v-if="user && currentLibrary" class="min-w-0">
        <button type="button" aria-label="Show library modal" class="pl-2.5 pr-3 py-1.5 bg-secondary hover:bg-bg-hover border border-border/70 rounded-full flex items-center gap-1.5 transition-colors active:scale-95" @click="clickShowLibraryModal">
          <ui-library-icon :icon="currentLibraryIcon" :size="4" font-size="sm" class="text-terracotta" />
          <p class="text-sm font-semibold leading-none max-w-28 truncate text-fg">{{ currentLibraryName }}</p>
          <span class="material-symbols text-base leading-none text-fg-muted">expand_more</span>
        </button>
      </div>

      <widgets-connection-indicator />

      <div class="flex-grow" />

      <widgets-download-progress-indicator class="mr-1" />

      <!-- Must be connected to a server to cast, only supports media items on server -->
      <button type="button" aria-label="Cast" v-show="isCastAvailable && user" class="h-10 w-10 rounded-full cursor-pointer flex items-center justify-center hover:bg-secondary active:scale-95 transition-all text-fg-muted" @click="castClick">
        <span class="material-symbols text-xl leading-none" :class="isCasting ? 'text-terracotta' : ''">
          {{ isCasting ? 'cast_connected' : 'cast' }}
        </span>
      </button>

      <nuxt-link v-if="user" class="flex items-center justify-center h-10 w-10 rounded-full hover:bg-secondary active:scale-95 transition-all text-fg" to="/search" aria-label="Search">
        <span class="material-symbols text-2xl leading-none">search</span>
      </nuxt-link>

      <button type="button" aria-label="Toggle side drawer" class="h-10 w-10 rounded-full flex items-center justify-center hover:bg-secondary active:scale-95 transition-all text-fg" @click="clickShowSideDrawer">
        <span class="material-symbols text-2xl leading-none">menu</span>
      </button>
    </div>
  </div>
</template>

<script>
import { AbsAudioPlayer } from '@/plugins/capacitor'

export default {
  data() {
    return {
      onCastAvailableUpdateListener: null
    }
  },
  computed: {
    isCastAvailable: {
      get() {
        return this.$store.state.isCastAvailable
      },
      set(val) {
        this.$store.commit('setCastAvailable', val)
      }
    },
    currentLibrary() {
      return this.$store.getters['libraries/getCurrentLibrary']
    },
    currentLibraryName() {
      return this.currentLibrary?.name || ''
    },
    currentLibraryIcon() {
      return this.currentLibrary?.icon || 'database'
    },
    showBack() {
      if (!this.$route.name) return true
      return this.$route.name !== 'index' && !this.$route.name.startsWith('bookshelf')
    },
    user() {
      return this.$store.state.user.user
    },
    username() {
      return this.user?.username || 'err'
    },
    isCasting() {
      return this.$store.state.isCasting
    }
  },
  methods: {
    castClick() {
      if (this.$store.getters['getIsCurrentSessionLocal']) {
        this.$eventBus.$emit('cast-local-item')
        return
      }
      AbsAudioPlayer.requestSession()
    },
    clickShowSideDrawer() {
      this.$store.commit('setShowSideDrawer', true)
    },
    clickShowLibraryModal() {
      this.$store.commit('libraries/setShowModal', true)
    },
    back() {
      window.history.back()
    },
    onCastAvailableUpdate(data) {
      this.isCastAvailable = data && data.value
    }
  },
  async mounted() {
    AbsAudioPlayer.getIsCastAvailable().then((data) => {
      this.isCastAvailable = data && data.value
    })
    this.onCastAvailableUpdateListener = await AbsAudioPlayer.addListener('onCastAvailableUpdate', this.onCastAvailableUpdate)
  },
  beforeDestroy() {
    this.onCastAvailableUpdateListener?.remove()
  }
}
</script>

<style>
#appbar {
  box-shadow: none;
}
.loader-dots div {
  animation-timing-function: cubic-bezier(0, 1, 1, 0);
}
.loader-dots div:nth-child(1) {
  left: 0px;
  animation: loader-dots1 0.6s infinite;
}
.loader-dots div:nth-child(2) {
  left: 0px;
  animation: loader-dots2 0.6s infinite;
}
.loader-dots div:nth-child(3) {
  left: 10px;
  animation: loader-dots2 0.6s infinite;
}
.loader-dots div:nth-child(4) {
  left: 20px;
  animation: loader-dots3 0.6s infinite;
}
@keyframes loader-dots1 {
  0% {
    transform: scale(0);
  }
  100% {
    transform: scale(1);
  }
}
@keyframes loader-dots3 {
  0% {
    transform: scale(1);
  }
  100% {
    transform: scale(0);
  }
}
@keyframes loader-dots2 {
  0% {
    transform: translate(0, 0);
  }
  100% {
    transform: translate(10px, 0);
  }
}
</style>
