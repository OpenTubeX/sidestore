# OpenTubeX SideStore repository

The OpenTubeX iPhone and iPad apps as a SideStore source at
[sidestore.opentubex.org](https://sidestore.opentubex.org). The apps need iOS or
iPadOS 17.4 or newer.

## Install

[sidestore.opentubex.org](https://sidestore.opentubex.org) has a button and a QR
code that add the source to SideStore. To add it by hand, open
**Browse → Sources → +** in SideStore and enter this address:

```text
https://sidestore.opentubex.org/source.json
```

The [iOS installation guide](https://opentubex.org/docs/installing/#ios--ipados-experimental)
explains setup and the limits of free Apple Accounts.

## Channels

| App               | Bundle ID                   | Contents           |
| ----------------- | --------------------------- | ------------------ |
| OpenTubeX         | `org.opentubex.app`         | The latest release |
| OpenTubeX Nightly | `org.opentubex.app.nightly` | The latest nightly |

Both apps install separately with their own data. `source.json` lists both,
and `stable.json` and `nightly.json` list one each.

## Publishing

When a release or nightly in
[OpenTubeX/OpenTubeX](https://github.com/OpenTubeX/OpenTubeX) has a public
unsigned IPA, it sends this repository an `opentubex-release` or
`opentubex-nightly` dispatch with the tag. Pushes to `main` and manual runs also
publish. The **Publish SideStore repository** workflow then:

1. downloads the unsigned IPAs of the latest release and nightly;
2. reads each app's bundle ID, version, build number, minimum OS version, and
   privacy permission descriptions, and fails if a channel is missing or has an
   unexpected bundle ID;
3. writes the three sources, which link to the IPAs on OpenTubeX's GitHub
   releases;
4. deploys the sources with the landing page to GitHub Pages.

The workflow does not change the IPAs. SideStore signs them on the device with
the user's Apple Account.

## Landing page

The landing page is in `static/`. It loads the current versions and minimum OS
version from `source.json`. `stable.png` and `nightly.png` are the app icons in
the sources, so keep them in sync with the app's branding, including the
nightly wrench badge. `style.css`, `site.js`, `mark.svg`, and `fonts/` are the
same in every OpenTubeX package repository, so copy changes to them to the
others.

## Maintainer setup

- The workflow only uses the automatic `GITHUB_TOKEN`. It needs no Apple
  credentials or other secrets.
- GitHub Pages uses GitHub Actions as its source, with
  `sidestore.opentubex.org` as the custom domain. Its DNS `CNAME` record points
  to `opentubex.github.io`.
- The `PUSH_TOKEN` secret in OpenTubeX/OpenTubeX needs write access to this
  repository to send the dispatches.

## Tests

The publish workflow runs the tests first. To build the sources locally, install
Python 3.11 or newer and the GitHub CLI, sign in with `gh auth login`, and run:

```sh
python -m unittest discover -s tests -v
python scripts/publish.py
```

The IPAs download to `incoming/` and the site is written to `site/`. Git ignores
both.
