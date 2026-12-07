<script>
  import Icon from './Icon.svelte'
  import MainnetSettingsDownload, { settingsSource } from './MainnetSettingsDownload.svelte'

  import Downloads from './Downloads.svelte'
  import { platforms, stakingUrl } from './network.js'

  const client = { name: 'EthStaker Deposit CLI', repository: 'https://github.com/ethstaker/ethstaker-deposit-cli', version: '1.3.0' }
  const tag = 'v' + client.version
  const releaseUrl = `${client.repository}/releases/tag/${tag}`
  const builds = platforms.map(platform => ({
    ...platform,
    url: `${client.repository}/releases/download/${tag}/ethstaker_deposit-cli-d8016bc-${platform.target}.${platform.extension}`
  }))
  const rows = ['Windows', 'macOS', 'Linux'].map(name => builds.filter(build => build.name === name))
</script>

<Downloads name={client.name} title="EthStaker Deposit download" {rows} {tag} {releaseUrl}>
  {#snippet settings()}
    <div class="settings-download">
      <span><Icon name="download" /> <MainnetSettingsDownload /></span>
      <a href={settingsSource} target="_blank" rel="noreferrer">View on GitHub</a>
    </div>
  {/snippet}
</Downloads>

<div class="deposit">
  <p>Connect your wallet and load the public <code>deposit_data-*.json</code> file. Check the amount for each validator before confirming your deposit.</p>
  <a class="button bevel primary" href={stakingUrl} target="_blank" rel="noreferrer"><Icon name="coin" /> Deposit POP <Icon name="external" /></a>
</div>

<style>
  .settings-download { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: .25rem .75rem; padding: .55rem .8rem; background: #e9e8ea; border-top: 1px solid #aba6b4; font-size: .875rem; }
  .settings-download span { display: inline-flex; align-items: center; gap: .35rem; }
  .deposit { margin-top: 1.2rem; }
  .deposit p { margin-bottom: .7rem; }
  .deposit code { overflow-wrap: anywhere; }
</style>
