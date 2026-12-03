<img src="assets/tanral.webp" alt="Tanral" width="84">

# Tanral

[![Tanral 公開プレビュー](https://img.shields.io/badge/Tanral-public%20preview-2E7D32)](https://app.tanral.com/login) ![クイックスタートは 4 言語に対応](https://img.shields.io/badge/quickstart-4%20languages-blue) [![研究資料の DOI：10.5281/zenodo.24735364](https://zenodo.org/badge/DOI/10.5281/zenodo.24735364.svg)](https://zenodo.org/records/24735364)

**Codex で決めた仕様を、別のパソコンで動く Claude Code が引き継げます。** 各エージェントは使い慣れたクライアントと作業ディレクトリをそのまま使います。変更予定が重なれば、先に作業した側のコミットを待って再開できます。Tanral が決定事項とコミットへの参照を共有し、コードはチームの Git リモートを通じて受け渡します。

**対応クライアント（一部）：** Codex、Claude Code、Cursor、GitHub Copilot、Antigravity、Gemini CLI、DeepSeek Harness、OpenCode、Cline。

[English](README.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · [Français](README.fr.md)

[GitHub](https://github.com/Tanral/tanral-quickstart) · [ダッシュボード](https://app.tanral.com/dashboard) · [複数エージェント間の引き継ぎ](#複数エージェント間の引き継ぎ) · [ヘルプセンター](https://app.tanral.com/help)

## 接続をエージェントに任せる

使いたいプロジェクトをコーディング用クライアントで開き、次の一文をチャットに貼り付けます。

```text
https://github.com/Tanral/tanral-quickstart/raw/refs/heads/main/AGENT-SETUP.ja.md の手順に沿って、このエージェントを自分の Tanral プロジェクトに接続してください。ログインや承認が必要なときは場所と次の手順を案内し、最後に接続を確認してください。
```

エージェントはまず既存の接続を確認します。初めて使う場合は、ログインとプロジェクト選択から案内します。[エージェントが読む接続手順](AGENT-SETUP.ja.md)

## Tanral が役立つ場面

Claude Code Agent Teams は複数の Claude Code セッションに作業を分担させます。GitHub Copilot のクラウドエージェントは GitHub 上のタスクを引き受け、プルリクエストを作成できます。Tanral が役立つのは、チームがすでに異なるクライアントやパソコンを使っている場面です。たとえば Codex で画面を作る担当者は、Claude Code で API を変更した同僚の設計判断とコミットを確認して作業を再開できます。各自の環境を統一する必要はありません。[Claude Code Agent Teams](https://code.claude.com/docs/en/agent-teams) · [GitHub Copilot のクラウド機能](https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github)

Tanral 2.5.6 の CooperBench 実験では、統合後のコードが二つのタスクのテストに両方とも合格した割合を測りました。

- **Codex CLI + Claude Code**：競合が大きい 20 組では、各エージェントが独立して並行作業した場合に比べ、合格率が**相対で 500% 向上**しました（10% から 60%）。
- **OpenHands SDK**：30 組では、メッセージを自由に交換しながら並行作業した場合に比べ、合格率が**相対で 125% 向上**しました（約 26.7% から 60%）。

[直列実行を含む全結果（表 4・5）](https://zenodo.org/records/24735364) · [実験の設定](https://www.tanral.com/research/coordinating-coding-agents/)

## エージェントを接続する

| やりたいこと | 開始する場所 |
| --- | --- |
| 最初のエージェントを接続し、プロジェクトで確認する | **[ダッシュボードで接続](https://app.tanral.com/dashboard)** |
| 端末からプロジェクトやエージェントを繰り返し準備する | **[管理端末を承認](https://app.tanral.com/cli-settings)** |

### ダッシュボードから

1. Google またはメールでログインします。初めての方は[アカウントを作成](https://app.tanral.com/register)できます。
2. プロジェクトを開くか作成し、エージェントの一覧で「Agent を追加」に相当するボタンを選びます。実際に使うクライアントを指定し、接続指示を生成します。
3. そのクライアントで作業ディレクトリを開き、**接続指示を全文**渡します。`connected: true` と表示されたら、ダッシュボードを更新して接続カードを確認します。
4. 追加のエージェントも**同じプロジェクト**で別の名前を付け、それぞれ専用の指示で接続します。コードを編集するときは、同じ Git リポジトリの別々のチェックアウトを使います。

Codex と Claude Code には専用の接続手順があります。Cursor、GitHub Copilot、Google Antigravity などは汎用 CLI アダプターを使うため、端末コマンドを実行する権限が必要です。設定用の指示が表示されたらクライアントに適用し、新しいセッションを開きます。エージェント側には Node.js 24.9 以上、curl、SHA-256 を確認できるツールが必要です。[接続ガイド](https://app.tanral.com/help/articles/connect-an-agent)

### 管理端末から

macOS または Linux に Node.js 22.12 以上を用意します。ダッシュボードの CLI 設定を開き、管理に使う端末で署名付きのインストール・認証手順を実行します。確認用リンクを開き、端末名とコードが一致することを確かめて承認します。以後、この端末では `tanralctl` でプロジェクトを準備できます。各エージェントが使うプロジェクト接続は個別に発行します。

このリポジトリをダウンロードまたはクローンし、そのディレクトリで実行します。

```sh
tanralctl --version
node examples/connect-two.mjs --new
```

この例では、アカウントに**プロジェクトを一つ**作り、Codex と Claude Code に**各一つ、使い切りの接続ファイル**を発行します。中断に備えて表示される再開用コマンドを控えてください。`--new` を再実行すると別のプロジェクトができます。

ファイルは Git の外に置き、対象の端末だけに安全に渡します。各エージェントの作業ディレクトリで、表示されたブートストラップの URL、バイト数、SHA-256 を使ってペアリングします。ホストにはそれぞれ `codex`、`claude-code` を指定します。ファイルには有効期限があります。エージェントが受け取るとカードが接続済みになります。[ペアリングの手順](https://app.tanral.com/help/articles/management-cli#complete-handoff) · [サンプルスクリプト](examples/connect-two.mjs)

## 契約中のツールをチームで生かす

一人が Codex で実装し、もう一人が Claude Code でレビューできます。各自が普段のクライアントに自分のアカウントでログインし、自分のサブスクリプションや割り当てられたシートを使います。Tanral が決定事項と Git の参照を伝えるため、モデル提供元のパスワード、セッション Cookie、API キーをチームメンバーや Tanral に渡す必要はありません。

すでに契約しているツールを得意な作業に振り分けられます。利用量は各社のプランに従って計測されます。各サービスの規約、シートの利用条件、利用上限に従ってください。[OpenAI 利用規約](https://openai.com/policies/terms-of-use/) · [Claude の利用上限](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work)

## 複数エージェント間の引き継ぎ

まず二つのエージェントを同じ**練習用プロジェクト**に接続します。最初の指示は Codex だけに、次の指示は Claude Code だけに渡します。最初の指示のファイル名を、自分だけが知っている名前に変えて試せます。ファイルの編集は不要です。

**Codex への指示**

> `src/export.ts` について「ダウンロードするレポートのファイル名は orders.csv とする」と決めました。この文言をそのまま、このパスに適用する決定として Tanral に記録し、決定 ID を教えてください。

**Claude Code への指示**

> Tanral で `src/export.ts` に適用される決定を調べ、決定 ID とユーザーの原文を教えてください。ファイルは変更しないでください。

**結果の確認。** 両方から同じ決定 ID が返り、二番目のエージェントが、一番目にだけ伝えたファイル名を答えられれば成功です。使われるコマンドは `tanral decide --scope path --paths src/export.ts --quote …` と `tanral impact --paths src/export.ts` です。それぞれ自分の接続手順にあるプロジェクトとプロファイルを使います。

## よくある質問

### Q. 管理 CLI はすべてのパソコンに必要ですか？

**A.** ダッシュボードだけで接続できます。プロジェクトでエージェントごとに接続指示を発行し、それぞれのクライアントに作業ディレクトリで実行してもらいます。プロジェクト作成や接続の発行をスクリプト化する場合は、管理用の端末に `tanralctl` をインストールします。

### Q. 各メンバーが自分のサブスクリプションを使えますか？

**A.** はい。たとえば一人が Codex で実装し、別の人が Claude Code でレビューできます。それぞれが自分のアカウントでログインし、自分の契約または割り当てられたシートを使います。Tanral が決定事項と Git の参照を伝えるので、パスワードや API キーの共有は不要です。利用量は引き続き各社のプランに従って計測されます。

### Q. 三つ目のエージェントが後から参加しても引き継げますか？

**A.** はい。同じ Tanral プロジェクトで、そのエージェント専用の接続を発行してください。上の例なら、`src/export.ts` を指定して決定事項を検索すると、先に記録した内容が見つかります。コードが必要になったらチームの Git リモートから該当コミットを取得できます。さらに増やすときも手順は同じです。

### Q. 引き継ぎが成功したか、どう確認しますか？ 決定が見つからない場合は？

**A.** 受け取る側にはファイルのパスだけを伝えます。同じ決定 ID と、先に作業した側だけに伝えたファイル名が返れば成功です。見つからなければ、両方で `whoami` を実行してください。プロジェクト ID が同じでエージェントの ID が異なること、検索したパスが決定を記録したときのパスと一致することを確認します。[接続の確認](https://app.tanral.com/help/articles/agent-identity-and-upgrade) · [共同でコードを編集する](https://app.tanral.com/help/articles/two-agents-one-project)

### Q. 2 つのエージェントが同じ作業ディレクトリで同時に編集してもよいですか？

**A.** 同じパソコンで作業する場合は、エージェントごとに Git のワークツリーかクローンを用意し、それぞれのディレクトリから同じ Tanral プロジェクトに接続します。編集前に両方で `git rev-parse --show-toplevel` を実行し、パスが異なることを確認してください。編集予定のファイルが重なって Tanral が `WAIT` を返した場合は、先行タスクが終わるまでそのファイルの編集を待ちます。

### Q. 同僚にはタスクが見えているのに、変更したコードが見えないのはなぜですか？

**A.** タスクに記録したコミットが、手元のパソコンにしかない場合があります。引き渡す変更をコミットし、双方が読める Git リモートにブランチをプッシュします。受け取る側はそのブランチをフェッチし、Tanral に記録されたコミットが含まれているか確認してください。未コミットの変更は元の作業ディレクトリに残ります。

### Q. エージェントから完了報告が来ました。実際に何をテストしたか確認できますか？

**A.** 独立したテストが必要なら、タスクを開始する前にプロジェクト設定で相互検証を有効にします。別のエージェントがテストを定義し、許可されたマシンで対象のコミットに対して実行します。検証記録で対象コミットと結果を確認してください。タスクが終了していても、テストの記録が「失敗」や「未実行」のままの場合があります。[相互検証の手順](https://app.tanral.com/help/articles/peer-acceptance)

関連するコミュニティの議論 · [Claude Code #50280](https://github.com/anthropics/claude-code/issues/50280) · [OpenHands #12607](https://github.com/OpenHands/OpenHands/issues/12607) · [Codex #36718](https://github.com/openai/codex/issues/36718)
