<script>
  import Downloads from './Downloads.svelte'
  import { platforms } from './network.js'

  let {
    client,
    platformRows = platforms.map(platform => [platform]),
    assetFilename = (platform, version) => `${client.binary}-${platform.target}-${version}.${platform.extension}`
  } = $props()
  let release = $state.raw(null)
  let status = $state('')

  async function loadRelease(repository, platformRows, assetFilename, signal) {
    release = null
    status = 'Checking the latest release…'
    try {
      const repo = new URL(repository).pathname
      const response = await fetch(`https://api.github.com/repos${repo}/releases/latest`, { signal })
      if (!response.ok) throw new Error('Release request failed')
      const { tag_name: tag, html_url: url, assets } = await response.json()
      const version = tag.replace(/^v/, '')
      const rows = []
      for (const platforms of platformRows) {
        const builds = []
        for (const platform of platforms) {
          const filename = assetFilename(platform, version)
          const asset = assets.find(file => file.name === filename && file.state === 'uploaded')
          if (asset) builds.push({ ...platform, url: asset.browser_download_url })
        }
        if (builds.length) rows.push(builds)
      }
      if (signal.aborted) return
      release = { tag, url, rows }
      status = rows.length ? '' : 'See the release on GitHub for available downloads.'
    } catch {
      if (!signal.aborted) status = 'Could not load downloads. Open the latest release on GitHub.'
    }
  }

  $effect(() => {
    const controller = new AbortController()
    loadRelease(client.repository, platformRows, assetFilename, controller.signal)
    return () => controller.abort()
  })
</script>

<Downloads name={client.name} tag={release?.tag} rows={release?.rows ?? []}
  releaseUrl={release?.url ?? client.repository + '/releases/latest'} {status} />
