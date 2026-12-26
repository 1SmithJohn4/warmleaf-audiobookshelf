<template>
  <modals-modal v-model="show" :width="400" height="100%">
    <div class="w-full h-full overflow-hidden absolute top-0 left-0 flex items-end justify-center" @click="show = false">
      <div class="liquid-glass-sheet w-full rounded-t-[32px] px-5 pt-3 pb-7 overflow-y-auto" style="max-height: 85%" @click.stop>
        <!-- Grab handle -->
        <div class="w-10 h-1 rounded-full bg-fg/20 mx-auto mb-3"></div>

        <!-- Header -->
        <div class="flex items-center justify-between pb-3 mb-4 border-b border-fg/10">
          <h2 class="font-serif text-base font-semibold text-fg">编辑头像与昵称</h2>
          <button type="button" class="liquid-press h-8 w-8 rounded-full bg-fg/5 flex items-center justify-center text-fg-muted hover:text-fg" @click="show = false">
            <span class="material-symbols text-lg">close</span>
          </button>
        </div>

        <!-- Avatar Preview & Picker -->
        <div class="flex flex-col items-center mb-5">
          <button type="button" class="liquid-press relative h-20 w-20 rounded-3xl overflow-hidden shadow-md flex items-center justify-center text-white font-serif text-3xl font-semibold" :style="avatarDataUrl ? {} : { backgroundColor: selectedColor }" @click="triggerFilePicker">
            <img v-if="avatarDataUrl" :src="avatarDataUrl" alt="avatar" class="h-full w-full object-cover" />
            <span v-else>{{ previewInitial }}</span>
            <div class="absolute inset-x-0 bottom-0 h-7 bg-black/45 backdrop-blur-sm flex items-center justify-center">
              <span class="material-symbols text-white text-sm">photo_camera</span>
            </div>
          </button>

          <input ref="fileInput" type="file" accept="image/*" class="hidden" @change="onFileSelected" />

          <div class="flex items-center gap-2 mt-3">
            <button type="button" class="liquid-press px-3.5 py-1.5 rounded-full bg-fg/5 hover:bg-fg/10 text-xs font-medium text-fg flex items-center gap-1" @click="triggerFilePicker">
              <span class="material-symbols text-sm text-terracotta">add_photo_alternate</span>
              <span>选择相册图片</span>
            </button>
            <button v-if="avatarDataUrl" type="button" class="liquid-press px-3 py-1.5 rounded-full bg-fg/5 hover:bg-error/10 text-xs font-medium text-fg-muted hover:text-error" @click="clearAvatar">
              恢复默认
            </button>
          </div>
        </div>

        <!-- Color Swatches for default letter avatar -->
        <div class="mb-5">
          <p class="text-xs font-medium text-fg-muted mb-2.5 px-1">默认头像底色</p>
          <div class="flex items-center justify-between gap-2 px-1">
            <button
              v-for="swatch in swatches"
              :key="swatch.hex"
              type="button"
              :aria-label="swatch.name"
              class="liquid-press h-9 w-9 rounded-2xl flex items-center justify-center transition-transform"
              :class="selectedColor === swatch.hex ? 'ring-2 ring-offset-2 ring-terracotta scale-105' : 'opacity-80 hover:opacity-100'"
              :style="{ backgroundColor: swatch.hex }"
              @click="selectedColor = swatch.hex"
            >
              <span v-if="selectedColor === swatch.hex" class="material-symbols text-white text-base">check</span>
            </button>
          </div>
        </div>

        <!-- Nickname Input -->
        <div class="mb-5">
          <label class="block text-xs font-medium text-fg-muted mb-1.5 px-1">显示昵称</label>
          <div class="relative flex items-center">
            <input
              v-model="nickname"
              type="text"
              maxlength="24"
              :placeholder="serverUsername || '输入你喜欢的昵称'"
              class="w-full h-11 pl-3.5 pr-9 rounded-2xl bg-fg/5 border border-border/60 focus:border-terracotta focus:outline-none text-sm text-fg placeholder-fg-muted/60"
            />
            <button v-if="nickname" type="button" class="absolute right-2.5 h-6 w-6 rounded-full bg-fg/10 flex items-center justify-center text-fg-muted" @click="nickname = ''">
              <span class="material-symbols text-sm">close</span>
            </button>
          </div>
          <p class="text-[11px] text-fg-muted/80 mt-2 px-1">仅保存在本机设备，不会修改服务器账号信息。</p>
        </div>

        <!-- Save Button -->
        <ui-btn color="terracotta" class="w-full h-11 rounded-2xl text-white font-semibold text-sm flex items-center justify-center gap-1.5 border-0" @click="saveProfile">
          <span class="material-symbols text-lg">check</span>
          <span>保存</span>
        </ui-btn>
      </div>
    </div>
  </modals-modal>
</template>

<script>
export default {
  props: {
    value: Boolean
  },
  data() {
    return {
      nickname: '',
      avatarDataUrl: '',
      selectedColor: '#B85D3B',
      swatches: [
        { name: '赤陶', hex: '#B85D3B' },
        { name: '鼠尾草', hex: '#527963' },
        { name: '胡桃木', hex: '#6B4E3D' },
        { name: '琥珀', hex: '#C0823D' },
        { name: '灰蓝', hex: '#4F6272' },
        { name: '梅紫', hex: '#7B506F' }
      ]
    }
  },
  computed: {
    show: {
      get() {
        return this.value
      },
      set(val) {
        this.$emit('input', val)
      }
    },
    serverUsername() {
      return this.$store.state.user.user?.username || ''
    },
    previewInitial() {
      const name = (this.nickname || '').trim() || this.serverUsername || 'U'
      return name.charAt(0).toUpperCase()
    }
  },
  watch: {
    show(val) {
      if (val) {
        const current = this.$store.state.user.localProfile || {}
        this.nickname = current.nickname || ''
        this.avatarDataUrl = current.avatarDataUrl || ''
        this.selectedColor = current.avatarColor || '#B85D3B'
      }
    }
  },
  methods: {
    triggerFilePicker() {
      if (this.$refs.fileInput) {
        this.$refs.fileInput.value = ''
        this.$refs.fileInput.click()
      }
    },
    clearAvatar() {
      this.$hapticsImpact()
      this.avatarDataUrl = ''
    },
    onFileSelected(event) {
      const file = event.target?.files?.[0]
      if (!file) return
      if (!file.type.startsWith('image/')) {
        this.$toast.error('请选择图片文件')
        return
      }
      const reader = new FileReader()
      reader.onload = (e) => {
        const img = new Image()
        img.onload = () => {
          try {
            const size = 256
            const canvas = document.createElement('canvas')
            canvas.width = size
            canvas.height = size
            const ctx = canvas.getContext('2d')
            // Center-crop to square
            const minSide = Math.min(img.width, img.height)
            const sx = (img.width - minSide) / 2
            const sy = (img.height - minSide) / 2
            ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size)
            this.avatarDataUrl = canvas.toDataURL('image/jpeg', 0.85)
          } catch (err) {
            console.error('[EditProfileModal] Failed to process image', err)
            this.$toast.error('图片处理失败，请重试')
          }
        }
        img.onerror = () => {
          this.$toast.error('无法读取所选图片')
        }
        img.src = e.target.result
      }
      reader.readAsDataURL(file)
    },
    async saveProfile() {
      await this.$hapticsImpact()
      const saved = await this.$localStore.setUserProfile({
        nickname: this.nickname,
        avatarDataUrl: this.avatarDataUrl,
        avatarColor: this.selectedColor
      })
      if (saved) {
        this.$store.commit('user/setLocalProfile', saved)
        this.$toast.success('已保存头像与昵称')
      }
      this.show = false
    }
  }
}
</script>
