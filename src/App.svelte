<script>
  import Header from './lib/Header.svelte'
  import Hero from './lib/Hero.svelte'
  import NodeGuide from './lib/NodeGuide.svelte'
  import Lollipop from './lib/Lollipop.svelte'
  import Wallet from './lib/Wallet.svelte'
  import Ecosystem from './lib/Ecosystem.svelte'
  import EasterEgg from './lib/EasterEgg.svelte'
  import { community } from './lib/network.js'
</script>

<div id="home"></div>
<a class="skip" href="#main">Skip to content</a>
<Header />
<main id="main">
  <Hero />
  <NodeGuide />
  <Lollipop />
  <Wallet />
  <Ecosystem />
  <EasterEgg />
</main>
<footer id="community">
  <div class="shell footer-inner">
    <div>
      <a class="brand" href="#home"><img src="/images/Popcat.png" width="25" height="33" alt=""> Popcateum</a>
      <small>© 2021 - {new Date().getFullYear()} Popcateum Project</small>
    </div>
    <nav aria-label="Community links">
      {#each ['X', 'Telegram', 'Discord'] as name}
        <a href={community[name]} target="_blank" rel="noreferrer">{name}</a>
      {/each}
    </nav>
  </div>
</footer>
