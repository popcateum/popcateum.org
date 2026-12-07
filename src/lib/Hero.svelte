<script>
  import Icon from './Icon.svelte'
  import Computer from './Computer.svelte'
  import { chain, community } from './network.js'
</script>

<section class="hero" aria-labelledby="hero-title">
  <div class="shell hero-inner">
    <div class="hero-copy">
      <div class="network-id"><Icon name="radio" /> Mainnet <span>/</span> Chain {Number(chain.chainId)}</div>
      <h1 id="hero-title">Popcateum<br><span>Everywhere!</span></h1>
      <p>The community-run blockchain powering popcat (POP) and decentralized applications.</p>
      <div class="actions">
        <a class="button bevel primary" href="#gpop"><Icon name="download" /> Download Gpop</a>
        <a class="button bevel" href="#wallet"><Icon name="wallet" /> Set up a wallet</a>
      </div>
      <div class="social">
        {#each community.slice(0, 3) as [name, url], i}
          {#if i > 0}<span class="social-separator" aria-hidden="true">/</span>{/if}
          <a href={url} target="_blank" rel="noreferrer">{name}</a>
        {/each}
      </div>
    </div>
    <Computer />
  </div>
</section>
<div class="ticker" aria-hidden="true">
  <div class="ticker-track">
    {#each { length: 2 } as _}
      <div class="ticker-group">
        {#each { length: 4 } as _}
          <span>Popcateum everywhere!</span><i class="spark"></i>
        {/each}
      </div>
    {/each}
  </div>
</div>
