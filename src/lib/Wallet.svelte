<script>
  import Icon from './Icon.svelte'
  import { chain, explorer, networkIconPath } from './network.js'

  let pending = $state(false)
  let message = $state('')
  async function addNetwork() {
    if (!window.ethereum?.request) {
      message = 'Open this page in MetaMask or install the browser extension below.'
      return
    }
    pending = true
    try {
      await window.ethereum.request({ method: 'wallet_addEthereumChain', params: [chain] })
      message = 'Popcateum is available in your wallet.'
    } catch (error) {
      message = error?.code === 4001
        ? 'Request cancelled. You can try again when you’re ready.'
        : 'Your wallet could not add Popcateum. Enter the network details manually.'
    } finally {
      pending = false
    }
  }
</script>

<section id="wallet" class="shell section split" aria-labelledby="wallet-title">
  <div class="section-copy">
    <h2 id="wallet-title">Wallet setup</h2>
    <p>Add Popcateum to MetaMask to send and receive POP. Use Fast Connect or enter the network details manually.</p>
    <button type="button" class="button bevel primary" disabled={pending} onclick={addNetwork}><Icon name="wallet" /> {pending ? 'Check your wallet' : 'Fast Connect'}</button>
    <p class="feedback" role="status">{message}</p>
    <div class="install-links"><span>Get MetaMask</span>
      <a href="https://chrome.google.com/webstore/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn" target="_blank" rel="noreferrer">Chrome</a>
      <a href="https://apps.apple.com/us/app/metamask-blockchain-wallet/id1438144202" target="_blank" rel="noreferrer">iOS</a>
      <a href="https://play.google.com/store/apps/details?id=io.metamask" target="_blank" rel="noreferrer">Android</a>
    </div>
  </div>
  <div class="window">
    <div class="titlebar"><Icon name="wallet" /> Network settings <span class="ridges"></span></div>
    <div class="window-body">
      <dl class="settings">
        <div><dt>Network</dt><dd>{chain.chainName}</dd></div>
        <div><dt>Chain ID</dt><dd>{Number(chain.chainId)}</dd></div>
        <div><dt>Currency</dt><dd class="currency"><img src={networkIconPath} alt="" width="24" height="24"> {chain.nativeCurrency.symbol}</dd></div>
        <div><dt>RPC URL</dt><dd>{chain.rpcUrls[0]}</dd></div>
        <div><dt>Explorer</dt><dd><a href={explorer} target="_blank" rel="noreferrer">{explorer}</a></dd></div>
      </dl>
      <details>
        <summary>Import a Gpop account</summary>
        <p>In MetaMask, choose Import Account, select JSON file, and enter the password for your Gpop keystore file.</p>
        <p>On Windows, look in <code>%LOCALAPPDATA%\Popcateum\keystore</code>. On Linux or macOS, look in <code>~/.popcateum/keystore</code>. If the import fails in Chrome, try MetaMask in Firefox.</p>
        <p>Choose Send, enter the recipient’s address and the amount of POP, then confirm in your wallet.</p>
      </details>
    </div>
  </div>
</section>

<style>
  .currency { display: flex; align-items: center; gap: .45rem; }
</style>
