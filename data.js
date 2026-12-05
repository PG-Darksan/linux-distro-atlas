/* ==========================================================================
   Linuxディストリビューション完全図鑑 (Linux Distro Atlas) — Data Catalog
   2026年最新統計・ベンチマーク・主要30ディストリビューション完全収録
   ========================================================================== */

window.LINUX_ATLAS_DATA = {
  /* ------------------------------------------------------------------------
     01. Linuxディストリビューション構成レイヤー（Anatomy Stack）
     ------------------------------------------------------------------------ */
  anatomyLayers: [
    {
      id: "de",
      idx: "L6",
      name: "デスクトップ環境（DE / WM）",
      tag: "UI & RAMに最大影響",
      title: "画面の見た目と操作性・アイドルRAM消費を決める最上位層",
      desc: "Windows風のタスクバー型（Cinnamon / KDE Plasma）、モダン統合型（GNOME / COSMIC）、超軽量型（Xfce / LXQt）、キーボード特化タイル型（Hyprland / Sway）に分かれます。実は同じディストリでも、DEを選ぶだけでアイドル時メモリ消費が200MB〜1.2GBと5倍以上変わります。",
      examples: ["GNOME 50", "KDE Plasma 6", "Cinnamon", "Xfce", "COSMIC (Rust)", "Hyprland", "LXQt"]
    },
    {
      id: "display",
      idx: "L5",
      name: "ディスプレイサーバー / 音声基盤",
      tag: "Wayland / PipeWire",
      title: "描画・HDR・可変リフレッシュレート・低遅延オーディオを制御",
      desc: "2026年現在、Ubuntu / Fedora / Arch / KDE / GNOME の標準は Wayland + PipeWire へ完全移行しました。古いX11に比べ、セキュリティ隔離・マルチモニタ異倍率スケーリング・HDR・ゲーミングのフレームペーシングが大きく改善しています。",
      examples: ["Wayland", "X.Org (X11)", "PipeWire", "Mesa / Vulkan", "NVIDIA Open Kernel"]
    },
    {
      id: "pkg",
      idx: "L4",
      name: "パッケージ管理 ＆ 配布フォーマット",
      tag: "APT / DNF / pacman / Nix",
      title: "ソフトの入手・更新速度・依存関係の解決方式を規定する中核機能",
      desc: "ディストリビューションの個性が最も強く表れる層です。固定リリースで安定重視の APT/DNF、ローリングで最新を追う pacman、宣言的かつロールバック自在な Nix、そしてディストリ横断で動くコンテナ型アプリ配布（Flatpak / Snap / AppImage）が組み合わさります。",
      examples: ["APT (.deb)", "DNF (.rpm)", "pacman + AUR", "Zypper", "APK", "Nix", "Flatpak", "Snap"]
    },
    {
      id: "init",
      idx: "L3",
      name: "Initシステム ＆ サービス管理",
      tag: "systemd / OpenRC / runit",
      title: "起動プロセス・並列デーモン起動・ログ・タイマーを統括する PID 1",
      desc: "現在の主要ディストリの9割以上が systemd を採用し、起動並列化・cgroups連携・統一コマンド（systemctl / journalctl）を実現しています。一方、Alpine（OpenRC）や Void（runit）は極限の軽量性とUNIX哲学の単純さを重視して非systemdを採用します。",
      examples: ["systemd", "OpenRC", "runit", "SysVinit", "s6"]
    },
    {
      id: "libc",
      idx: "L2",
      name: "C標準ライブラリ ＆ ユーザーランド",
      tag: "glibc vs musl / GNU vs BusyBox",
      title: "あらゆるアプリが呼び出す基礎ライブラリとコンパイラ最適化",
      desc: "通常は GNU C Library (glibc) + GNU Coreutils が使われ、商用ソフトやSteamゲームとの互換性を支えます。Alpine は軽量な musl + BusyBox で5MiB台のコンテナを実現。また CachyOS のように x86-64-v3/v4 命令や LTO で再ビルドすることで同一カーネル上でも数%の性能向上を引き出します。",
      examples: ["glibc", "musl libc", "GNU Coreutils", "BusyBox", "uutils (Rust)", "GCC 15/16 · LLVM"]
    },
    {
      id: "kernel",
      idx: "L1",
      name: "Linuxカーネル ＆ ファイルシステム",
      tag: "Linux 6.12 LTS – 7.3 · ext4 / Btrfs",
      title: "CPUスケジューリング・メモリ管理・ドライバ・I/Oを担う心臓部",
      desc: "すべてのディストリビューションが共有する中核ですが、採用バージョン（長期安定6.12 LTSか最新7.xか）、CPUスケジューラ（標準EEVDFか、低遅延BORE / sched_extか）、既定ファイルシステム（高速なext4/XFSか、スナップショット対応のBtrfsか）の選択が性能と安定性を左右します。",
      examples: ["Linux 7.3 (最新)", "Linux 6.12 LTS", "EEVDF / BORE / sched_ext", "ext4", "Btrfs", "XFS", "ZFS"]
    }
  ],

  /* ------------------------------------------------------------------------
     02. シェア率データセット（2026年 最新マルチ視点）
     ------------------------------------------------------------------------ */
  marketShare: {
    lensCards: [
      {
        category: "Webサーバー（特定可能分）",
        leader: "Ubuntu",
        value: "15.2%",
        note: "W3Techs 2026年12月。全Linuxサイト中（76.6%はコンテナ等でOS非公開）。特定可能分に限ると約66%。"
      },
      {
        category: "Steam Linuxゲーマー",
        leader: "SteamOS Holo",
        value: "22.83%",
        note: "Steam調査 2026年6月。2位CachyOS (14.03%)・3位Arch (8.86%)とArch系上位3種で45.72%。"
      },
      {
        category: "開発者利用（個人・業務）",
        leader: "Ubuntu",
        value: "27.7%",
        note: "Stack Overflow調査。2位WSL (17.1%)、3位Debian (9.8%)。業務比率のみRHELが個人の2倍超。"
      },
      {
        category: "検索・調査注目度",
        leader: "CachyOS",
        value: "3,407 hits/日",
        note: "DistroWatch 2026年6ヶ月平均。公式注記の通り「関心度」であり実稼働シェアとは別指標。"
      }
    ],
    datasets: {
      desktop: {
        title: "デスクトップOS 世界シェア ＆ 全デバイスOS勢力図（2026）",
        source: "出典：StatCounter Global Stats（2026年6月）/ Cloudflare Radar（2026年秋）",
        chartType: "desktop-dual",
        desktopBars: [
          { label: "Windows", value: 56.61, color: "#495668", note: "世界デスクトップ首位" },
          { label: "Unknown / 非識別", value: 21.45, color: "#9ba3ae", note: "プライバシー保護ブラウザ等" },
          { label: "OS X (従来表記)", value: 11.89, color: "#64748b", note: "StatCounter分離集計" },
          { label: "macOS", value: 4.48, color: "#7b8794", note: "OS Xと合算で約16.37%" },
          { label: "Linux（デスクトップ）", value: 4.36, color: "#c55315", highlight: true, note: "Cloudflare人間トラフィック4.45%" },
          { label: "ChromeOS", value: 1.21, color: "#0f7162", note: "Linuxカーネル基盤" }
        ],
        trendPoints: [
          { year: "2021", val: 2.35 },
          { year: "2022", val: 2.76 },
          { year: "2023", val: 3.18 },
          { year: "2024", val: 4.05 },
          { year: "2025", val: 4.42 },
          { year: "2026", val: 4.36 }
        ],
        allPlatformBars: [
          { label: "Android（Linuxカーネル）", value: 36.21, color: "#0f7162", highlight: true },
          { label: "Windows", value: 26.67, color: "#495668" },
          { label: "iOS", value: 16.62, color: "#7b8794" },
          { label: "OS X / macOS", value: 7.71, color: "#8c96a4" },
          { label: "その他・不明", value: 12.79, color: "#b3bac4" }
        ],
        insights: [
          {
            tone: "accent",
            label: "デスクトップの現在地",
            title: "4%台後半が定着、ChromeOS含め実質5.5%超へ",
            body: "2022年の2.76%から4年間でおよそ1.6倍に拡大。Cloudflare Radar（2026年8–10月）でも人間によるデスクトップWebトラフィックの4.45%（自動Botを含めると6.65%）をLinuxが占めています。"
          },
          {
            tone: "teal",
            label: "全デバイス統合で見る真実",
            title: "Linuxカーネルは世界最大のOS基盤（Android 36.21%）",
            body: "スマホ・タブレット・PCを統合した全デバイスOSシェアでは、Linuxカーネル上で動くAndroidが36.21%で圧倒的1位。さらにTOP500スパコンの100%もLinuxです。"
          },
          {
            tone: "warn",
            label: "統計を読む際の注意点",
            title: "StatCounterは「インストール台数」ではなく「Web閲覧比率」",
            body: "ユーザーエージェント文字列の集計であるため、ディストリビューションごとの細分化はされず、プライバシー重視ブラウザ（UA偽装）やオフライン環境は含まれません。"
          }
        ]
      },
      server: {
        title: "Webサーバー OS ＆ Linuxディストリビューション別シェア（2026）",
        source: "出典：W3Techs（2026年7月〜12月クロール）/ CNCF 2025–2026",
        chartType: "server-split",
        overallWeb: [
          { label: "Linux（全体）", value: 64.7, color: "#0f7162", highlight: true },
          { label: "その他 Unix系 / BSD等", value: 27.6, color: "#64748b" },
          { label: "Windows Server", value: 7.7, color: "#9ba3ae" }
        ],
        namedBars: [
          { label: "Ubuntu", value: 15.2, shareOfNamed: 66.4, color: "#c95119", highlight: true },
          { label: "Debian", value: 5.7, shareOfNamed: 24.9, color: "#b62d47" },
          { label: "CentOS（レガシー含む）", value: 1.0, shareOfNamed: 4.4, color: "#1c5ba3" },
          { label: "AlmaLinux", value: 0.3, shareOfNamed: 1.3, color: "#2874c5" },
          { label: "Amazon Linux", value: 0.2, shareOfNamed: 0.9, color: "#9e670a" },
          { label: "Rocky Linux", value: 0.2, shareOfNamed: 0.9, color: "#0e7c86" },
          { label: "Red Hat (RHEL)", value: 0.1, shareOfNamed: 0.4, color: "#9b1c2c" }
        ],
        unidentifiedPct: 76.6,
        insights: [
          {
            tone: "teal",
            label: "なぜ76.6%が「ディストリ不明」なのか？",
            title: "コンテナ・CDN・セキュリティヘッダ非表示の影響",
            body: "W3TechsのLinuxサイトのうち76.6%はディストリ名を特定できません。Docker/Kubernetes（本番クラスタの96%がLinux）やCloudflare等のCDN経由、HTTPヘッダのOS情報隠蔽が標準化したためです。"
          },
          {
            tone: "accent",
            label: "特定可能サーバーの勢力図",
            title: "Debian系（Ubuntu + Debian）が特定可能分の約9割",
            body: "OS判別できる公開Webサーバーに限れば、Ubuntu（15.2%）とDebian（5.1〜6.1%）の2強が圧倒的。一方、RHEL・Rocky・Alma・Amazon Linuxは企業内プライベート基盤やAWS内部での比率が公開Webより遥かに高い点に注意が必要です。"
          },
          {
            tone: "warn",
            label: "CentOS終了後の移行",
            title: "AlmaLinux / Rocky Linux への移行が進行中",
            body: "CentOS Linux 7のEOL後、Webサーバー上のCentOS比率は2025年10月の1.9%から2026年末には0.9%まで半減。後継のRHEL互換クローン（Alma / Rocky）やUbuntu LTSへ着実に移行しています。"
          }
        ]
      },
      steam: {
        title: "ゲーマー別 Linuxディストリビューション シェア（Steam 2026）",
        source: "出典：Valve Steam Hardware & Software Survey（2026年6月内訳 / 2026年11月全体比率4.18%）",
        chartType: "horizontal-bar",
        unit: "%",
        maxVal: 26,
        bars: [
          { label: "SteamOS Holo（Arch系）", value: 22.83, color: "#0e7c86", highlight: true, note: "Steam Deck標準OS" },
          { label: "CachyOS（Arch系）", value: 14.03, color: "#c55315", highlight: true, note: "x86-64-v3/v4最適化で急伸" },
          { label: "Arch Linux", value: 8.86, color: "#15929c", note: "最新カーネル・Mesa" },
          { label: "Linux Mint 22.x", value: 7.90, color: "#457b24", note: "初心者・移行組の定番" },
          { label: "Bazzite（Fedora Atomic系）", value: 7.28, color: "#1c5ba3", note: "イミュータブル・ゲーミングOS" },
          { label: "Freedesktop SDK (Flatpak)", value: 5.36, color: "#64748b", note: "Flatpak版Steam経由" },
          { label: "Ubuntu 24.04 / 26.04 LTS合算", value: 5.30, color: "#c95119", note: "24.04 (2.73%) + 26.04 (2.57%)" },
          { label: "Fedora Linux 44 (KDE等)", value: 2.52, color: "#2d6ec0", note: "DE別に分割集計" },
          { label: "Debian 13 (Trixie)", value: 1.96, color: "#b62d47", note: "安定版ながら最新化" }
        ],
        insights: [
          {
            tone: "accent",
            label: "2026年最大のトレンド",
            title: "Steam全体のLinux比率が5%突破（3月5.33%・11月4.18%）",
            body: "Proton互換層の成熟とSteam Deck普及により、Steam上のLinux比率はmacOS（2.25%）の約2倍に達しました。2026年3月には史上初めて5%の大台を突破しています。"
          },
          {
            tone: "teal",
            label: "Arch系とイミュータブル系の躍進",
            title: "上位3種（SteamOS + CachyOS + Arch）で45.72%を占有",
            body: "最新GPUドライバ（Mesa/Vulkan）と最新カーネルの恩恵が大きいゲーム領域では、サーバーで最強のUbuntu/Debianを抑え、Arch系とイミュータブルなBazziteが主役になっています。"
          }
        ]
      },
      developer: {
        title: "開発者OS・Linuxディストリ別利用率（個人利用 vs 業務利用）",
        source: "出典：Stack Overflow Developer Survey（4.9万〜6.5万人調査・複数回答）",
        chartType: "grouped-bar",
        unit: "%",
        maxVal: 32,
        seriesNames: ["個人利用 (Personal)", "業務利用 (Professional)"],
        seriesColors: ["#0f7162", "#c55315"],
        groups: [
          { label: "Ubuntu", a: 27.7, b: 27.7, note: "個人・業務とも不動の1位" },
          { label: "WSL (Windows内Linux)", a: 17.1, b: 16.8, note: "Windows環境での開発標準" },
          { label: "Debian", a: 9.8, b: 9.1, note: "サーバー・Dockerと親和性高" },
          { label: "その他 Linux系", a: 8.4, b: 8.0, note: "Mint / NixOS / Pop!_OS等" },
          { label: "Arch Linux", a: 8.0, b: 4.3, note: "学習者層では11.6%と高人気" },
          { label: "Fedora", a: 4.8, b: 3.3, note: "最新ツールチェイン重視派" },
          { label: "Red Hat (RHEL)", a: 2.3, b: 4.9, note: "唯一、業務が個人の2倍超" }
        ],
        insights: [
          {
            tone: "teal",
            label: "開発現場のデファクト",
            title: "Ubuntu（27.7%）＋ WSL（17%）がエンジニアの主力",
            body: "クラウド環境・CI/CD（GitHub Actions等）・Dockerベースイメージとの一致度が高いため、開発者の約3割がUbuntuを日常利用。Windows機でもWSL経由でLinuxツールを使う層が17%に達します。"
          },
          {
            tone: "accent",
            label: "個人と業務のギャップ",
            title: "Archは個人（8.0%）、RHELは企業業務（4.9%）で突出",
            body: "最新パッケージとカスタマイズ性を楽しめるArch Linuxは個人・学習者（11.6%）に絶大な人気を誇る一方、長期サポートと認証が求められる本番企業環境ではRHEL系の業務比率が逆転します。"
          }
        ]
      },
      interest: {
        title: "DistroWatch 注目度ランキング（1日あたりページ閲覧数・2026）",
        source: "出典：DistroWatch Page Hit Ranking（2026年・直近6ヶ月平均）",
        chartType: "horizontal-bar",
        unit: " hits/日",
        maxVal: 3700,
        bars: [
          { label: "CachyOS", value: 3407, color: "#c55315", highlight: true, note: "性能チューニングで1位独走" },
          { label: "Linux Mint", value: 2078, color: "#457b24", note: "初心者・Windows移行の王道" },
          { label: "MX Linux", value: 1853, color: "#b62d47", note: "軽量・中量級Debianベース" },
          { label: "Pop!_OS", value: 1356, color: "#0e7c86", note: "Rust製COSMIC DEで再注目" },
          { label: "Debian", value: 1320, color: "#b62d47", note: "13 Trixie公開後も堅調" },
          { label: "Zorin OS", value: 1280, color: "#1c5ba3", note: "洗練UI・Windows互換導線" },
          { label: "Fedora", value: 1181, color: "#2d6ec0", note: "44/45の先端技術採用" },
          { label: "EndeavourOS", value: 1054, color: "#0f7162", note: "導入しやすい純Arch系" },
          { label: "Ubuntu", value: 1013, color: "#c95119", note: "既知ゆえ検索数は控えめ" },
          { label: "Manjaro", value: 980, color: "#2a9d6f", note: "初心者向けArch系老舗" }
        ],
        insights: [
          {
            tone: "warn",
            label: "最重要リテラシー",
            title: "DistroWatch順位 ≠ 実稼働シェア！",
            body: "DistroWatch公式も明記している通り、この数値は「サイト内で各ディストリの解説ページが1日に何回開かれたか」です。定番すぎるUbuntuが9位に沈み、話題の新興OS（CachyOS等）が首位になる「調べたい熱量」の指標です。"
          },
          {
            tone: "teal",
            label: "それでも価値ある先行指標",
            title: "CachyOSの1位はSteamゲーマー2位（14.03%）と連動",
            body: "単なる一時ブームではなく、2026年のCachyOSはDistroWatch 1位とSteamシェア2位の両方で裏付けられており、デスクトップLinuxの勢力図が実際に動いていることを示しています。"
          }
        ]
      }
    }
  },

  /* ------------------------------------------------------------------------
     03. 系統樹（Phylogenetic Lineage Graph）
     ------------------------------------------------------------------------ */
  lineage: {
    families: [
      { id: "all", name: "全系統を表示", color: "#16191d" },
      { id: "debian", name: "Debian / Ubuntu系", color: "#b62d47" },
      { id: "redhat", name: "Red Hat / Fedora系", color: "#1c5ba3" },
      { id: "arch", name: "Arch系", color: "#0e7c86" },
      { id: "suse", name: "SUSE系", color: "#457b24" },
      { id: "indep", name: "独立・軽量・宣言系", color: "#495668" }
    ],
    nodes: [
      // Root Kernel
      { id: "kernel-root", label: "Linux Kernel", year: "1991", family: "all", x: 18, y: 245, w: 132, desc: "Linus Torvaldsが1991年に公開。全ディストリビューションの共通基盤。" },

      // Debian branch
      { id: "debian", distroId: "debian", label: "Debian", year: "1993", family: "debian", x: 196, y: 78, w: 118 },
      { id: "ubuntu", distroId: "ubuntu", label: "Ubuntu", year: "2004", family: "debian", x: 374, y: 34, w: 118 },
      { id: "mx", distroId: "mx-linux", label: "MX Linux", year: "2014", family: "debian", x: 374, y: 84, w: 124 },
      { id: "kali", distroId: "kali", label: "Kali / Tails", year: "2013", family: "debian", x: 374, y: 132, w: 132 },
      { id: "raspi", distroId: "raspberry-pi-os", label: "Raspberry Pi OS", year: "2012", family: "debian", x: 564, y: 120, w: 162 },
      { id: "mint", distroId: "linux-mint", label: "Linux Mint", year: "2006", family: "debian", x: 564, y: 16, w: 134 },
      { id: "pop", distroId: "pop-os", label: "Pop!_OS", year: "2017", family: "debian", x: 564, y: 52, w: 124 },
      { id: "zorin", distroId: "zorin-os", label: "Zorin / elementary", year: "2009", family: "debian", x: 564, y: 86, w: 172 },

      // Red Hat branch
      { id: "redhat-root", label: "Red Hat Linux", year: "1994", family: "redhat", x: 196, y: 205, w: 138, desc: "RPMパッケージ形式を生んだ商業Linuxの先駆者。2003年にFedoraとRHELへ分離。" },
      { id: "fedora", distroId: "fedora", label: "Fedora", year: "2003", family: "redhat", x: 374, y: 184, w: 118 },
      { id: "rhel", distroId: "rhel", label: "RHEL", year: "2000", family: "redhat", x: 374, y: 232, w: 118 },
      { id: "bazzite", distroId: "bazzite", label: "Atomic / Bazzite", year: "2023", family: "redhat", x: 564, y: 170, w: 166 },
      { id: "rocky", distroId: "rocky-linux", label: "Rocky / AlmaLinux", year: "2021", family: "redhat", x: 564, y: 214, w: 174 },
      { id: "amazon", distroId: "amazon-linux", label: "Amazon Linux", year: "2010", family: "redhat", x: 564, y: 252, w: 152 },

      // Arch branch
      { id: "arch", distroId: "arch", label: "Arch Linux", year: "2002", family: "arch", x: 196, y: 318, w: 130 },
      { id: "cachyos", distroId: "cachyos", label: "CachyOS", year: "2021", family: "arch", x: 374, y: 292, w: 124 },
      { id: "steamos", distroId: "steamos", label: "SteamOS 3", year: "2022", family: "arch", x: 374, y: 332, w: 132 },
      { id: "endeavour", distroId: "endeavouros", label: "Endeavour / Manjaro", year: "2011", family: "arch", x: 564, y: 312, w: 184 },

      // SUSE branch
      { id: "suse-root", distroId: "opensuse-tumbleweed", label: "openSUSE Tumbleweed", year: "1994", family: "suse", x: 196, y: 392, w: 198 },
      { id: "leap", distroId: "opensuse-leap", label: "openSUSE Leap / SLES", year: "2015", family: "suse", x: 438, y: 392, w: 202 },

      // Independent branch
      { id: "slackware", distroId: "slackware", label: "Slackware", year: "1993", family: "indep", x: 196, y: 460, w: 124 },
      { id: "gentoo", distroId: "gentoo", label: "Gentoo", year: "2000", family: "indep", x: 338, y: 460, w: 112 },
      { id: "nixos", distroId: "nixos", label: "NixOS", year: "2003", family: "indep", x: 468, y: 460, w: 108 },
      { id: "alpine", distroId: "alpine", label: "Alpine Linux", year: "2005", family: "indep", x: 594, y: 460, w: 136 },
      { id: "void", distroId: "void", label: "Void / Talos", year: "2008", family: "indep", x: 748, y: 460, w: 136 }
    ],
    edges: [
      { from: "kernel-root", to: "debian", family: "debian" },
      { from: "debian", to: "ubuntu", family: "debian" },
      { from: "debian", to: "mx", family: "debian" },
      { from: "debian", to: "kali", family: "debian" },
      { from: "debian", to: "raspi", family: "debian" },
      { from: "ubuntu", to: "mint", family: "debian" },
      { from: "ubuntu", to: "pop", family: "debian" },
      { from: "ubuntu", to: "zorin", family: "debian" },

      { from: "kernel-root", to: "redhat-root", family: "redhat" },
      { from: "redhat-root", to: "fedora", family: "redhat" },
      { from: "redhat-root", to: "rhel", family: "redhat" },
      { from: "fedora", to: "rhel", family: "redhat" },
      { from: "fedora", to: "bazzite", family: "redhat" },
      { from: "rhel", to: "rocky", family: "redhat" },
      { from: "fedora", to: "amazon", family: "redhat" },

      { from: "kernel-root", to: "arch", family: "arch" },
      { from: "arch", to: "cachyos", family: "arch" },
      { from: "arch", to: "steamos", family: "arch" },
      { from: "arch", to: "endeavour", family: "arch" },

      { from: "kernel-root", to: "suse-root", family: "suse" },
      { from: "suse-root", to: "leap", family: "suse" },

      { from: "kernel-root", to: "slackware", family: "indep" },
      { from: "kernel-root", to: "gentoo", family: "indep" },
      { from: "kernel-root", to: "nixos", family: "indep" },
      { from: "kernel-root", to: "alpine", family: "indep" },
      { from: "kernel-root", to: "void", family: "indep" }
    ]
  },

  /* ------------------------------------------------------------------------
     04. 主要30ディストリビューション完全図鑑
     ------------------------------------------------------------------------ */
  distros: [
    {
      id: "ubuntu",
      name: "Ubuntu",
      en: "Canonical / Debian系",
      family: "ubuntu",
      familyLabel: "Ubuntu系",
      categories: ["desktop", "server"],
      releaseModel: "lts",
      releaseLabel: "2年毎LTS (5〜12年保証) / 半年版",
      founded: 2004,
      latestVersion: "26.04 LTS / 26.10",
      de: "GNOME (カスタマイズ版)",
      pkg: "APT (.deb) + Snap",
      init: "systemd",
      libc: "glibc",
      fs: "ext4",
      minRamGb: 4,
      idleRamMb: 1180,
      bootSec: 14.2,
      containerMb: 78,
      computeIndex: 100.8,
      gamingIndex: 97,
      shareNote: "Webサーバー1位 (15.2%) / 開発者1位 (27.7%)",
      scores: { performance: 82, lightness: 58, stability: 92, freshness: 78, ease: 94, share: 100 },
      tagline: "世界最大の利用者と情報量を誇るLinuxの標準基準。デスクトップからクラウド、AI開発基盤まで万能に対応。",
      pros: [
        "日本語情報・Stack Overflow回答・商用ソフト公式対応が圧倒的に豊富",
        "LTSは5年無料（Ubuntu Proで最大12年）の長期セキュリティ保証",
        "クラウド・WSL・GPU（CUDA/ROCm）対応の基準環境として最初に整備される"
      ],
      cons: [
        "Snapパッケージの初回起動遅延や強制適用に好みが分かれる",
        "GNOME標準のアイドルメモリ消費は約1.1〜1.2GBとやや重め"
      ],
      bestFor: "初めてのLinux、AI/機械学習開発、AWS/GCPクラウドサーバー、仕事で確実に動く環境",
      sampleCmd: "sudo apt update && sudo apt install neovim",
      tags: ["標準", "LTS", "AI開発", "クラウド", "初心者"]
    },
    {
      id: "debian",
      name: "Debian",
      en: "The Universal Operating System",
      family: "debian",
      familyLabel: "Debian系",
      categories: ["server", "desktop"],
      releaseModel: "lts",
      releaseLabel: "約2年毎 固定リリース (計5年保証)",
      founded: 1993,
      latestVersion: "Debian 13 (Trixie)",
      de: "選択式 (GNOME / KDE / Xfce等)",
      pkg: "APT (.deb)",
      init: "systemd",
      libc: "glibc",
      fs: "ext4",
      minRamGb: 1,
      idleRamMb: 200,
      bootSec: 9.5,
      containerMb: 74,
      computeIndex: 100.2,
      gamingIndex: 94,
      shareNote: "Webサーバー2位 (5.7%) / 開発者3位 (9.8%)",
      scores: { performance: 80, lightness: 86, stability: 98, freshness: 62, ease: 78, share: 92 },
      tagline: "UbuntuやMintなど無数の派生を生んだ源流。厳格なフリーソフトウェア哲学と岩盤の安定性でサーバー界を支える。",
      pros: [
        "余計な常駐サービスがなく、最小サーバー構成は200MB RAMで稼働",
        "企業依存のないコミュニティ民主運営で方針がブレない",
        "Docker公式イメージやRaspberry Pi等の基盤として圧倒的信頼"
      ],
      cons: [
        "安定性重視のため、リリース後半はパッケージやカーネルが古くなる",
        "最新GPUや最新Wi-FiチップはBackportsカーネル導入が必要な場合あり"
      ],
      bestFor: "長期安定サーバー、自宅ラボ、軽量カスタムデスクトップ、コンテナ基盤",
      sampleCmd: "sudo apt update && sudo apt install curl git",
      tags: ["安定性最強", "源流", "サーバー", "軽量", "コミュニティ"]
    },
    {
      id: "linux-mint",
      name: "Linux Mint",
      en: "Ubuntu / Debianベース",
      family: "ubuntu",
      familyLabel: "Ubuntu系",
      categories: ["desktop"],
      releaseModel: "lts",
      releaseLabel: "Ubuntu LTS準拠 (5年保証)",
      founded: 2006,
      latestVersion: "22.x (Wilma/Xia系)",
      de: "Cinnamon / MATE / Xfce",
      pkg: "APT + Flatpak (Snap無効)",
      init: "systemd",
      libc: "glibc",
      fs: "ext4",
      minRamGb: 2,
      idleRamMb: 680,
      bootSec: 12.4,
      containerMb: null,
      computeIndex: 99.2,
      gamingIndex: 96,
      shareNote: "Steam Linux 4位 (7.90%) / DistroWatch 2位",
      scores: { performance: 78, lightness: 76, stability: 92, freshness: 68, ease: 98, share: 88 },
      tagline: "Windowsからの移行先として世界中で最も愛されるデスクトップOS。直感的なCinnamon UIと丁寧な初期設定が魅力。",
      pros: [
        "タスクバーとスタートメニュー構造がWindowsに近く学習コストが最小",
        "Snapを標準排除しFlatpak統合・Timeshiftバックアップを標準搭載",
        "Ubuntu LTSの豊富なパッケージと互換性を保ちつつ軽快に動作"
      ],
      cons: [
        "Wayland完全対応や最新カーネル導入はFedora/Arch勢より保守的",
        "サーバー用途ではなく純粋なデスクトップ向け設計"
      ],
      bestFor: "Windows 10/11からの乗り換え、Linux入門者、家族用・事務用PC",
      sampleCmd: "sudo apt install gimp && flatpak install flathub org.mozilla.firefox",
      tags: ["初心者最強", "Windows風", "Cinnamon", "安定", "Flatpak"]
    },
    {
      id: "fedora",
      name: "Fedora Workstation",
      en: "Red Hatコミュニティ先端版",
      family: "redhat",
      familyLabel: "Red Hat系",
      categories: ["desktop", "rolling"],
      releaseModel: "lts",
      releaseLabel: "半年毎リリース (約13ヶ月保証)",
      founded: 2003,
      latestVersion: "Fedora 44 / 45",
      de: "GNOME 50 / KDE Plasma 6 (公式昇格)",
      pkg: "DNF5 (.rpm) + Flatpak",
      init: "systemd",
      libc: "glibc",
      fs: "Btrfs (圧縮標準)",
      minRamGb: 4,
      idleRamMb: 1050,
      bootSec: 11.2,
      containerMb: 185,
      computeIndex: 99.6,
      gamingIndex: 99,
      shareNote: "開発者 個人4.8% / DistroWatch 7位",
      scores: { performance: 85, lightness: 64, stability: 86, freshness: 94, ease: 86, share: 82 },
      tagline: "Linus Torvalds自身も愛用する先端Linuxの代表格。最新カーネル・Wayland・PipeWire・GCCを安定品質で最速投入。",
      pros: [
        "最新技術（Linux 7.x / GCC 16 / GNOME 50 / DNF5）をいち早く安定体験",
        "SELinuxが初期有効化され、企業品質のセキュリティとRHEL互換知識が得られる",
        "素のGNOMEとKDE Plasma 6の完成度が極めて高い"
      ],
      cons: [
        "各バージョンのサポート期間は約13ヶ月と短く年1〜2回のアップグレードが必要",
        "標準BtrfsのCoWオーバーヘッドにより一部ディスクI/O計測でext4勢に一歩譲る"
      ],
      bestFor: "ソフトウェア開発者、最新ハードウェア利用者、RHEL系の学習、モダンデスクトップ",
      sampleCmd: "sudo dnf upgrade --refresh && sudo dnf install podman",
      tags: ["開発者定番", "最新技術", "Linus愛用", "SELinux", "Btrfs"]
    },
    {
      id: "cachyos",
      name: "CachyOS",
      en: "性能最適化 Archベース",
      family: "arch",
      familyLabel: "Arch系",
      categories: ["gaming", "rolling", "desktop"],
      releaseModel: "rolling",
      releaseLabel: "ローリングリリース",
      founded: 2021,
      latestVersion: "Rolling (Linux 7.3+)",
      de: "KDE Plasma 6 / GNOME / Hyprland等選択",
      pkg: "pacman + CachyOS最適化Repo + AUR",
      init: "systemd",
      libc: "glibc (x86-64-v3/v4最適化)",
      fs: "Btrfs / ext4 / XFS / ZFS選択",
      minRamGb: 2,
      idleRamMb: 560,
      bootSec: 8.1,
      containerMb: null,
      computeIndex: 104.8,
      gamingIndex: 104,
      shareNote: "Steam Linux 2位 (14.03%) / DistroWatch 1位 (3,407/日)",
      scores: { performance: 99, lightness: 84, stability: 78, freshness: 98, ease: 80, share: 84 },
      tagline: "2026年の性能王者。全パッケージをx86-64-v3/v4＋LTOで再コンパイルし、BOREスケジューラで最高速と滑らかさを両立。",
      pros: [
        "Phoronix 2026の多数のベンチマークで総合幾何平均トップを記録（Ubuntu比+3〜5%）",
        "BORE / sched_extカーネルにより高負荷下でもデスクトップ応答とゲーム1% Low FPSが優秀",
        "GUIインストーラ（Calamares）とゲーム一括導入ツールを備えArchより遥かに導入が簡単"
      ],
      cons: [
        "ローリングリリース特有の定期更新管理と最新変更への追従が必要",
        "Haswell以前（AVX2非対応）の古いCPUではv3/v4最適化リポジトリの恩恵が薄い"
      ],
      bestFor: "最高性能を引き出したいPC、Linuxゲーミング、最新Ryzen/Core Ultra環境",
      sampleCmd: "sudo pacman -Syu && paru -S cachyos-gaming-meta",
      tags: ["最速ベンチ", "ゲーミング", "x86-64-v4", "BORE", "2026急上昇"]
    },
    {
      id: "arch",
      name: "Arch Linux",
      en: "KISS原則・DIYローリング",
      family: "arch",
      familyLabel: "Arch系",
      categories: ["rolling", "desktop"],
      releaseModel: "rolling",
      releaseLabel: "完全ローリングリリース",
      founded: 2002,
      latestVersion: "Rolling (常時最新)",
      de: "なし（自分で選択・構築）",
      pkg: "pacman + AUR",
      init: "systemd",
      libc: "glibc",
      fs: "任意 (ext4 / Btrfs等)",
      minRamGb: 1,
      idleRamMb: 310,
      bootSec: 7.8,
      containerMb: 420,
      computeIndex: 102.1,
      gamingIndex: 101,
      shareNote: "Steam Linux 3位 (8.86%) / 開発者 個人8.0%・学習者11.6%",
      scores: { performance: 94, lightness: 92, stability: 74, freshness: 100, ease: 46, share: 86 },
      tagline: "「シンプル・最新・ユーザー中心」を貫く上級者の聖地。世界最高峰のArch Wikiと巨大コミュニティリポジトリAURを擁する。",
      pros: [
        "不要なソフトを一切含まない最小環境から自分の手で完璧に構築できる",
        "AURによりほぼすべてのオープンソース＆サードパーティ製ソフトが即導入可能",
        "Arch Wikiは全Linuxユーザーにとって最も充実した技術ドキュメント"
      ],
      cons: [
        "初期構築はCUIベース（archinstallで簡易化は可能）で知識が必須",
        "手動介入が必要なアップデート告知を定期確認する運用リテラシーが必要"
      ],
      bestFor: "Linuxの内部構造を深く学びたい人、Hyprland等の独自環境構築、最新ソフト追求派",
      sampleCmd: "sudo pacman -Syu && pacman -Ss ripgrep",
      tags: ["上級者", "AUR", "Arch Wiki", "軽量カスタム", "DIY"]
    },
    {
      id: "steamos",
      name: "SteamOS 3 (Holo)",
      en: "Valve / Archベース イミュータブル",
      family: "arch",
      familyLabel: "Arch系",
      categories: ["gaming", "immutable"],
      releaseModel: "immutable",
      releaseLabel: "イミュータブル・A/B原子更新",
      founded: 2013,
      latestVersion: "SteamOS 3.7+ (Holo)",
      de: "Gamescope (Game Mode) + KDE Plasma",
      pkg: "A/Bイメージ更新 + Flatpak",
      init: "systemd",
      libc: "glibc",
      fs: "Btrfs + ext4",
      minRamGb: 8,
      idleRamMb: 620,
      bootSec: 9.2,
      containerMb: null,
      computeIndex: 101.0,
      gamingIndex: 102,
      shareNote: "Steam Linux 1位 (22.83%) — Linuxゲーミング成長の起爆剤",
      scores: { performance: 92, lightness: 78, stability: 90, freshness: 88, ease: 92, share: 90 },
      tagline: "Steam Deckを動かすValve公式ゲーミングOS。コンソール機並みの手軽さとProton互換層でLinuxゲーム市場を一変させた。",
      pros: [
        "Gamescopeコンポジタによる極低遅延・フレームレート制限・FSR統合",
        "ルートFS読み取り専用（イミュータブル）＋A/Bパーティションで更新破損に強い",
        "デスクトップモードへ切り替えればフル機能のKDE Plasma PCとして使える"
      ],
      cons: [
        "汎用デスクトップPC（特にNVIDIA GPU環境）向けの公式対応範囲は限定的",
        "システム領域への直接pacman導入はOS更新でリセットされるためFlatpak主体"
      ],
      bestFor: "Steam Deckおよび携帯ゲーミングPC、リビング用コンソール風ゲーム専用機",
      sampleCmd: "flatpak install flathub com.heroicgameslauncher.hgl",
      tags: ["Steam Deck", "ゲーミング1位", "Gamescope", "Proton", "イミュータブル"]
    },
    {
      id: "bazzite",
      name: "Bazzite",
      en: "Universal Blue / Fedora Atomic系",
      family: "redhat",
      familyLabel: "Red Hat系",
      categories: ["gaming", "immutable", "desktop"],
      releaseModel: "immutable",
      releaseLabel: "OCIイメージ イミュータブル",
      founded: 2023,
      latestVersion: "Bazzite 44+ (Fedora Atomic基盤)",
      de: "KDE Plasma 6 / GNOME + Gamescope",
      pkg: "rpm-ostree / bootc + Flatpak + Distrobox",
      init: "systemd",
      libc: "glibc",
      fs: "Btrfs",
      minRamGb: 8,
      idleRamMb: 740,
      bootSec: 11.0,
      containerMb: null,
      computeIndex: 99.8,
      gamingIndex: 101,
      shareNote: "Steam Linux 5位 (7.28%) — デスクトップ版SteamOSの筆頭",
      scores: { performance: 90, lightness: 70, stability: 94, freshness: 92, ease: 90, share: 76 },
      tagline: "SteamOS体験をあらゆるデスクトップPC・NVIDIA GPU・携帯PCへ。壊れにくいOCIコンテナ型イミュータブルOS。",
      pros: [
        "NVIDIAドライバ・Steam・Lutris・HDR・コントローラ設定が最初から完結",
        "OSイメージ単位で原子的更新＆ワンクリックで前回バージョンへ巻き戻し可能",
        "Distrobox標準搭載でUbuntu/ArchのCLIツールも安全に併用できる"
      ],
      cons: [
        "従来の「sudo dnf install」感覚とは異なるイミュータブル運用への慣れが必要",
        "初回イメージ取得や更新ダウンロード容量がやや大きい"
      ],
      bestFor: "NVIDIA含むゲーミングデスクトップPC、ROG Ally/Legion Go等の携帯機、壊れない環境",
      sampleCmd: "ujust update && flatpak update",
      tags: ["イミュータブル", "SteamOS互換", "NVIDIA対応", "Fedora Atomic", "ゲーミング"]
    },
    {
      id: "rhel",
      name: "Red Hat Enterprise Linux",
      en: "RHEL — 企業基幹Linuxの絶対標準",
      family: "redhat",
      familyLabel: "Red Hat系",
      categories: ["server"],
      releaseModel: "lts",
      releaseLabel: "10年間エンタープライズ保証",
      founded: 2000,
      latestVersion: "RHEL 9 / RHEL 10",
      de: "GNOME (任意・通常はCLI)",
      pkg: "DNF (.rpm)",
      init: "systemd",
      libc: "glibc",
      fs: "XFS",
      minRamGb: 2,
      idleRamMb: 340,
      bootSec: 10.5,
      containerMb: 25,
      computeIndex: 98.2,
      gamingIndex: 72,
      shareNote: "開発者 業務4.9% (個人2.3%の2倍超) / 金融・官公庁デファクト",
      scores: { performance: 80, lightness: 80, stability: 100, freshness: 55, ease: 76, share: 90 },
      tagline: "金融・通信・官公庁のミッションクリティカル基盤を支える商用エンタープライズLinuxの王者。10年保証と厳格な認証。",
      pros: [
        "最大10年（延長で14年）のABI互換性とセキュリティバックポート保証",
        "24時間商用サポート・FIPS/CCセキュリティ認証・商用DB/ERP公式認定",
        "個人開発者向け「Red Hat Developer Subscription」で16台まで無料利用可能"
      ],
      cons: [
        "本番商用利用には有償サブスクリプション契約が必要",
        "標準リポジトリのパッケージは安定重視で古く、デスクトップ最新用途には不向き"
      ],
      bestFor: "大企業基幹サーバー、金融・医療インフラ、商用サポート必須の本番環境",
      sampleCmd: "sudo dnf install httpd && sudo systemctl enable --now httpd",
      tags: ["エンタープライズ", "10年保証", "商用サポート", "SELinux", "XFS"]
    },
    {
      id: "rocky-linux",
      name: "Rocky Linux",
      en: "RHEL 1:1バイナリ互換コミュニティ版",
      family: "redhat",
      familyLabel: "Red Hat系",
      categories: ["server"],
      releaseModel: "lts",
      releaseLabel: "10年サポート (RHEL準拠)",
      founded: 2021,
      latestVersion: "Rocky Linux 9 / 10",
      de: "CLI標準 (GNOME/KDE選択可)",
      pkg: "DNF (.rpm)",
      init: "systemd",
      libc: "glibc",
      fs: "XFS",
      minRamGb: 2,
      idleRamMb: 310,
      bootSec: 10.2,
      containerMb: 105,
      computeIndex: 97.9,
      gamingIndex: 72,
      shareNote: "W3Techs 0.2%（企業内/VPS基盤で高い存在感）",
      scores: { performance: 79, lightness: 82, stability: 98, freshness: 54, ease: 78, share: 78 },
      tagline: "元CentOS創始者が立ち上げたRHELバグ互換クローン。無料でエンタープライズ級の10年安定運用を実現。",
      pros: [
        "RHELと完全互換のバイナリ・ツールチェイン・SELinuxポリシーを無料で利用可能",
        "非営利団体RESFによる中立運営で将来的な方針転換リスクを低減",
        "HPC（スパコン）・VFX制作現場・国内VPSの定番移行先"
      ],
      cons: [
        "デスクトップ向けアプリや最新言語ランタイムはEPEL追加やコンテナ併用が前提",
        "RHELのソース公開方針変更以降、追従ビルド体制の維持が課題意識として残る"
      ],
      bestFor: "CentOSからの移行サーバー、VPS、HPCクラスタ、RHEL検証・学習環境",
      sampleCmd: "sudo dnf install epel-release && sudo dnf install nginx",
      tags: ["CentOS後継", "RHEL互換", "10年保証", "サーバー", "無料"]
    },
    {
      id: "almalinux",
      name: "AlmaLinux",
      en: "ABI互換エンタープライズLinux",
      family: "redhat",
      familyLabel: "Red Hat系",
      categories: ["server"],
      releaseModel: "lts",
      releaseLabel: "10年サポート (ABI互換)",
      founded: 2021,
      latestVersion: "AlmaLinux 9 / 10",
      de: "CLI標準",
      pkg: "DNF (.rpm)",
      init: "systemd",
      libc: "glibc",
      fs: "XFS",
      minRamGb: 2,
      idleRamMb: 310,
      bootSec: 10.1,
      containerMb: 102,
      computeIndex: 98.0,
      gamingIndex: 72,
      shareNote: "W3Techs 0.3%（公開WebではRockyを上回るシェア）",
      scores: { performance: 80, lightness: 82, stability: 98, freshness: 56, ease: 79, share: 80 },
      tagline: "CloudLinux発・非営利財団運営のRHEL ABI互換OS。迅速なセキュリティ修正と独自ハードウェア対応の柔軟さが強み。",
      pros: [
        "RHELのABI互換を維持しつつ、古いハードウェア用ドライバの再有効化など独自改善も実施",
        "セキュリティパッチ公開が非常に速く、ホスティング事業者での採用実績が豊富",
        "ELevateツールにより旧CentOS等からのインプレース移行が充実"
      ],
      cons: [
        "Rocky Linuxと立ち位置が非常に近く、組織内の選定基準を明確にする必要あり",
        "最新デスクトップ用途には向かないサーバー特化設計"
      ],
      bestFor: "レンタルサーバー・Webホスティング、企業業務サーバー、CentOS移行",
      sampleCmd: "sudo dnf update -y && sudo dnf install fail2ban",
      tags: ["CentOS後継", "ABI互換", "高速パッチ", "ホスティング", "サーバー"]
    },
    {
      id: "opensuse-tumbleweed",
      name: "openSUSE Tumbleweed",
      en: "自動テスト済みローリングリリース",
      family: "suse",
      familyLabel: "SUSE系",
      categories: ["rolling", "desktop"],
      releaseModel: "rolling",
      releaseLabel: "自動QA検証済みローリング",
      founded: 1994,
      latestVersion: "Rolling (openQA検証)",
      de: "KDE Plasma 6 / GNOME / Xfce選択",
      pkg: "Zypper (.rpm) + Flatpak",
      init: "systemd",
      libc: "glibc",
      fs: "Btrfs + Snapper自動ロールバック",
      minRamGb: 2,
      idleRamMb: 580,
      bootSec: 10.4,
      containerMb: 112,
      computeIndex: 101.6,
      gamingIndex: 99,
      shareNote: "欧州エンジニア層・KDE愛好家に根強い支持",
      scores: { performance: 91, lightness: 76, stability: 90, freshness: 97, ease: 80, share: 68 },
      tagline: "「ローリングなのに壊れにくい」を実現した名作。openQA自動テストとBtrfs+Snapperによる起動時ロールバックが最強の保険。",
      pros: [
        "全更新がopenQA自動テストを通過してからスナップショット単位で配信される",
        "万が一アップデートで不具合が出てもGRUB起動画面から数秒で更新前へ巻き戻せる",
        "PhoronixベンチでもArchに迫る高水準の最新性能を発揮"
      ],
      cons: [
        "大規模リビルド時は数GBの更新が頻繁に降ってくる",
        "日本語の解説記事数がUbuntu/Archに比べると少なめ"
      ],
      bestFor: "最新パッケージと高い安全性を両立したい開発者、KDE Plasmaを極めたい人",
      sampleCmd: "sudo zypper dup && sudo snapper list",
      tags: ["安定ローリング", "Snapper", "openQA", "Btrfs", "KDE優秀"]
    },
    {
      id: "opensuse-leap",
      name: "openSUSE Leap",
      en: "SLES共有エンタープライズ基盤",
      family: "suse",
      familyLabel: "SUSE系",
      categories: ["server", "desktop"],
      releaseModel: "lts",
      releaseLabel: "定期固定リリース (SLES共有)",
      founded: 2015,
      latestVersion: "Leap 15.6 / 16系",
      de: "KDE Plasma / GNOME / CLI",
      pkg: "Zypper (.rpm)",
      init: "systemd",
      libc: "glibc",
      fs: "Btrfs / XFS",
      minRamGb: 2,
      idleRamMb: 460,
      bootSec: 11.5,
      containerMb: 110,
      computeIndex: 98.4,
      gamingIndex: 86,
      shareNote: "SAP/欧州エンタープライズSLESと高い親和性",
      scores: { performance: 80, lightness: 78, stability: 96, freshness: 62, ease: 81, share: 62 },
      tagline: "商用SUSE Linux Enterprise (SLES) とバイナリ基盤を共有する堅牢ディストリ。Btrfsスナップショットを安定版でも標準活用。",
      pros: [
        "エンタープライズ商用版SLESと同一コアのため極めて高い信頼性",
        "Snapperによるシステムスナップショットと柔軟なシステム管理ツール群",
        "サーバーにも堅実な業務用デスクトップにも使えるバランスの良さ"
      ],
      cons: [
        "最新アプリはFlatpakやコンテナで補う必要がある",
        "RHEL互換系・Ubuntu勢に比べ国内案件での指定例は限定的"
      ],
      bestFor: "SLES互換サーバー、安定重視のKDEデスクトップ、Btrfs運用を学びたい管理者",
      sampleCmd: "sudo zypper refresh && sudo zypper up",
      tags: ["SLES基盤", "堅牢", "Snapper", "エンタープライズ"]
    },
    {
      id: "pop-os",
      name: "Pop!_OS",
      en: "System76 / Rust製 COSMIC DE",
      family: "ubuntu",
      familyLabel: "Ubuntu系",
      categories: ["desktop", "gaming"],
      releaseModel: "lts",
      releaseLabel: "Ubuntu LTS基盤 + COSMIC独立更新",
      founded: 2017,
      latestVersion: "Pop!_OS 24.04 / COSMIC",
      de: "COSMIC (Rust製独自Wayland DE)",
      pkg: "APT + Flatpak",
      init: "systemd",
      libc: "glibc",
      fs: "ext4 (リカバリ領域標準)",
      minRamGb: 4,
      idleRamMb: 720,
      bootSec: 11.4,
      containerMb: null,
      computeIndex: 100.4,
      gamingIndex: 98,
      shareNote: "DistroWatch 4位 (1,356 hits/日) — COSMIC刷新で再注目",
      scores: { performance: 86, lightness: 74, stability: 86, freshness: 84, ease: 90, share: 74 },
      tagline: "Linux PCメーカーSystem76が開発。Rustでゼロから書き直した高速タイル対応デスクトップ「COSMIC」とNVIDIA標準対応が武器。",
      pros: [
        "NVIDIAドライバ同梱ISOを提供し、GPU/AI/ゲーム環境がインストール直後から動作",
        "新Rust製COSMICデスクトップは軽量・高応答かつ自動ウィンドウタイリング標準搭載",
        "フルディスク暗号化とリカバリパーティションが標準で組み込まれる"
      ],
      cons: [
        "新COSMIC DEは急速進化中のため一部サードパーティ拡張の成熟度は途上",
        "Ubuntu本体に比べ日本語固有のトラブル事例記事はやや少ない"
      ],
      bestFor: "NVIDIA GPU搭載ノート・デスクトップ、クリエイター、タイリング好きな開発者",
      sampleCmd: "sudo apt update && sudo apt install system76-power",
      tags: ["COSMIC", "Rust製DE", "NVIDIA最適化", "自動タイリング", "開発者"]
    },
    {
      id: "zorin-os",
      name: "Zorin OS",
      en: "Windows / macOS切替UI・初心者特化",
      family: "ubuntu",
      familyLabel: "Ubuntu系",
      categories: ["desktop"],
      releaseModel: "lts",
      releaseLabel: "Ubuntu LTS準拠",
      founded: 2009,
      latestVersion: "Zorin OS 17 / 18",
      de: "Zorin Desktop (GNOME/Xfce最適化)",
      pkg: "APT + Flatpak + Snap",
      init: "systemd",
      libc: "glibc",
      fs: "ext4",
      minRamGb: 2,
      idleRamMb: 790,
      bootSec: 12.8,
      containerMb: null,
      computeIndex: 99.0,
      gamingIndex: 94,
      shareNote: "DistroWatch 6位 (1,280 hits/日) — Windows 10終了組の受け皿",
      scores: { performance: 77, lightness: 72, stability: 90, freshness: 66, ease: 97, share: 74 },
      tagline: "洗練されたデザインとWindows/macOS風レイアウト切替機能を備え、非エンジニアでも違和感なく使える美しい移行OS。",
      pros: [
        "UIの美しさと統一感が商用OS並みで、Windowsアプリ導入ガイド（Wine/Bottles）も親切",
        "古いPC向けの超軽量「Lite版」も用意され幅広いハードで動作",
        "Ubuntu LTS基盤のため安定性とソフト互換性が高い"
      ],
      cons: [
        "macOS風など一部レイアウトや追加ソフトは有料のPro版に限定",
        "ベースとなるUbuntu LTSの切替タイミングが本家より数ヶ月遅れる"
      ],
      bestFor: "デザイン重視のWindows/Mac移行ユーザー、PC初心者、学校・オフィス端末",
      sampleCmd: "sudo apt install flatpak && flatpak update",
      tags: ["美しいUI", "Windows移行", "初心者", "Lite版あり"]
    },
    {
      id: "endeavouros",
      name: "EndeavourOS",
      en: "ターミナル志向の純Arch系ディストリ",
      family: "arch",
      familyLabel: "Arch系",
      categories: ["rolling", "desktop"],
      releaseModel: "rolling",
      releaseLabel: "ローリングリリース",
      founded: 2019,
      latestVersion: "Rolling (Arch直結)",
      de: "KDE / GNOME / Xfce / i3 / Sway等選択",
      pkg: "pacman + yay (AUR標準)",
      init: "systemd",
      libc: "glibc",
      fs: "ext4 / Btrfs",
      minRamGb: 2,
      idleRamMb: 520,
      bootSec: 8.4,
      containerMb: null,
      computeIndex: 102.0,
      gamingIndex: 100,
      shareNote: "DistroWatch 8位 (1,054 hits/日)",
      scores: { performance: 93, lightness: 86, stability: 78, freshness: 99, ease: 74, share: 70 },
      tagline: "素のArch Linuxに最も近い体験をGUIインストーラで5分導入。親切なコミュニティと最小限の独自ツールが好評。",
      pros: [
        "Arch公式リポジトリをそのまま使うため遅延や独自パッチ起因の破損が少ない",
        "AURヘルパー yay やドライバ設定が初期導入済みですぐ使える",
        "フォーラムの雰囲気が極めて友好的で初心者Arch入門に最適"
      ],
      cons: [
        "GUIソフトストアを標準搭載せず、基本操作はターミナル前提",
        "ローリング更新のメンテナンス責任は本家Archと同等"
      ],
      bestFor: "Arch Linuxを手早く始めたい人、純粋なパッケージ構成を好む開発者",
      sampleCmd: "yay -Syu && eos-rankmirrors",
      tags: ["純Arch系", "AUR標準", "コミュニティ良好", "高速"]
    },
    {
      id: "manjaro",
      name: "Manjaro",
      en: "検証遅延つきArch系デスクトップ",
      family: "arch",
      familyLabel: "Arch系",
      categories: ["desktop", "rolling"],
      releaseModel: "rolling",
      releaseLabel: "キュレーション・ローリング (約2週間遅延)",
      founded: 2011,
      latestVersion: "Rolling (Stableブランチ)",
      de: "KDE Plasma / Xfce / GNOME",
      pkg: "pacman + Pamac GUI + AUR/Flatpak",
      init: "systemd",
      libc: "glibc",
      fs: "ext4 / Btrfs",
      minRamGb: 2,
      idleRamMb: 610,
      bootSec: 10.0,
      containerMb: null,
      computeIndex: 100.8,
      gamingIndex: 98,
      shareNote: "DistroWatch 10位 (980 hits/日)",
      scores: { performance: 88, lightness: 78, stability: 76, freshness: 90, ease: 85, share: 72 },
      tagline: "Archの更新を独自テストで数週間寝かせてから配信する親しみやすいArch系老舗。GUI管理ツールPamacとカーネル切替が便利。",
      pros: [
        "GUIから複数バージョンのLinuxカーネルやGPUドライバを簡単に切り替え可能",
        "Pamacアプリストアでpacman・AUR・Flatpakを視覚的に一括管理できる",
        "Xfce/KDEの独自テーマが洗練されており初期状態の完成度が高い"
      ],
      cons: [
        "本家Archよりパッケージが数週間遅れるため、AURビルド時に依存関係ずれが起きることがある",
        "近年はCachyOSやEndeavourOSへ流れるユーザーも増加"
      ],
      bestFor: "GUI中心でArch系・最新カーネルを試したい中級者",
      sampleCmd: "pamac upgrade -a",
      tags: ["Arch系老舗", "GUIカーネル切替", "Pamac"]
    },
    {
      id: "mx-linux",
      name: "MX Linux",
      en: "Debian Stable × antiX 軽量実用OS",
      family: "debian",
      familyLabel: "Debian系",
      categories: ["desktop", "lightweight"],
      releaseModel: "lts",
      releaseLabel: "Debian Stable準拠 (AHS版あり)",
      founded: 2014,
      latestVersion: "MX-23 / MX-25系",
      de: "Xfce (主軸) / KDE / Fluxbox",
      pkg: "APT + Flatpak",
      init: "SysVinit (systemd選択可)",
      libc: "glibc",
      fs: "ext4",
      minRamGb: 1,
      idleRamMb: 360,
      bootSec: 9.0,
      containerMb: null,
      computeIndex: 99.4,
      gamingIndex: 91,
      shareNote: "DistroWatch 3位 (1,853 hits/日) — 長年の高人気",
      scores: { performance: 83, lightness: 92, stability: 95, freshness: 66, ease: 88, share: 76 },
      tagline: "Debianの安定性と驚異的な軽快さを兼ね備えた実力派。USBライブ起動永続化や「MXツール」群が圧倒的に実用的。",
      pros: [
        "標準でSysVinit＋Xfceを採用し、起動も動作も非常に軽く古いPCが蘇る",
        "現在の環境をそのままISO化して別PCへ複製できるMX Snapshotが唯一無二",
        "最新ハード向け「AHS (Advanced Hardware Support)」版も公式提供"
      ],
      cons: [
        "標準パネル配置（左縦バー）や見た目はクラシカルで好みにより調整が必要",
        "systemd前提の一部アプリを使う際は起動メニューでsystemd切替が必要"
      ],
      bestFor: "旧型ノートPCの再生、USBブート携帯OS、軽快かつ堅実な普段使い",
      sampleCmd: "sudo apt update && sudo apt upgrade",
      tags: ["軽量実用", "Debian基盤", "SysVinit", "MXツール", "旧PC再生"]
    },
    {
      id: "elementary-os",
      name: "elementary OS",
      en: "macOS美学 × 独自Pantheon DE",
      family: "ubuntu",
      familyLabel: "Ubuntu系",
      categories: ["desktop"],
      releaseModel: "lts",
      releaseLabel: "Ubuntu LTS準拠",
      founded: 2011,
      latestVersion: "elementary OS 8 (Circe)",
      de: "Pantheon (Wayland対応)",
      pkg: "AppCenter (Flatpak中心) + APT",
      init: "systemd",
      libc: "glibc",
      fs: "ext4",
      minRamGb: 4,
      idleRamMb: 860,
      bootSec: 12.6,
      containerMb: null,
      computeIndex: 98.5,
      gamingIndex: 89,
      shareNote: "デザイン重視クリエイター層に根強いファン",
      scores: { performance: 76, lightness: 70, stability: 88, freshness: 68, ease: 92, share: 56 },
      tagline: "一貫したデザインガイドラインに基づき細部まで磨き上げられた、macOSライクな美学を持つデスクトップLinux。",
      pros: [
        "独自Pantheonデスクトップとネイティブアプリ群の視覚的統一感が圧倒的",
        "プライバシー重視の権限管理（Secure Session / Wayland）を強化",
        "不要なプリインストールが少なくミニマルで集中しやすい作業環境"
      ],
      cons: [
        "デザインの統一性を守るため、カスタマイズ自由度はKDE等に比べ意図的に控えめ",
        "新バージョンのリリース間隔がやや長め"
      ],
      bestFor: "macOSからの移行者、美しいミニマルUIを求める執筆・デザイン作業",
      sampleCmd: "flatpak update",
      tags: ["macOS風", "Pantheon", "ミニマル", "デザイン重視"]
    },
    {
      id: "nixos",
      name: "NixOS",
      en: "純粋関数型・宣言的再現OS",
      family: "indep",
      familyLabel: "独立系",
      categories: ["immutable", "server", "rolling"],
      releaseModel: "immutable",
      releaseLabel: "半年安定版 / Unstableローリング選択",
      founded: 2003,
      latestVersion: "NixOS 26.05 / 26.11",
      de: "任意（設定ファイル1行で切替）",
      pkg: "Nix (10万超パッケージ・最大規模)",
      init: "systemd",
      libc: "glibc",
      fs: "ext4 / Btrfs / ZFS",
      minRamGb: 2,
      idleRamMb: 420,
      bootSec: 12.0,
      containerMb: 38,
      computeIndex: 100.5,
      gamingIndex: 95,
      shareNote: "Nixpkgsは世界最大のパッケージ数（10万超）・DevOps層で急拡大",
      scores: { performance: 87, lightness: 82, stability: 96, freshness: 96, ease: 38, share: 72 },
      tagline: "OS全体の設定・パッケージ・サービスをすべてコード（configuration.nix / Flakes）で宣言。100%再現可能で絶対に壊れない革命的OS。",
      pros: [
        "設定ファイル1つをGit管理すれば、どのPC/サーバーにも寸分違わず同一環境を再現",
        "全更新が原子的（Atomic）かつ世代管理され、起動メニューから瞬時に過去世代へ戻せる",
        "パッケージリポジトリNixpkgsは世界最大級（10万以上）で新旧バージョン共存も可能"
      ],
      cons: [
        "独自のNix言語とFHS非準拠ディレクトリ構造の学習曲線が非常に急峻",
        "一般的なLinux向けバイナリをそのまま実行するにはnix-ld等の対応が必要"
      ],
      bestFor: "インフラをコード管理したいSRE/開発者、複数PCの完全同期、再現性重視の研究",
      sampleCmd: "sudo nixos-rebuild switch --flake .#host",
      tags: ["宣言型OS", "完全再現", "ロールバック", "Flakes", "上級者"]
    },
    {
      id: "alpine",
      name: "Alpine Linux",
      en: "musl + BusyBox 超軽量セキュリティOS",
      family: "indep",
      familyLabel: "独立系",
      categories: ["immutable", "server", "lightweight"],
      releaseModel: "lts",
      releaseLabel: "半年毎リリース (2年サポート)",
      founded: 2005,
      latestVersion: "Alpine 3.22 / 3.23",
      de: "CLI主軸（軽量WM導入可）",
      pkg: "APK (超高速)",
      init: "OpenRC",
      libc: "musl libc",
      fs: "ext4 / RAM実行対応",
      minRamGb: 0.25,
      idleRamMb: 45,
      bootSec: 4.5,
      containerMb: 5.5,
      computeIndex: 99.0,
      gamingIndex: 40,
      shareNote: "Dockerコンテナ界の絶対的定番（ベースイメージわずか約5.5 MiB）",
      scores: { performance: 88, lightness: 100, stability: 95, freshness: 82, ease: 64, share: 92 },
      tagline: "コンテナイメージ約5.5MiB、アイドルRAM約45MB。musl libcとBusyBoxで極限の小ささ・起動速度・最小攻撃面を実現。",
      pros: [
        "ベースイメージがUbuntuの約1/14（5.5MiB）でCI/CDビルドとデプロイが爆速",
        "PIE/スタック保護などセキュリティ強化が標準で、脆弱性（CVE）検出数が極めて少ない",
        "APKパッケージマネージャは数ミリ秒〜数秒で依存解決・導入が完了する"
      ],
      cons: [
        "glibcではなくmusl libc採用のため、Pythonのmanylinuxホイールや商用バイナリで非互換が出る場合がある",
        "一般デスクトップやSteamゲーミング用途には不向き"
      ],
      bestFor: "Docker / Kubernetesコンテナ基盤、ルーター・エッジ機器、超低スペックVM",
      sampleCmd: "apk add --no-cache curl jq",
      tags: ["Docker定番", "5.5MiB", "musl", "OpenRC", "超軽量"]
    },
    {
      id: "void",
      name: "Void Linux",
      en: "独立系・runit採用・超軽快ローリング",
      family: "indep",
      familyLabel: "独立系",
      categories: ["rolling", "lightweight"],
      releaseModel: "rolling",
      releaseLabel: "安定志向ローリングリリース",
      founded: 2008,
      latestVersion: "Rolling",
      de: "Xfce / CLI最小構成",
      pkg: "XBPS (爆速)",
      init: "runit",
      libc: "glibc / musl 選択可能",
      fs: "ext4 / Btrfs",
      minRamGb: 0.5,
      idleRamMb: 260,
      bootSec: 6.2,
      containerMb: 34,
      computeIndex: 101.2,
      gamingIndex: 93,
      shareNote: "非systemd派・UNIXミニマリストから熱狂的支持",
      scores: { performance: 91, lightness: 96, stability: 90, freshness: 90, ease: 54, share: 54 },
      tagline: "どの系統にも属さない完全独立系。systemdを使わず超高速なrunitとXBPSを採用し、驚くほど静かで速いローリング環境を提供。",
      pros: [
        "runitによる起動速度と低メモリ消費（Xfce構成でも約260MB）が圧巻",
        "パッケージマネージャXBPSが高速で、Archより保守的な検証により安定性も高い",
        "glibc版とmusl版の両方から選べる柔軟なアーキテクチャ"
      ],
      cons: [
        "systemd前提のソフトや最新商用ツールの一部で手動設定が必要",
        "パッケージ総数はArch（AUR含む）やDebianより少なめ"
      ],
      bestFor: "非systemd環境を求める上級者、超高速起動ノートPC、ミニマリスト",
      sampleCmd: "sudo xbps-install -Su && sudo xbps-install neovim",
      tags: ["非systemd", "runit", "XBPS", "独立系", "超軽量"]
    },
    {
      id: "gentoo",
      name: "Gentoo Linux",
      en: "ソースコンパイル型・究極カスタマイズ",
      family: "indep",
      familyLabel: "独立系",
      categories: ["rolling"],
      releaseModel: "rolling",
      releaseLabel: "ローリング（ソース＋バイナリ併用可）",
      founded: 2000,
      latestVersion: "Rolling (binhost対応強化)",
      de: "完全自由選択",
      pkg: "Portage (emerge / USEフラグ)",
      init: "OpenRC / systemd 選択可",
      libc: "glibc / musl 選択可",
      fs: "任意",
      minRamGb: 2,
      idleRamMb: 240,
      bootSec: 7.5,
      containerMb: 120,
      computeIndex: 104.2,
      gamingIndex: 96,
      shareNote: "ChromeOSの技術基盤（Portage採用）としても有名",
      scores: { performance: 97, lightness: 94, stability: 84, freshness: 95, ease: 28, share: 52 },
      tagline: "自分のCPU専用フラグ（-march=native）とUSEフラグで全ソフトを最適化ビルドする究極のメタディストリビューション。",
      pros: [
        "不要な機能（Bluetoothや特定GUI等）をコンパイル段階で削ぎ落とし最小・最速化",
        "近年は公式バイナリホスト（binpkg）も充実し、巨大パッケージのビルド待ちを大幅短縮",
        "ChromeOSの開発基盤として採用された堅実なビルドシステムPortage"
      ],
      cons: [
        "導入・運用・コンパイルに多大な時間と深いLinux知識が必要",
        "日常用途での費用対効果はCachyOS等の事前最適化バイナリ勢と要比較"
      ],
      bestFor: "CPU最適化を極めたい上級者、組み込み/カスタムOS開発、システム学習の極致",
      sampleCmd: "sudo emerge --sync && sudo emerge -avuDN @world",
      tags: ["ソースビルド", "USEフラグ", "究極カスタム", "ChromeOS源流"]
    },
    {
      id: "slackware",
      name: "Slackware",
      en: "現存最古（1993年〜）のUNIX純血派",
      family: "indep",
      familyLabel: "独立系",
      categories: ["server", "desktop"],
      releaseModel: "lts",
      releaseLabel: "超長期サイクル 固定リリース",
      founded: 1993,
      latestVersion: "Slackware 15.0 / -current",
      de: "KDE Plasma / Xfce",
      pkg: "pkgtools / slackpkg (依存自動解決なし)",
      init: "BSD風 SysVinit",
      libc: "glibc",
      fs: "ext4",
      minRamGb: 1,
      idleRamMb: 330,
      bootSec: 9.8,
      containerMb: null,
      computeIndex: 98.8,
      gamingIndex: 82,
      shareNote: "1993年創設・歴史的価値と不動のUNIX設計",
      scores: { performance: 82, lightness: 86, stability: 96, freshness: 52, ease: 35, share: 42 },
      tagline: "1993年から続く現役最古のLinux。上流ソフトに手を加えず、シェルスクリプトで全て見通せる純粋なUNIX体験を守る。",
      pros: [
        "BSDスタイルの起動スクリプトは人間が読んで完全に理解できるシンプルさ",
        "システム構成が極めて安定しており、長年仕様が変わらない安心感",
        "Slackwareを知ればLinux全体がわかると評される高い教育的価値"
      ],
      cons: [
        "標準パッケージ管理に依存関係の自動解決がなく、追加ソフト管理は手間がかかる",
        "安定版リリースの間隔が数年単位と非常に長い"
      ],
      bestFor: "古典UNIX哲学の愛好家、OSの仕組みを透明に把握したいベテラン",
      sampleCmd: "slackpkg update && slackpkg upgrade-all",
      tags: ["最古のLinux", "UNIX哲学", "非systemd", "シンプル"]
    },
    {
      id: "kali",
      name: "Kali Linux",
      en: "ペネトレーションテスト＆セキュリティ監査特化",
      family: "debian",
      familyLabel: "Debian系",
      categories: ["security", "rolling"],
      releaseModel: "rolling",
      releaseLabel: "四半期スナップショット＋ローリング",
      founded: 2013,
      latestVersion: "Kali 2026.x",
      de: "Xfce (主軸) / KDE / GNOME",
      pkg: "APT (.deb)",
      init: "systemd",
      libc: "glibc",
      fs: "ext4",
      minRamGb: 2,
      idleRamMb: 540,
      bootSec: 10.6,
      containerMb: 135,
      computeIndex: 99.0,
      gamingIndex: 75,
      shareNote: "セキュリティ診断・CTF・ホワイトハッカーの国際標準",
      scores: { performance: 81, lightness: 80, stability: 80, freshness: 90, ease: 70, share: 82 },
      tagline: "600以上のペネトレーションテスト・フォレンジック・脆弱性診断ツールを標準収録したサイバーセキュリティ専門ディストリ。",
      pros: [
        "Nmap / Wireshark / Metasploit / Burp Suite等をインストール直後から即実行可能",
        "Wi-Fiパケットインジェクション対応パッチ済みカーネルやARM/WSL2/VM公式イメージ完備",
        "Windows風偽装モード（Undercover Mode）やライブUSB運用機能が充実"
      ],
      cons: [
        "日常のデスクトップや本番サーバー用途として設計されていない（VM/ライブ起動推奨）",
        "許可のない他者システムへの診断ツール実行は法令違反となるため倫理・権限管理が必須"
      ],
      bestFor: "情報セキュリティ技術者、ペネトレーションテスト、CTF競技、防御検証ラボ",
      sampleCmd: "sudo apt update && sudo apt install kali-tools-top10",
      tags: ["セキュリティ", "ペネトレ", "CTF", "600+ツール", "Debian Testing"]
    },
    {
      id: "tails",
      name: "Tails",
      en: "Tor経由・痕跡ゼロ（Amnesic）匿名OS",
      family: "debian",
      familyLabel: "Debian系",
      categories: ["security", "immutable"],
      releaseModel: "immutable",
      releaseLabel: "USBライブ起動・記憶消去型",
      founded: 2009,
      latestVersion: "Tails 6.x / 7.x",
      de: "GNOME (強化カスタム)",
      pkg: "ライブイメージ更新 (APT永続領域任意)",
      init: "systemd",
      libc: "glibc",
      fs: "RAMメモリ実行 + LUKS暗号化永続領域",
      minRamGb: 2,
      idleRamMb: 780,
      bootSec: 18.0,
      containerMb: null,
      computeIndex: 92.0,
      gamingIndex: 30,
      shareNote: "世界中のジャーナリスト・人権擁護・プライバシー保護の標準ツール",
      scores: { performance: 64, lightness: 72, stability: 92, freshness: 78, ease: 80, share: 62 },
      tagline: "USBメモリから起動し、全通信をTorネットワークへ強制経路化。シャットダウン時にRAM上の全作業痕跡を消去する匿名特化OS。",
      pros: [
        "PC内蔵ストレージに一切書き込まず、電源断でメモリ上のデータを完全消去",
        "Tor Browser・KeePassXC・OnionShare・メタデータ除去ツールを標準搭載",
        "MACアドレス偽装や非Tor通信ブロックにより高度なプライバシー保護を実現"
      ],
      cons: [
        "Tor経由の通信遅延と毎回初期化される特性上、通常の日常作業や開発には不向き",
        "USB起動前提のため起動時間はやや長め"
      ],
      bestFor: "高度な匿名通信が必要な取材・調査、公共PCでの安全な一時利用",
      sampleCmd: "# USBライブ起動が前提（全通信を自動的にTorへルーティング）",
      tags: ["匿名性", "Tor標準", "痕跡ゼロ", "USBライブ", "プライバシー"]
    },
    {
      id: "puppy",
      name: "Puppy Linux",
      en: "RAM全展開・極限の超軽量デスクトップ",
      family: "debian",
      familyLabel: "Debian系",
      categories: ["lightweight", "desktop"],
      releaseModel: "lts",
      releaseLabel: "Ubuntu / Debian / Slackware互換派生",
      founded: 2003,
      latestVersion: "BookwormPup / Vanilla Dpup",
      de: "JWM / ROX-Filer",
      pkg: "APT / PPM (PETパッケージ)",
      init: "BusyBox init",
      libc: "glibc",
      fs: "SquashFS (RAM丸ごと展開)",
      minRamGb: 0.5,
      idleRamMb: 210,
      bootSec: 7.2,
      containerMb: null,
      computeIndex: 95.0,
      gamingIndex: 55,
      shareNote: "メモリ512MB〜1GBの骨董品PCを動かす定番レスキューOS",
      scores: { performance: 78, lightness: 99, stability: 86, freshness: 62, ease: 76, share: 58 },
      tagline: "OS全体を数百MBのRAM上に丸ごと読み込んで爆速動作。15年以上前の旧型PCやデータ救出用USBで真価を発揮する。",
      pros: [
        "OS全体がRAM上で動作するためHDD搭載の古いPCでもクリック応答が極めて高速",
        "ISO容量が400〜600MB程度と極小で、USB起動後にUSBを抜いても動き続ける",
        "メモリ1GB〜2GBクラスのレガシーハードウェアを実用レベルで再利用可能"
      ],
      cons: [
        "既定がroot運用設計のため、現代的なマルチユーザー環境やセキュリティ重視用途とは方針が異なる",
        "最新ブラウザのWebサイト表示自体はWeb側のメモリ消費がボトルネックになる"
      ],
      bestFor: "10〜15年前の古いPC再生、故障PCからのデータ救出用ライブUSB",
      sampleCmd: "apt update && apt install htop",
      tags: ["超軽量", "RAM全展開", "旧PC救済", "レスキューUSB"]
    },
    {
      id: "raspberry-pi-os",
      name: "Raspberry Pi OS",
      en: "ARM / シングルボードPC公式標準",
      family: "debian",
      familyLabel: "Debian系",
      categories: ["lightweight", "desktop", "server"],
      releaseModel: "lts",
      releaseLabel: "Debian Stable準拠 (ARM64最適化)",
      founded: 2012,
      latestVersion: "Debian 13 (Trixie) ベース",
      de: "PIXEL / labwc (Wayland軽量合成)",
      pkg: "APT (.deb)",
      init: "systemd",
      libc: "glibc",
      fs: "ext4",
      minRamGb: 0.5,
      idleRamMb: 280,
      bootSec: 9.8,
      containerMb: null,
      computeIndex: 94.0,
      gamingIndex: 62,
      shareNote: "累計6,000万台超のRaspberry Piの公式標準OS",
      scores: { performance: 80, lightness: 94, stability: 96, freshness: 70, ease: 94, share: 88 },
      tagline: "Raspberry Piのハードウェア性能を100%引き出すDebianベース公式OS。軽量WaylandコンポジタlabwcとGPIO連携が秀逸。",
      pros: [
        "VideoCore GPU・カメラ・GPIO・PCIe NVMeなどPi固有ハードが完全動作",
        "公式ImagerツールでWi-Fi・SSH設定済みのmicroSDを数分で作成可能",
        "Wayland（labwc）移行によりPi 4/5での描画軽快さと省メモリを両立"
      ],
      cons: [
        "基本的にRaspberry Pi (ARM) 専用であり、通常PC向けのx86版は補助的位置づけ",
        "SDカード運用時は書き込み寿命対策（ログ抑制やSSD起動）が推奨される"
      ],
      bestFor: "IoT工作、省電力自宅サーバー（Home Assistant / Pi-hole）、プログラミング教育",
      sampleCmd: "sudo apt update && sudo apt full-upgrade && sudo raspi-config",
      tags: ["Raspberry Pi", "ARM64", "IoT", "省電力サーバー", "教育"]
    },
    {
      id: "amazon-linux",
      name: "Amazon Linux 2023",
      en: "AWS公式最適化クラウドOS",
      family: "redhat",
      familyLabel: "Red Hat系",
      categories: ["server"],
      releaseModel: "lts",
      releaseLabel: "2年毎メジャー / 5年サポート",
      founded: 2010,
      latestVersion: "Amazon Linux 2023 (AL2023)",
      de: "CLI専用（クラウドヘッドレス）",
      pkg: "DNF (決定論的バージョンロック対応)",
      init: "systemd",
      libc: "glibc",
      fs: "XFS",
      minRamGb: 0.5,
      idleRamMb: 190,
      bootSec: 5.8,
      containerMb: 54,
      computeIndex: 100.4,
      gamingIndex: 30,
      shareNote: "AWS EC2/ECS/Lambdaの裏側を支える主力（公開Web統計に出にくい）",
      scores: { performance: 89, lightness: 92, stability: 96, freshness: 78, ease: 82, share: 84 },
      tagline: "AWS EC2・Graviton（ARM64）向けに徹底最適化されたFedora/RHEL系クラウドOS。起動速度とセキュリティ既定値が抜群。",
      pros: [
        "AWS Nitro / Graviton CPUに最適化されEC2起動・ネットワーク性能が非常に高い",
        "リポジトリバージョンを固定できる決定論的アップデートにより本番構成ズレを防止",
        "SELinux初期有効・5年長期サポート・AWS公式サポート統合が追加料金なし"
      ],
      cons: [
        "AWS外のオンプレミスやデスクトップ用途には不向き（EPEL非公式）",
        "RHEL完全クローンではなくFedora由来の独自パッケージ構成"
      ],
      bestFor: "AWS EC2 / ECS / EKSワーカーノード、Graviton ARM64クラウド本番環境",
      sampleCmd: "sudo dnf update --releasever=latest && sudo dnf install nginx",
      tags: ["AWS公式", "クラウド特化", "Graviton最適化", "高速起動"]
    },
    {
      id: "fedora-silverblue",
      name: "Fedora Silverblue / Atomic",
      en: "次世代イミュータブル・デスクトップ",
      family: "redhat",
      familyLabel: "Red Hat系",
      categories: ["immutable", "desktop"],
      releaseModel: "immutable",
      releaseLabel: "半年毎・OSTree原子的イメージ更新",
      founded: 2018,
      latestVersion: "Fedora Atomic 44 / 45",
      de: "GNOME (Silverblue) / KDE (Kinoite)",
      pkg: "rpm-ostree + Flatpak + Toolbx",
      init: "systemd",
      libc: "glibc",
      fs: "Btrfs",
      minRamGb: 4,
      idleRamMb: 1020,
      bootSec: 11.4,
      containerMb: null,
      computeIndex: 99.4,
      gamingIndex: 97,
      shareNote: "Bazzite等の派生を生んだイミュータブルLinuxの設計標準",
      scores: { performance: 84, lightness: 66, stability: 97, freshness: 93, ease: 78, share: 64 },
      tagline: "OS本体を読み取り専用イメージとして保護し、アプリはFlatpak、開発環境はToolbxコンテナへ完全分離する未来型デスクトップ。",
      pros: [
        "OS本体が書き換わらないため、設定崩れや更新途中の電源断でも絶対に壊れない",
        "異常時は再起動して旧イメージを選ぶだけで1秒ロールバック完了",
        "プロジェクトごとに異なる開発環境をコンテナ隔離する現代ワークフローと相性抜群"
      ],
      cons: [
        "システム層へドライバやVPN等をレイヤー追加すると再起動が必要になる",
        "従来のLinuxパッケージ管理に慣れた人ほど最初は概念の切り替えが必要"
      ],
      bestFor: "絶対に壊したくない業務用ワークステーション、コンテナ中心の開発者",
      sampleCmd: "rpm-ostree upgrade && toolbox enter",
      tags: ["イミュータブル", "OSTree", "Toolbx", "ロールバック", "次世代"]
    },
    {
      id: "talos",
      name: "Talos Linux",
      en: "SSHなし・API駆動 Kubernetes専用OS",
      family: "indep",
      familyLabel: "独立系",
      categories: ["immutable", "server"],
      releaseModel: "immutable",
      releaseLabel: "イミュータブル・イメージ配信",
      founded: 2019,
      latestVersion: "Talos v1.9 / v1.10+",
      de: "なし（シェルもSSHも存在しない）",
      pkg: "なし（イメージ全体更新）",
      init: "独自 Go製 machined (PID 1)",
      libc: "静的リンクバイナリ群",
      fs: "SquashFS (読み取り専用) + XFS/EPHEMERAL",
      minRamGb: 1,
      idleRamMb: 120,
      bootSec: 5.2,
      containerMb: 80,
      computeIndex: 101.5,
      gamingIndex: 0,
      shareNote: "クラウドネイティブ・ベアメタルKubernetes基盤で急速普及",
      scores: { performance: 93, lightness: 98, stability: 98, freshness: 92, ease: 58, share: 60 },
      tagline: "SSHもシェルもパッケージ管理も全て削除し、mTLS保護されたgRPC APIだけで管理するKubernetes専用の極限イミュータブルOS。",
      pros: [
        "シェル・SSHが存在しないため、侵入後の横展開や設定ドリフトが構造的に不可能",
        "約12の静的バイナリと最新Linuxカーネルだけで構成され起動・リソース効率が圧巻",
        "全ノード構成を宣言的YAML＋API（talosctl）で自動構築・無停止アップグレード"
      ],
      cons: [
        "Kubernetesクラスタ以外の汎用サーバーやデスクトップには一切使えない",
        "障害調査もSSHログインではなくtalosctl API経由で行う専用運用が必要"
      ],
      bestFor: "本番Kubernetesクラスタ（ベアメタル/エッジ/マルチクラウド）、ゼロトラスト基盤",
      sampleCmd: "talosctl apply-config --nodes 10.0.0.10 --file controlplane.yaml",
      tags: ["Kubernetes専用", "SSH廃止", "API駆動", "ゼロトラスト", "超軽量"]
    }
  ],

  /* ------------------------------------------------------------------------
     05. 性能ベンチマーク比較データ（Phoronix 2026 & 実測プロファイル）
     ------------------------------------------------------------------------ */
  benchmarks: {
    suites: {
      compute: {
        title: "総合計算性能（Phoronix 2026 マルチディストリ幾何平均指数）",
        unit: " pts",
        direction: "higher",
        directionLabel: "数値が高いほど高速（基準: 100）",
        source: "参考：Phoronix 2026年各種ベンチマーク（Ryzen 9 / Core Ultra環境・幾何平均傾向を正規化）",
        maxVal: 108,
        bars: [
          { label: "CachyOS (x86-64-v4 + LTO + BORE)", value: 104.8, color: "#c55315", highlight: true, note: "コンパイラ最適化＋最新カーネルで総合首位" },
          { label: "Gentoo (-march=native最適化)", value: 104.2, color: "#495668", note: "ハード専用ビルドで肉薄" },
          { label: "Arch Linux (Linux 7.3 / GCC 16)", value: 102.1, color: "#0e7c86", note: "素の最新ツールチェインが強み" },
          { label: "openSUSE Tumbleweed", value: 101.6, color: "#457b24", note: "最新カーネル＆コンパイラ" },
          { label: "Ubuntu 26.04 / 26.10", value: 100.8, color: "#c95119", note: "ext4＋Python/コンパイル性能が堅実" },
          { label: "Debian 13 (Trixie)", value: 100.2, color: "#b62d47", note: "軽量構成で意外な健闘" },
          { label: "Fedora 44 / 45 (標準Btrfs)", value: 99.6, color: "#1c5ba3", note: "CPU優秀だがBtrfs I/O負荷が若干影響" },
          { label: "Linux Mint 22.x", value: 99.2, color: "#528c32", note: "Ubuntu LTS同等" },
          { label: "Rocky / AlmaLinux (LTS系)", value: 97.9, color: "#2874c5", note: "安定版カーネル・旧GCCのため微減" },
          { label: "Windows 11 Pro（比較参考）", value: 94.5, color: "#8c96a4", note: "同一ハードでのCPU/コンパイル系参考値" }
        ],
        commentary: "CachyOSはx86-64-v3/v4命令セット再ビルドとLTO最適化により、Ubuntu/Fedora比で平均3〜5%リードします。ただし同じLinuxカーネル上で動くため、標準的なWeb閲覧やオフィス作業では人間の体感差は小さく、差が顕著になるのはコードコンパイル・動画エンコード・大量圧縮・ゲームフレーム安定性です。"
      },
      ram: {
        title: "起動直後のアイドル時メモリ消費量（MB / 低いほど省メモリ）",
        unit: " MB",
        direction: "lower",
        directionLabel: "数値が低いほど軽量・旧PC向き",
        source: "標準インストール・起動直後（アプリ未起動・64bit環境）の代表実測レンジ",
        maxVal: 1300,
        bars: [
          { label: "Alpine Linux (CLI / OpenRC)", value: 45, color: "#0f7162", highlight: true, note: "musl + BusyBoxの極限軽量" },
          { label: "Talos Linux (K8sノード)", value: 120, color: "#495668", note: "シェルなし専用基盤" },
          { label: "Debian 13 (最小サーバーCLI)", value: 200, color: "#b62d47", note: "サーバー最軽量の王道" },
          { label: "Puppy Linux (RAM常駐GUI)", value: 210, color: "#528c32", note: "GUI込みで驚異的省メモリ" },
          { label: "Void Linux (Xfce / runit)", value: 260, color: "#495668", note: "非systemd軽量デスクトップ" },
          { label: "Arch Linux (Hyprland / Sway)", value: 310, color: "#0e7c86", note: "タイル型WM最小構成" },
          { label: "MX Linux (Xfce / SysVinit)", value: 360, color: "#b62d47", note: "実用GUIで極めて軽い" },
          { label: "CachyOS / openSUSE (KDE Plasma 6)", value: 560, color: "#c55315", note: "高機能DEながら省メモリ化" },
          { label: "Linux Mint (Cinnamon)", value: 680, color: "#457b24", note: "2〜4GB機でも実用" },
          { label: "Pop!_OS (Rust製 COSMIC)", value: 720, color: "#0e7c86", note: "GNOMEより約35%軽量" },
          { label: "Fedora Workstation (GNOME 50)", value: 1050, color: "#1c5ba3", note: "推奨8GB RAM" },
          { label: "Ubuntu Desktop (GNOME)", value: 1180, color: "#c95119", note: "常駐機能・Snapデーモン込み" }
        ],
        commentary: "メモリ消費を決める最大の要因は「ディストリ名」よりも「デスクトップ環境（DE）とInitシステム」です。たとえば同じUbuntuでもGNOME（約1.2GB）からLubuntuのLXQt（約250MB）やXubuntuのXfce（約320MB）へ変えるだけで、消費RAMは1/4まで下がります。"
      },
      boot: {
        title: "コールド起動時間（電源ON〜ログイン画面・NVMe SSD目安）",
        unit: " 秒",
        direction: "lower",
        directionLabel: "数値が短いほど高速起動",
        source: "標準構成・UEFI/NVMe SSD環境（systemd-analyze / 実測傾向値）",
        maxVal: 16,
        bars: [
          { label: "Alpine Linux (OpenRC / CLI)", value: 4.5, color: "#0f7162", highlight: true, note: "最小サービスで一瞬" },
          { label: "Talos Linux (machined)", value: 5.2, color: "#495668", note: "専用Initで高速起動" },
          { label: "Amazon Linux 2023 (EC2)", value: 5.8, color: "#9e670a", note: "オートスケール向け最適化" },
          { label: "Void Linux (runit)", value: 6.2, color: "#495668", note: "runit並列起動が爆速" },
          { label: "Arch Linux (最小GUI)", value: 7.8, color: "#0e7c86", note: "不要デーモンゼロ" },
          { label: "CachyOS (KDE Plasma 6)", value: 8.1, color: "#c55315", note: "最適化カーネルで快調" },
          { label: "MX Linux (Xfce)", value: 9.0, color: "#b62d47", note: "軽量GUI＋SysVinit" },
          { label: "Debian 13", value: 9.5, color: "#b62d47", note: "素直で速い標準構成" },
          { label: "Fedora Workstation 44", value: 11.2, color: "#1c5ba3", note: "SELinux・Btrfsマウント込み" },
          { label: "Linux Mint 22", value: 12.4, color: "#457b24", note: "安定した標準起動" },
          { label: "Ubuntu Desktop 26.04", value: 14.2, color: "#c95119", note: "Snapマウント処理がやや影響" }
        ],
        commentary: "起動速度は常駐サービス数、initramfs圧縮方式（zstd vs gzip）、Snapループバックマウントの有無で決まります。Ubuntuの起動がやや長めになりやすい主因は多数のSnapパッケージマウントとネットワーク待機サービスです。"
      },
      gaming: {
        title: "ゲーミング性能 ＆ フレーム安定性指数（Proton / Vulkan / 1% Low）",
        unit: " pts",
        direction: "higher",
        directionLabel: "数値が高いほどFPS・滑らかさ優秀",
        source: "最新Mesa/Vulkan/カーネルスケジューラ/Gamescope対応に基づく総合指数",
        maxVal: 108,
        bars: [
          { label: "CachyOS (BORE / sched_ext)", value: 104, color: "#c55315", highlight: true, note: "1% Low FPSと入力遅延で最優秀" },
          { label: "SteamOS 3 (Holo)", value: 102, color: "#0e7c86", highlight: true, note: "Gamescope＋シェーダー事前キャッシュ" },
          { label: "Bazzite (Fedora Atomic)", value: 101, color: "#1c5ba3", note: "SteamOS体験＋最新Mesa/NVIDIA" },
          { label: "Arch Linux", value: 101, color: "#15929c", note: "最新カーネル＆ドライバ即反映" },
          { label: "openSUSE Tumbleweed", value: 99, color: "#457b24", note: "最新グラフィックスタック" },
          { label: "Fedora Workstation 44/45", value: 99, color: "#2d6ec0", note: "Wayland HDR対応が最速" },
          { label: "Pop!_OS (NVIDIA標準)", value: 98, color: "#0f7162", note: "NVIDIA環境の手軽さが優秀" },
          { label: "Ubuntu 26.04 LTS", value: 97, color: "#c95119", note: "安定だがドライバ更新は緩やか" },
          { label: "Linux Mint 22.x", value: 96, color: "#528c32", note: "旧カーネル時は最新GPUで不利" },
          { label: "Debian 13 (Trixie)", value: 94, color: "#b62d47", note: "Mesa更新ペースが緩やか" }
        ],
        commentary: "Linuxゲームの快適さは平均FPS以上に「1% Low（カクつきにくさ）」と「最新Mesa/Vulkanドライバ」で決まります。最新GPU（RX 9000 / RTX 50系など）では、カーネルとMesaが即座に更新されるCachyOS・Arch・Bazzite・Fedoraが安定LTS系に対して明確な優位を持ちます。"
      },
      container: {
        title: "コンテナベースイメージ容量比較（MiB / 小さいほど高速・安全）",
        unit: " MiB",
        direction: "lower",
        directionLabel: "数値が小さいほどPull高速・CVE削減",
        source: "Docker Hub / GCR / Red Hat公式イメージ容量（2026年標準タグ・非圧縮目安）",
        maxVal: 200,
        bars: [
          { label: "Google Distroless Static (Debian 13基盤)", value: 2.2, color: "#0f7162", highlight: true, note: "シェルなし・Go/Rust静的バイナリ最強" },
          { label: "Alpine Linux (musl + BusyBox)", value: 5.5, color: "#15929c", highlight: true, note: "シェル付き最小・デファクト標準" },
          { label: "Wolfi / Chainguard Base", value: 12.0, color: "#c55315", note: "glibc互換＋ゼロCVE設計" },
          { label: "Red Hat UBI Micro", value: 25.0, color: "#1c5ba3", note: "エンタープライズ最小基盤" },
          { label: "Ubuntu Chiseled (最小スライス)", value: 28.0, color: "#c95119", note: "不要ファイル削除済みUbuntu" },
          { label: "Amazon Linux 2023 Minimal", value: 54.0, color: "#9e670a", note: "AWS向け軽量イメージ" },
          { label: "Debian 13 Slim", value: 74.0, color: "#b62d47", note: "glibc互換と軽量さの黄金比" },
          { label: "Ubuntu 26.04 Base", value: 78.0, color: "#d96b27", note: "開発互換性最優先" },
          { label: "Rocky / AlmaLinux Minimal", value: 105.0, color: "#2874c5", note: "RHEL互換コンテナ" },
          { label: "Debian 13 Full", value: 124.0, color: "#8f2438", note: "フルツール群同梱" },
          { label: "Fedora Base", value: 185.0, color: "#3d7bd1", note: "DNFフル機能同梱" }
        ],
        commentary: "クラウドネイティブ本番環境では、シェルすら持たないDistroless（2.2MiB）やAlpine（5.5MiB）が攻撃面を極小化します。Python/Node/C++などglibc依存バイナリを安全に動かしたい場合は「Debian Slim（74MiB）」または「Wolfi / Ubuntu Chiseled」が2026年の王道選択です。"
      },
      de: {
        title: "デスクトップ環境（DE）別 アイドルRAM消費量 比較",
        unit: " MB",
        direction: "lower",
        directionLabel: "数値が低いほど軽量（体感速度に直結）",
        source: "2026年主要8デスクトップ環境ベースライン比較（アプリ未起動時）",
        maxVal: 1300,
        bars: [
          { label: "LXQt（Lubuntu等）", value: 200, color: "#0f7162", highlight: true, note: "1GB RAM機でも実用動作" },
          { label: "Xfce（Xubuntu / MX / Void）", value: 250, color: "#15929c", highlight: true, note: "軽さと実用性の名作" },
          { label: "Hyprland / Sway（タイル型WM）", value: 280, color: "#0e7c86", note: "Wayland超高速キーボード操作" },
          { label: "MATE（Ubuntu MATE / Mint）", value: 340, color: "#457b24", note: "伝統的GNOME 2系UI" },
          { label: "KDE Plasma 6（Fedora / CachyOS等）", value: 480, color: "#1c5ba3", note: "500超の設定項目・Arch/Fedoraでも軽量" },
          { label: "COSMIC（Pop!_OS・Rust製）", value: 580, color: "#c55315", note: "次世代高速タイル対応" },
          { label: "Cinnamon（Linux Mint標準）", value: 650, color: "#528c32", note: "最もWindowsに近い操作感" },
          { label: "GNOME 50（Ubuntu / Fedora標準）", value: 1120, color: "#c95119", note: "洗練ワークフロー・推奨8GB" }
        ],
        commentary: "「どのLinuxが一番速いか？」を考える際、実はディストリ選び以上に効くのがデスクトップ環境（DE）の選択です。現代のKDE Plasma 6は高機能ながら約480MBと驚くほど省メモリに進化しており、旧型PCならXfce/LXQt（200〜250MB）を選べば劇的に軽快になります。"
      }
    },
    factors: [
      {
        num: "01",
        title: "CPU命令最適化（x86-64-v3 / v4・LTO）",
        desc: "汎用ディストリは20年前のCPUでも動くx86-64-v1でコンパイルされます。CachyOS等はAVX2対応のv3/v4命令とリンク時最適化（LTO）を使うことで、暗号化・圧縮・動画処理で3〜10%の純粋な速度差を生みます。"
      },
      {
        num: "02",
        title: "CPUスケジューラ（EEVDF / BORE / scx）",
        desc: "標準カーネルのEEVDFはスループット重視で優秀ですが、CachyOS等が採用するBOREやBPFベースのsched_ext（scx_lavd等）はバースト処理を優先し、バックグラウンド負荷下でのUI応答やゲーム1% Low FPSを改善します。"
      },
      {
        num: "03",
        title: "ファイルシステム（ext4 vs Btrfs vs XFS）",
        desc: "Fedora/openSUSE標準のBtrfsはスナップショットや透過圧縮が強力ですが、Copy-on-Write処理によりDB書き込みや一部ベンチでext4/XFSよりオーバーヘッドが出ます。I/O重視サーバーはXFS/ext4が鉄板です。"
      },
      {
        num: "04",
        title: "Cライブラリ ＆ Init（glibc / musl）",
        desc: "Alpineのmusl libcとOpenRCは起動・メモリ・イメージ容量で圧倒的ですが、動的メモリ確保の多いマルチスレッドアプリではglibcの方が高スループットになるケースもあり、用途別の見極めが重要です。"
      },
      {
        num: "05",
        title: "カーネル ＆ Mesa/Vulkan鮮度",
        desc: "AMD/Intel GPU性能や最新Ryzen/Core Ultraの電力制御・NPU対応はLinuxカーネルとMesaのバージョンに直結します。最新PCほど固定LTSよりローリング系・Fedora系が性能を発揮しやすくなります。"
      }
    ]
  },

  /* ------------------------------------------------------------------------
     06. パッケージマネージャー横断コマンド変換マトリクス
     ------------------------------------------------------------------------ */
  packageCommands: {
    tasks: [
      { id: "update", label: "システム全体を更新" },
      { id: "install", label: "パッケージ導入 (例: git)" },
      { id: "search", label: "パッケージ検索 (例: neovim)" },
      { id: "remove", label: "削除 ＆ 不要依存を掃除" },
      { id: "info", label: "パッケージ詳細を表示" },
      { id: "owner", label: "ファイルの所属パッケージ調査" }
    ],
    managers: [
      {
        name: "APT",
        distros: "Ubuntu / Debian / Mint / Pop!_OS / Kali",
        cmds: {
          update: "sudo apt update && sudo apt upgrade",
          install: "sudo apt install git",
          search: "apt search neovim",
          remove: "sudo apt remove git && sudo apt autoremove",
          info: "apt show neovim",
          owner: "dpkg -S /usr/bin/ls"
        }
      },
      {
        name: "DNF (DNF5)",
        distros: "Fedora / RHEL / Rocky / Alma / Amazon Linux",
        cmds: {
          update: "sudo dnf upgrade --refresh",
          install: "sudo dnf install git",
          search: "dnf search neovim",
          remove: "sudo dnf remove git && sudo dnf autoremove",
          info: "dnf info neovim",
          owner: "dnf provides /usr/bin/ls"
        }
      },
      {
        name: "pacman",
        distros: "Arch Linux / CachyOS / EndeavourOS / Manjaro",
        cmds: {
          update: "sudo pacman -Syu",
          install: "sudo pacman -S git",
          search: "pacman -Ss neovim",
          remove: "sudo pacman -Rns git",
          info: "pacman -Si neovim",
          owner: "pacman -Qo /usr/bin/ls"
        }
      },
      {
        name: "Zypper",
        distros: "openSUSE Tumbleweed / Leap / SLES",
        cmds: {
          update: "sudo zypper dup   # Leapは zypper up",
          install: "sudo zypper install git",
          search: "zypper search neovim",
          remove: "sudo zypper remove -u git",
          info: "zypper info neovim",
          owner: "rpm -qf /usr/bin/ls"
        }
      },
      {
        name: "APK",
        distros: "Alpine Linux（Docker軽量コンテナ定番）",
        cmds: {
          update: "apk update && apk upgrade",
          install: "apk add --no-cache git",
          search: "apk search neovim",
          remove: "apk del git",
          info: "apk info -a neovim",
          owner: "apk info --who-owns /bin/busybox"
        }
      },
      {
        name: "XBPS",
        distros: "Void Linux",
        cmds: {
          update: "sudo xbps-install -Su",
          install: "sudo xbps-install git",
          search: "xbps-query -Rs neovim",
          remove: "sudo xbps-remove -R git",
          info: "xbps-query -R neovim",
          owner: "xbps-query -o /usr/bin/ls"
        }
      },
      {
        name: "Nix",
        distros: "NixOS / Nixパッケージマネージャ",
        cmds: {
          update: "nix flake update && sudo nixos-rebuild switch",
          install: "nix profile install nixpkgs#git",
          search: "nix search nixpkgs neovim",
          remove: "nix profile remove git && nix-collect-garbage -d",
          info: "nix eval nixpkgs#neovim.meta.description",
          owner: "readlink -f $(which ls)"
        }
      },
      {
        name: "Flatpak",
        distros: "SteamOS / Bazzite / Silverblue / 全主要ディストリ共通",
        cmds: {
          update: "flatpak update",
          install: "flatpak install flathub org.mozilla.firefox",
          search: "flatpak search neovim",
          remove: "flatpak uninstall --unused",
          info: "flatpak info org.mozilla.firefox",
          owner: "flatpak list --app"
        }
      }
    ]
  },

  /* ------------------------------------------------------------------------
     07. マスタークイズ（15問）
     ------------------------------------------------------------------------ */
  quiz: [
    {
      cat: "share",
      q: "2026年のW3Techs統計で、Webサーバーとして動くLinuxのうち、特定可能なディストリビューション第1位はどれ？",
      options: ["Red Hat Enterprise Linux", "Ubuntu", "Arch Linux", "Alpine Linux"],
      ans: 1,
      explain: "特定可能なLinux WebサーバーではUbuntuが約15.2%で首位、2位がDebian（約5〜6%）です。なお76.6%はコンテナやヘッダ非表示によりディストリ不明と集計されます。"
    },
    {
      cat: "share",
      q: "2026年のSteamハードウェア調査（Linuxユーザー内）で、シェア上位3位（合計約45.7%）を占める系統は？",
      options: ["Debian / Ubuntu系", "Red Hat / Fedora系", "Arch系（SteamOS / CachyOS / Arch）", "SUSE系"],
      ans: 2,
      explain: "1位SteamOS Holo (22.83%)、2位CachyOS (14.03%)、3位Arch Linux (8.86%)と、上位3つがすべてArch系です。最新GPUドライバ・カーネルの強みがゲーマーに刺さっています。"
    },
    {
      cat: "share",
      q: "DistroWatchのページヒットランキングについて、公式も注意喚起している正しい解釈は？",
      options: [
        "世界のPCインストール台数を正確に測っている",
        "企業サーバーの導入契約数を集計している",
        "サイト上で各ディストリの解説ページが閲覧された回数（関心度）に過ぎない",
        "Linuxカーネル開発者による品質採点スコアである"
      ],
      ans: 2,
      explain: "DistroWatch順位は『調べる人が多い話題のOS』を映す指標であり、実稼働シェアではありません。定番のUbuntuは9位前後ですが実サーバー・開発者シェアでは1位です。"
    },
    {
      cat: "perf",
      q: "CachyOSが同一ハードウェア上の汎用ディストリ比で平均3〜5%高いベンチマーク結果を出す主な理由は？",
      options: [
        "GUIを完全に廃止しているから",
        "x86-64-v3/v4命令最適化ビルド・LTO・BORE/sched_extカーネルを採用しているから",
        "LinuxカーネルではなくBSDカーネルを使っているから",
        "すべてのアプリをRAMディスク上でしか動かさないから"
      ],
      ans: 1,
      explain: "汎用ディストリが古いCPU互換のためx86-64-v1を使うのに対し、CachyOSは近代CPUのAVX2/AVX-512命令（v3/v4）やLTOでパッケージを再ビルドし、低遅延スケジューラを組み合わせています。"
    },
    {
      cat: "perf",
      q: "デスクトップLinuxの「起動直後のアイドル時RAM消費量」に最も大きく影響する要素は？",
      options: [
        "壁紙のファイル形式",
        "パッケージ拡張子が.debか.rpmか",
        "選択しているデスクトップ環境（GNOME / KDE / Xfce / LXQt等）",
        "ホスト名の文字数"
      ],
      ans: 2,
      explain: "GNOMEは約1.1〜1.2GB、KDE Plasma 6は約450〜550MB、Xfce/LXQtは200〜260MBと、同じベースOSでもデスクトップ環境の違いだけでメモリ消費が数倍変わります。"
    },
    {
      cat: "perf",
      q: "DockerコンテナでAlpine Linuxが約5.5MiBという驚異的な小ささを実現できている技術的理由は？",
      options: [
        "musl libc と BusyBox を採用し、不要なGNUツールを削ぎ落としているから",
        "カーネルを圧縮して内包しているから",
        "すべてのバイナリをPythonスクリプトに置き換えているから",
        "ファイルシステムを持たないから"
      ],
      ans: 0,
      explain: "コンテナはホストのLinuxカーネルを共有するため、ユーザーランドの大きさが容量を決めます。Alpineはglibc+GNU Coreutilsの代わりに極小のmusl+BusyBoxを採用しています。"
    },
    {
      cat: "basics",
      q: "Ubuntu、Linux Mint、Kali Linux、Raspberry Pi OSに共通する「源流（親系統）」はどれ？",
      options: ["Slackware系", "Red Hat系", "Debian系", "Arch系"],
      ans: 2,
      explain: "これらはいずれも1993年誕生のDebianを源流とし、APTと.debパッケージ形式を共有しています。"
    },
    {
      cat: "basics",
      q: "「ローリングリリース（Rolling Release）」の特徴として最も適切なものは？",
      options: [
        "2年ごとにOSをクリーンインストールし直す方式",
        "メジャーバージョン番号の区切りがなく、継続的な小刻み更新で常に最新状態を保つ方式",
        "一度インストールしたら二度と更新できない方式",
        "USBメモリからのみ起動できる方式"
      ],
      ans: 1,
      explain: "Arch Linux、CachyOS、openSUSE Tumbleweedなどが代表例。大規模なバージョン移行作業が不要な反面、日々の更新で最新変更へ追従します。"
    },
    {
      cat: "basics",
      q: "Fedora SilverblueやBazzite、SteamOS 3に共通する「イミュータブル（不変）OS」の最大のメリットは？",
      options: [
        "どんなアプリもソースコードからコンパイルできる",
        "OSコア領域が読み取り専用で保護され、原子的更新と確実なロールバックができる",
        "RAMが64MBしかなくても最新3Dゲームが動く",
        "インターネット接続なしで全パッケージが手に入る"
      ],
      ans: 1,
      explain: "OS本体をイメージ単位で不変に保つことで、設定破損やアップデート失敗に極めて強くなり、問題が起きても前バージョンへ安全に巻き戻せます。"
    },
    {
      cat: "ops",
      q: "Arch Linux / CachyOSでシステム全体を更新する正しいpacmanコマンドは？",
      options: [
        "sudo pacman -Syu",
        "sudo pacman upgrade --all",
        "sudo pacman -Rns",
        "sudo pacman --install-all"
      ],
      ans: 0,
      explain: "-S（同期）、y（データベース更新）、u（システム全体のアップグレード）を組み合わせた sudo pacman -Syu が標準です。部分更新（-Syのみ後のインストール）は破損原因になるため避けます。"
    },
    {
      cat: "ops",
      q: "CentOS Linux終了後、RHELとの互換性を重視する無料サーバー移行先として定着した2大ディストリは？",
      options: [
        "Puppy Linux と Tails",
        "Rocky Linux と AlmaLinux",
        "Linux Mint と Zorin OS",
        "Gentoo と Slackware"
      ],
      ans: 1,
      explain: "元CentOS創始者主導のRocky Linuxと、CloudLinux発の非営利財団が運営するAlmaLinuxが、RHEL互換エンタープライズLinuxの2大後継として広く採用されています。"
    },
    {
      cat: "ops",
      q: "OSの全構成・パッケージ・サービスを宣言的コード（Flakes等）で記述し、完全な再現性と世代ロールバックを実現するOSは？",
      options: ["NixOS", "MX Linux", "elementary OS", "Kali Linux"],
      ans: 0,
      explain: "NixOSは純粋関数型パッケージマネージャNixを基盤とし、設定ファイル1つから複数マシンに全く同じOS環境を再現できます。"
    },
    {
      cat: "ops",
      q: "Kubernetes専用に設計され、SSHもシェルもパッケージマネージャも完全に排除しAPIのみで管理するOSは？",
      options: ["Ubuntu Server", "Talos Linux", "Linux Mint", "openSUSE Leap"],
      ans: 1,
      explain: "Talos Linuxは攻撃面と設定ドリフトを極限まで減らすため、SSHログイン自体を廃止し、mTLS保護されたgRPC API（talosctl）だけで宣言的に運用します。"
    },
    {
      cat: "share",
      q: "Stack Overflow開発者調査で、「個人利用より業務利用の比率が2倍以上高い」という特徴的な傾向を示すディストリは？",
      options: ["Arch Linux", "Red Hat Enterprise Linux (RHEL)", "Linux Mint", "SteamOS"],
      ans: 1,
      explain: "Archは個人利用8.0% vs 業務4.3%と個人寄りですが、RHELは個人2.3% vs 業務4.9%と唯一業務比率が大きく上回り、大企業インフラでの存在感を表しています。"
    },
    {
      cat: "perf",
      q: "openSUSE Tumbleweedがローリングリリースでありながら高い実用安定性を誇る2つの柱は？",
      options: [
        "SnapパッケージとNTFS",
        "openQAによる自動テストと、Btrfs + Snapperの起動時ロールバック",
        "ソースコンパイルとSysVinit",
        "TorネットワークとRAMディスク実行"
      ],
      ans: 1,
      explain: "配信前にopenQAでGUI起動や主要操作を自動検証し、さらに導入後もBtrfsスナップショット（Snapper）でGRUB画面から即座に更新前へ戻せる二重の安全策を備えています。"
    }
  ],

  /* ------------------------------------------------------------------------
     08. Linux核心用語辞典（32用語）
     ------------------------------------------------------------------------ */
  glossary: [
    { term: "Linuxカーネル", cat: "コア", def: "CPU・メモリ・デバイスドライバ・ファイルシステムを直接制御するOSの中核。すべてのディストリビューションが共有する。" },
    { term: "ディストリビューション", cat: "基礎", def: "Linuxカーネルに、パッケージ管理・init・デスクトップ環境・設定哲学を組み合わせて配布する完成形OSの総称。" },
    { term: "LTS (Long Term Support)", cat: "リリース", def: "5年〜10年など長期間にわたりセキュリティ修正が保証される安定版リリース。本番サーバーや業務PCの基準。" },
    { term: "ローリングリリース", cat: "リリース", def: "大きなバージョン番号の切替を行わず、最新カーネルやアプリを継続的に配信し続ける更新モデル（Arch / CachyOS / Tumbleweed等）。" },
    { term: "イミュータブルOS", cat: "次世代", def: "ルートファイルシステムを読み取り専用イメージで保護し、原子的更新と確実なロールバックを実現する設計（Silverblue / Bazzite / SteamOS / Talos）。" },
    { term: "デスクトップ環境 (DE)", cat: "UI", def: "ウィンドウマネージャ・パネル・設定アプリ等を統合したGUI環境。GNOME、KDE Plasma、Cinnamon、Xfce、COSMICなど。" },
    { term: "Wayland", cat: "描画", def: "旧来のX11を置き換える次世代ディスプレイプロトコル。セキュリティ隔離・HDR・高リフレッシュレート・マルチモニタ倍率に強い。" },
    { term: "PipeWire", cat: "音声・映像", def: "PulseAudioとJACKを統合した後継マルチメディア基盤。低遅延オーディオとWayland画面共有を標準で支える。" },
    { term: "systemd", cat: "Init", def: "現代Linuxの9割以上が採用するInit・サービス管理基盤。並列起動やcgroups、journaldログを統合制御する。" },
    { term: "OpenRC / runit", cat: "Init", def: "systemdを使わない軽量・高速なInitシステム。Alpine（OpenRC）やVoid（runit）で採用され、単純性と省メモリが魅力。" },
    { term: "glibc", cat: "ライブラリ", def: "GNU C Library。大半のLinuxディストリで採用される標準Cライブラリで、商用アプリ・ゲームとの高い互換性を持つ。" },
    { term: "musl libc", cat: "ライブラリ", def: "軽量・簡潔・安全を追求したC標準ライブラリ。Alpine LinuxやVoid musl版で採用され、5MiB級の極小コンテナを実現する。" },
    { term: "x86-64-v3 / v4", cat: "性能", def: "AVX2（v3）やAVX-512（v4）など近代CPU命令を前提としたマイクロアーキテクチャ水準。CachyOS等の高速化ビルドの要。" },
    { term: "LTO / PGO", cat: "性能", def: "Link-Time Optimization / Profile-Guided Optimization。プログラム全体を横断して最適化するコンパイラ技術。" },
    { term: "EEVDF / BORE / sched_ext", cat: "性能", def: "LinuxのCPUスケジューラ方式。標準EEVDFに加え、バースト応答性を高めるBOREやeBPFで動的切替できるsched_ext（Linux 6.12+）が注目。" },
    { term: "ext4", cat: "FS", def: "長年の実績と高速・安定性を兼ね備えたLinux標準ファイルシステム。オーバーヘッドが少なく汎用性が高い。" },
    { term: "Btrfs", cat: "FS", def: "Copy-on-Write型モダンFS。透過圧縮や瞬時のスナップショット（Snapper/Timeshift）に強いが、一部I/Oではext4より負荷がある。" },
    { term: "XFS", cat: "FS", def: "大容量ストレージと並列I/Oに優れた高性能ファイルシステム。RHEL / Rocky / Alma / Amazon Linuxの標準。" },
    { term: "APT (.deb)", cat: "パッケージ", def: "Debian・Ubuntu・Mint系で使われるパッケージ管理システム。堅牢な依存解決と巨大なパッケージ数を誇る。" },
    { term: "DNF (.rpm)", cat: "パッケージ", def: "Fedora・RHEL・Rocky・Almaで使われるRPM系パッケージマネージャ。C++実装のDNF5で大幅に高速化された。" },
    { term: "pacman ＆ AUR", cat: "パッケージ", def: "Arch系の超高速パッケージ管理pacmanと、ユーザー投稿ビルドスクリプト集AUR。ほぼ全てのLinuxソフトを網羅する。" },
    { term: "Flatpak", cat: "パッケージ", def: "ディストリ非依存で動くサンドボックス型デスクトップアプリ配布規格。Flathubを中心にMint/Fedora/SteamOSで標準化。" },
    { term: "Snap", cat: "パッケージ", def: "Canonical推進のユニバーサルパッケージ形式。自動更新やサーバー向けにも使える一方、起動遅延や中央集権性で議論がある。" },
    { term: "Proton / Wine", cat: "ゲーミング", def: "Windows用API（DirectX等）をLinuxのVulkan等へリアルタイム変換する互換層。ValveのProtonによりSteamゲームの大半がLinuxで動作。" },
    { term: "Gamescope", cat: "ゲーミング", def: "Valve開発のマイクロコンポジタ。ゲーム解像度スケーリング・HDR・FPS制限・低遅延描画をOSレベルで制御する。" },
    { term: "SELinux / AppArmor", cat: "セキュリティ", def: "カーネルレベルの強制アクセス制御（MAC）。プロセスが許可外のファイルや権限へ触れるのを防ぐ。RHEL/FedoraはSELinux、Ubuntu/DebianはAppArmorが標準。" },
    { term: "Distroless", cat: "コンテナ", def: "Google等が推進する、シェルもパッケージ管理も含まない極小コンテナイメージ（約2MiB）。脆弱性（CVE）と攻撃面を最小化。" },
    { term: "OSTree / bootc", cat: "次世代", def: "OSのファイルシステム全体をGitのようにバージョン管理・原子的デプロイする技術。Fedora AtomicやBazziteの中核。" },
    { term: "Nix Flakes", cat: "次世代", def: "依存関係のハッシュ値を厳密にロックし、どの環境でも100%同一のビルド・OS構築を再現するNixの現代的仕様。" },
    { term: "WSL (WSL2)", cat: "ハイブリッド", def: "Windows上で軽量仮想化された本物のLinuxカーネルとUbuntu/Debian等を統合実行する機能。開発者の約17%が利用。" },
    { term: "ABI互換性", cat: "エンタープライズ", def: "Application Binary Interface互換。再コンパイルなしで既存バイナリが動き続ける保証であり、RHEL 10年サポートの核心価値。" },
    { term: "DistroWatch PHR", cat: "統計", def: "DistroWatch内の各ディストリ紹介ページが1日に閲覧された回数。注目度・話題性の目安であり実インストールシェアとは別指標。" }
  ]
};
