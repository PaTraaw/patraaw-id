// ===== KURIKULUM.JS - Patraaw ID Web3 =====

const curricula = [
  { id: 1, title: "Crypto & Blockchain Basic", icon: "fa-cube", topics: ["Pengenalan BlockChain Tech Dibalik CryptoCurrency", "Sejarah Dari Bitcoin", "Sejarah Dari Altcoin", "Crypto Market Cycle Theory", "Bedah Pilihan Investasi Terbaik", "Kapan Membeli Crypto Yang Tepat", "Altcoin Dan Paradox Of Choices", "Kenapa Narrative Di Crypto Sengaja Diciptakan"] },
  { id: 2, title: "Smart Legal Contracts", icon: "fa-file-contract", topics: ["Smart Legal Contracts"] },
  { id: 3, title: "Blockchain & AI", icon: "fa-brain", topics: ["Blockchain Dan AI"] },
  { id: 4, title: "Central Bank Digital Currency", icon: "fa-building-columns", topics: ["Central Bank Digital Currency (CBDC)"] },
  { id: 5, title: "DePIN", icon: "fa-network-wired", topics: ["DePIN"] },
  { id: 6, title: "Fan Token", icon: "fa-star", topics: ["Fan Token"] },
  { id: 7, title: "Ethereum Name Service (ENS)", icon: "fa-at", topics: ["Ethereum Naming Service"] },
  { id: 8, title: "Real World Assets", icon: "fa-house-chimney", topics: ["Real-World Assets"] },
  { id: 9, title: "Liquid Staking & Restaking Token", icon: "fa-droplet", topics: ["Liquid Staking", "Liquid Restaking", "Eigen Layer"] },
  { id: 10, title: "Decentralised Autonomous Organisation (DAO)", icon: "fa-people-group", topics: ["Decentralised Autonomous Organisation"] },
  { id: 11, title: "Stablecoins", icon: "fa-dollar-sign", topics: ["StableCoins"] },
  { id: 12, title: "DeFi: Lending And Borrowing", icon: "fa-hand-holding-dollar", topics: ["DeFI Lending", "Flash Loan"] },
  { id: 13, title: "DeFi: DEX", icon: "fa-arrows-rotate", topics: ["DeFI: Exchange"] },
  { id: 14, title: "Cross-Chain Technology", icon: "fa-link", topics: ["CCIP", "Intro To Cross Chain Technology"] },
  { id: 15, title: "Blockchain Oracles", icon: "fa-satellite-dish", topics: ["Price Oracle", "TWAP"] },
  { id: 16, title: "Tokens", icon: "fa-coins", topics: ["ERC-20", "ERC-721", "ERC-4626"] },
  { id: 17, title: "Layer2: Rollups", icon: "fa-layer-group", topics: ["Ethereum Scaling", "Ethereum Optimistic Rollup", "Ethereum ZK Rollup"] },
  { id: 18, title: "Security Issues", icon: "fa-shield-halved", topics: ["Reentrancy EXT", "Random Generator EXT", "Smart Contract Security Auditing", "Security Contest And Bug Bounty"] },
  { id: 19, title: "UTXO Model vs Account Model", icon: "fa-code-compare", topics: ["Perbandingan UTXO vs Account Model"] },
  { id: 20, title: "Types Of Account", icon: "fa-address-card", topics: ["Account Model", "Account Abstraction"] },
  { id: 21, title: "What Is A Smart Contract", icon: "fa-scroll", topics: ["Basic Smart Contract", "Smart Contract Execution", "Storage And Immutability", "Smart Contract Upgradeability"] },
  { id: 22, title: "Bitcoin Anonymity", icon: "fa-user-secret", topics: ["Bitcoin Anonymity", "Improving Bitcoin Anonymity"] },
  { id: 23, title: "Blockchain Trilemma", icon: "fa-triangle-exclamation", topics: ["BlockChain Trilemma", "How To Solve BlockChain Trilemma"] },
  { id: 24, title: "Consensus: Proof of ... And Security", icon: "fa-check-double", topics: ["Proof Of Work", "Proof Of Stake", "Proof Of Authority", "Proof Of History"] },
  { id: 25, title: "Digital Money And Spending Problem", icon: "fa-money-bill-wave", topics: ["Digital Money And Spending Problem"] },
  { id: 26, title: "Keys, Wallets, And How They Work", icon: "fa-key", topics: ["Keys And Wallets 1", "Keys And Wallets 2"] },
  { id: 27, title: "Smart Contract Development", icon: "fa-code", topics: ["Introduction", "Sejarah Singkat Ethereum", "Apa Itu Ethereum", "Berinteraksi Dengan Ethereum", "MetaMask Setup", "Ethereum Account", "Cara Mendapat Testnet Eth", "Transaksi", "Kenapa Ada Waktu Tunggu Transaksi", "Basic BlockChain", "Block Time", "Smart Contract", "Bahasa Pemogramman Solidity", "Remix Interface", "Contract Pertama Kita", "Struktur Contract", "Deklarasi Function", "Testing And Deploying Contract Di Remix", "Re Deploy Smart Contract", "BTS Smart Contract Deployment", "Menjalankan Function In Depth", "Wei vs Ether", "Gas Dan Transaksi", "Mnemonic Phrases", "Setup Mengeluarkan Smart Contract Dari Remix", "Testing Architecture", "Testing Modules", "Mocha Intro", "Update Compiler Untuk Solidity v0 8 19", "Flow Mocha Test", "Ganache Accounts", "Contract Deployment Dengan WEB3", "Contract Assertion", "Deployment Dengan Infura", "Wallet Provider Setup", "Deploy Ke Georli", "Deployed Contact Remix", "Smart Contract Design", "Solidity Basic Data Types", "Assign Manager Entry Lottery Flow", "Assign Players Testing", "Validasi Dengan Require", "Memilih Pemenang Lotery", "Kirim Hadiah Reset Lottery", "Function Modifers", "Deploying To Sepolia Testnet + Challenge", "Apa Itu ERC 20", "ER20 Smart Contract", "Add Liquidity Pool", "Introduction To Oracles", "The Oracles Problem Types Of Oracle", "Chainlink VRF LINK Faucet", "Chainlink VRF Subscription Method", "Importing Contract", "Hardhat Tutorial Compile, Deploy, Testing", "Jenis Unit Int", "Live: Smart Contract Dev Discussion", "Live: Delegete Call Attact Basic And Github", "Live: Fallback Function In Depth", "Live: Gambaran Storage Slot Solidity", "Assignment 1 Todo List", "Live: Intro To Algorithm And Data Types", "Live: Solidity And Protocol", "Live: Verify Contract With Hard Hat And Thirdweb", "Live: ERC20 Smart Contract Wallet", "Live: Basic Uniswap", "Live: ERC20 Tax Token", "Live: Dispere App Batch Transfer", "Live: Merkle Airdrop"] },
  { id: 28, title: "Blockchain Interoperability", icon: "fa-shuffle", topics: ["Landscape In Blockchain Interoperability", "Blockchain DBMS", "Multi Blockchain Environment", "Blockchain Joint", "Blockchain Extension Sidechain", "Decentralised Exchange", "State Pinning", "Consensus", "Communication And Standardisation", "Bridge", "Bridge In Summary", "Benefits And Drawbacks", "Case Study, Blockchain In SCM Approach", "Multi Blockchain Multi Parties"] },
  { id: 29, title: "Smart Contract Security", icon: "fa-lock", topics: ["Smart Contract Security", "How To Become A Security Auditor Requirements", "How To Become A Security Auditor Experience", "How To Become A Security Auditor Risks", "Smart Contract Security Overview", "What Is Smart Contract Security", "Security Auditing Process", "Tools And Techniques", "Security Challenges 1", "Security Challenges 2"] },
  { id: 30, title: "Crypto Currency Security", icon: "fa-shield", topics: ["Blockchain And Security Overview", "Blockchain System Components", "Blockchain Execution Environment", "Blockchain Is A Warzone", "Instant Or Unsafe Products", "Blockchain Security Issues", "Cryptographic Techniques", "Blockchain Memory Pool Mempool", "Miner Extractable Value MEV", "Finality Issues", "Solidity Issues", "Permanent Contract And Upgradeable Contract", "Decentralized Finance Issues", "User Issues", "Security Best Practices"] },
  { id: 31, title: "Crypto Self Custody", icon: "fa-vault", topics: ["Hot Wallet vs Cold Wallet Doodle", "Setup Ledger Cold Wallet", "Reset Recover Ledger", "Connect Ledger To Ledger Desktop App", "Testnet In Ledger", "Connect Cold Wallet To MetaMask", "Transaksi Dengan Cold Wallet"] },
  { id: 32, title: "Crypto Currency Fundamentals", icon: "fa-bitcoin-sign", topics: ["Apa Itu Uang", "Kriptografi Dan Hash Function", "Byzantine Generals Problem", "The Basic Of Bitcoin And Blockchain", "Mining Concepts", "Crypto Wallets", "How To Earn Bitcoin", "Bitcoin Usage", "Blockchain And Consensus Algorithm", "Blockchain Security", "Problem Pada Blockchain", "Privasi Dan Anonimitas", "Perangkat Anonimitas", "Pemanfaatan Blockchain", "Teknologi Blockchain"] },
  { id: 33, title: "Monero: Anonymity", icon: "fa-eye-slash", topics: ["Norway Crypto Currency Ransom Case 2018", "History Of Monero", "Crypto Currency Privacy Background", "Anonimity Monero As Crypto Currency", "Monero Transaction 1", "Monero Transaction 2", "Known Anonymity Problems", "Monero Ring Attack MRA", "Problems Of Key Reuse"] },
  { id: 34, title: "Ethereum: Programmable Money", icon: "fa-ethereum", topics: ["Introduction To Ethereum", "Ethereum vs Bitcoin", "Ethereum History And Stages", "Ethereum And Blockchain Components","Ethereum Denomination, Wallet, And Networks", "Introduction Ethereum Transaction", "The Structure Of A Transaction", "Transaction Nonce, Gas, And Gas Limit", "The Merge", "Myths About The Merge", "Ethereum Virtual Machine", "Stake ETH Di LIDO", "seETH Dan Withdrawal"] },
  { id: 35, title: "Bitcoin: Transaction In Depth", icon: "fa-arrow-right-arrow-left", topics: ["Bitcoin Transaction In Depth", "Base58Check Encoding", "Bitcoin Scripting", "Pay To Adderss P2A", "Pay To Public Key P2PK", "Hash Locked Transaction HLT", "Sequence Number", "Playing Around With IDE", "QUIZ", "Revisting Bitcoin Transaction", "Raw Transaction", "Creating Bitcoin Script", "Advance Bitcoin Protocol", "Bitcoin Programming With BX", "Key Generation With BX", "Other Important BX Operation"] },
  { id: 36, title: "Crypto Research", icon: "fa-magnifying-glass-chart", topics: ["Introduction To Crypto Research", "Value Proposition And Qualitative Analisys", "Quantitative Analisys", "Token Terminal Tutorial", "Opinion, Strategy, And Follow Up", "Blockchain Economics", "Introduction To Crypto Airdrop", "ZkSync Airdrop Tutorial", "Layer Zero"] },
];

// ===== RENDER MODULES =====
function renderModules(list) {
  const container = document.getElementById('curriculumList');
  if (!container) return;
  container.innerHTML = '';

  if (list.length === 0) {
    document.getElementById('emptyState').removeAttribute('hidden');
    document.getElementById('countNum').textContent = '0';
    return;
  }

  document.getElementById('emptyState').setAttribute('hidden', '');
  document.getElementById('countNum').textContent = list.length;

  list.forEach((mod, idx) => {
    const item = document.createElement('div');
    item.className = 'kurr-item';
    item.setAttribute('role', 'listitem');
    item.setAttribute('data-aos', 'fade-up');
    item.setAttribute('data-aos-delay', Math.min(idx % 6 * 60, 300));

    item.innerHTML = `
      <button class="kurr-header" id="mod-btn-${mod.id}" aria-expanded="false" aria-controls="mod-body-${mod.id}">
        <div class="kurr-header-left">
          <span class="kurr-num">${String(mod.id).padStart(2, '0')}</span>
          <div class="kurr-icon-box" aria-hidden="true"><i class="fa-solid ${mod.icon}"></i></div>
          <div class="kurr-title-wrap">
            <h3 class="kurr-title">${mod.title}</h3>
            <span class="kurr-count">${mod.topics.length} Materi</span>
          </div>
        </div>
        <div class="kurr-chevron" aria-hidden="true"><i class="fa-solid fa-chevron-down"></i></div>
      </button>
      <div class="kurr-body" id="mod-body-${mod.id}" role="region" aria-labelledby="mod-btn-${mod.id}">
        <ul class="kurr-topics" aria-label="Daftar materi modul ${mod.id}">
          ${mod.topics.map((t, i) => `
            <li class="kurr-topic-item">
              <span class="topic-num">${String(i + 1).padStart(2, '0')}</span>
              <span class="topic-text">${t}</span>
            </li>
          `).join('')}
        </ul>
        <div class="kurr-body-footer">
          <a href="index.html#cta" class="btn btn-primary btn-sm-kurr">
            <i class="fa-solid fa-bolt"></i> Dapatkan Akses
          </a>
        </div>
      </div>
    `;

    const btn = item.querySelector('.kurr-header');
    const body = item.querySelector('.kurr-body');

    btn.addEventListener('click', () => {
      const isOpen = btn.getAttribute('aria-expanded') === 'true';
      // Close all others
      document.querySelectorAll('.kurr-header[aria-expanded="true"]').forEach(b => {
        if (b !== btn) {
          b.setAttribute('aria-expanded', 'false');
          b.closest('.kurr-item').classList.remove('open');
        }
      });
      // Toggle current
      btn.setAttribute('aria-expanded', !isOpen);
      item.classList.toggle('open', !isOpen);
      if (!isOpen) {
        setTimeout(() => item.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 200);
      }
    });

    container.appendChild(item);
  });

  // Re-init AOS for dynamically created elements
  if (window.AOS) AOS.refresh();
}

// ===== SEARCH =====
function setupSearch() {
  const input = document.getElementById('searchInput');
  const clearBtn = document.getElementById('clearSearch');
  if (!input) return;

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    if (!q) {
      renderModules(curricula);
      return;
    }
    const filtered = curricula.filter(m =>
      m.title.toLowerCase().includes(q) ||
      m.topics.some(t => t.toLowerCase().includes(q))
    );
    renderModules(filtered);
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      input.value = '';
      renderModules(curricula);
      input.focus();
    });
  }
}

// ===== NAVBAR =====
function setupNavbar() {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navOverlay = document.getElementById('navOverlay');

  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    });
  }

  if (navToggle && navMenu) {
    function openMenu() {
      navToggle.classList.add('active');
      navMenu.classList.add('active');
      navToggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      if (navOverlay) {
        navOverlay.style.display = 'block';
        requestAnimationFrame(() => requestAnimationFrame(() => navOverlay.classList.add('active')));
      }
    }
    function closeMenu() {
      navToggle.classList.remove('active');
      navMenu.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      if (navOverlay) {
        navOverlay.classList.remove('active');
        navOverlay.addEventListener('transitionend', () => { navOverlay.style.display = 'none'; }, { once: true });
      }
    }
    navToggle.addEventListener('click', e => {
      e.stopPropagation();
      navToggle.getAttribute('aria-expanded') === 'true' ? closeMenu() : openMenu();
    });
    document.querySelectorAll('.nav-link, .nav-cta-btn').forEach(l => l.addEventListener('click', closeMenu));
    if (navOverlay) navOverlay.addEventListener('click', closeMenu);
    window.addEventListener('resize', () => { if (window.innerWidth > 992) closeMenu(); });
  }
}

// ===== BACK TO TOP =====
function setupBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    window.scrollY > 500 ? btn.removeAttribute('hidden') : btn.setAttribute('hidden', '');
  });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ===== PARTICLES =====
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  container.innerHTML = '';
  const count = window.innerWidth < 768 ? 30 : 70;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = `${Math.random() * 100}%`;
    p.style.width = p.style.height = `${Math.random() * 3 + 1}px`;
    p.style.animationDuration = `${Math.random() * 8 + 4}s`;
    p.style.animationDelay = `${Math.random() * 5}s`;
    p.style.background = `rgba(96,165,250,${Math.random() * 0.4 + 0.1})`;
    container.appendChild(p);
  }
}

// ===== SMOOTH SCROLL =====
function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const id = this.getAttribute('href');
      if (id === '#' || !id) return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        const offset = target.getBoundingClientRect().top + window.pageYOffset - 70;
        window.scrollTo({ top: offset, behavior: 'smooth' });
      }
    });
  });
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  AOS.init({ duration: 700, once: true, offset: 40, easing: 'ease-out-cubic' });
  renderModules(curricula);
  setupSearch();
  setupNavbar();
  setupBackToTop();
  createParticles();
  setupSmoothScroll();
  window.addEventListener('resize', createParticles);
});
