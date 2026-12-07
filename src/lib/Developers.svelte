<script>
  import Icon from './Icon.svelte'
  const docs = [
    ['Solidity', 'solidity', 'https://docs.soliditylang.org/'],
    ['Web3.js', 'web3', 'https://web3js.readthedocs.io/'],
    ['Truffle', 'truffle', 'https://www.trufflesuite.com/docs/truffle/overview'],
    ['Geth', 'geth', 'https://geth.ethereum.org/docs/']
  ]
</script>

<section id="developers" class="shell section split" aria-labelledby="developers-title">
  <div class="section-copy">
    <h2 id="developers-title">Developers</h2>
    <p>Write smart contracts in Solidity and deploy them to the Popcateum mainnet with familiar Ethereum tools.</p>
    <p class="small-copy">Need POP to deploy your first dapp? <a href="mailto:popcateum@gmail.com">Email the team</a>.</p>
  </div>
  <div class="window">
    <div class="titlebar"><Icon name="book" /> Documentation <span class="ridges"></span></div>
    <div class="docs">
      {#each docs as [name, logo, url]}
        <a href={url} target="_blank" rel="noreferrer"><img src={'/images/logo-' + logo + '.png'} alt="" loading="lazy"><span>{name}</span><Icon name="external" /></a>
      {/each}
    </div>
  </div>
</section>
