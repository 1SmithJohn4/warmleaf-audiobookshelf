<template>
  <header class="fixed left-0 right-0 z-30 px-3 pt-2.5 pointer-events-none" :style="{ top: 'env(safe-area-inset-top)' }">
    <div id="appbar" class="w-full h-12 flex items-center gap-2 max-w-2xl mx-auto">
      <!-- Left Glass Cluster: Logo/Back + Library Switcher -->
      <div class="flex items-center gap-1.5 pointer-events-auto min-w-0">
        <nuxt-link v-show="!showBack" to="/" class="liquid-glass-pill liquid-press h-11 w-11 rounded-full flex items-center justify-center shrink-0">
          <img src="/Logo.png" class="h-7 w-7 rounded-lg" />
        </nuxt-link>
        <button v-if="showBack" type="button" @click="back" aria-label="Back" class="liquid-glass-pill liquid-press h-11 w-11 rounded-full flex items-center justify-center shrink-0 cursor-pointer">
          <span class="material-symbols text-2xl text-fg">arrow_back</span>
        </button>

        <button v-if="user && currentLibrary" type="button" aria-label="Show library modal" class="liquid-glass-pill liquid-press h-11 pl-3 pr-3.5 rounded-full flex items-center gap-1.5 min-w-0" @click="clickShowLibraryModal">
          <ui-library-icon :icon="currentLibraryIcon" :size="4" font-size="sm" class="text-terracotta shrink-0" />
          <p class="text-sm font-semibold leading-none max-w-28 truncate text-fg">{{ currentLibraryName }}</p>
          <span class="material-symbols text-base leading-none text-fg-muted shrink-0">expand_more</span>
        </button>

        <widgets-connection-indicator />
      </div>

      <div class="flex-grow" />

      <!-- Right Glass Cluster: Downloads + Cast + Profile/Drawer -->
      <div class="flex items-center gap-1.5 pointer-events-auto shrink-0">
        <widgets-download-progress-indicator />

        <button type="button" aria-label="Cast" v-show="isCastAvailable && user" class="liquid-glass-pill liquid-press h-11 w-11 rounded-full cursor-pointer flex items-center justify-center text-fg" @click="castClick">
          <span class="material-symbols text-xl leading-none" :class="isCasting ? 'text-terracotta' : ''">
            {{ isCasting ? 'cast_connected' : 'cast' }}
          </span>
        </button>

        <button type="button" aria-label="Toggle side drawer" class="liquid-glass-pill liquid-press h-11 w-11 rounded-full flex items-center justify-center text-fg" @click="clickShowSideDrawer">
          <span v-if="user" class="h-8 w-8 rounded-full text-white flex items-center justify-center font-serif text-xs font-semibold overflow-hidden shadow-sm" :style="avatarDataUrl ? {} : { backgroundColor: avatarColor }">
            <img v-if="avatarDataUrl" :src="avatarDataUrl" alt="avatar" class="h-full w-full object-cover" />
            <span v-else>{{ (displayName || 'U').charAt(0).toUpperCase() }}</span>
          </span>
          <span v-else class="material-symbols text-2xl leading-none">menu</span>
        </button>
      </div>
    </div>
  </header>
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
    displayName() {
      return this.$store.getters['user/getDisplayName'] || this.username
    },
    avatarDataUrl() {
      return this.$store.getters['user/getAvatarDataUrl']
    },
    avatarColor() {
      return this.$store.getters['user/getAvatarColor']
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
