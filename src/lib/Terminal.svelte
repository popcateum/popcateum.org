<script>
  import Icon from './Icon.svelte'
  let { title, children } = $props()
</script>

<div class="terminal">
  <div class="titlebar"><Icon name="code" /> {title}<span class="ridges"></span></div>
  <div class="console-body">{@render children()}</div>
</div>

<style>
  .terminal { margin-top: 1.2rem; border: 2px solid; border-color: #827d90 #f8f7fa #f8f7fa #827d90; }
</style>
