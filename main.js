  const CONTRACT_ADDRESS = '0xf0dc019ddf8c0f4bf291e1be6f8ea8ae9f1ef4dd';

  // Correct hex chain IDs: 98866 = 0x182B2 (Mainnet), 98867 = 0x182B3 (Testnet)
  const PLUME_MAINNET = { chainId: '0x182B2', name: 'Plume Mainnet', rpc: 'https://rpc.plume.org',         explorer: 'https://explorer.plume.org' };
  const PLUME_TESTNET = { chainId: '0x18233', name: 'Plume Testnet', rpc: 'https://testnet-rpc.plume.org', explorer: 'https://testnet-explorer.plume.org' };
  const TARGET_CHAIN  = PLUME_TESTNET; // flip to PLUME_MAINNET when ready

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
  // STATE
  // ════════════════════════════════════════════════════════════════════════
  let provider      = null;   // ethers.providers.Web3Provider
  let signer        = null;   // provider.getSigner()
  let contract      = null;   // Contract with signer (writes)
  let walletAddress = null;

  // ════════════════════════════════════════════════════════════════════════
  // HELPERS
  // ════════════════════════════════════════════════════════════════════════
  function short(a) { return a.slice(0,6) + '...' + a.slice(-4); }

  function setBtn(connected) {
    const btn = document.getElementById('connectBtn');
    if (connected) {
      btn.classList.add('connected');
      btn.innerHTML = `<span class="dot"></span><span>${short(walletAddress)}</span>`;
    } else {
      btn.classList.remove('connected');
      btn.innerHTML = `<span>Connect Wallet</span>`;
    }
  }

  let toastTimer;
  function showToast(msg, type = 'success') {
    const t = document.getElementById('toast');
    t.className = `toast ${type}`;
    document.getElementById('tIcon').textContent = type === 'success' ? '✓' : '✕';
    document.getElementById('tMsg').textContent  = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 4000);
  }

  // Returns a read-only provider (no wallet needed)
  function readProvider() {
    // v5: ethers.providers.JsonRpcProvider
    return walletAddress
      ? provider
      : new ethers.providers.JsonRpcProvider(TARGET_CHAIN.rpc);
  }

  // ════════════════════════════════════════════════════════════════════════
  // WALLET
  // ════════════════════════════════════════════════════════════════════════
  async function toggleWallet() {
    if (walletAddress) { disconnectWallet(); return; }
    await connectWallet();
  }

  async function connectWallet() {
    if (!window.ethereum) {
      showToast('No EVM wallet detected. Install MetaMask or Rabby.', 'error');
      return;
    }
    try {
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
      if (!accounts.length) { showToast('No account selected', 'error'); return; }
      walletAddress = accounts[0];

      await switchToPlume();

      // v5: Web3Provider (NOT BrowserProvider — that's v6)
      provider = new ethers.providers.Web3Provider(window.ethereum);
      signer   = provider.getSigner();
      contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);

      setBtn(true);
      sessionStorage.setItem("pns_wallet", walletAddress); 
      showToast('Wallet connected!', 'success');
      

    } catch (err) {
      console.error(err);
      showToast(err.code === 4001 ? 'Connection rejected' : 'Failed to connect wallet', 'error');
    }
  }

  function disconnectWallet() {
    walletAddress = '';
    provider = signer = contract = null || false;
    sessionStorage.removeItem("pns_wallet");
    setBtn(false);
    showToast('Wallet disconnected', 'error');
  }

  async function switchToPlume() {
    // Add chain first — wallet silently ignores if already added.
    // This prevents "Unrecognized chain ID" from wallet_switchEthereumChain.
    try {
      await window.ethereum.request({
        method: 'wallet_addEthereumChain',
        params: [{
          chainId:           TARGET_CHAIN.chainId,
          chainName:         TARGET_CHAIN.name,
          nativeCurrency:    { name: 'PLUME', symbol: 'PLUME', decimals: 18 },
          rpcUrls:           [TARGET_CHAIN.rpc],
          blockExplorerUrls: [TARGET_CHAIN.explorer],
        }],
      });
    } catch (e) {
      if (e.code !== 4001) console.warn('wallet_addEthereumChain:', e.message);
    }
    await window.ethereum.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: TARGET_CHAIN.chainId }],
    });
  }

  if (window.ethereum) {
    window.ethereum.on('accountsChanged', (accounts) => {
      if (!accounts.length) {
        disconnectWallet();
      } else {
        walletAddress = accounts[0];
        // v5: re-init provider after account change
        provider = new ethers.providers.Web3Provider(window.ethereum);
        signer   = provider.getSigner();
        contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);
        setBtn(true);
        showToast('Account switched to ' + short(walletAddress), 'success');
      }
    });
    window.ethereum.on('chainChanged', () => window.location.reload());
  }

  // ════════════════════════════════════════════════════════════════════════
  // SEARCH
  // ════════════════════════════════════════════════════════════════════════
  function onInput(v) {
    if (!v.trim()) {
      document.getElementById('resultCard').innerHTML = '';
      document.getElementById('walletWarn').style.display = 'none';
    }
  }

  async function checkName() {
    const raw = document.getElementById('searchInput').value.trim().toLowerCase();
    if (!raw) return;

    if (raw.length < 3)  { showToast('Minimum 3 characters', 'error'); return; }
    if (raw.length > 60) { showToast('Maximum 60 characters', 'error'); return; }
    if (!/^[a-z0-9][a-z0-9-]*[a-z0-9]$|^[a-z0-9]$/.test(raw)) {
      showToast('Only a-z, 0-9 and hyphens — no leading/trailing hyphen', 'error'); return;
    }

    const rc   = document.getElementById('resultCard');
    const full = raw + '.plume';

    rc.innerHTML = `
      <div class="result-card" style="margin-top:12px">
        <div class="result-inner" style="justify-content:center;color:var(--gray-400);font-size:0.875rem">
          Checking on-chain…
        </div>
      </div>`;

    try {
      const rp = readProvider();
      const rc2 = new ethers.Contract(CONTRACT_ADDRESS, ABI, rp);

      const [available, feeWei] = await Promise.all([
        rc2.isAvailable(raw),
        rc2.registrationFee(raw),
      ]);

      // v5: ethers.utils.formatEther  (NOT ethers.formatEther)
      const feePlume = ethers.utils.formatEther(feeWei);

      if (available) {
        rc.innerHTML = `
          <div class="result-card available" style="margin-top:12px">
            <div class="result-inner">
              <div class="result-left">
                <div class="status-pip green"></div>
                <div>
                  <div class="result-name">${full}</div>
                  <span class="result-tag available">Available</span>
                  <div class="result-fee">${feePlume} PLUME to register</div>
                </div>
              </div>
              <button class="btn-register" onclick="openRegister('${raw}','${feeWei.toString()}')">
                Register
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg>
              </button>
            </div>
          </div>`;
      } else {
        const owner = await rc2.ownerOf(raw);
        rc.innerHTML = `
          <div class="result-card taken" style="margin-top:12px">
            <div class="result-inner">
              <div class="result-left">
                <div class="status-pip red"></div>
                <div>
                  <div class="result-name">${full}</div>
                  <span class="result-tag taken">Registered</span>
                  <div class="result-fee">Owned by ${short(owner)}</div>
                </div>
              </div>
              <button class="btn-view-profile" onclick="openProfile('${raw}')">
                View Profile
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </button>
            </div>
          </div>`;
      }
    } catch (err) {
      console.error(err);
      rc.innerHTML = '';
      showToast('Could not reach the contract. Check your network.', 'error');
    }
  }

  // ════════════════════════════════════════════════════════════════════════
  // REGISTER MODAL
  // ════════════════════════════════════════════════════════════════════════
  let pendingLabel  = '';
  let pendingFeeWei = '0';

  function openRegister(label, feeWei) {
    if (!walletAddress) {
      document.getElementById('walletWarn').style.display = 'block';
      showToast('Connect your wallet first', 'error'); return;
    }
    document.getElementById('walletWarn').style.display = 'none';
    pendingLabel  = label;
    pendingFeeWei = feeWei;
    document.getElementById('modalDomain').textContent = label + '.plume';
    // v5: ethers.utils.formatEther
    document.getElementById('modalFee').textContent = ethers.utils.formatEther(feeWei) + ' PLUME';
    ['regBio','regAvatar','regTwitter'].forEach(id => document.getElementById(id).value = '');
    document.getElementById('registerModal').classList.add('open');
  }

  function closeRegister() {
    document.getElementById('registerModal').classList.remove('open');
  }

  async function submitRegister() {
    if (!contract) { showToast('Wallet not connected', 'error'); return; }

    const bio     = document.getElementById('regBio').value.trim();
    const avatar  = document.getElementById('regAvatar').value.trim();
    const twitter = document.getElementById('regTwitter').value.trim();

    // Fetch real on-chain tx count for the profile field
    let txCount = 0;
    try { txCount = await provider.getTransactionCount(walletAddress); }
    catch (_) {}

    const confirmBtn = document.querySelector('#registerModal .btn-confirm');
    const origLabel  = confirmBtn.textContent;
    confirmBtn.disabled    = true;
    confirmBtn.textContent = 'Confirm in wallet…';

    try {
      const tx = await contract.register(
        pendingLabel,
        bio,
        avatar,
        twitter,
        // v5: ethers.BigNumber.from  (NOT BigInt)
        { value: ethers.BigNumber.from(pendingFeeWei) }
      );

      confirmBtn.textContent = 'Waiting for confirmation…';
      showToast('Transaction submitted — confirming…', 'success');

      await tx.wait();  // 1 block

      closeRegister();
      showToast(`${pendingLabel}.plume registered on Plume!`, 'success');
      updateStats();
      setTimeout(() => checkName(), 1000);

    } catch (err) {
      console.error(err);
      const msg = (err.code === 4001 || err.code === 'ACTION_REJECTED')
        ? 'Transaction rejected'
        : (err.reason ?? err.message ?? 'Transaction failed');
      showToast(msg, 'error');
    } finally {
      confirmBtn.disabled    = false;
      confirmBtn.textContent = origLabel;
    }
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
      console.log(data)
      return parseInt(data.result, 16)

  }


  async function openProfile(nameLabel) {
    document.getElementById('profileModal').classList.add('open');
    document.getElementById('pDomain').textContent = 'Loading…';
    document.getElementById('pBio').textContent    = '';

    try {
      const rp  = readProvider();
      const rc2 = new ethers.Contract(CONTRACT_ADDRESS, ABI, rp);
      const p   = await rc2.getProfileByName(nameLabel);

      document.getElementById('pDomain').textContent  = p.displayName;
      document.getElementById('pBio').textContent     = p.bio || 'No bio provided.';
      // v5: BigNumber — use .toString() or .toNumber()
      document.getElementById('pDomains').textContent = p.domainsOwned.toString();
      document.getElementById('pWallet').textContent  = p.wallet;
      document.getElementById("pTx").textContent = await getTxCount(p.wallet)
      document.getElementById('pSince').textContent   =
        new Date(p.registeredAt.toNumber() * 1000).getFullYear();

      const av = document.getElementById('profileAv');
      if (p.avatarUrl) {
        av.innerHTML = `<img src="${p.avatarUrl}"
          onerror="this.parentElement.textContent='${p.displayName[0]?.toUpperCase() ?? '?'}'"/>`;
      } else {
        av.textContent = p.displayName[0]?.toUpperCase() ?? '?';
      }

      const tRow = document.getElementById('pTwitterRow');
      if (p.twitterHandle) {
        tRow.style.display = 'flex';
        document.getElementById('pTwitter').textContent = p.twitterHandle;
      } else {
        tRow.style.display = 'none';
      }

    } catch (err) {
      console.error(err);
      closeProfile();
      showToast('Could not load profile from chain', 'error');
    }
  }

  function closeProfile() {
    document.getElementById('profileModal').classList.remove('open');
  }

  // ════════════════════════════════════════════════════════════════════════
  // STATS
  // ════════════════════════════════════════════════════════════════════════
  async function updateStats() {
    try {
      const rp  = new ethers.providers.JsonRpcProvider(TARGET_CHAIN.rpc);
      const rc2 = new ethers.Contract(CONTRACT_ADDRESS, ABI, rp);
      const fees = await rc2.totalFees();
      // v5: ethers.utils.formatEther
      document.getElementById('statDomains').textContent =
        parseFloat(ethers.utils.formatEther(fees)).toFixed(2) + ' PLUME';
    } catch (_) {}
  }

  // ════════════════════════════════════════════════════════════════════════
  // INIT
  // ════════════════════════════════════════════════════════════════════════
  ['registerModal','profileModal'].forEach(id => {
    document.getElementById(id).addEventListener('click', function(e) {
      if (e.target === this) this.classList.remove('open');
    });
  });

  function goToMyNames(e) {
    e.preventDefault();
    if (!walletAddress) {
      showToast("Connect your wallet first to view your names", "error");
      return;
    }
    sessionStorage.setItem("pns_wallet", walletAddress);
    window.open("./my-names.html");
  }



  window.addEventListener('load', () => {
    updateStats();  
  });
