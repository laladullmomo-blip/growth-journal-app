# 成长记录 App 开发交接说明

## 项目位置

当前项目目录：

`/Users/aimao/Documents/Codex/2026-04-29/files-mentioned-by-the-user-chatgpt`

如果换另一个 Codex / ChatGPT 账号继续开发，直接让新账号打开这个文件夹即可。

## 当前版本

最新 APK：

`/Users/aimao/Downloads/growth-journal-beta-v15.apk`

当前 Android 版本信息：

- package: `com.growthjournal.beta`
- versionCode: `15`
- versionName: `0.15-beta`
- targetSdkVersion: `34`
- minSdkVersion: `23`

## 应用内容

这是一个儿童成长记录 App，当前主要功能包括：

- 首次进入填写家长账号和宝宝信息
- 宝宝档案自动导入
- 上传宝宝头像，未上传时使用默认男孩/女孩头像
- 记录身高、体重、备注
- 首页展示最新记录、成长趋势、成长目标和小贴士
- 趋势页可切换身高/体重、周期，并点击曲线节点查看数据
- 分析页展示综合评估、身高分析、体重分析和自然语言同龄参考
- 记录页支持月度/年度目标、随机奖励、自填奖励
- 历史记录支持删除，删除前确认，删除后同步首页/趋势/分析/目标
- 我的页保留宝宝档案、测量提醒、隐私与导出、重置数据
- 重置数据前有确认弹窗

## UI 风格

整体 UI 是可爱手账贴纸风：

- 奶油纸张背景
- 虚线贴纸卡片
- 长颈鹿、小熊、奖杯、星星、彩虹云等素材
- 扁平手绘底部导航
- 顶部有 Android 原生安全留白，避免挖孔屏遮挡

## 关键文件

- `index.html`: 页面入口
- `styles.css`: 全部 UI 样式
- `app.js`: 应用逻辑、状态、页面渲染
- `android/AndroidManifest.xml`: Android 包配置和版本号
- `android/src/com/growthjournal/beta/MainActivity.java`: Android WebView 壳
- `scripts/build_android_apk.py`: APK 构建脚本
- `assets/`: UI 图片、贴纸、默认头像、图标资源
- `android/res/mipmap-*/ic_launcher.png`: Android 桌面图标

## 构建 APK

在项目目录执行：

```bash
python3 scripts/build_android_apk.py
```

构建输出：

`android-beta-build/growth-journal-beta.apk`

复制到下载目录示例：

```bash
cp android-beta-build/growth-journal-beta.apk /Users/aimao/Downloads/growth-journal-beta-v15.apk
```

每次给用户安装的新版本，需要同步更新：

- `android/AndroidManifest.xml` 的 `versionCode`
- `android/AndroidManifest.xml` 的 `versionName`
- `index.html` 里的 `styles.css?v=...`
- `index.html` 里的 `app.js?v=...`

## 签名注意事项

`.android-build/signing` 里保存了当前 APK 签名 key。

如果以后想让手机直接覆盖安装新版本，必须继续使用这套签名 key。不要删除 `.android-build/signing`，也不要换包名。

如果换电脑开发，建议连同 `.android-build/signing` 一起迁移。

## 最近一次改动 v15

v15 主要修复：

- 补全 WS/T 423-2022 中 0-6岁9个月男孩、女孩身高和体重参考表
- 修正 7 岁以上身高参考逻辑，不再把 7 岁以下表的最后一行套用到 9 岁等大龄儿童
- 补全 WS/T 612-2018 中 7-18 岁男孩、女孩身高标准，9 岁男孩同龄中间线为 `135.81 cm`
- 7 岁以上体重不再伪造单独同龄线，改为提示结合身高、体重指数和长期趋势判断
- 页面展示去掉 SDS、P50、P99、百分位等专业词，改为“同龄常见范围”“比同龄中间水平高/低”等自然语言
- 趋势页、分析页、首页和我的页同步使用新的自然语言对照结果

## 给新账号的建议提示词

可以把下面这段发给新账号：

> 请继续开发这个儿童成长记录 App。项目目录是 `/Users/aimao/Documents/Codex/2026-04-29/files-mentioned-by-the-user-chatgpt`，请先阅读 `DEVELOPMENT_HANDOFF.md`，再检查 `app.js`、`styles.css`、`android/AndroidManifest.xml`。当前最新版本是 v15，APK 在 `/Users/aimao/Downloads/growth-journal-beta-v15.apk`。后续每次修改后请构建新版 APK，并复制到 Downloads。
