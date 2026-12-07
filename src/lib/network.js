import { version } from '../../package.json'

export const sourceUrl = 'https://github.com/popcateum/go-popcateum'
export const explorer = 'https://explorer.popcateum.org'
export const chain = {
  chainId: '0x4bd',
  chainName: 'Popcateum',
  nativeCurrency: { name: 'Popcat', symbol: 'POP', decimals: 18 },
  rpcUrls: ['https://dataseed.popcateum.org'],
  blockExplorerUrls: [explorer]
}

export const release = version
export const downloads = [
  ['Windows', 'windows', 'zip'],
  ['macOS', 'darwin', 'tar.gz'],
  ['Linux', 'linux', 'tar.gz']
].map(([name, platform, extension]) => ({
  name,
  extension,
  url: `${sourceUrl}/releases/download/v${version}/gpop-${platform}-amd64-${version}.${extension}`
}))

export const community = [
  ['Discord', 'https://discord.gg/SjWPG4FGta'],
  ['Twitter', 'https://twitter.com/popcateum'],
  ['Telegram', 'https://t.me/popcateumofficial'],
  ['Facebook', 'https://www.facebook.com/Popcateum'],
  ['Instagram', 'https://www.instagram.com/popcateum/'],
  ['KakaoTalk', 'https://open.kakao.com/o/gfr57tgd'],
  ['Notion', 'https://www.notion.so/Popcateum-f2a855933729447f99ff48912e0d9622']
]
