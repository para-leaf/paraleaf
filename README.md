# ParaLeaf

> **外文网页，原文译文上下对照。**
> A lightweight, distraction-free Android bilingual web reader.

- **官网与直链下载 / Website**: [https://paraleaf.dev](https://paraleaf.dev)
- **历史版本 / Releases**: [GitHub Releases](https://github.com/para-leaf/paraleaf/releases)
- **问题与建议 / Feedback**: [GitHub Issues](https://github.com/para-leaf/paraleaf/issues)
- **隐私政策 / Privacy**: [https://paraleaf.dev/privacy](https://paraleaf.dev/privacy)
- **请作者喝杯咖啡 / Support**: [Ko-fi (海外)](https://ko-fi.com/paraleaf) · [微信赞赏码 (国内)](https://paraleaf.dev/#support)

![ParaLeaf Preview](site/assets/og-cover.png)

## 核心特性 / Highlights

1. **双语对照阅读**：视口优先并发翻译，清爽无水印，自动展开被折叠裁切的标题与简介，一键切换双语 / 仅看译文 / 原文。
2. **长按自己改译名**：遇到翻车的人名、标签或术语，长按选中填上你想要的译法，保存后整站自动生效。
3. **默认屏蔽广告**：轻量网络层与悬浮横幅清理，自动挡掉干扰弹窗且不误伤正文插图，菜单内随时可开关。
4. **四种引擎自由切换**：
   - **Google 在线**（免费 · 需梯子 · 多语种准）
   - **有道在线**（免费 · 免翻墙 · 国内直连快）
   - **离线精译 · 混元**（免费 · 可选按需下载 1.13 GB 本地模型 · 断网可用）
   - **自带接口（进阶）**（接入你自己的 OpenAI 兼容接口）
5. **自动更新提醒**：每日最多静默检查一次官网更新清单，有新版温和提示，覆盖安装无损保留书签、词表与本地模型。

## 安装与校验 / Download & Verify

- 正式包名：`app.paraleaf`（安装包仅 **2.36 MB**，仅申请 `INTERNET` 唯一权限）
- 最新版本：`v0.1.2-beta`（`versionCode 3`，Android 8.0+ / ARM64）
- APK SHA-256：`03aa5246017096dd14eb66e9be1fbc9d5f008a265fe5c99c13e7bb23ba69d2b0`
- 签名证书 SHA-256：`90c8af8376921cefcef39aaff5456d035e33c7f5d8c03259fd764c4debf00419`

### 最新更新（v0.1.2-beta）

- 修复 Google 翻译（尤其日译中）偶发中途输出英文句的问题，新增目标语校验、显式源语重试与英文片段自动补译。
- 修复添加自定义译名后 Google 偶发跳过该段（切混元正常、切回谷歌仍跳过）的问题，增加单段自愈重试、占位符宽容还原与去掩码兜底，并拒绝缓存未译结果。
- 词表输入框提示与「填入常见示例」全面改为无 IP 中立样例。

## 请开发者喝杯咖啡 / Buy Me a Coffee

ParaLeaf 本体完全免费，无广告、无会员、无付费墙。如果它帮你省下了查词与关广告的烦躁，欢迎随心请开发者喝杯咖啡：

- **海外 / International**：[Ko-fi — ko-fi.com/paraleaf](https://ko-fi.com/paraleaf)
- **国内 / WeChat**：访问 [paraleaf.dev/#support](https://paraleaf.dev/#support) 或直接扫码下方 ParaLeaf 专属微信赞赏码：

<p align="center">
  <img src="site/assets/wechat-tip.png" width="260" alt="ParaLeaf 微信赞赏码" />
</p>

> 本仓库用于 ParaLeaf 官方发布、官网托管与用户反馈收集。ParaLeaf 本体完全免费，不收集任何个人数据。
>
> ※ 展示图片均为功能演示 Demo，不代表开发者立场。
