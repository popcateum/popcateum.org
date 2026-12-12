<script>
  import Icon from './Icon.svelte'
  let { name, title = name + ' downloads', tag, rows, releaseUrl, status, settings } = $props()
  const titleId = $props.id()
</script>

<div class="window">
  <div class="titlebar"><Icon name="folder" /><h3 id={titleId}>{title}</h3><span class="ridges"></span></div>
  <table aria-labelledby={titleId}>
    <thead><tr>
      <th scope="col">Platform</th>
      <th scope="col">{tag || 'Version'}</th>
    </tr></thead>
    <tbody>
      {#each rows as builds}
        <tr>
          <th scope="row">{builds[0].name}{#if builds.length === 1}<small>{builds[0].arch}</small>{/if}</th>
          <td>
            <div class="files">
              {#each builds as build}
                <a href={build.url} aria-label={`Download ${name} for ${build.name} ${build.arch}`}>
                  {#if builds.length === 1}<Icon name="download" />.{build.extension}{:else}{build.arch}{/if}
                </a>
              {/each}
            </div>
          </td>
        </tr>
      {/each}
      {#if status}<tr><td colspan="2"><span role="status">{status}</span></td></tr>{/if}
    </tbody>
  </table>
  {@render settings?.()}
  <p class="release-links"><a href={releaseUrl} target="_blank" rel="noreferrer">{tag ? 'Release notes & checksums' : 'Latest release on GitHub'}</a></p>
</div>

<style>
  h3 { margin: 0; font: inherit; }
  table { width: 100%; border-collapse: collapse; text-align: left; background: #e9e8ea; }
  th, td { padding: .4rem clamp(.35rem, 1.2vw, 1rem); }
  thead { background: #dbd9e1; }
  tbody tr { border-top: 1px dashed #aba6b4; }
  .files { display: flex; flex-wrap: wrap; column-gap: .65rem; white-space: nowrap; }
  small { display: block; color: #595568; font-size: .8rem; font-weight: 400; }
  td a { display: inline-flex; align-items: center; gap: .35em; min-height: 2.2rem; color: #241d80; }
  td a:hover { color: var(--blue); }
  .release-links { display: flex; flex-wrap: wrap; gap: .3rem .8rem; padding: .6rem .8rem; font-size: .82rem; }
  @media (max-width: 26rem) {
    th, td { font-size: .85rem; }
  }
</style>
