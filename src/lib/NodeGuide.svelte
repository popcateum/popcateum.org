<script>
  import { onMount } from 'svelte'
  import CommandBlock from './CommandBlock.svelte'
  import ReleaseDownloads from './ReleaseDownloads.svelte'
  import Terminal from './Terminal.svelte'
  import ButlerSetup from './ButlerSetup.svelte'
  import ValidatorDownloads from './ValidatorDownloads.svelte'
  import { nodeClients } from './network.js'

  const guides = [
    { id: 'gpop', name: 'Gpop', role: 'Execution', heading: 'Go Popcateum', logo: '/images/gpop.png', client: nodeClients.gpop,
      description: 'Gpop checks transactions, runs smart contracts and keeps track of account balances. Start it first to give Popcorn a local execution client.' },
    { id: 'popcorn', name: 'Popcorn', role: 'Beacon', heading: 'Popcorn beacon node', logo: '/images/popcorn.png', client: nodeClients.poprysm,
      description: 'Popcorn is the beacon node in Poprysm. It follows consensus and asks Gpop to verify the execution payload in each block.' },
    { id: 'butler', name: 'Butler', role: 'Validator', heading: 'Butler validator', client: nodeClients.poprysm,
      description: 'Validators vote on blocks and propose new ones when selected. Butler is the Poprysm client that signs these votes and proposals through your Popcorn node.' }
  ]
  let selected = $state('gpop')
  const commandPlatforms = [
    { name: 'macOS', match: /\bMac/i, gpop: './gpop', binary: './poprysm', jwt: '$HOME/Library/Popcateum/gpop/jwtsecret' },
    { name: 'Windows (PowerShell)', match: /\bWin(?:dows|32|64)/i, gpop: '.\\gpop.exe', binary: '.\\poprysm.exe', jwt: '$env:LOCALAPPDATA\\Popcateum\\gpop\\jwtsecret' },
    { name: 'Linux', match: /\bLinux/i, gpop: './gpop', binary: './poprysm', jwt: '$HOME/.popcateum/gpop/jwtsecret' }
  ]
  let commandPlatform = $state.raw(null)

  function detectPlatform() {
    const { userAgentData, platform, userAgent, maxTouchPoints } = navigator
    if (userAgentData?.mobile || /^(Android|iOS|Chrome OS)$/i.test(userAgentData?.platform) ||
        /Android|iPhone|iPad|iPod|CrOS/i.test(userAgent) ||
        (platform === 'MacIntel' && maxTouchPoints > 1)) return null
    for (const hint of [userAgentData?.platform, platform, userAgent]) {
      const match = commandPlatforms.find(os => os.match.test(hint || ''))
      if (match) return match
    }
    return null
  }

  function followHash() {
    const hash = window.location.hash.slice(1)
    if (['validators', 'mining', 'buttler'].includes(hash)) {
      selected = 'butler'
      window.history.replaceState(window.history.state, '', '#butler')
      document.getElementById('butler').scrollIntoView()
    } else if (hash === 'nodes') {
      selected = 'gpop'
    } else if (guides.some(guide => guide.id === hash)) {
      selected = hash
    }
  }

  function choose(id) {
    selected = id
    if (window.location.hash !== '#' + id) {
      window.history.pushState(null, '', '#' + id)
    }
  }

  function navigateTabs(event, index) {
    let next
    switch (event.key) {
      case 'ArrowLeft': next = (index + guides.length - 1) % guides.length; break
      case 'ArrowRight': next = (index + 1) % guides.length; break
      case 'Home': next = 0; break
      case 'End': next = guides.length - 1; break
      default: return
    }
    event.preventDefault()
    const id = guides[next].id
    choose(id)
    document.getElementById(id).focus({ preventScroll: true })
  }

  onMount(() => {
    commandPlatform = detectPlatform()
    followHash()
  })
</script>

<svelte:window onhashchange={followHash} />

<section id="nodes" class="shell section" aria-labelledby="nodes-title">
  <h2 id="nodes-title">Run Popcateum</h2>
  <p class="intro">Run Gpop and Popcorn together to verify Popcateum mainnet without staking. Add Butler when you’re ready to run a validator.</p>

  <div class="tabs" role="tablist" aria-label="Node setup guides">
    {#each guides as guide, index}
      <button type="button" role="tab" id={guide.id} class="tab bevel"
        aria-labelledby={guide.id + '-label'} aria-describedby={guide.id + '-role'}
        aria-selected={selected === guide.id} aria-controls={guide.id + '-panel'}
        tabindex={selected === guide.id ? 0 : -1}
        onclick={() => choose(guide.id)} onkeydown={event => navigateTabs(event, index)}>
        <strong id={guide.id + '-label'}>{guide.name}</strong>
        <small id={guide.id + '-role'}>{guide.role}</small>
      </button>
    {/each}
  </div>

  {#each guides as guide, index}
    <div class="panel window" id={guide.id + '-panel'} role="tabpanel" tabindex="0"
      aria-labelledby={guide.id} hidden={selected !== guide.id}>
      {#if selected === guide.id}
        <div class="panel-layout">
          <div class="instructions">
            <h3>
              {#if guide.logo}
                <img class="client-logo" src={guide.logo} width="64" height="64" alt="">
              {/if}
              {guide.heading}
            </h3>
            <p>{guide.description}</p>
            <label class="os-picker">
              <span>Operating system</span>
              <span class="os-field">
                <select class="bevel" bind:value={commandPlatform}>
                  <option value={null} disabled>Choose your node’s OS</option>
                  {#each commandPlatforms as platform}
                    <option value={platform}>{platform.name}</option>
                  {/each}
                </select>
              </span>
            </label>
            {#if !commandPlatform}
              <p>Select the operating system your node will run on to see its commands.</p>
            {:else if guide.id === 'butler'}
              <ButlerSetup platform={commandPlatform} />
            {:else}
              <Terminal title={`Terminal ${index + 1}`}>
                {#if guide.id === 'gpop'}
                  <p>For a new node, extract Gpop and Poprysm into one folder. Start Gpop there. It uses its default data directory and prints the JWT file path at startup.</p>
                  <CommandBlock label={commandPlatform.name + ' Gpop startup command'} command={`${commandPlatform.gpop} --nat upnp --authrpc.addr 127.0.0.1 --authrpc.port 9551`} />
                {:else}
                  <p>Leave Gpop running and open a second terminal in the same folder. This command uses Gpop’s default JWT file.</p>
                  <CommandBlock label={commandPlatform.name + ' Popcorn startup command'} command={`${commandPlatform.binary} beacon --enable-upnp --execution-endpoint http://127.0.0.1:9551 --jwt-secret "${commandPlatform.jwt}"`} />
                  {#if commandPlatform.name === 'Windows (PowerShell)'}
                    <p>Older installations may use <code>$HOME\AppData\Roaming\Popcateum\gpop\jwtsecret</code>.</p>
                  {/if}
                  <p>If your path differs, use the path from Gpop’s <code>Generated JWT secret</code> or <code>Loaded JWT secret file</code> log entry.</p>
                {/if}
              </Terminal>
            {/if}
            {#if guide.id === 'popcorn'}
              <details class="sync-check">
                <summary>How do I know my node is synced?</summary>
                <p>On this machine, open <code>http://127.0.0.1:33500/eth/v1/node/syncing</code>. When the node is ready, <code>is_syncing</code>, <code>is_optimistic</code> and <code>el_offline</code> all read <code>false</code>, and <code>head_slot</code> advances as new blocks arrive.</p>
              </details>
            {/if}
          </div>
          <div class="downloads">
            {#if guide.id === 'butler'}
              <ValidatorDownloads />
            {:else}
              <ReleaseDownloads client={guide.client} />
            {/if}
          </div>
        </div>
      {/if}
    </div>
  {/each}
</section>

<style>
  .intro { max-width: 75ch; }
  .tabs { display: flex; flex-wrap: nowrap; gap: .3rem; margin-top: 1.6rem; }
  .tab { min-width: 8.5rem; padding: .55rem 1.1rem; text-align: left; background: #b7b5c6; box-shadow: none; border-bottom: 0; }
  .tab strong { display: block; font: .95rem/1.6 var(--pixel); }
  .tab small { display: block; font-size: .8rem; line-height: 1.3; }
  .tab:hover { background: #e5e1eb; }
  .tab[aria-selected="true"] { background: var(--mint); box-shadow: inset 0 3px #37684b; }
  .tab:focus-visible { position: relative; z-index: 1; outline-offset: -4px; }
  .panel { padding: clamp(.9rem, 2.4vw, 1.9rem); }
  .panel-layout { display: grid; grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr); align-items: start; gap: clamp(1.4rem, 3.5vw, 3rem); }
  .instructions h3 { display: flex; align-items: center; gap: .75rem; margin: 0 0 .55rem; font: clamp(1.1rem, 2.2vw, 1.5rem)/1.45 var(--pixel); }
  .os-picker { display: flex; flex-wrap: wrap; align-items: center; gap: .45rem .85rem; margin-block: 1rem; font: bold .875rem/1.4 var(--mono); }
  .os-field { position: relative; max-width: 100%; }
  .os-field select { appearance: none; display: block; width: 100%; min-height: 2.75rem; padding: .5rem 2.6rem .5rem .8rem; border-radius: 0; background-color: var(--mint); font: inherit; cursor: pointer; }
  .os-field::after { content: ''; position: absolute; right: .75rem; top: 50%; width: .8rem; height: .45rem; transform: translateY(-50%); background: var(--ink); pointer-events: none; clip-path: polygon(0 0,100% 0,100% 33%,75% 33%,75% 66%,60% 66%,60% 100%,40% 100%,40% 66%,25% 66%,25% 33%,0 33%); }
  .os-field option { color: var(--ink); background: var(--desktop); }
  @supports (appearance: base-select) {
    .os-field select, .os-field select::picker(select) { appearance: base-select; }
    .os-field select::picker-icon { display: none; }
    .os-field select { min-width: 15rem; max-width: 100%; }
    .os-field select::picker(select) { margin-top: 3px; border: 2px outset var(--desktop); background: var(--desktop); box-shadow: 3px 3px var(--ink); }
    .os-field option { padding: .45rem .75rem; font: bold .875rem/1.4 var(--mono); }
    .os-field option:checked { background: var(--mint); }
    .os-field option:is(:hover, :focus-visible) { color: white; background: var(--blue); }
  }
  .client-logo { width: clamp(2.75rem, 6vw, 4rem); height: auto; flex: none; }
  .instructions code { overflow-wrap: anywhere; }
  @media (max-width: 47rem) {
    .tabs { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); }
    .tab { min-width: 0; padding-inline: .25rem; text-align: center; }
    .tab strong { font-size: clamp(.72rem, 3.4vw, .95rem); }
    .panel-layout { grid-template-columns: minmax(0, 1fr); }
  }
</style>
