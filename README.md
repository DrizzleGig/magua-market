# Magua 官方插件市场索引

这是 Magua 官方市场的**唯一索引源**。客户端通过 `plugins.json` 读取；插件进入市场必须经过 PR 审核，由 Magua 团队独立合并。

## 提交流程

0. 先在 [插件收录申请](../.github/ISSUE_TEMPLATE/plugin-submission.yml) 填写基本信息，或本地用 CLI 生成条目：
   ```powershell
   node market/submit.mjs --id magua-example --name "示例插件" --description "一句话说明" --version 0.1.0 --author "作者" --license MIT --repo https://github.com/owner/repo --npm dsh-novel-example --category 工具 --permission files:read
   ```
   默认 dry-run，只打印条目；加 `--write` 才追加并跑 validator。
1. 插件作者在 `plugins.json` 增加一条记录，提 PR。
2. CI 运行 `node market/validate.mjs`：id 唯一、semver、license、`magua` 版本范围、`permissions` 枚举、tarball/npm 至少一个、仓库可访问。
3. 人工审核按 [REVIEW.md](REVIEW.md)：权限是否必要、是否偷写正文、是否绕过拍板、是否含 shell/电脑/浏览器高风险能力、是否兼容当前 Magua。
4. 团队合并 PR；客户端下次刷新索引即可看到。
5. 未合并的插件不会出现在客户端。

## 同步审核后的索引

`magua-market` 私有仓库合并审核后，由维护者同步到本仓的构建快照：

```powershell
node market/sync-from.mjs --from <magua-market 工作副本>\plugins.json
node market/sync-from.mjs --from <magua-market 工作副本>\plugins.json --write
```

默认 dry-run，只打印条目数；`--write` 才会替换 `market/plugins.json`，并在失败时恢复旧文件。同步后再跑 `node market/validate.mjs` 和构建。

应用内入口：Magua 左侧栏底部的「提交插件」打开该仓库的 Issue 表单；表单与 CLI 共用同一份索引格式。

## 审核看板

维护者从构建仓查看待审条目、权限与版本：

```powershell
node market/review.mjs
node market/review.mjs --status pending
node market/review.mjs --json
```

`--status` 过滤审核状态；`--json` 输出完整条目。审核仍然通过 PR 与 `REVIEW.md` 完成，合并后用 `sync-from.mjs --write` 同步。

## 记录格式

```json
{
  "id": "magua-novel-persona",
  "name": "人设与最高约束",
  "description": "人物卡、禁忌、称呼与全书最高约束。",
  "version": "0.2.0",
  "author": "MiyueWinter",
  "repo": "https://github.com/MiyueWinter/dsh-novel-persona",
  "npm": "dsh-novel-persona",
  "tarball": "",
  "categories": ["角色", "写作工具"],
  "permissions": ["files:read", "files:write"],
  "magua": ">=0.1.0 <1.0.0",
  "license": "MIT",
  "icon": "",
  "screenshots": [],
  "review": { "status": "approved", "reviewer": "magua-team", "date": "2026-12-01" }
}
```

- `permissions` 只能取：`files:read`、`files:write`、`network`、`shell`、`computer`、`browser`、`model`。
- 含 `shell`/`computer`/`browser` 的插件默认标记高风险，需要单独审核。
- `review.status`：`pending` / `approved` / `rejected` / `revoked`。
- `tarball` 与 `npm` 至少填一个；优先 npm 包。

## 当前状态

- 本文件是 M1 索引源；`regions.js` 默认 global/china catalog 已改为读取随包内置的 `plugins.json`，不再请求 `awesome-dsh-plugin.com`。
- 6 个 Magua 插件已录入，`node market/validate.mjs` 通过；`loadExtra` 实测 status ok、count 6。
- CI 在 `.github/workflows/magua-market.yml` 运行同一 validator；PR 模板 `market/PULL_REQUEST_TEMPLATE.md`。
- 旧安装包 r10 仍读上游索引；新包才会使用本地官方索引。
