# ToneRelay · Lightroom 修图与选片

为 macOS 版 DeepSeek Harness 连接已经安装的 ToneRelay。可以按构图比较照片、参考样片仿色，或在虚拟副本上调整局部蒙版。

[**ToneRelay 官网与案例**](https://reefruan.github.io/tonerelay-portal/#experience) · [安装 ToneRelay](https://github.com/ReefRuan/tonerelay-lightroom-mcp/blob/main/INSTALL.md) · [MCP 源码](https://github.com/ReefRuan/tonerelay-lightroom-mcp)

## 使用前

1. 这是连接器预览版。先按上面的说明安装 ToneRelay，启动 Lightroom Classic 和本机 Bridge，在插件中授权要使用的目录。
2. 如果 DSH 已能调用 ToneRelay，无需再装。只保留一个连接入口，避免同一服务注册两次。仅支持 macOS 默认安装位置。
3. 在 DSH 插件管理器中确认仓库来源和版本，启用连接器后新建会话。先选几张适合分享的照片，试着问下面的问题。

> 只看我在 Lightroom Classic 里选中的照片。哪张最适合裁成 4:5 封面？请说出文件名和理由，不修改照片、星级或旗标。

本地连接会按目录授权开放工具，客户端可能把图像预览和元数据发送到模型服务商。星级和旗标会改变目录数据。可以在 DSH 中停用或移除本连接器，ToneRelay 和 Lightroom 插件会继续保留。

## ToneRelay for Lightroom Classic

This macOS connector preview lets a DeepSeek Harness assistant compare photos, match reference colors and adjust native masks through an existing [ToneRelay installation](https://github.com/ReefRuan/tonerelay-lightroom-mcp/blob/main/INSTALL.en.md). See the [official website and examples](https://reefruan.github.io/tonerelay-portal/?lang=en#experience).

Install ToneRelay first. Open Lightroom Classic, start the local bridge and authorize the intended catalog. Skip this connector if your DSH profile already has ToneRelay tools. Enable one connection and start a fresh chat. Try a read-only comparison with non-sensitive photos. Your client may send previews and metadata to a model provider. Ratings and flags change the catalog.

The bundle starts the existing executable at `$HOME/Library/Application Support/ToneRelay/bin/tonerelay-mcp` over stdio. It has no install script and does not download or install the server. Remove the connector from your DSH profile to disconnect it.

[GNU AGPL-3.0-only](LICENSE) · Reef Ruan
