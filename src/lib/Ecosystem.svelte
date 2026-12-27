<script>
  import Icon from './Icon.svelte'
  import { explorer, stakingUrl } from './network.js'

  const services = [
    { name: 'Bridge', url: 'https://bridge.popcateum.org/', icon: 'bridge', description: 'Move tokens across chains' },
    { name: 'Oatmeal DEX', url: 'https://oatmeal.popcateum.org/', icon: 'oatmeal', description: 'Swap tokens' },
    { name: 'Forum', url: 'https://forum.popcateum.org/', icon: 'forum', description: 'Join the discussion' },
    { name: 'PopcatScan', url: explorer, icon: 'search', description: 'Explore blocks and accounts' },
    { name: 'PopcornScan', url: 'https://popcornscan.popcateum.org', icon: 'popcorn', description: 'Track beacon chain activity' },
    { name: 'Staking', prefix: 'Popcateum', url: stakingUrl, icon: 'staking', description: 'Deposit POP for a validator' }
  ]
</script>

<section id="ecosystem" class="shell section" aria-labelledby="tools">
  <h2 id="tools">Ecosystem</h2>
  <div id="developers" class="window">
    <div class="titlebar"><Icon name="folder" /> App directory <span class="ridges"></span></div>
    <div class="services">
      {#each services as service}
        <a href={service.url} target="_blank" rel="noreferrer">
          <img src={'/images/ecosystem/' + service.icon + '.svg'} alt="" width="48" height="48">
          <span class="link-icon"><Icon name="external" /></span>
          <strong>{#if service.prefix}<span>{service.prefix}&nbsp;</span>{/if}{service.name}</strong>
          <small>{service.description}</small>
          <span class="domain">{new URL(service.url).hostname}</span>
        </a>
      {/each}
    </div>
  </div>
</section>

<style>
  h2 { margin-bottom: 1.5rem; }
  .services {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: .5rem;
    padding: .5rem .25rem .25rem;
  }
  a {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: .35rem;
    padding: 1.25rem .5rem;
    text-align: center;
    text-decoration: none;
    background: #eeedf1;
    border: 2px solid;
    border-color: white #94909f #94909f white;
  }
  a:hover, a:focus-visible { background: #fbeaff; }
  a:focus-visible { outline-offset: -4px; }
  a:active { border-color: #94909f white white #94909f; }
  .link-icon { position: absolute; top: .6rem; right: .6rem; color: #524e72; }
  img { margin-bottom: .45rem; }
  strong { font: .94rem/1.4 var(--pixel); }
  small { font-size: .9rem; line-height: 1.4; }
  .domain { color: #241d80; font-size: .82rem; text-decoration: underline; }
  @media (max-width: 60rem) {
    strong span { display: none; }
  }
  @media (max-width: 55rem) {
    .services { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
  @media (max-width: 47rem) {
    .titlebar { font-size: .75rem; }
    .services { gap: .35rem; padding: .35rem 0 0; }
    a { padding: .85rem .25rem; justify-content: start; }
    .link-icon { font-size: .75rem; top: .35rem; right: .35rem; }
    img { width: 40px; height: 40px; margin-bottom: .25rem; }
    strong { font-size: clamp(.625rem, 3.1vw, .875rem); }
    small { font-size: .8rem; text-wrap: balance; }
    .domain { display: none; }
  }
</style>
