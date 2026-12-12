<script>
  import Icon from './Icon.svelte'
  import ReleaseDownloads from './ReleaseDownloads.svelte'

  const client = { name: 'Lollipop', repository: 'https://github.com/popcateum/lollipop' }
  const platformRows = [
    [{ name: 'Windows', arch: 'x64', target: 'x64-setup', extension: 'exe' }],
    [
      { name: 'macOS', arch: 'Apple Silicon', target: 'macos_arm64', extension: 'zip' },
      { name: 'macOS', arch: 'Intel', target: 'macos_x86_64', extension: 'zip' }
    ],
    [
      { name: 'Debian/Ubuntu', arch: 'x64', target: 'amd64', extension: 'deb' },
      { name: 'Debian/Ubuntu', arch: 'ARM64', target: 'arm64', extension: 'deb' }
    ]
  ]
  const assetFilename = (platform, version) => `Lollipop_${version}_${platform.target}.${platform.extension}`
  const screenshot = '/images/lollipop-overview-en.png'
</script>

<section id="lollipop" class="shell section split" aria-labelledby="lollipop-title">
  <div class="section-copy">
    <h2 id="lollipop-title"><img src="/images/lollipop-mark.svg" width="48" height="48" alt=""> Lollipop</h2>
    <p>Run a Popcateum node from your desktop. Start Gpop and the beacon node together, track their sync progress, and manage your validator and POP wallet in one app.</p>
    <div class="downloads">
      <ReleaseDownloads {client} {platformRows} {assetFilename} />
    </div>
    <a class="text-link" href={client.repository} target="_blank" rel="noreferrer"><Icon name="github" /> Lollipop on GitHub</a>
  </div>
  <a class="preview" href={screenshot} target="_blank" rel="noreferrer">
    <img src={screenshot} width="1280" height="840" loading="lazy"
      alt="Lollipop’s English Overview showing the execution node, beacon node, validator status and recent logs.">
    <span>View full-size screenshot <Icon name="external" /></span>
  </a>
</section>

<style>
  section { grid-template-columns: minmax(0, 1fr); align-items: center; }
  h2 { display: flex; align-items: center; gap: .35em; }
  h2 img { width: 1.15em; height: auto; }
  .downloads { margin-top: 1.4rem; }
  .preview { display: block; min-width: 0; color: #deddf4; text-underline-offset: .2em; }
  .preview img { display: block; width: 100%; height: auto; border-radius: .65rem; box-shadow: 5px 5px #13123c; }
  .preview span { display: flex; align-items: center; justify-content: flex-end; gap: .5em; margin-top: .6rem; font-size: .85rem; }
  @media (min-width: 55rem) {
    section { grid-template-columns: minmax(21rem, .8fr) minmax(0, 1.3fr); gap: clamp(2rem, 4vw, 4rem); }
  }
</style>
