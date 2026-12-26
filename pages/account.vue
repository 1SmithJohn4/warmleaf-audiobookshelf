<template>
  <div class="w-full h-full px-4 overflow-y-auto glass-scroll-pad">
    <div class="liquid-glass rounded-3xl p-5 mb-4 flex items-center gap-4">
      <button type="button" class="liquid-press relative h-16 w-16 rounded-2xl text-white flex items-center justify-center font-serif text-2xl font-semibold shadow-md shrink-0 overflow-hidden" :style="avatarDataUrl ? {} : { backgroundColor: avatarColor }" @click="showEditProfileModal = true">
        <img v-if="avatarDataUrl" :src="avatarDataUrl" alt="avatar" class="h-full w-full object-cover" />
        <span v-else>{{ (displayName || 'U').charAt(0).toUpperCase() }}</span>
        <div class="absolute inset-x-0 bottom-0 h-5 bg-black/40 flex items-center justify-center">
          <span class="material-symbols text-white text-xs">photo_camera</span>
        </div>
      </button>
      <div class="min-w-0 flex-1">
        <p class="font-serif text-lg font-semibold text-fg truncate">{{ displayName }}</p>
        <p v-if="displayName !== username" class="text-xs text-fg-muted truncate mt-0.5">服务器账号：{{ username }}</p>
        <button type="button" class="liquid-press mt-2 px-3 py-1 rounded-full bg-fg/5 hover:bg-terracotta-soft text-xs font-medium text-fg hover:text-terracotta flex items-center gap-1 transition-colors" @click="showEditProfileModal = true">
          <span class="material-symbols text-xs">edit</span>
          <span>编辑头像与昵称</span>
        </button>
      </div>
    </div>

    <div class="liquid-glass rounded-3xl p-5 space-y-3">
      <ui-text-input-with-label :value="serverAddress" :label="$strings.LabelHost" disabled />

      <ui-text-input-with-label :value="username" :label="$strings.LabelUsername" disabled />

      <div v-if="serverVersion" class="flex items-center justify-between px-1 pt-1 text-xs text-fg-muted">
        <span>Server version</span>
        <span class="font-mono font-semibold text-sage">v{{ serverVersion }}</span>
      </div>

      <ui-btn color="terracotta" class="flex items-center justify-center gap-2 w-full text-white rounded-2xl border-0 text-sm font-semibold h-11 mt-4" @click="logout">{{ $strings.ButtonSwitchServerUser }}<span class="material-symbols" style="font-size: 1.1rem">logout</span></ui-btn>
    </div>

    <modals-edit-profile-modal v-model="showEditProfileModal" />

    <div class="flex justify-center items-center my-4 left-0 right-0 bottom-0 absolute p-4">
      <p class="text-sm text-fg">{{ $strings.MessageReportBugsAndContribute }} <a class="underline" href="https://github.com/advplyr/audiobookshelf-app" target="_blank">GitHub</a></p>
      <a href="https://github.com/advplyr/audiobookshelf-app" target="_blank" class="text-fg hover:scale-150 hover:rotate-6 transform duration-500 ml-2">
        <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" width="24" height="24" viewBox="0 0 24 24">
          <path
            d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
          />
        </svg>
      </a>
    </div>
  </div>
</template>

<script>
export default {
  asyncData({ redirect, store }) {
    if (!store.state.socketConnected) {
      return redirect('/connect')
    }
    return {}
  },
  data() {
    return {
      showEditProfileModal: false
    }
  },
  computed: {
    username() {
      if (!this.user) return ''
      return this.user.username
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
    user() {
      return this.$store.state.user.user
    },
    serverConnectionConfig() {
      return this.$store.state.user.serverConnectionConfig || {}
    },
    serverAddress() {
      return this.serverConnectionConfig.address
    },
    serverVersion() {
      // Saved in server connection config after 0.9.81
      return this.serverConnectionConfig.version
    }
  },
  methods: {
    async logout() {
      await this.$hapticsImpact()
      await this.$store.dispatch('user/logout')
      this.$router.push('/connect')
    }
  },
  mounted() {}
}
</script>
