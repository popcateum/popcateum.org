export const explorer = "https://popcatscan.popcateum.org";
export const stakingUrl = "https://staking.popcateum.org";
export const networkIconPath = "/android-chrome-192x192.png";
export const chain = {
  chainId: "0x4bd",
  chainName: "Popcateum",
  nativeCurrency: { name: "Popcat", symbol: "POP", decimals: 18 },
  rpcUrls: ["https://dataseed.popcateum.org"],
  blockExplorerUrls: [explorer],
  iconUrls: ["https://popcateum.org" + networkIconPath],
};

export const nodeClients = {
  gpop: {
    name: "Gpop",
    binary: "gpop",
    repository: "https://github.com/popcateum/go-popcateum",
  },
  poprysm: {
    name: "Poprysm",
    binary: "poprysm",
    repository: "https://github.com/popcateum/poprysm",
  },
};

export const platforms = [
  { name: "Windows", arch: "x64", target: "windows-amd64", extension: "zip" },
  { name: "Windows", arch: "ARM64", target: "windows-arm64", extension: "zip" },
  {
    name: "macOS",
    arch: "Apple Silicon",
    target: "darwin-arm64",
    extension: "tar.gz",
  },
  { name: "macOS", arch: "Intel", target: "darwin-amd64", extension: "tar.gz" },
  { name: "Linux", arch: "x64", target: "linux-amd64", extension: "tar.gz" },
  { name: "Linux", arch: "ARM64", target: "linux-arm64", extension: "tar.gz" },
];

export const community = {
  X: "https://x.com/popcateum",
  Telegram: "https://t.me/popcateumofficial",
  Discord: "https://discord.gg/SjWPG4FGta",
};
