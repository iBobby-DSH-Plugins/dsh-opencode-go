# OpenCode Go

[简体中文](README.md) · English

Chat with OpenCode Go in DSH, switch accounts, and track usage and costs.

## Compatibility

Verified with DSH 0.4.0-rc.1 through source review and automated checks. Desktop interaction testing is pending.

Desktop bundles its runtime. The standalone CLI requires Node.js `^24.22.3 || >=26.13.1`.

## Install and start

In Desktop, open **Plugins → Add plugin**, paste this URL, install and enable the plugin, then fully quit and restart. Keep only one installation of this package. The prebuilt plugin still downloads runtime dependencies.

```text
https://github.com/iBobby-DSH-Plugins/dsh-opencode-go.git
```

You can also choose **Open plugin settings** next to OpenCode Go at the bottom of Settings → Models.

1. Open **Plugins → My plugins → OpenCode Go → Settings → General → Add account** and enter an account name and API key. Use only trusted proxies and gateways. The selected gateway receives credentials and model requests, including chat content, attachments and tool results.
2. Select a model under **DSH OpenCode Go** and send a message. Select DSH OpenCode Go in Usage/Balance to check plan quotas. Model requests, account selection and history work independently of that optional plugin. The provider ID is `dsh-opencode-go` and the configuration entry ID is `opencode-go`. Rate-limited windows report 0% remaining.
3. Requests continue when the plan runs out. Paid models can incur charges if you enable balance spending in [OpenCode Console](https://opencode.ai/docs/console/go/#usage-beyond-limits).

<details>
<summary>Account routing and models</summary>

Switching a single account affects all subsequent requests. Smart routing uses eligible accounts, keeps session affinity when possible and may switch accounts on safe retries for rate limits, exhausted quotas or authentication failures. Viewing another account’s usage leaves routing unchanged.

Under **Models**, adjust default reasoning effort, effective context and whether new models appear automatically. A smaller context changes local metering and compaction. Hidden models remain callable by ID.

</details>

<details>
<summary>Web and Headless</summary>

```sh
dsh plugin --profile web add https://github.com/iBobby-DSH-Plugins/dsh-opencode-go.git
```

Restart `dsh web`. For Headless, change the profile to `headless` and configure the credential reference and model as in the [example](examples/headless.patch.yml).

</details>

## Documentation

[Context budget](docs/context-budget.en.md) · [State sync](https://github.com/iBobby-DSH-Plugins/dsh-opencode-go/blob/main/docs/state-sync.md) · [Development](https://github.com/iBobby-DSH-Plugins/dsh-opencode-go/blob/main/docs/development.md) · [Pull requests](https://github.com/iBobby-DSH-Plugins/dsh-opencode-go/pulls)

## Source and license

Maintained as a fork of [Duskriver/dsh-opencode-go](https://github.com/Duskriver/dsh-opencode-go) under the [MIT license](LICENSE).
