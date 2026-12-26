<template>
  <div class="fixed top-0 left-0 right-0 layout-wrapper w-full z-50 overflow-hidden pointer-events-none">
    <div class="absolute top-0 left-0 w-full h-full bg-[#291f18] transition-opacity duration-250" :class="show ? 'bg-opacity-30 backdrop-blur-[3px] pointer-events-auto' : 'bg-opacity-0'" @click="clickBackground" />
    <div class="liquid-glass-strong absolute top-0 right-0 w-72 h-full transform transition-transform duration-300 ease-out flex flex-col pointer-events-auto rounded-l-[32px]" :class="show ? '' : 'translate-x-72'" @click.stop>
      <!-- User header card -->
      <div class="px-5 pt-7 pb-5 border-b border-border/70">
        <button v-if="user" type="button" class="liquid-press w-full flex items-center gap-3 text-left group" @click="showEditProfileModal = true">
          <div class="relative h-12 w-12 rounded-2xl text-white flex items-center justify-center font-serif text-lg font-semibold shadow-sm shrink-0 overflow-hidden" :style="avatarDataUrl ? {} : { backgroundColor: avatarColor }">
            <img v-if="avatarDataUrl" :src="avatarDataUrl" alt="avatar" class="h-full w-full object-cover" />
            <span v-else>{{ (displayName || 'U').charAt(0).toUpperCase() }}</span>
          </div>
          <div class="min-w-0 flex-1">
            <div class="flex items-center gap-1.5">
              <p class="font-serif text-base font-semibold text-fg truncate">{{ displayName }}</p>
              <span class="material-symbols text-xs text-fg-muted/70 group-hover:text-terracotta transition-colors">edit</span>
            </div>
            <p v-if="serverConnectionConfig" class="text-xs text-fg-muted truncate mt-0.5">{{ serverConnectionConfig.name || serverConnectionConfig.address }}</p>
          </div>
        </button>
        <div v-else class="flex items-center gap-3">
          <img src="/Logo.png" class="h-10 w-10 rounded-xl shadow-sm" />
          <div>
            <p class="font-serif text-base font-semibold text-fg">WarmLeaf</p>
            <p class="text-xs text-fg-muted">for Audiobookshelf</p>
          </div>
        </div>
      </div>

      <!-- Navigation rows -->
      <div class="flex-1 w-full overflow-y-auto px-3 py-4 space-y-1">
        <template v-for="item in navItems">
          <button v-if="item.action" :key="item.text" :tabindex="show ? 0 : -1" class="w-full rounded-xl hover:bg-secondary flex items-center py-3 px-3.5 text-fg-muted hover:text-fg transition-colors" @click="clickAction(item.action)">
            <span class="material-symbols fill text-xl">{{ item.icon }}</span>
            <p class="pl-3.5 text-sm font-medium">{{ item.text }}</p>
          </button>
          <nuxt-link v-else :to="item.to" :key="item.text" :tabindex="show ? 0 : -1" class="w-full rounded-xl flex items-center py-3 px-3.5 transition-colors" :class="currentRoutePath.startsWith(item.to) ? 'bg-terracotta-soft text-terracotta font-semibold' : 'text-fg-muted hover:bg-secondary hover:text-fg'">
            <span class="material-symbols fill text-xl">{{ item.icon }}</span>
            <p class="pl-3.5 text-sm">{{ item.text }}</p>
          </nuxt-link>
        </template>
      </div>

      <!-- Footer server card -->
      <div class="p-4 border-t border-border/70 bg-secondary/50 text-fg">
        <div v-if="serverConnectionConfig" class="mb-3 px-3 py-2 rounded-xl bg-primary border border-border/70">
          <p class="text-[11px] font-medium text-fg-muted truncate" style="word-break: break-word">{{ serverConnectionConfig.address }}</p>
          <p class="text-[11px] text-sage font-medium mt-0.5 flex items-center gap-1">
            <span class="inline-block w-1.5 h-1.5 rounded-full bg-sage"></span>
            v{{ serverSettings.version }}
          </p>
        </div>
        <div class="flex items-center px-1">
          <p class="text-xs font-mono text-fg-muted">v{{ $config.version }}</p>
          <div class="flex-grow" />
          <button v-if="user" type="button" class="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-error hover:bg-error/10 transition-colors" @click="disconnect">
            <span>{{ $strings.ButtonDisconnect }}</span>
            <i class="material-symbols text-sm">cloud_off</i>
          </button>
        </div>
      </div>
    </div>

    <modals-edit-profile-modal v-model="showEditProfileModal" />
  </div>
</template>

<script>
import TouchEvent from '@/objects/TouchEvent'

export default {
  data() {
    return {
      touchEvent: null,
      showEditProfileModal: false
    }
  },
  watch: {
    $route: {
      handler() {
        this.show = false
      }
    },
    show: {
      handler(newVal) {
        if (newVal) this.registerListener()
        else this.removeListener()
      }
    }
  },
  computed: {
    show: {
      get() {
        return this.$store.state.showSideDrawer
      },
      set(val) {
        this.$store.commit('setShowSideDrawer', val)
      }
    },
    user() {
      return this.$store.state.user.user
    },
    serverConnectionConfig() {
      return this.$store.state.user.serverConnectionConfig
    },
    serverSettings() {
      return this.$store.state.serverSettings || {}
    },
    username() {
      return this.user?.username || ''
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
    userIsAdminOrUp() {
      return this.$store.getters['user/getIsAdminOrUp']
    },
    navItems() {
      var items = [
        {
          icon: 'home',
          text: this.$strings.ButtonHome,
          to: '/bookshelf'
        }
      ]
      if (!this.serverConnectionConfig) {
        items = [
          {
            icon: 'cloud_off',
            text: this.$strings.ButtonConnectToServer,
            to: '/connect'
          }
        ].concat(items)
      } else {
        items.push({
          icon: 'person',
          text: this.$strings.HeaderAccount,
          to: '/account'
        })
        items.push({
          icon: 'equalizer',
          text: this.$strings.ButtonUserStats,
          to: '/stats'
        })
      }

      if (this.$platform !== 'ios') {
        items.push({
          icon: 'folder',
          iconOutlined: true,
          text: this.$strings.ButtonLocalMedia,
          to: '/localMedia/folders'
        })
      } else {
        items.push({
          icon: 'download',
          iconOutlined: false,
          text: this.$strings.HeaderDownloads,
          to: '/downloads'
        })
      }
      items.push({
        icon: 'settings',
        text: this.$strings.HeaderSettings,
        to: '/settings'
      })

      items.push({
        icon: 'bug_report',
        iconOutlined: true,
        text: this.$strings.ButtonLogs,
        to: '/logs'
      })

      if (this.serverConnectionConfig) {
        items.push({
          icon: 'language',
          text: this.$strings.ButtonGoToWebClient,
          action: 'openWebClient'
        })

        items.push({
          icon: 'login',
          text: this.$strings.ButtonSwitchServerUser,
          action: 'logout'
        })
      }

      return items
    },
    currentRoutePath() {
      return this.$route.path
    }
  },
  methods: {
    async clickAction(action) {
      await this.$hapticsImpact()
      if (action === 'logout') {
        await this.logout()
        this.$router.push('/connect')
      } else if (action === 'openWebClient') {
        this.show = false
        let path = `/library/${this.$store.state.libraries.currentLibraryId}`
        await this.$store.dispatch('user/openWebClient', path)
      }
    },
    clickBackground() {
      this.show = false
    },
    async logout() {
      await this.$store.dispatch('user/logout')
    },
    async disconnect() {
      await this.$hapticsImpact()
      await this.logout()

      // Redirect to home page
      if (this.$route.name !== 'bookshelf') {
        this.$router.replace('/bookshelf')
      }

      // If player is open and not playing locally, then close the player
      if (this.$store.getters['getIsPlayerOpen']) {
        this.$eventBus.$emit('close-stream')
      }

      // Close side drawer
      this.show = false
    },
    touchstart(e) {
      this.touchEvent = new TouchEvent(e)
    },
    touchend(e) {
      if (!this.touchEvent) return
      this.touchEvent.setEndEvent(e)
      if (this.touchEvent.isSwipeRight()) {
        this.show = false
      }
      this.touchEvent = null
    },
    registerListener() {
      document.addEventListener('touchstart', this.touchstart)
      document.addEventListener('touchend', this.touchend)
    },
    removeListener() {
      document.removeEventListener('touchstart', this.touchstart)
      document.removeEventListener('touchend', this.touchend)
    }
  },
  mounted() {},
  beforeDestroy() {
    this.show = false
  }
}
</script>
