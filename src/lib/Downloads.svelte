<script>
  import Icon from './Icon.svelte'
  import { downloads, release, sourceUrl } from './network.js'
</script>

<section id="gpop" class="shell section split" aria-labelledby="gpop-title">
  <div class="section-copy">
    <h2 id="gpop-title">Go Popcateum</h2>
    <p>Run your own node with Gpop, the official Go implementation of the Popcateum protocol.</p>
    <p class="small-copy">Written in Go and released under the GNU LGPL v3.</p>
    <a class="text-link" href={sourceUrl} target="_blank" rel="noreferrer"><Icon name="github" /> View source on GitHub</a>
  </div>
  <div class="window">
    <div class="titlebar"><Icon name="folder" /> Gpop downloads <span class="ridges"></span></div>
    <div class="window-body">
      <div class="download-intro">
        <img src="/images/gpop.png" width="50" height="50" alt="">
        <div><strong>Gpop v{release}</strong><small>64-bit desktop client</small></div>
      </div>
      <div class="download-list">
        {#each downloads as item}
          <a href={item.url} aria-label={'Download Gpop for ' + item.name}>
            <Icon name="archive" /><strong>{item.name}</strong><small>.{item.extension}</small><Icon name="download" />
          </a>
        {/each}
      </div>
    </div>
  </div>
</section>
