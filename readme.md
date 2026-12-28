<div align="center">
  <img src="static/Logo.png" width="96" height="96" alt="WarmLeaf App Icon" />

  <h1>WarmLeaf</h1>

  <p><strong>温润书房 × 液态玻璃 —— 重新设计的 Audiobookshelf Android 客户端</strong></p>
  <p><em>A warm-paper, Liquid Glass redesign of <a href="https://github.com/advplyr/audiobookshelf-app">advplyr/audiobookshelf-app</a> for Android.</em></p>

  <p>
    <a href="https://github.com/1SmithJohn4/warmleaf-audiobookshelf/releases/latest">
      <img src="https://img.shields.io/github/v/release/1SmithJohn4/warmleaf-audiobookshelf?style=flat-square&color=B85D3B&label=Release" alt="Latest Release" />
    </a>
    <a href="https://github.com/1SmithJohn4/warmleaf-audiobookshelf/actions/workflows/build-apk.yml">
      <img src="https://img.shields.io/github/actions/workflow/status/1SmithJohn4/warmleaf-audiobookshelf/build-apk.yml?branch=main&style=flat-square&color=527963&label=Android%20APK" alt="Build Status" />
    </a>
    <img src="https://img.shields.io/badge/Package-com.warmleaf.app-5E5D59?style=flat-square" alt="Package ID" />
    <img src="https://img.shields.io/badge/License-GPL--3.0-141413?style=flat-square" alt="License" />
  </p>

  <p>
    <a href="https://github.com/1SmithJohn4/warmleaf-audiobookshelf/releases/latest">下载最新 APK</a> ·
    <a href="#核心特性">核心特性</a> ·
    <a href="#安装与升级">安装与升级</a> ·
    <a href="#常见问题">常见问题</a> ·
    <a href="#自行构建">自行构建</a>
  </p>
</div>

---

## 简介

**WarmLeaf** 基于开源项目 [advplyr/audiobookshelf-app](https://github.com/advplyr/audiobookshelf-app)（`0.14.3-beta`）进行视觉与交互重构，保留完整的服务器同步、离线下载、播放队列与原生 ExoPlayer 引擎，同时将移动端界面重新打磨为适合长时间阅读与听书的 **暖白纸感 + 克制液态玻璃** 体验。

> 使用独立应用包名（`com.warmleaf.app` / debug 版 `com.warmleaf.app.debug`），可与官方 Audiobookshelf 客户端**并存安装**，互不干扰。

---

## 核心特性

### 视觉与交互设计
- **暖白纸感 × 克制液态玻璃**：内容区保持干净柔和的纸面底色，仅在悬浮顶栏胶囊、底部导航 Dock、迷你播放器与弹出抽屉上使用毛玻璃质感，避免视觉噪点。
- **物理弹簧动效**：采用 Chromium 原生 CSS `linear(...)` 弹簧曲线，按钮按压与回弹跟手且可打断，零额外 JS 开销。
- **轻量化 SVG 光学折射**：在悬浮小胶囊与底部 Dock 上通过 `@supports` 渐进启用轻量边缘折射滤镜（低性能/非 Chromium 环境自动平滑降级为磨砂玻璃）。
- **日夜自动切换**：默认 `system` 模式，跟随系统在 **暖白纸感（日间）** 与 **胡桃木深色（夜间）** 之间切换，同时保留纯黑与浅色主题选项。
- **全局底部玻璃抽屉**：媒体库切换、筛选、排序、章节、倍速、睡眠定时、书签、跳过设置与详情弹窗全部统一为圆角滑出式底部抽屉。

### 听书实用功能
- **原生后台级「跳过片头 / 片尾」**：支持全局与单本书独立配置跳过秒数。跳过逻辑直接运行在 Android 原生 **ExoPlayer (`PlayerNotificationService.kt`)** 中，息屏后台播放同样精准触发；播放器顶部居中胶囊一键直达设置。
- **本地隐藏媒体库**：面对服务商自带的内部编号库（如 `artx*` 等），可在媒体库弹窗右上角开启 **「管理隐藏」** 一键屏蔽，随时可恢复（不会影响服务器数据）。
- **自定义本地头像与昵称**：即使使用非管理员的共享账号，也可在侧边栏顶部或「账户」页上传相册图片（自动居中裁剪压缩为 `256×256`）、选择 6 款暖色底色并设置显示昵称；顶栏、侧边栏与账户页实时同步。
- **手势与细节优化**：全屏播放器支持手势切章与下拉收起；首页「继续收听」卡片播放/暂停按钮与底层音频实时同步；迷你播放器胶囊与底部 Dock 层级间距清晰不遮挡。

### 色彩规范（日间暖白纸感）

| 用途 | 色值 | 说明 |
| --- | --- | --- |
| 页面底色 | `#FAF9F5` | 清透暖白纸面 |
| 墨黑主文 | `#141413` | 标题与核心信息 |
| 次级正文 | `#5E5D59` | 作者与辅助说明 |
| 细线分隔 | `#F0EEE6` | 柔和层级与边框 |
| 主按钮色 | `#B85D3B` | 沉稳赤陶（保证白字对比度） |
| 进度点缀 | `#D97757` | 细进度条与状态指示 |
| 完成 / 活跃 | `#527963` | 鼠尾草绿 |

---

## 安装与升级

1. 前往 [**Releases**](https://github.com/1SmithJohn4/warmleaf-audiobookshelf/releases/latest) 页面下载最新的 `.apk` 文件。
2. 在 Android 手机上直接安装（首次安装需允许「安装未知来源应用」）。
3. 输入你的 Audiobookshelf 服务器地址与账号登录即可使用。

> **覆盖升级说明**：自 **`v1.0.8`** 起，CI 使用固定的调试签名密钥（`warmleaf-debug.keystore`）并自动同步递增 `versionCode` 与 `versionName`。如果你之前安装的是 `v1.0.7` 及更早版本，**只需卸载一次**后安装 `v1.0.8`，此后所有新版本均可直接无缝覆盖升级，本地头像、昵称、跳过片头片尾及隐藏媒体库等偏好都会完整保留。

---

## 常见问题

<details>
<summary><strong>为什么从旧版官方 App 切换到 WarmLeaf 后会提示「无法刷新令牌，需要重新登录」？</strong></summary>
<br />
WarmLeaf 基于上游 <code>0.14.3-beta</code>，采用新的 <strong>Access Token + Refresh Token</strong> 双令牌认证机制；如果你之前使用的是旧版官方客户端，可能走的是旧版永久令牌。重新输入密码登录一次即可，或尽量避免在两个客户端同时频繁切换同一账号。
</details>

<details>
<summary><strong>媒体库列表里出现 <code>artx*</code> 这类字母编号是什么？</strong></summary>
<br />
这些是服务器端配置的内部媒体库名称。点击右上角 <strong>「管理隐藏」</strong> 即可在本地将其隐藏，不会修改或删除服务器内容。
</details>

<details>
<summary><strong>自定义头像、昵称、跳过秒数会上传到服务器吗？</strong></summary>
<br />
不会。这些个性化配置全部通过 Capacitor Preferences 仅保存在你的手机本地，不需要服务器管理员权限，也不会影响同一账号的其他用户。
</details>

---

## 自行构建

本仓库已配置 GitHub Actions 工作流 [`.github/workflows/build-apk.yml`](.github/workflows/build-apk.yml)：

- 推送到 `main` 分支：自动编译 Debug APK 并上传为构建产物（Artifacts）。
- 推送 `v*` 标签（如 `v1.0.8`）：自动同步 `versionCode` / `versionName`、编译 APK 并发布 **GitHub Release**。

### 本地环境要求
- Node.js 20+（Nuxt 2 / Webpack 4 需携带 `NODE_OPTIONS=--openssl-legacy-provider`）
- Java 21（Capacitor 7 要求）
- Android SDK

```bash
npm ci --legacy-peer-deps
NODE_OPTIONS=--openssl-legacy-provider npm run generate
npx cap sync android
./android/gradlew assembleDebug -p android
```

---

## 致谢与协议

- 上游项目：[advplyr/audiobookshelf-app](https://github.com/advplyr/audiobookshelf-app)（感谢作者与所有贡献者）
- 设计灵感：Apple Liquid Glass 材质规范、Anthropic 暖白纸感色板与 [frontend-design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) 准则
- 开源协议：遵循上游 [**GPL-3.0 License**](LICENSE) 开源。
