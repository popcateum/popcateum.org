<script>
  import Icon from './Icon.svelte'
  import { explorer } from './network.js'

  const steps = [
    ['Sync Gpop with the main network', './gpop --syncmode "full" --http --http.port 9506 console'],
    ['Create an account for mining rewards and keep its password', 'personal.newAccount("your_password")'],
    ['Start the miner and wait for the initial DAG to build', 'miner.start(1)']
  ]
</script>

<section id="mining" class="shell section split" aria-labelledby="mining-title">
  <div class="section-copy">
    <h2 id="mining-title">Mining POP</h2>
    <p>Mine popcat with Gpop. The mining reward is 50 POP per block, and one POP equals 10¹⁸ wei.</p>
    <p class="small-copy">For GPU mining, connect <a href="https://github.com/ethereum-mining/ethminer/releases/tag/v0.18.0" target="_blank" rel="noreferrer">Ethminer v0.18.0</a> to your local Gpop node.</p>
    <a class="text-link" href={explorer} target="_blank" rel="noreferrer"><Icon name="search" /> Open block explorer</a>
  </div>
  <div class="window terminal">
    <div class="titlebar"><Icon name="code" /> Mining console <span class="ridges"></span></div>
    <ol class="commands">
      {#each steps as [instruction, command]}
        <li>{instruction}<code>{command}</code></li>
      {/each}
      <li>Connect a GPU with Ethminer
        <small>AMD Radeon</small><code>./ethminer -G -P http://127.0.0.1:9506</code>
        <small>NVIDIA</small><code>./ethminer -U -P http://127.0.0.1:9506</code>
      </li>
    </ol>
  </div>
</section>
