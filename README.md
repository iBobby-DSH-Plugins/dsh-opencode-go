# OpenCode Go

简体中文 · [English](README.en.md)

在 DSH 中用 OpenCode Go 聊天、切换账号，查看用量和费用。

## 兼容性

已验证：DSH 0.4.0-rc.1（源码与自动化检查）；尚未完成 Desktop 实测。

Desktop 自带运行环境。独立 CLI 需要 Node.js `^24.22.3 || >=26.13.1`。

## 安装与首次使用

在 Desktop 的「插件 → 添加插件」中粘贴本仓库地址，安装、启用后完全退出并重启。已装上游同名包时只保留一个来源。安装预构建版本不需要编译，仍需下载运行依赖。

```text
https://github.com/iBobby-DSH-Plugins/dsh-opencode-go.git
```

也可从「设置 → 模型」底部的 OpenCode Go 一行点击「打开插件设置」。

1. 打开「插件 → 我的 → OpenCode Go → 设置 → 常规 → 添加账号」，填写账号名称和 API Key。使用自定义网关或代理前先核实地址和信任关系。选择的网关会接收凭据和模型请求，包括对话、附件及工具结果。
2. 在模型选择器的「DSH OpenCode Go」分组选模型并发送一句话。在「用量/余额」插件中选择 DSH OpenCode Go 查看套餐额度。未安装该插件时仍可聊天、切换账号和查看历史费用。配置文件中的供应商 ID 是 `dsh-opencode-go`，插件配置行 ID 是 `opencode-go`。窗口达到限额时显示剩余 0%。
3. 套餐额度用完后插件仍会发送请求。若已在 [OpenCode Console](https://opencode.ai/docs/console/go/#usage-beyond-limits) 开启余额支付，付费模型可能继续扣费。

<details>
<summary>账号路由与模型设置</summary>

单账号模式的切换影响后续所有会话。智能路由只在允许的账号间调度，尽量沿用会话账号。限流、额度不足或认证异常时，可能在安全重试范围内换号。查看历史用量时选择账号不会改变对话路由。

在「模型」里设置默认思考强度、有效上下文和自动启用新模型。缩小有效上下文会影响本地计量与自动压缩。模型开关只控制选择器展示，按 ID 直接调用仍然可用。

</details>

<details>
<summary>Web 与 Headless</summary>

```sh
dsh plugin --profile web add https://github.com/iBobby-DSH-Plugins/dsh-opencode-go.git
```

重启 `dsh web` 后使用。Headless 将 profile 改为 `headless`，参照[配置示例](examples/headless.patch.yml)设置账号凭据引用和默认模型。

</details>

## 相关文档

[上下文预算](docs/context-budget.zh.md) · [状态同步](https://github.com/iBobby-DSH-Plugins/dsh-opencode-go/blob/main/docs/state-sync.md) · [开发与验证](https://github.com/iBobby-DSH-Plugins/dsh-opencode-go/blob/main/docs/development.md) · [代码贡献](https://github.com/iBobby-DSH-Plugins/dsh-opencode-go/pulls)

## 来源与许可

基于 [Duskriver/dsh-opencode-go](https://github.com/Duskriver/dsh-opencode-go) 维护，沿用 [MIT 许可](LICENSE)。
