const CONTRACT_ADDRESS = "0xf0dc019ddf8c0f4bf291e1be6f8ea8ae9f1ef4dd";

// Correct hex chain IDs: 98866 = 0x182B2 (Mainnet), 98867 = 0x182B3 (Testnet)
const PLUME_MAINNET = {
  chainId: "0x182B2",
  name: "Plume Mainnet",
  rpc: "https://rpc.plume.org",
  explorer: "https://explorer.plume.org",
};
const PLUME_TESTNET = {
  chainId: "0x18233",
  name: "Plume Testnet",
  rpc: "https://testnet-rpc.plume.org",
  explorer: "https://testnet-explorer.plume.org",
};
const TARGET_CHAIN = PLUME_TESTNET; // flip to PLUME_MAINNET when ready

const ABI = [
  {
    inputs: [],
    stateMutability: "nonpayable",
    type: "constructor",
  },
  {
    inputs: [
      {
        internalType: "uint256",
        name: "required",
        type: "uint256",
      },
      {
        internalType: "uint256",
        name: "sent",
        type: "uint256",
      },
    ],
    name: "InsufficientFee",
    type: "error",
  },
  {
    inputs: [
      {
        internalType: "string",
        name: "reason",
        type: "string",
      },
    ],
    name: "InvalidName",
    type: "error",
  },
  {
    inputs: [
      {
        internalType: "string",
        name: "name",
        type: "string",
      },
    ],
    name: "NameAlreadyRegistered",
    type: "error",
  },
  {
    inputs: [
      {
        internalType: "string",
        name: "name",
        type: "string",
      },
    ],
    name: "NameNotRegistered",
    type: "error",
  },
  {
    inputs: [],
    name: "NoProfileFound",
    type: "error",
  },
  {
    inputs: [],
    name: "NotAdmin",
    type: "error",
  },
  {
    inputs: [
      {
        internalType: "string",
        name: "name",
        type: "string",
      },
    ],
    name: "NotNameOwner",
    type: "error",
  },
  {
    inputs: [],
    name: "WithdrawFailed",
    type: "error",
  },
  {
    inputs: [],
    name: "ZeroAddress",
    type: "error",
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: "address",
        name: "previousAdmin",
        type: "address",
      },
      {
        indexed: true,
        internalType: "address",
        name: "newAdmin",
        type: "address",
      },
    ],
    name: "AdminTransferred",
    type: "event",
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: "address",
        name: "to",
        type: "address",
      },
      {
        indexed: false,
        internalType: "uint256",
        name: "amount",
        type: "uint256",
      },
    ],
    name: "FeesWithdrawn",
    type: "event",
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: "string",
        name: "name",
        type: "string",
      },
      {
        indexed: true,
        internalType: "address",
        name: "owner",
        type: "address",
      },
      {
        indexed: false,
        internalType: "uint256",
        name: "fee",
        type: "uint256",
      },
    ],
    name: "NameRegistered",
    type: "event",
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: "address",
        name: "wallet",
        type: "address",
      },
    ],
    name: "ProfileUpdated",
    type: "event",
  },
  {
    inputs: [
      {
        internalType: "string",
        name: "name",
        type: "string",
      },
      {
        internalType: "string",
        name: "bio",
        type: "string",
      },
      {
        internalType: "string",
        name: "avatarUrl",
        type: "string",
      },
      {
        internalType: "string",
        name: "twitterHandle",
        type: "string",
      },
    ],
    name: "register",
    outputs: [],
    stateMutability: "payable",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "newAdmin",
        type: "address",
      },
    ],
    name: "transferAdmin",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "string",
        name: "displayName",
        type: "string",
      },
      {
        internalType: "string",
        name: "bio",
        type: "string",
      },
      {
        internalType: "string",
        name: "avatarUrl",
        type: "string",
      },
      {
        internalType: "string",
        name: "twitterHandle",
        type: "string",
      },
    ],
    name: "updateProfile",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [],
    name: "withdrawFees",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [],
    name: "admin",
    outputs: [
      {
        internalType: "address",
        name: "",
        type: "address",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "wallet",
        type: "address",
      },
    ],
    name: "getProfile",
    outputs: [
      {
        components: [
          {
            internalType: "address",
            name: "wallet",
            type: "address",
          },
          {
            internalType: "string",
            name: "displayName",
            type: "string",
          },
          {
            internalType: "string",
            name: "bio",
            type: "string",
          },
          {
            internalType: "string",
            name: "avatarUrl",
            type: "string",
          },
          {
            internalType: "string",
            name: "twitterHandle",
            type: "string",
          },
          {
            internalType: "uint256",
            name: "registeredAt",
            type: "uint256",
          },
          {
            internalType: "uint256",
            name: "domainsOwned",
            type: "uint256",
          },
        ],
        internalType: "struct PlumeNameService.Profile",
        name: "",
        type: "tuple",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "string",
        name: "name",
        type: "string",
      },
    ],
    name: "getProfileByName",
    outputs: [
      {
        components: [
          {
            internalType: "address",
            name: "wallet",
            type: "address",
          },
          {
            internalType: "string",
            name: "displayName",
            type: "string",
          },
          {
            internalType: "string",
            name: "bio",
            type: "string",
          },
          {
            internalType: "string",
            name: "avatarUrl",
            type: "string",
          },
          {
            internalType: "string",
            name: "twitterHandle",
            type: "string",
          },
          {
            internalType: "uint256",
            name: "registeredAt",
            type: "uint256",
          },
          {
            internalType: "uint256",
            name: "domainsOwned",
            type: "uint256",
          },
        ],
        internalType: "struct PlumeNameService.Profile",
        name: "",
        type: "tuple",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "string",
        name: "name",
        type: "string",
      },
    ],
    name: "isAvailable",
    outputs: [
      {
        internalType: "bool",
        name: "",
        type: "bool",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "MAX_LENGTH",
    outputs: [
      {
        internalType: "uint256",
        name: "",
        type: "uint256",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "MIN_LENGTH",
    outputs: [
      {
        internalType: "uint256",
        name: "",
        type: "uint256",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "owner",
        type: "address",
      },
    ],
    name: "namesOf",
    outputs: [
      {
        internalType: "string[]",
        name: "",
        type: "string[]",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "string",
        name: "name",
        type: "string",
      },
    ],
    name: "ownerOf",
    outputs: [
      {
        internalType: "address",
        name: "",
        type: "address",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "PRICE_3_CHARS",
    outputs: [
      {
        internalType: "uint256",
        name: "",
        type: "uint256",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "PRICE_4_CHARS",
    outputs: [
      {
        internalType: "uint256",
        name: "",
        type: "uint256",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "PRICE_5PLUS_CHARS",
    outputs: [
      {
        internalType: "uint256",
        name: "",
        type: "uint256",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "string",
        name: "name",
        type: "string",
      },
    ],
    name: "registrationFee",
    outputs: [
      {
        internalType: "uint256",
        name: "",
        type: "uint256",
      },
    ],
    stateMutability: "pure",
    type: "function",
  },
  {
    inputs: [],
    name: "totalFees",
    outputs: [
      {
        internalType: "uint256",
        name: "",
        type: "uint256",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
];

// ════════════════════════════════════════════════════════════════════════
// STATE — wallet address is read from sessionStorage, set by main page
// ════════════════════════════════════════════════════════════════════════
const walletAddress = sessionStorage.getItem("pns_wallet");

// ════════════════════════════════════════════════════════════════════════
// HELPERS
// ════════════════════════════════════════════════════════════════════════
function short(a) {
  return a.slice(0, 6) + "..." + a.slice(-4);
}

function showWalletBadge() {
  const btn = document.getElementById("connectBtn");
  btn.classList.add("connected");
  btn.innerHTML = `<span class="dot"></span><span>${short(walletAddress)}</span>`;
  document.getElementById("walletBadge").style.display = "block";
  document.getElementById("badgeAddr").textContent = walletAddress;
}

let toastTimer;
function showToast(msg, type = "success") {
  const t = document.getElementById("toast");
  t.className = `toast ${type}`;
  document.getElementById("tIcon").textContent = type === "success" ? "✓" : "✕";
  document.getElementById("tMsg").textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 4000);
}

// Read-only provider — no wallet needed, just public RPC
function readProvider() {
  return new ethers.providers.JsonRpcProvider(TARGET_CHAIN.rpc);
}

// ════════════════════════════════════════════════════════════════════════
// LOAD NAMES
// ════════════════════════════════════════════════════════════════════════
async function loadNames() {
  renderLoading();
  try {
    const rp = readProvider();
    const rc = new ethers.Contract(CONTRACT_ADDRESS, ABI, rp);
    const names = await rc.namesOf(walletAddress);

    if (!names || names.length === 0) {
      renderEmpty();
      return;
    }

    // Fetch each profile in parallel — allSettled so one failure won't break the rest
    const profiles = await Promise.allSettled(
      names.map((n) => rc.getProfileByName(n)),
    );

    renderNames(names, profiles);
  } catch (err) {
    console.error(err);
    renderError(err.message);
  }
}

// ════════════════════════════════════════════════════════════════════════
// RENDER STATES
// ════════════════════════════════════════════════════════════════════════
function renderLoading() {
  document.getElementById("content").innerHTML = `
      <div class="state-box">
        <div class="spinner"></div>
        <h3>Loading your names…</h3>
        <p>Fetching domains from the Plume chain</p>
      </div>`;
}

function renderEmpty() {
  document.getElementById("content").innerHTML = `
      <div class="state-box">
        <div class="state-icon">🪐</div>
        <h3>No names registered yet</h3>
        <p>You don't own any .plume domains yet. Head back to register yours.</p>
        <a class="btn-register-cta" href="./PlumeNameService.html">Register a Name</a>
      </div>`;
}

function renderError(msg) {
  document.getElementById("content").innerHTML = `
      <div class="state-box">
        <div class="state-icon">⚠️</div>
        <h3>Could not load names</h3>
        <p style="color:var(--plume-red);font-size:0.78rem;margin-top:8px">${msg}</p>
        <button class="btn-home" onclick="loadNames()">Retry</button>
      </div>`;
}

function renderNames(names, profiles) {
  const count = names.length;
  const cards = names
    .map((fullDomain, i) => {
      const p = profiles[i].status === "fulfilled" ? profiles[i].value : null;
      const year = p
        ? new Date(p.registeredAt.toNumber() * 1000).getFullYear()
        : "—";
      const label = fullDomain.replace(".plume", "");
      return `
        <div class="name-card">
          <div class="card-icon">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M12 3C9 3 6 5.5 6 9c0 2.5 1.5 4.5 3.5 5.5L8 20h8l-1.5-5.5C16.5 13.5 18 11.5 18 9c0-3.5-3-6-6-6z" fill="var(--plume-red)" opacity="0.8"/>
            </svg>
          </div>
          <div class="card-domain">${fullDomain}</div>
          <div class="card-label">.plume domain</div>
          <div class="card-footer">
            <div class="card-since">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
              Since ${year}
            </div>
            <button class="btn-view" onclick="openProfile('${label}')">
              View
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
          </div>
        </div>`;
    })
    .join("");

  document.getElementById("content").innerHTML = `
      <div class="summary-bar">
        <div class="summary-count">
          You own <strong>${count}</strong> .plume domain${count !== 1 ? "s" : ""}
        </div>
        <button class="btn-refresh" id="refreshBtn" onclick="refreshNames()">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 2v6h-6M3 12a9 9 0 0 1 15-6.7L21 8M3 22v-6h6M21 12a9 9 0 0 1-15 6.7L3 16"/></svg>
          Refresh
        </button>
      </div>
      <div class="names-grid">${cards}</div>`;
}

async function refreshNames() {
  const btn = document.getElementById("refreshBtn");
  if (btn) btn.classList.add("spinning");
  await loadNames();
}


// ════════════════════════════════════════════════════════════════════════
// PROFILE MODAL
// ════════════════════════════════════════════════════════════════════════
 async function getTxCount(address) {
   const res = await fetch("https://plume.drpc.org", {
     method: "POST",

     headers: {
       "Content-Type": "application/json",
     },

     body: JSON.stringify({
       jsonrpc: "2.0",
       method: "eth_getTransactionCount",
       params: [address, "latest"],
       id: 1,
     }),
   });

   const data = await res.json();
   return parseInt(data.result, 16);
 }

async function openProfile(nameLabel) {
  document.getElementById("profileModal").classList.add("open");
  document.getElementById("pDomain").textContent = "Loading…";
  document.getElementById("pBio").textContent = "";

  try {
    const rp = readProvider();
    const rc = new ethers.Contract(CONTRACT_ADDRESS, ABI, rp);
    const p = await rc.getProfileByName(nameLabel);

    document.getElementById("pDomain").textContent = p.displayName;
    document.getElementById("pBio").textContent = p.bio || "No bio provided.";
    document.getElementById("pDomains").textContent = p.domainsOwned.toString();
    document.getElementById("pTx").textContent = await getTxCount(walletAddress)
    document.getElementById("pWallet").textContent = p.wallet;
    document.getElementById("pSince").textContent = new Date(
      p.registeredAt.toNumber() * 1000,
    ).getFullYear();

    const av = document.getElementById("profileAv");
    if (p.avatarUrl) {
      av.innerHTML = `<img src="${p.avatarUrl}"
          onerror="this.parentElement.textContent='${p.displayName[0]?.toUpperCase() ?? "?"}'"/>`;
    } else {
      av.textContent = p.displayName[0]?.toUpperCase() ?? "?";
    }

    const tRow = document.getElementById("pTwitterRow");
    if (p.twitterHandle) {
      tRow.style.display = "flex";
      document.getElementById("pTwitter").textContent = p.twitterHandle;
    } else {
      tRow.style.display = "none";
    }
  } catch (err) {
    console.error(err);
    closeProfile();
    showToast("Could not load profile from chain", "error");
  }
}

function closeProfile() {
  document.getElementById("profileModal").classList.remove("open");
}

document.getElementById("profileModal").addEventListener("click", function (e) {
  if (e.target === this) closeProfile();
});

// ════════════════════════════════════════════════════════════════════════
// INIT — guard: redirect to home if no wallet session found
// ════════════════════════════════════════════════════════════════════════
window.addEventListener("load", () => {
  if (!walletAddress) {
    document.getElementById("content").innerHTML = `
        <div class="state-box">
          <div class="state-icon">🔒</div>
          <h3>Access restricted</h3>
          <p>Please connect your wallet on the home page first.</p>
          <a class="btn-home" href="./PlumeNameService.html">Go to Home</a>
        </div>`;
    setTimeout(() => {
      window.location.href = "./PlumeNameService.html";
    }, 2500);
    return;
  }

  // Wallet found in session — show badge and load names immediately
  showWalletBadge();
  loadNames();
});
