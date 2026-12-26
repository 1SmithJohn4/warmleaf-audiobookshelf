import { Preferences } from '@capacitor/preferences'

class LocalStorage {
  constructor(vuexStore) {
    this.vuexStore = vuexStore
  }

  async setUserSettings(settings) {
    try {
      await Preferences.set({ key: 'userSettings', value: JSON.stringify(settings) })
    } catch (error) {
      console.error('[LocalStorage] Failed to update user settings', error)
    }
  }

  async getUserSettings() {
    try {
      const settingsObj = await Preferences.get({ key: 'userSettings' }) || {}
      return settingsObj.value ? JSON.parse(settingsObj.value) : null
    } catch (error) {
      console.error('[LocalStorage] Failed to get user settings', error)
      return null
    }
  }

  async setServerSettings(settings) {
    try {
      await Preferences.set({ key: 'serverSettings', value: JSON.stringify(settings) })
      console.log('Saved server settings', JSON.stringify(settings))
    } catch (error) {
      console.error('[LocalStorage] Failed to update server settings', error)
    }
  }

  async getServerSettings() {
    try {
      var settingsObj = await Preferences.get({ key: 'serverSettings' }) || {}
      return settingsObj.value ? JSON.parse(settingsObj.value) : null
    } catch (error) {
      console.error('[LocalStorage] Failed to get server settings', error)
      return null
    }
  }

  async setPlayerSettings(playerSettings) {
    try {
      await Preferences.set({ key: 'playerSettings', value: JSON.stringify(playerSettings) })
    } catch (error) {
      console.error('[LocalStorage] Failed to set player settings', error)
    }
  }

  async getPlayerSettings() {
    try {
      const playerSettingsObj = await Preferences.get({ key: 'playerSettings' }) || {}
      return playerSettingsObj.value ? JSON.parse(playerSettingsObj.value) : null
    } catch (error) {
      console.error('[LocalStorage] Failed to get player settings', error)
      return false
    }
  }

  async setBookshelfListView(useIt) {
    try {
      await Preferences.set({ key: 'bookshelfListView', value: useIt ? '1' : '0' })
    } catch (error) {
      console.error('[LocalStorage] Failed to set bookshelf list view', error)
    }
  }

  async getBookshelfListView() {
    try {
      var obj = await Preferences.get({ key: 'bookshelfListView' }) || {}
      return obj.value === '1'
    } catch (error) {
      console.error('[LocalStorage] Failed to get bookshelf list view', error)
      return false
    }
  }

  async setLastLibraryId(libraryId) {
    try {
      await Preferences.set({ key: 'lastLibraryId', value: libraryId })
      console.log('[LocalStorage] Set Last Library Id', libraryId)
    } catch (error) {
      console.error('[LocalStorage] Failed to set last library id', error)
    }
  }

  async removeLastLibraryId() {
    try {
      await Preferences.remove({ key: 'lastLibraryId' })
      console.log('[LocalStorage] Remove Last Library Id')
    } catch (error) {
      console.error('[LocalStorage] Failed to remove last library id', error)
    }
  }

  async getLastLibraryId() {
    try {
      var obj = await Preferences.get({ key: 'lastLibraryId' }) || {}
      return obj.value || null
    } catch (error) {
      console.error('[LocalStorage] Failed to get last library id', error)
      return false
    }
  }

  async setTheme(theme) {
    try {
      await Preferences.set({ key: 'theme', value: theme })
      console.log('[LocalStorage] Set theme', theme)
    } catch (error) {
      console.error('[LocalStorage] Failed to set theme', error)
    }
  }

  async getTheme() {
    try {
      var obj = await Preferences.get({ key: 'theme' }) || {}
      return obj.value || null
    } catch (error) {
      console.error('[LocalStorage] Failed to get theme', error)
      return false
    }
  }

  async setLanguage(lang) {
    try {
      await Preferences.set({ key: 'lang', value: lang })
      console.log('[LocalStorage] Set lang', lang)
    } catch (error) {
      console.error('[LocalStorage] Failed to set lang', error)
    }
  }

  async getLanguage() {
    try {
      var obj = await Preferences.get({ key: 'lang' }) || {}
      return obj.value || null
    } catch (error) {
      console.error('[LocalStorage] Failed to get lang', error)
      return false
    }
  }

  /**
   * Get preference value by key
   * 
   * @param {string} key 
   * @returns {Promise<string>}
   */
  async getPreferenceByKey(key) {
    try {
      const obj = await Preferences.get({ key }) || {}
      return obj.value || null
    } catch (error) {
      console.error(`[LocalStorage] Failed to get preference "${key}"`, error)
      return null
    }
  }

  async getSkipSettings() {
    try {
      const obj = (await Preferences.get({ key: 'skipIntroOutroSettings' })) || {}
      if (!obj.value) return { enabled: false, introSeconds: 0, outroSeconds: 0 }
      const parsed = JSON.parse(obj.value)
      return {
        enabled: !!parsed.enabled,
        introSeconds: Math.max(0, Number(parsed.introSeconds) || 0),
        outroSeconds: Math.max(0, Number(parsed.outroSeconds) || 0)
      }
    } catch (error) {
      console.error('[LocalStorage] Failed to get skip settings', error)
      return { enabled: false, introSeconds: 0, outroSeconds: 0 }
    }
  }

  async setSkipSettings(settings) {
    try {
      const payload = {
        enabled: !!settings.enabled,
        introSeconds: Math.max(0, Math.round(Number(settings.introSeconds) || 0)),
        outroSeconds: Math.max(0, Math.round(Number(settings.outroSeconds) || 0))
      }
      await Preferences.set({ key: 'skipIntroOutroSettings', value: JSON.stringify(payload) })
      console.log('[LocalStorage] Set skip settings', payload)
    } catch (error) {
      console.error('[LocalStorage] Failed to set skip settings', error)
    }
  }

  async getItemSkipSettings(itemKey) {
    if (!itemKey) return null
    try {
      const obj = (await Preferences.get({ key: `skipIntroOutroItem_${itemKey}` })) || {}
      if (!obj.value) return null
      const parsed = JSON.parse(obj.value)
      return {
        enabled: !!parsed.enabled,
        introSeconds: Math.max(0, Number(parsed.introSeconds) || 0),
        outroSeconds: Math.max(0, Number(parsed.outroSeconds) || 0)
      }
    } catch (error) {
      console.error('[LocalStorage] Failed to get item skip settings', error)
      return null
    }
  }

  async setItemSkipSettings(itemKey, settings) {
    if (!itemKey) return
    try {
      if (!settings) {
        await Preferences.remove({ key: `skipIntroOutroItem_${itemKey}` })
        return
      }
      const payload = {
        enabled: !!settings.enabled,
        introSeconds: Math.max(0, Math.round(Number(settings.introSeconds) || 0)),
        outroSeconds: Math.max(0, Math.round(Number(settings.outroSeconds) || 0))
      }
      await Preferences.set({ key: `skipIntroOutroItem_${itemKey}`, value: JSON.stringify(payload) })
      console.log('[LocalStorage] Set item skip settings', itemKey, payload)
    } catch (error) {
      console.error('[LocalStorage] Failed to set item skip settings', error)
    }
  }

  async getHiddenLibraryIds() {
    try {
      const obj = (await Preferences.get({ key: 'hiddenLibraryIds' })) || {}
      if (!obj.value) return []
      const parsed = JSON.parse(obj.value)
      return Array.isArray(parsed) ? parsed : []
    } catch (error) {
      console.error('[LocalStorage] Failed to get hidden library ids', error)
      return []
    }
  }

  async setHiddenLibraryIds(ids) {
    try {
      const clean = Array.isArray(ids) ? [...new Set(ids)] : []
      await Preferences.set({ key: 'hiddenLibraryIds', value: JSON.stringify(clean) })
      console.log('[LocalStorage] Set hidden library ids', clean)
    } catch (error) {
      console.error('[LocalStorage] Failed to set hidden library ids', error)
    }
  }

  async getUserProfile() {
    try {
      const obj = (await Preferences.get({ key: 'userProfile' })) || {}
      if (!obj.value) return { nickname: '', avatarDataUrl: '', avatarColor: '' }
      const parsed = JSON.parse(obj.value)
      return {
        nickname: typeof parsed?.nickname === 'string' ? parsed.nickname : '',
        avatarDataUrl: typeof parsed?.avatarDataUrl === 'string' ? parsed.avatarDataUrl : '',
        avatarColor: typeof parsed?.avatarColor === 'string' ? parsed.avatarColor : ''
      }
    } catch (error) {
      console.error('[LocalStorage] Failed to get user profile', error)
      return { nickname: '', avatarDataUrl: '', avatarColor: '' }
    }
  }

  async setUserProfile(profile) {
    try {
      const clean = {
        nickname: typeof profile?.nickname === 'string' ? profile.nickname.trim().slice(0, 24) : '',
        avatarDataUrl: typeof profile?.avatarDataUrl === 'string' ? profile.avatarDataUrl : '',
        avatarColor: typeof profile?.avatarColor === 'string' ? profile.avatarColor : ''
      }
      await Preferences.set({ key: 'userProfile', value: JSON.stringify(clean) })
      return clean
    } catch (error) {
      console.error('[LocalStorage] Failed to set user profile', error)
      return null
    }
  }
}


export default ({ app, store }, inject) => {
  inject('localStore', new LocalStorage(store))
}
