<script>
  let { command, label } = $props()
  let code
  let feedback = $state('')

  async function copy() {
    try {
      await navigator.clipboard.writeText(command)
    } catch {
      if (!code?.isConnected) return
      const selection = window.getSelection()
      selection.selectAllChildren(code)
      if (!document.execCommand('copy')) {
        feedback = 'Use your device’s Copy action on the selected command.'
        return
      }
      selection.removeAllRanges()
    }
    feedback = 'Copied!'
  }

  $effect(() => {
    if (feedback === 'Copied!') {
      const timer = setTimeout(() => { feedback = '' }, 2000)
      return () => clearTimeout(timer)
    }
  })
</script>

<div class="command">
  <pre><code bind:this={code}>{command}</code></pre>
  <button type="button" class="bevel" aria-label={'Copy ' + label} onclick={copy}>
    {feedback === 'Copied!' ? 'Copied!' : 'Copy'}
  </button>
  <span role="status" class:visually-hidden={!feedback || feedback === 'Copied!'}>{feedback}</span>
</div>

<style>
  .command { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: start; gap: .5rem; padding: .6rem .7rem; border-left: 2px solid var(--mint); color: var(--mint); background: #11101e; }
  .command:not(:first-child) { margin-top: .8rem; }
  pre { margin: 0; white-space: pre-wrap; overflow-wrap: anywhere; }
  button { min-width: 4rem; min-height: 2rem; padding: .15rem .4rem; font: bold .8rem/1.3 var(--mono); }
  button:hover { background: var(--mint); }
  [role="status"] { grid-column: 1 / -1; font-size: .85rem; }
  .visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  @media (max-width: 30rem) {
    .command { grid-template-columns: minmax(0, 1fr); }
    button { grid-row: 1; justify-self: end; }
  }
</style>
