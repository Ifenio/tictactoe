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

const BASE_SEPOLIA = {
  chainId: "0x14a34", // 84532
  chainName: "Base Sepolia",
  nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
  rpcUrls: ["https://sepolia.base.org"],
  blockExplorerUrls: ["https://sepolia.basescan.org"],
};

function selectedNetwork() {
  const select = document.getElementById("network");
  return select && select.value === "sepolia" ? BASE_SEPOLIA : BASE_MAINNET;
}

async function connectToBase(statusEl) {
  const network = selectedNetwork();
  if (!window.ethereum) {
    statusEl.textContent = "No wallet found. Install a wallet to connect to Base.";
    return;
  }
  try {
    await window.ethereum.request({
      method: "wallet_switchEthereumChain",
      params: [{ chainId: network.chainId }],
    });
  } catch (error) {
    if (error.code === 4902) {
      await window.ethereum.request({
        method: "wallet_addEthereumChain",
        params: [network],
      });
    } else {
      throw error;
    }
  }
  const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
  const account = accounts[0];
  const short = typeof shortenAddress === "function" ? shortenAddress(account) : account;
  const explorer = typeof explorerAddressUrl === "function"
    ? explorerAddressUrl(account, network === BASE_SEPOLIA ? "sepolia" : "mainnet") : null;
  statusEl.innerHTML = "Connected to " + network.chainName + ": " +
    (explorer ? '<a href="' + explorer + '" target="_blank" rel="noopener">' + short + "</a>" : short);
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

// Warn when the wallet is connected on a different network than selected.
async function checkNetwork() {
  const statusEl = document.getElementById("base-status");
  if (!window.ethereum || !statusEl) return;
  try {
    const chainId = await window.ethereum.request({ method: "eth_chainId" });
    const network = selectedNetwork();
    if (chainId !== network.chainId) {
      statusEl.textContent =
        "Wallet is on a different network. Click Connect to Base to switch to " +
        network.chainName + ".";
    }
  } catch (e) { /* wallet locked or unavailable */ }
}

document.addEventListener("DOMContentLoaded", () => {
  checkNetwork();
  const select = document.getElementById("network");
  if (select) select.addEventListener("change", checkNetwork);
  if (window.ethereum && window.ethereum.on) {
    window.ethereum.on("chainChanged", checkNetwork);
  }
});
