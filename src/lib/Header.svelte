<script>
  import Icon from './Icon.svelte'
  import { explorer } from './network.js'

  const sections = [['Gpop', 'gpop'], ['Mining', 'mining'], ['Wallet', 'wallet'], ['Developers', 'developers']]
  let menuOpen = $state(false)
  let toggle
  function onKey(event) {
    if (event.key === 'Escape' && menuOpen) {
      menuOpen = false
      toggle.focus()
    }
  }
</script>

<svelte:window onkeydown={onKey} />
<header class="topbar">
  <div class="shell topbar-inner">
    <a class="brand" href="#home" onclick={() => menuOpen = false}>
      <img src="/images/Popcat.png" alt="" width="28" height="37">
      Popcateum
    </a>
    <button class="menu-toggle bevel" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="navigation" bind:this={toggle} onclick={() => menuOpen = !menuOpen}>
      <Icon name={menuOpen ? 'close' : 'menu'} />
    </button>
    <nav id="navigation" class:open={menuOpen} aria-label="Main navigation">
      {#each sections as [name, id]}
        <a href={'#' + id} onclick={() => menuOpen = false}>{name}</a>
      {/each}
      <a class="button bevel explorer" href={explorer} target="_blank" rel="noreferrer" onclick={() => menuOpen = false}><Icon name="search" /> Block explorer</a>
    </nav>
  </div>
</header>
