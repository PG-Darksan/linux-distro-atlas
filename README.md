# Linuxディストリビューション完全図鑑（Linux Distro Atlas）

主要 **31** のLinuxディストリビューションを網羅解説し、**2026年最新の用途別シェア率**・**性能ベンチマーク比較**・**系統樹**・**並列VS比較**・**最適ディストリ診断**・**パッケージコマンド変換**・**理解度クイズ**を1ページにまとめたインタラクティブ技術リファレンスです。

- **公開URL (GitHub Pages):** https://linux-distro-atlas.hisator-notebook.com/

## 主なコンテンツ

1. **Linuxディストリビューションの6層構造（Anatomy Stack）**
   - カーネル / Cライブラリ (`glibc` vs `musl`) / Init (`systemd` / `OpenRC` / `runit`) / パッケージ管理 / ディスプレイ基盤 (`Wayland` / `PipeWire`) / デスクトップ環境の違いをインタラクティブに確認。
2. **2026年最新シェア率分析（Market Share Observatory）**
   - デスクトップOS世界シェア ＆ 全デバイスOS勢力図（StatCounter / Cloudflare Radar）
   - 公開WebサーバーOS・ディストリ別シェア（W3Techs）
   - Steamゲーマー別Linuxディストリシェア（Valve Steamハードウェア調査）
   - 開発者利用シェア・個人 vs 業務（Stack Overflow Developer Survey）
   - DistroWatch 注目度ランキング（実稼働シェアとの違いを明記）
3. **インタラクティブ系統樹マップ（1991–2026）**
   - Debian/Ubuntu系・Red Hat/Fedora系・Arch系・SUSE系・独立系をSVG系統樹で可視化。
4. **主要31ディストリビューション網羅図鑑**
   - カテゴリ・系統・リリース方式フィルタ、並び替え、キーワード検索、詳細スペックモーダル（5軸レーダー・長所/短所・代表コマンド）、比較リスト追加機能を搭載。
5. **性能ベンチマーク比較 ＆ 並列VS検証ラボ**
   - 総合計算性能（Phoronix 2026傾向）、アイドルRAM消費量、コールド起動時間、ゲーミング性能、コンテナイメージ容量、デスクトップ環境別RAM消費を比較。
   - 任意の2〜3ディストリを5軸レーダーチャート＋詳細比較表で並列比較可能。
6. **最適ディストリ診断 ＆ パッケージコマンド変換ラボ**
   - 利用目的・RAM・経験・更新方針から31ディストリ中トップ3を提案。
   - APT / DNF / pacman / Zypper / APK / XBPS / Nix / Flatpak のコマンドを一括変換＆コピー。
7. **理解度チェッククイズ（15問）＆ 核心用語辞典（32語）**
8. **リアルタイム来客数カウンター ＆ HisatorNotebook 広告バナー搭載**
   - 累計来客数・本日の来客数（JST）・個人の訪問回数をリアルタイム集計（`abacus.jasoncameron.dev` + オフラインフォールバック対応）。
   - [HisatorNotebook](https://hisator-notebook.com/) PRバナー掲載。

## 技術構成

- 外部ビルド不要の純粋な HTML5 / Vanilla CSS / Vanilla JavaScript（テーマ対応SVGチャート自前実装）
- ライト / ダークモード切替・`⌘K / Ctrl+K` グローバル検索対応
