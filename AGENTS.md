# OpenCode Go

本仓维护 OpenCode Go 的模型适配器与管理界面。遵循工作区的[统一开发与交付规范](../docs/plugin-development.md)。构建、安装验证及模块入口见[开发说明](docs/development.md)，账号与额度同步见[状态说明](docs/state-sync.md)。

## 服务边界

- 包名与供应商 ID 均为 `dsh-opencode-go`，Profile 配置行 ID 为 `opencode-go`。保留已有账号引用和设置，避免与其他供应商路由混用。
- `src/index.ts` 装配服务，`src/host/route-sync.ts` 通过宿主解析凭据。`src/host/accounts/` 负责账号选择、健康状态和会话绑定。查看用量不能切换会话账号。不得把真实密钥写入源码、诊断、测试或日志。
- `src/host/llm/` 负责目录、推理、回放与容灾。官方目录及缓存声明的推理地址必须与官方网关 HTTPS 同源。显式自定义网关保持用户选择。无法确认请求是否已执行时避免自动重发，换号或重试不得串用其他账号的回放状态。
- `src/shared/` 维护跨端合同。客户端只通过宿主服务读取和修改状态。图片转码由独立 Worker 处理，保持源附件不变。

## 验证重点

用 `pnpm check` 检查生产安装、Host 流式请求、Client 注册和图片 Worker。路由改动覆盖单账号与智能路由、取消、额度异常及端点校验。默认使用本机模拟服务，真实模型验证单独确认授权范围。
