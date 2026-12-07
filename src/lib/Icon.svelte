<script>
  import alert from 'pixelarticons/svg/alert.svg'
  import archive from 'pixelarticons/svg/archive.svg'
  import book from 'pixelarticons/svg/book.svg'
  import close from 'pixelarticons/svg/close.svg'
  import code from 'pixelarticons/svg/code.svg'
  import coin from 'pixelarticons/svg/coin.svg'
  import download from 'pixelarticons/svg/download.svg'
  import external from 'pixelarticons/svg/external-link.svg'
  import folder from 'pixelarticons/svg/folder.svg'
  import github from 'pixelarticons/svg/github.svg'
  import menu from 'pixelarticons/svg/menu.svg'
  import radio from 'pixelarticons/svg/radio-tower.svg'
  import search from 'pixelarticons/svg/search.svg'
  import wallet from 'pixelarticons/svg/wallet.svg'

  const icons = { alert, archive, book, close, code, coin, download, external, folder, github, menu, radio, search, wallet }
  let { name } = $props()
</script>

<span class="icon" aria-hidden="true" style:--icon={'url("' + icons[name] + '")'}></span>

<style>
  .icon {
    display: inline-block;
    width: 1.25em;
    height: 1.25em;
    flex: none;
    background: currentColor;
    mask: var(--icon) center / contain no-repeat;
  }
</style>
