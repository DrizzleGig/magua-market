# Magua Market Index

**Private staging repository.** This is the author-facing index and submission
repo for the Magua plugin market. Do not make it public until the release
approval and the public catalog launch are approved.

The client ships a reviewed snapshot of `plugins.json`. Until sync automation
is added, maintainers copy the reviewed catalog into the Magua monorepo before
a release; this repository is the source for submissions and review.

## Submit a plugin

1. Open the [plugin submission form](.github/ISSUE_TEMPLATE/plugin-submission.yml),
   or run the CLI locally:
   ```sh
   node submit.mjs --id magua-example --name "Example" --description "One sentence." \
     --version 0.1.0 --author "Author" --license MIT \
     --repo https://github.com/owner/repo --npm dsh-novel-example \
     --category 工具 --permission files:read
   ```
   The CLI is a dry run by default. Add `--write` to append a pending entry and
   validate the catalog; a failed validation restores the previous file.
2. Open a pull request. The PR should add one entry to `plugins.json` with
   `review.status: "pending"` and should not modify other entries.
3. CI runs `node validate.mjs` and `node --test submit.test.mjs`.
4. A Magua maintainer reviews against [REVIEW.md](REVIEW.md), then changes the
   status to `approved` and merges.

Only merged, reviewed entries reach the client. `pending` is not a listing.

## Catalog format

`plugins.json` is a catalog document with a `plugins` array. Each entry needs at
least `id`, `name`, `description`, `version`, `author`, `repo`, `npm` or
`tarball`, `categories`, `permissions`, `magua`, `license` and `review`.
Permissions are `files:read`, `files:write`, `network`, `shell`, `computer`,
`browser` and `model`. See [REVIEW.md](REVIEW.md) for the review checklist.

## Review and removal

- High-risk capabilities (`shell`, `computer`, `browser`) require a separate
  explanation and are marked high-risk.
- Do not upload author manuscripts, API keys or credentials.
- Rejected or removed entries keep a `revoked` status instead of silent
  deletion; the client can then warn installed users.
- A plugin may declare a compatible Magua range in `magua`.

## License

The catalog metadata and tooling are private staging material. Plugin entries
remain under their own declared licenses; the upstream `dsh-market` engine is
MIT and is attributed in the Magua monorepo.
