<script>
  import Header from './lib/Header.svelte'
  import Hero from './lib/Hero.svelte'
  import Downloads from './lib/Downloads.svelte'
  import Mining from './lib/Mining.svelte'
  import Wallet from './lib/Wallet.svelte'
  import Developers from './lib/Developers.svelte'
  import EasterEgg from './lib/EasterEgg.svelte'
  import { community } from './lib/network.js'
</script>

<div id="home"></div>
<a class="skip" href="#main">Skip to content</a>
<Header />
<main id="main">
  <Hero />
  <Downloads />
  <Mining />
  <Wallet />
  <Developers />
  <EasterEgg />
</main>
<footer id="community">
  <div class="shell footer-inner">
    <div>
      <a class="brand" href="#home"><img src="/images/Popcat.png" width="25" height="33" alt=""> Popcateum</a>
      <small>© {new Date().getFullYear()} Popcateum Project</small>
    </div>
    <nav aria-label="Community links">
      {#each community as [name, url]}
        <a href={url} target="_blank" rel="noreferrer">{name}</a>
      {/each}
    </nav>
  </div>
</footer>
