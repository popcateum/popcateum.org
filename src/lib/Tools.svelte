<script>
  import Icon from './Icon.svelte'
  import { explorer, stakingUrl } from './network.js'

  const tools = [
    { name: 'PopcatScan', url: explorer, icon: 'search', description: 'Transactions, blocks and accounts' },
    { name: 'PopcornScan', url: 'https://popcornscan.popcateum.org', icon: 'radio', description: 'Beacon chain and validator activity' },
    { name: 'Popcateum Staking', url: stakingUrl, icon: 'coin', description: 'Validator deposits' }
  ]
</script>

<section id="tools" class="shell section split" aria-labelledby="tools-title">
  <div id="developers" class="section-copy">
    <h2 id="tools-title">Tools</h2>
    <p>Explore Popcateum mainnet and deposit POP for your validator.</p>
  </div>
  <div class="window">
    <div class="titlebar"><Icon name="folder" /> Mainnet tools <span class="ridges"></span></div>
    <div class="services">
      {#each tools as tool}
        <a href={tool.url} target="_blank" rel="noreferrer">
          <Icon name={tool.icon} />
          <span><strong>{tool.name}</strong><small>{tool.description}</small><span class="domain">{new URL(tool.url).hostname}</span></span>
          <Icon name="external" />
        </a>
      {/each}
    </div>
  </div>
</section>

<style>
  .services { display: grid; gap: 2px; padding: .6rem; }
  .services a { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: .75rem; padding: .65rem .8rem; background: #e6e4e7; text-decoration: none; }
  .services a:hover, .services a:focus-visible { background: #f6eff9; }
  strong, small, .domain { display: block; }
  .domain { color: #241d80; font-size: .82rem; overflow-wrap: anywhere; text-decoration: underline; }
</style>
