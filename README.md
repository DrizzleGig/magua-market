# Magua 麻瓜 · 创作工具市场

写小说、写同人或和角色聊天时，哪一步最想让麻瓜帮你完成？把你希望看到的结果写下来就好。会做工具的朋友也可以来认领想法，分享插件和 Skill。

**[提一个愿望](https://github.com/DrizzleGig/magua-market/issues/new?template=wish.yml)　·　[看看大家想要什么](https://github.com/DrizzleGig/magua-market/issues?q=is%3Aissue%20is%3Aopen%20%22%5B%E6%84%BF%E6%9C%9B%5D%22%20in%3Atitle)　·　[反馈试用体验](https://github.com/DrizzleGig/magua-market/issues/new?template=feedback.yml)**

**[提交插件](https://github.com/DrizzleGig/magua-market/issues/new?template=plugin-submission.yml)　·　[分享 Skill](https://github.com/DrizzleGig/magua-market/issues/new?template=skill-submission.yml)　·　[下载 Magua](https://maguanovel.com/)**

在这里发帖需要登录 GitHub。**所有内容都公开。** 请用虚构例子，保留自己的原稿和私人聊天。请勿贴出密钥、账号信息、登录链接、配对码、二维码或未经处理的日志。

## 写下一个想法

> 我在手机上改了一章，担心人物称呼写错了。希望点一下就能看见可能写错的两三处，由我自己决定要不要改。

写到这个程度就够了。看到同样的愿望，可以在原帖点 👍，或者补充自己最希望省掉的那一步。

## 接手一个愿望

1. **认领。** 在原帖留言，说明愿意做哪一部分、准备给谁用，以及在哪台设备上运行。
2. **交付。** 能用几条指令完成的创作方法可以投 Skill。需要运行代码的工具请走插件投稿。在投稿里附原帖编号，再把投稿链接回贴给提需求的人。
3. **试用。** 先用虚构例子演示。提需求的人可以直接在原帖说「能用了」或「还差这一步」。不要运行陌生附件或把私人内容交给投稿者。
4. **收录与维护。** 维护者按[审核清单](REVIEW.md)检查并说明结果。发现问题可在[试用反馈](https://github.com/DrizzleGig/magua-market/issues/new?template=feedback.yml)里写明工具名和版本，敏感信息请勿公开。

## 现在能用什么

- [插件目录](plugins.json)只记录 Magua 插件。当前尚无已收录条目。投稿会先进入讨论，目录更新和客户端可安装情况分别核实。
- Skill 征集接收可审阅的创作指令和虚构示例，暂不提供自动安装。涉及脚本、外部工具或设备操作时需要另走插件审核。
- 这里不存放作品、角色私聊、账号资料或设备凭据。公开投稿前请确认有权分享其中的文字、图像和代码。

## 给插件开发者

先看[审核清单](REVIEW.md)。新插件使用唯一的 `magua-<kebab-case>` 标识，使用小写字母、数字和连字符。已有的 DSH 插件需要单独适配和审核。包名可以不同。

如需生成目录条目，在本仓库根目录用 Node.js 24 运行以下示例。示例地址和版本仅演示格式，投稿时请显式传入实测的 `--magua` 范围，工具的旧默认值不含 1.x。

```powershell
node submit.mjs --id magua-example --name "称呼检查示例" --description "列出称呼可能不一致的地方" --version 0.1.0 --author "Example" --license MIT --repo https://example.org/magua-example --tarball https://example.org/magua-example-0.1.0.tgz --magua ">=1.0.1 <2.0.0" --category 检查 --permission files:read
```

默认只打印待审条目。需要在自己的分支追加时再加 `--write`。目录 PR 只改 `plugins.json`，链接对应投稿，保留 `pending`。维护者完成审核后处理状态。提交前运行 `node validate.mjs`。
