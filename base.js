// Base Mainnet connection helpers (EIP-1193).
// Network parameters from the Base docs: chain ID 8453,
// RPC https://mainnet.base.org, explorer https://basescan.org
const BASE_MAINNET = {
  chainId: "0x2105", // 8453
  chainName: "Base",
  nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
  rpcUrls: ["https://mainnet.base.org"],
  blockExplorerUrls: ["https://basescan.org"],
};

async function connectToBase(statusEl) {
  if (!window.ethereum) {
    statusEl.textContent = "No wallet found. Install a wallet to connect to Base.";
    return;
  }
  try {
    await window.ethereum.request({
      method: "wallet_switchEthereumChain",
      params: [{ chainId: BASE_MAINNET.chainId }],
    });
  } catch (error) {
    if (error.code === 4902) {
      await window.ethereum.request({
        method: "wallet_addEthereumChain",
        params: [BASE_MAINNET],
      });
    } else {
      throw error;
    }
  }
  const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
  const short = accounts[0].slice(0, 6) + "…" + accounts[0].slice(-4);
  statusEl.textContent = "Connected to Base: " + short;
}

document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("connect-base");
  const statusEl = document.getElementById("base-status");
  if (!button || !statusEl) return;
  button.addEventListener("click", () => {
    connectToBase(statusEl).catch(() => {
      statusEl.textContent = "Connection cancelled.";
    });
  });
});
