// Wallet display helpers shared by the Base connection code.
function isValidAddress(address) {
  return /^0x[0-9a-fA-F]{40}$/.test(String(address || ""));
}

function shortenAddress(address) {
  if (!isValidAddress(address)) return String(address || "");
  return address.slice(0, 6) + "…" + address.slice(-4);
}

function explorerAddressUrl(address, network) {
  if (!isValidAddress(address)) return null;
  const base = network === "sepolia" ? "https://sepolia.basescan.org" : "https://basescan.org";
  return base + "/address/" + address;
}

if (typeof module !== "undefined") module.exports = { isValidAddress, shortenAddress, explorerAddressUrl };
