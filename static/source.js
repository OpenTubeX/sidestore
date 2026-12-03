async function showReleases() {
  try {
    const response = await fetch('/source.json')
    if (!response.ok) return
    const source = await response.json()
    for (const app of source.apps) {
      const channel = app.bundleIdentifier.endsWith('.nightly') ? 'nightly' : 'stable'
      const version = app.versions[0]
      const target = document.querySelector(`#${channel}-version`)
      const link = document.createElement('a')
      link.href = version.downloadURL
      link.textContent = `Download IPA · ${version.version} (${version.buildVersion})`
      target.replaceChildren(link)
      if (channel === 'stable') {
        for (const element of document.querySelectorAll('.minimum-os')) {
          element.textContent = version.minOSVersion
        }
      }
    }
  } catch {
    // Installation links and instructions remain usable without release metadata.
  }
}

showReleases()
