# Iron Reactor Dynamic Skin

作者：[@sks-curry](https://github.com/sks-curry)

这是一个面向 Codex Dream Skin 的双轨主题工程：

- `dist/Iron-Reactor-Static-Theme.zip`：标准三文件主题包，可由 Dream Skin 导入；人物已烘焙进背景，不含独立动画。
- `dist/iron-reactor-overlay.bundle.js`：动态人物覆盖层。鼠标在人物区域持续停留后，仅放大正面粒子人物，不拦截 Codex 原生点击。
- `preview/index.html`：无需连接 Codex 的本地交互预览。

## 动画行为

- 人物层始终使用 `pointer-events: none`。
- 文档级 `pointermove` 只做椭圆几何命中，不注册点击处理。
- 进入人物区域后进入 `arming` 状态；持续 480ms 后进入 `focused`。
- `focused` 将人物平滑拉近至 1.34 倍，同时增强粒子辉光。
- 离开区域后立即复位；系统开启“减少动态效果”时禁用拉近与视差。

## 构建

```powershell
powershell.exe -NoProfile -ExecutionPolicy RemoteSigned -File .\scripts\build.ps1
```

构建只写入本项目的 `dist/`，不会修改 WindowsApps、Codex 配置、认证信息或当前主题。

## 预览

直接打开 `preview/index.html`，将鼠标放在中右侧粒子人物上约半秒。

## 接入 Codex

1. 安装并启动 Codex Dream Skin，导入 `Iron-Reactor-Static-Theme.zip` 并显式选择该主题。
2. 保持 Dream Skin 创建的本机 CDP 会话运行。
3. 在本目录执行：

```powershell
node .\scripts\attach-to-codex.mjs --port 9335
```

如果 Dream Skin 自动选择了其他端口，请从其状态或日志中读取端口并替换 `9335`。

移除动态层：

```powershell
node .\scripts\attach-to-codex.mjs --port 9335 --remove
```

注意：这只是附着到已存在且仅监听 `127.0.0.1` 的 CDP 会话，不负责开启调试端口。CDP 没有同机身份认证，使用完成后应通过 Dream Skin 的完整 Restore 关闭风险窗口。

## 兼容边界

Dream Skin 的标准 Safe CSS 合同不允许 `transform`、`animation`、自定义 DOM 或额外图片文件，因此动态层不能放进普通主题 ZIP。静态主题包保持标准兼容；动态效果通过独立、可清理的 renderer 覆盖层提供。

## 许可

- 源代码使用 MIT License。
- `assets/` 下的原创 AI 生成视觉素材使用 CC BY 4.0，署名为 `sks-curry`。
- 本项目为独立社区作品，与 OpenAI、Marvel 或其他第三方品牌无隶属关系，不包含第三方商标素材。
