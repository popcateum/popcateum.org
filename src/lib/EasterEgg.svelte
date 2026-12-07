<script>
  import Icon from './Icon.svelte'
  import { deriveEgg } from './egg.js'
  import { explorer } from './network.js'

  let result = $state({ key: '', address: '' })
</script>

<section id="easter-egg" class="shell section split" aria-labelledby="egg-title">
  <div class="section-copy">
    <h2 id="egg-title">Easter egg</h2>
    <p>There are 1,001 hidden wallet addresses. Try a phrase to uncover its address. One of the wallets could hold 10 million POP.</p>
    <p class="small-copy">Find hints in the <a href="#community">Popcateum community</a>. If you find a reward, move it to your personal wallet.</p>
  </div>
  <div class="window">
    <div class="titlebar"><Icon name="coin" /> Easter egg finder <span class="ridges"></span></div>
    <div class="window-body egg-form">
      <aside class="key-warning" aria-labelledby="egg-warning-title">
        <h3 id="egg-warning-title"><Icon name="alert" /> Wallet security warning</h3>
        <p id="egg-warning-text"><strong>Never use a private key shown here for your personal wallet. Never deposit POP or other assets into its address.</strong> Anyone who enters the same phrase gets the same key and can withdraw those funds.</p>
      </aside>
      <label for="phrase">Your phrase</label>
      <textarea id="phrase" aria-describedby="egg-warning-text" rows="2" placeholder="Type a guess…" spellcheck="false" oninput={(event) => result = deriveEgg(event.currentTarget.value)}></textarea>
      <label for="private-key">Private key</label><input id="private-key" aria-describedby="egg-warning-text" value={result.key} readonly>
      <label for="address">Address</label><input id="address" aria-describedby="egg-warning-text" value={result.address} readonly>
      {#if result.address}
        <a class="explorer-link" href={`${explorer}/address/${result.address}`} target="_blank" rel="noreferrer">View address on PopcatScan <Icon name="external" /></a>
      {/if}
    </div>
  </div>
</section>

<style>
  .explorer-link { display: inline-flex; align-items: center; gap: .4em; justify-self: start; margin-top: .25rem; color: #241d80; }
  .key-warning {
    margin-bottom: .55rem;
    padding: .85rem 1rem;
    color: #391a11;
    background: #fff0b4;
    border: 2px solid #8a3219;
    border-left-width: 6px;
  }
  .key-warning h3 {
    display: flex;
    align-items: center;
    gap: .55rem;
    margin: 0 0 .55rem;
    color: #802a17;
    font: .875rem/1.5 var(--pixel);
  }
</style>
