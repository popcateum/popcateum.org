<script module>
  const filename = 'popcateum-mainnet.json'
  const repo = 'popcateum/popcateum.org'
  const path = 'public/' + filename
  const revision = '3127d80a4fa7184b4ee9628c284f537012132ca0'
  const rawUrl = `https://raw.githubusercontent.com/${repo}/${revision}/${path}`
  export const settingsSource = `https://github.com/${repo}/blob/${revision}/${path}`

  async function download(event) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    const link = document.createElement('a')
    link.download = filename
    try {
      const response = await fetch(rawUrl)
      if (!response.ok) throw new Error('Settings download failed')
      link.href = URL.createObjectURL(await response.blob())
    } catch {
      link.href = '/' + filename
    }
    document.body.append(link)
    link.click()
    link.remove()
    if (link.protocol === 'blob:') setTimeout(() => URL.revokeObjectURL(link.href), 1000)
  }
</script>

<a href={rawUrl} download={filename} onclick={download}>{filename}</a>
