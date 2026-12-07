<script>
  import Terminal from './Terminal.svelte'
  import CommandBlock from './CommandBlock.svelte'
  import MainnetSettingsDownload from './MainnetSettingsDownload.svelte'
  import { nodeClients } from './network.js'

  let { platform } = $props()
  let windows = $derived(platform.name === 'Windows (PowerShell)')
</script>

<div class="setup">
  <details name="butler-setup" open>
    <summary>Generate a validator key with 0x02 compounding credentials</summary>
    <p>Extract EthStaker Deposit CLI and save <MainnetSettingsDownload /> beside it. Edit these three values before running the command offline.</p>
    <ul>
      <li><code>VALIDATOR_COUNT</code> — choose how many validator keys to generate (1–100).</li>
      <li><code>POP_PER_VALIDATOR</code> — enter the deposit for each validator (32–2048 POP). Enter the number only.</li>
      <li><code>YOUR_WITHDRAWAL_ADDRESS</code> — enter your checksummed withdrawal wallet address for all generated keys.</li>
    </ul>
    <Terminal title="Terminal · Key generation">
      {#if windows}
        <strong>PowerShell 7.3+</strong>
        <CommandBlock label="Windows key generation commands" command="$network = Get-Content -Raw .\popcateum-mainnet.json
.\deposit.exe new-mnemonic --devnet_chain_setting $network --num_validators VALIDATOR_COUNT --compounding --amount POP_PER_VALIDATOR --withdrawal_address YOUR_WITHDRAWAL_ADDRESS" />
      {:else}
        <CommandBlock label={platform.name + ' key generation command'} command='./deposit new-mnemonic \
  --devnet_chain_setting "$(cat popcateum-mainnet.json)" \
  --num_validators VALIDATOR_COUNT --compounding --amount POP_PER_VALIDATOR \
  --withdrawal_address YOUR_WITHDRAWAL_ADDRESS' />
      {/if}
    </Terminal>
    <p>Confirm <code>Network popcateum</code>, set your keystore password and back up the recovery phrase offline.</p>
  </details>
  <details name="butler-setup">
    <summary>Import the key and run Butler</summary>
    <p>With Gpop and Popcorn synced, copy the encrypted <code>keystore-*.json</code> into a <code>validator_keys</code> folder beside Poprysm. Import it once, then start Butler with your fee recipient address.</p>
    <Terminal title="Terminal 3">
      <CommandBlock label="validator key import command" command={`${platform.binary} validator accounts import --keys-dir ${windows ? '.\\validator_keys' : './validator_keys'}`} />
      <CommandBlock label="Butler startup command" command={`${platform.binary} validator --beacon-rpc-provider 127.0.0.1:34000 --suggested-fee-recipient YOUR_FEE_ADDRESS`} />
    </Terminal>
    <p>Run one signer per key. Duties begin after activation. <a href={nodeClients.poprysm.repository + '#run-on-popcateum-mainnet'} target="_blank" rel="noreferrer">Poprysm operator guide</a></p>
  </details>
</div>

<style>
  .setup { margin-top: 1rem; }
  details { margin: 0; padding: .65rem 0; border-top: 1px dashed #a6a1af; }
  details:last-child { border-bottom: 1px dashed #a6a1af; }
  code { overflow-wrap: anywhere; }
</style>
