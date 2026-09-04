# Iron Reactor Dynamic Skin

作者：[@sks-curry](https://github.com/sks-curry)

这是一个面向 Codex++ / Codex Dream Skin 的双轨主题工程：

- `dist/Iron-Reactor-Static-Theme.zip`：标准三文件静态主题包，提供反应堆机库壁纸与 Arc Glass 面板。
- `dist/iron-reactor-overlay.bundle.js`：动态主题脚本，内嵌壁纸与 Mark III 风格正面结构粒子，不依赖 Dream Skin 背景热加载。
- `preview/index.html`：无需连接 Codex 的本地交互预览。

## 动画行为

- 结构粒子层始终使用 `pointer-events: none`，Codex++ 原生侧栏、顶栏和内容控件保持可用。
- 进入装甲区域后进入 `arming`；持续 480ms 后进入 `focused` 并平滑拉近至 1.25 倍。
- 头盔、胸甲、左右手臂、腰部、左右腿和双脚共九个局部感应区域可分别点亮。
- 反应堆能量线路、头脚粒子、扫描线和足底双层全息环独立动画。
- 装甲随鼠标产生轻微三维视差旋转；“减少动态效果”模式会降低幅度和速度，而不是完全关闭。
- Arc Glass 对侧栏、主内容、顶部栏、输入框和右侧浮层使用不同透明度，装甲结构保持在玻璃之上、原生文字之下。

## 构建

```powershell
powershell.exe -NoProfile -ExecutionPolicy RemoteSigned -File .\scripts\build.ps1
```

构建只写入本项目的 `dist/`，不会修改 WindowsApps、Codex 配置、认证信息或当前主题。

## 预览

![演示截图一](preview/presentation-1.png)

![演示截图二](preview/presentation-2.png)

直接打开 `preview/index.html`，将鼠标放在中右侧装甲上约半秒。

## 接入 Codex

静态模式：导入并选择 `dist/Iron-Reactor-Static-Theme.zip`。

动态模式：将 `dist/iron-reactor-overlay.bundle.js` 安装为 Codex++ 用户脚本。开发调试也可以附着到已存在的本机 CDP 会话：

```powershell
node .\scripts\attach-to-codex.mjs --port 9229
```

如果 Codex++ 使用其他端口，请从其状态或日志中读取端口并替换 `9229`。

移除动态层：

```powershell
node .\scripts\attach-to-codex.mjs --port 9229 --remove
```

注意：这只是附着到已存在且仅监听 `127.0.0.1` 的 CDP 会话，不负责开启调试端口。CDP 没有同机身份认证，使用完成后应通过 Dream Skin 的完整 Restore 关闭风险窗口。

## 兼容边界

Dream Skin 的标准 Safe CSS 合同不允许 `transform`、`animation`、自定义 DOM 或额外图片文件，因此动态层不能放进普通主题 ZIP。静态主题包保持标准兼容；动态效果通过独立、可清理的 renderer 覆盖层提供。

## 许可

- 源代码使用 MIT License。
- `assets/` 下的原创 AI 生成视觉素材使用 CC BY 4.0，署名为 `sks-curry`。
- 本项目为独立社区作品，与 OpenAI、Marvel 或其他第三方品牌无隶属关系，不包含第三方商标素材。
