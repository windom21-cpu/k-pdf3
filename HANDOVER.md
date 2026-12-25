# K-PDF3 開発引き継ぎ書

最終更新: 2026-12-25
現在のバージョン: **v2.0.27 (2026-08-29 リリース、stable / 3 OS — v2.0.27 β 7 本の昇格: β1/2=現在ページ判定 (上端 1/3 基準 + 両端規則 + nav pin) / β3=A4 サイズに切り取り ADR-0029 + 保存ダイアログ名前欄クリック選択維持 / β4=A4 切り取りを「選択したその 1 ページだけ」原則に / β5=追加ページ直後の白紙が前に回り込むバグ修正 / β6=分割サムネ Ctrl+A 全選択 (+ Electron テストランナー早期終了の修正) / β7=「白黒印刷」→「印影黒印刷」改名 + 文字選択ボタンのアイコン化。β1〜6 は 1 週間の実運用で問題報告なし (ユーザー 2026-08-29「しばらく不具合なく運用ができています」)、β7 は配信同日に実機確認 OK → 昇格。release `f6d1cbd`)**。**β 配信中: v2.0.28-beta.1 (2026-09-10、Windows のみ — 途中ページ回転で fit-width 再フィットが無限往復して「ちかちか + フリーズ」する問題の根治 + 回転の処理中インジケーター (連打ガード / 中止して元に戻す)、fix `fc6042f`・release `4d70f30`。詳細は下記エントリと §8.2 先頭ブロック) → beta.2 (2026-10-08、ADR-0030) → beta.3 (2026-10-08、タブごとの倍率 / フォーム連動) (beta.1〜3 は実運用で問題なし = 確認済み扱い、ユーザー判断 2026-12-01) → beta.4 (2026-11-13、墨消し入り文書の保存失敗の修正) → beta.5 (2026-11-13、混在サイズ文書のタブ復帰で紙がずれる問題の修正) (beta.4/5 は 2026-11-13 に実機確認済み) → beta.6 (2026-12-01、8pt など小さい文字のテキストで行末が枠から見切れる問題の修正 — **実機で改善確認済み**) → beta.7 (2026-12-01、スタンプ一覧のサムネがモニタ移動後にぼやける問題の修正、2026-12-01 実機確認済み) → beta.8 (2026-12-10、改行入りテキストの確定後に行が枠から見切れる問題の修正、**実機確認待ち**) → beta.9 (2026-12-21、文字サイズ後付け変更で枠が追従 / 置いた直後の枠を Ctrl+Z で取消 / 文字サイズ・色を毎回 12pt・黒へ戻す、**実機確認待ち**) → beta.10 (2026-12-21、Tab で枠を離れた後 Ctrl+Z が効かない問題の修正 / 打たずに離れたテキスト枠は自動で取消、**実機確認待ち**) → beta.11 (2026-12-25、右ダブルクリックで幅合わせ / ツールバーに 180° 回転ボタン、**実機確認待ち**)。**beta.1〜7 は全て確認済み・beta.8〜11 が実機確認待ち = v2.0.28 stable 昇格は beta.8〜11 の確認後 (昇格はユーザーの指示で)**。直前の stable は v2.0.26 (2026-08-20、v2.0.25 β 3 本 + v2.0.26 β 4 本の昇格)。直前の stable は v2.0.24 (2026-08-01、v2.0.23 の renderer 起動不能 (全 UI 無反応) の緊急 patch、実機 OK)。⚠️ **v2.0.23 は起動しても全操作無反応の欠陥版 (下記エントリ参照) — 全端末 v2.0.24 以降にすること**。中身は v2.0.23 (β1〜6 昇格: しおり自動取込 / Electron 42.7.1 / 回転ターゲット / サムネ右クリック印刷 / 分割サムネ右クリック複数選択 / 回転吹き出し誤軸フィット) + 修正 1 行 + renderer ロード検知テスト。**`releaseType` は `prerelease`** (v2.0.28-beta.1 で戻した。**stable 昇格時に `release` へ復帰すること**。β タグ `v*-beta.*` は CI で Windows のみビルド、stable タグは 3 OS)。**2026-07-14 に v2.0.14 → v2.0.17**: 14=β トライアル (別名保存 3 修正) の昇格 + 給紙トレイ + Mac アプリ内更新 / 15=Mac 更新の無言失敗つぶし / 16=Mac 更新の実地検証用 (中身は 15 と同一) / 17=給紙トレイ表示名の日本語化。**2026-07-15 に v2.0.18 → v2.0.20 で Mac の FAX 送信ルートが成立** (プレビュー.app 手動送信、実機 OK — 経緯と却下歴は下記 18/19/20 と §15.6)。**基本は stable 運用** (重大バグは patch 2.0.x、新機能/大物は ADR 起草後 → β トライアル → 昇格)。**v2.0.23 β 系列は 2026-08-01 に全クローズ**: beta.1=実機 OK (7/24)、beta.2〜4=実機 OK (8/1 ユーザー明言)、beta.5/6=配信同日にユーザー判断で昇格 (**→ beta.5 に stable 直行の重大バグが潜んでいて当日中に v2.0.24 緊急 patch。教訓 = β は最低 1 回実機で触ってから昇格する**)。**v2.0.26 stable の内訳 (2026-08-20 昇格、全て実機 OK)**: 25-beta.1=ページ跨ぎスクロールのカクつき軽減 / 25-beta.2=分割サムネ移行時に現在ページを選択+中央表示 / 25-beta.3=最終ページが「現在ページ」になれない clamp 問題の修正 / 26-beta.1=文字選択モード + マーカー範囲タイプ I-beam / 26-beta.2=巨大 PDF のしおり自動取込 OOM に qpdf fallback + 失敗の可視化 / 26-beta.3=保存時に workspace しおり 0 件でも元 PDF の /Outlines を守る / 26-beta.4=タブが増えて見切れたときの選択 (ホイール横スクロール / ◀ ▶ ▼ 一覧 / アクティブタブ自動追従)。**次の予定: v2.0.28-beta.1 の実機確認 (縦回転モニター全画面で途中ページを回転 → ズームが 1 回だけ変わって止まる / 現在ページが回転ページのまま / ダイアログの秒数が進む / 中止で元に戻る) → OK なら v2.0.28 stable 昇格 (`releaseType` を `release` に)**。残課題 = main `set-page-rotation` の `reopenActiveDoc()` (PDF 全バイト再読込、大容量での待ち時間要因、§8.2 先頭ブロック)。保留中 (ユーザー判断 2026-08-29): デスクトップ (エクスプローラー) の PDF アイコンをサムネにしたい → Windows シェル側の話でアプリ対象外、Acrobat 環境設定「Windows エクスプローラーで PDF のサムネールプレビューを有効にする」で対応可、.pdf の既定アプリが K-PDF3 だと効かない可能性あり (未検証)。アプリ内「開く」ダイアログ (`file-browser.js`) の 1 ページ目サムネ化は案として提示のみ (IPC 1 本 + 遅延描画 + キャッシュ + 巨大/暗号化 fallback、150〜200 行)、未依頼。残件は §8.2 の一括回転 (再現待ち) と低優先の検討候補のみ。**Mac/Linux を Windows 同等にする残りは Office 挿入/署名など (§15.6。印刷=CUPS 直送・FAX=プレビュー手動で成立済)**。
stable 後の patch / β (要約。full 詳細は git log / `CHANGELOG-history.md`):
- **v2.0.28-beta.11** = **右ダブルクリックで「幅をウィンドウに合わせる」+ ツールバーに 180° 回転ボタン** (feat `92ee173`・release `d5a42fa`、2026-12-25、Windows β 配信 — **実機確認待ち**)。**ユーザー要望 (2026-12-25)**「右ダブルクリックで一発で幅に合わせた表示倍率にできるようにしたい」「180 度回転できるようなボタンが欲しい。ただ回転は以前の実装のときにも鬼門だったので慎重に。無理なら無理に実装しなくても構わない」。**npm test 全通過 (renderer-load smoke 含む) のみ。アプリ本体を通しで操作する確認は未実施 = 実機確認が本番**。**① 右ダブルクリック**: viewer 内の同じ場所 (±6px) を 450ms 以内に 2 回右クリック → 既存の `actionZoomFit` (Ctrl+3 / 表示メニューと同一) を呼ぶ。1 回目は従来どおり右クリックメニューが出る (メニュー表示を遅らせると普段の右クリックが鈍るので見送り)。2 回目はカーソル直下に出たメニューの上に落ちるため、`document` の capture `pointerdown` で先取りしてメニュー項目の誤発火を止め、直後の `contextmenu` も 600ms だけ握りつぶす (`_rightDown` / `_swallowContextMenuUntil`、renderer.js のページ右クリックメニュー handler 直前)。文字入力中 (`_isTextEntryTarget` / `viewer._editingId`) は対象外。**② 180° 回転**: `#btn-rotate-180` (↺ ↻ の右隣) と表示メニュー `rotate-180` を追加し、`actionRotate180` = `rotateCurrentPage(180)`。**`rotatePageBy` / `resolveRotationTargets` / `runRotationWithIndicator` / 回転ベイク / exporter / byte-copy ゲートは 1 バイトも不変** — サムネ右クリック「180° 回転」が以前から使っている `rotatePageBy(pageNo, 180)` をボタンから呼ぶ追加分岐のみ (対象ページ決定・処理中表示・連打ガード・中止して元に戻すは 90° と共通、中止時の `-180` は既存の mod 360 正規化で 180 と同値)。180° は canonical W/H が変わらないので beta.1 の fit-width 再フィット往復の成立条件に当たらず、90°×2 より再構築が 1 回少ない。「左右に 180°」は左右どちらでも同じ結果なのでボタンは 1 つ (意図違いならユーザーから指摘をもらう)。実機確認項目は §8.2 先頭。
- **v2.0.28-beta.10** = **Tab で枠を離れた後 Ctrl+Z が効かない問題の修正 + 打たずに離れたテキスト枠は置かなかったことにする (誤クリック対策)** (fix `398948e`・release `6e04bb8`、2026-12-21、Windows β 配信 — **実機確認待ち**)。**ユーザー報告 (beta.9 配信後、beta.9 の「編集を抜けた後でも消せないなら別原因」への回答)**:「テキストボックス入力 → Tab で外す → ほかのところを誤クリック → 初期値の『テキスト』が出る → Tab で選択外す → Ctrl+Z」で消せない。あわせて**要望**「誤クリックでテキストボックスが出てしまうのと、毎回 A ボタンをクリックしなければならない面倒さとを両立させたい」。**原因 (コード読みで確定。アプリ通しの操作確認は未実施 = 実機確認が本番)**: 編集中の Tab は contentEditable の default 任せで、フォーカスが DOM 順で次の入力部品 = サイドバーの**サムネサイズ range input (`#thumb-size`)** へ移る。keydown ハンドラは target が INPUT なら「入力欄の中」とみなして undo/redo を native に委ねるので、スライダーにフォーカスがある間の Ctrl+Z は何も起きなかった (beta.9 の修正は「編集中の Ctrl+Z」だけ)。**対策**: ① `viewer.js` の編集 keydown — Tab (フォーム欄以外) は `finish(true)` + `blur()` で確定するだけ、フォーカスを他の部品へ移さない (フォーム記入の Tab は `form-fill.js` のまま) ② `renderer.js` — undo/redo・ズーム等を native に委ねるのは「文字を打ち込む入力部品」(`_isTextEntryTarget`: contentEditable / textarea / テキスト系 input) のときだけ。range / checkbox / radio 等はアプリ側を通す (Delete / 矢印キーの判定は従来の `inText` のまま = 非干渉) ③ **誤クリック対策 (ユーザー承認済みの仕様)**: 置いたまま 1 文字も打たずに編集を抜けたテキスト枠 (履歴の先頭がその枠の `AddOverlayCommand`・`input` イベントなし) は `onTextEditEnd` で配置ごと `history.undo()` (`discardUntouchedTextPlacement`)。**連続入力 (sticky) は維持**、Tab / 枠外クリック / Esc のどれで離れても消える。IME 変換中・貼り付けも「打った」扱いで残る。**吹き出しは対象外** (ドラッグ配置で誤配置が起きにくい)。beta.9 の編集中 Ctrl+Z とは `history.peekUndo() === top` の見直しで二重 undo を防止。**既知の挙動**: (a) 置いた直後に何も打たずサイズ / 色を選びに行くとその枠は消える (選んだ値は次に置く枠に効く) (b) 自動取消は undo 扱いなので Ctrl+Y で「テキスト」枠が戻り得る (c) 未入力の枠を × で消すと no-op の Remove が履歴に 1 件残る (無害)。テスト追加なし (DOM / フォーカス依存のため。`npm test` 全通過のみ)。実機確認項目は §8.2 先頭。
- **v2.0.28-beta.9** = **テキスト枠まわり 3 件: ① 文字サイズを後から変えても枠が追従しない ② 置いた直後の枠を Ctrl+Z で消せない ③ 文字サイズ・色を毎回 12pt・黒へ戻す** (fix `b09ad65`・release `4b67425`、2026-12-21、Windows β 配信 — **実機確認待ち**)。**ユーザー報告 (2026-12-21)**「文字サイズを後から変更したときに自動で枠が変更されない問題が解決していない気がする」「誤ってテキストボックスを作ってしまったとき、Ctrl+Z で消せていたのに今はできない」「選択した文字サイズや色を常に 12pt、黒に戻すようにしてほしい (いまは変更したまま次回の入力に適用される)」。**いずれもコード読みで原因特定 + stub ctx の単体テストのみ。アプリ本体を通しで操作する確認は未実施 = 実機確認が本番**。**① 原因**: beta.6 / beta.8 が直したのは「確定時の枠」で、配置済みの枠を選択して書式バーからサイズ / 書体を変える経路 (`applyTextStyleToEditingOrSelected` の text 分岐) は `properties` しか更新していなかった (吹き出しだけ `fitCalloutBox` で追従)。**対策**: `exporter.js` に `refitTextOverlayBoxForStyle` (追加のみ) — 枠を文字サイズの比率で拡縮 (字幅はサイズ比例なので行分割が保たれる)、紙の右端で頭打ち、足りない分は `fitTextOverlayBoxToLayout` で広げる。**手で狭めた枠は尊重**: 変更前に枠が最長行より 1pt 超狭かった (意図的な折返し / 右端頭打ち) 場合は幅を最長行まで広げ直さず、比率どおりの幅のまま高さだけ伸ばす (ユーザー質問「手動で微調整した後にまた自動で戻らないか」への対応)。`overlay-edit.js` に `fitTextBoxForStyle` (回転 natural frame の転置 + 右端上限)。サイズ / 書体 / 数字 hanko が変わったときだけ枠を更新し、**色・太字だけの変更では枠に触らない**。描画経路 (画面 / 印刷 / 保存 / サムネ) は不変。**既知の制約**: (a) 修正前にサイズ変更して見切れた枠は自動では直らない (サイズを選び直すと追従) (b) 手で狭めた枠をダブルクリックで打ち直すと、確定時に編集中の表示幅へ合わせ直される (beta.8 以前からの動作。保つ改修は beta.8 の確定経路に触るので未着手・依頼待ち) (c) 書式変更は従来どおり `projectStore.update` 直書きで Undo 履歴に乗らない。**② 原因**: Ctrl+Z の処理自体は 2026-06 以降不変。テキスト配置は自動で編集状態に入り (sticky 化 `000b2b9` 以降は誤クリックも起きやすい)、その間の Ctrl+Z は contentEditable の native undo に吸われて何も起きない。**対策**: 編集中の枠が「履歴の先頭がその枠の `AddOverlayCommand`」かつ未入力 (document の `input` イベントで dirty id を記録) のときだけ、`exitTextEdit` → 配置ごと `history.undo()` (`undoFreshPlacementWhileEditing`、吹き出しも同じ)。1 文字でも打った後は従来どおり native undo。`HistoryStack.peekUndo` を追加。**「編集を抜けた後でも Ctrl+Z で消せない」という症状なら別原因 = 未調査 (ユーザーに確認依頼済み)**。**③**: 文字サイズ・色の localStorage 記憶 (`kpdf3.textFontSize` / `kpdf3.textColor`) を廃止 (起動時に旧値を removeItem)。既定へ戻すタイミング = 編集終了時 (viewer に `onTextEditEnd` コールバックを追加。編集を終わらせたのが書式バー自身のクリックなら触らない) / テキスト枠・吹き出しの選択解除時 / 選択中の枠の値をバーが映したままの新規配置直前 (`_textToolbarBound`)。**何も選択せずに選んだ値は次に置く 1 枠にだけ効く**。書体・太字・数字 hanko 風は従来どおり記憶、フォーム枠側のサイズ・色は対象外 (依頼がサイズと色だけ)。test: `text-layout-measure.test.mjs` +5 (12→17)、`history.test.mjs` +2 (peekUndo)。実機確認項目は §8.2 先頭。
- **v2.0.28-beta.8** = **改行入りテキストの確定後に行が枠から見切れる問題の修正** (fix `1656283`・release `29577d2`、2026-12-10、Windows β 配信 — **実機確認待ち**)。**ユーザー報告** ①「テキスト入力を行って改行を含む文字入力を終了し、選択を離れると文字が見切れる (範囲が狭い) ことがある」②「一旦確定して枠を離れて、再び枠内をダブルクリックで文字を挿入して枠を離れたときも枠が元のサイズのままで文字が見切れてしまうことがある」。**原因 (Electron 合成データで再現確立 — WSL に MS 明朝 / ゴシックを入れてあり、4 書体 × 6 サイズ × 10 倍率 × 3 文例 = 720 通り中 47 通りで再現。アプリ本体を通しで操作する確認は未実施 = 実機確認が本番)**: 確定時の枠サイズは contentEditable の `offsetWidth` / `offsetHeight` (**整数 px に四捨五入**) から決めるが、確定後の表示 / 印刷 / 保存は EXPORT_ZOOM (900dpi 相当) の canvas 採寸で折り返す (ADR-0028)。枠幅が最長行の採寸幅より最大 1pt 弱狭く保存されると、最長行の末尾 1 文字が次行へ落ち、以降の行が 1 行ずつ押し出されて最終行が枠 (+8pt クリップ) の下へ見切れる (改行入りは後続行があるぶん顕著。画面・印刷・保存とも同じ採寸なので**全経路の症状** — beta.6 の「画面だけ」とは別物)。再編集でも枠は同じ計算なので同じ行がまた折り返し、高さが増えても 1 行足りないまま = ②は①と同根 (「枠が元のサイズのまま」に見える)。**対策 (確定時の枠サイズ決定のみ。描画経路 = 画面 / 印刷 / 保存 / サムネは不変)**: ① exporter.js に `fitTextOverlayBoxToLayout` を**追加のみ** — `measureOverlayTextLayout` と同じ ctx.font・`wrapCanvasText` で、幅を「改行区切りの最長行の採寸幅 (切り上げ)」まで (紙の右端が上限。90/270° 回転テキストは上限なし)、高さを「その幅で折り返した行数 × 行高」まで広げる。**縮めない** (足りている枠 / 手で広げた枠は 1pt も変えない) ② `overlay-edit.js` の `handleTextEditCommit` が **text overlay のときだけ**これを通す。吹き出し (確定後も DOM 折返し) / フォーム欄 / スタンプは従来どおり。**既知の制約**: 既に見切れている既存の枠は「1 文字でも変更して確定」しないと直らない (無変更で枠を離れた場合は viewer の `after !== before` ゲートで再計算されない — 要望が出たら対応)。手動リサイズで枠を狭めた場合の見切れは従来仕様 (ADR-0028)。test: `text-layout-measure.test.mjs` +4 (幅の補正 / 非干渉 / 右端上限と高さ / 行高と末尾空行)。合成再現の 47 件は修正後 0 件。
- **v2.0.28-beta.7** = **スタンプ一覧 (選択パレット) のサムネがモニタ移動後にぼやける問題の修正** (fix `b353a03`・release `3d2e06b`、2026-12-01、Windows β 配信 — **実機確認済み 2026-12-01 (ユーザー「確認OK」)**)。**ユーザー報告**「スタンプの選択画面のサムネイルがぼやけるようになった」(beta.6 配信直後。**beta.6 とは無関係** — beta.5→6 の差分はテキスト行表示のみで、スタンプのコード・CSS・Electron は beta.2 以降不変)。**原因 (ユーザー実機で確定: ふだん使うモニタで起動し直すと直る)**: 一覧のサムネは `rebuildStampPalette` 時点の `devicePixelRatio` で一度だけ描く canvas (`setupHiDPICanvas`) で、プリセットの読込 / 登録・編集時にしか描き直さない。起動後にウインドウを表示倍率の違うモニタへ移す (または Windows の拡大率が変わる) と、低倍率で描いた絵が引き伸ばされてぼやける。更新の再起動でいつもと違うモニタ / 倍率で立ち上がったのが今回の引き金とみられる。**対策**: `src/renderer/stamp-presets.js` の `initStampPresets` から `_watchPaletteDpr()` を張り、`(resolution: Ndppx)` の MediaQueryList の change (= 今の倍率から外れた) のたびに `rebuildStampPalette()` → 新しい倍率で監視を張り直す。**追加のみ 27 行** — スタンプの配置 / 試し置き / カーソル追従ゴースト / 印刷・保存の経路は不変 (試し置き canvas は zoom 変更時に、登録ダイアログのプレビューは開くたびに描くので対象外)。モニタ間移動は自動テスト不可 (npm test は全通過)。実機確認項目は §8.2 先頭。
- **v2.0.28-beta.6** = **8pt など小さい文字のテキストで行末が枠から見切れる問題の修正** (fix `2732345`・release `232c4f5`、2026-12-01、Windows β 配信 — **実機で改善確認済み 2026-12-01**: ユーザー「不具合は改善した。原因の推定は合っていたと思われます」)。**ユーザー報告**「テキスト入力で 8pt の大きさを選ぶと、テキスト入力後、テキストボックスの範囲を動かしても字が追随しきらずに枠から見切れてしまう」。**原因 (推定 → 実機の改善で裏付け。WSL では Windows の実フォント描画を再現できず合成再現は未確立)**: ADR-0028 の非編集時表示は行分割を EXPORT_ZOOM (900dpi 相当) の canvas 採寸で決め、各行を fontSize×zoom の小さい px の span で描く。小さい px では Chromium が採寸より数 % 広く組むことがあり (字送りの整数 px 丸め / MS 明朝・ゴシックの埋め込みビットマップ字幅が有力)、枠幅いっぱいに詰めた行がその分だけ枠 (+8pt の clip-path) を越える。枠を広げても折返しが追随してまた幅いっぱいになるので行末は見切れ続ける = 「追随しきらない」。確定出力 (canvas) は採寸どおりなので**画面だけの症状**。**対策 (viewer の表示のみ。印刷 / 保存 / サムネ = exporter の描画経路は不変)**: ① `measureOverlayTextLayout` が各行の採寸幅 `width` (canonical pt) を返す (追加のみ) ② `viewer._appendMeasuredTextLines` が行 span に `data-fit-w` (採寸幅 px) を付け、`_renderPageOverlays` がレイヤーを DOM に載せた直後に `_fitMeasuredTextLines` で各 span の used width を実測、**採寸幅 + 0.5px より広く組まれた行だけ** `scaleX` (origin 左) で採寸幅へ縮める (`measuredLineScaleX`、exporter.js)。採寸どおり / 狭い行は触らない。対象は text と form_field(text) の非編集時表示 (回転テキスト含む)。**吹き出しは別方式 (DOM 折返し) なので対象外**、編集中 (contentEditable) も従来どおり。test: `text-layout-measure.test.mjs` +2 (行幅の返却 / 縮小率の判定)。
- **v2.0.28-beta.5** = **混在サイズ文書 (A4 縦 + 横長) のタブ復帰で紙が横にずれる / 倍率が変わる問題の修正** (fix `5b90c65`・release `5267de4`、2026-11-13、Windows β 配信 — **実機確認済み 2026-11-13 (ユーザー「確認OK」)**)。**ユーザー報告**「A4 を見ていたタブから A3 横の書類のタブへ行って戻ると、紙の幅に合わせて表示されていたものがずれて背景が半分・紙が半分のような表示になる」。実データ (個人添付資料一式 = A4 縦に p.10〜42 の A4 横 / p.68〜 の 868pt 幅横長が混在) から条件を特定し、合成 PDF + 実アプリ (CDP) で再現。**根因 2 つ (いずれもタブ復帰経路)**: (1) `tab-manager.restoreTabScroll` が scrollLeft を一律 0 にしていた (β.94 からの「margin auto を効かせるため」の 0 リセット) — 混在文書は `.viewer-inner` 幅 = 最大ページ幅で viewport より広く margin auto が効かないので、β76 `recenterCurrentPageHorizontally` の中央寄せを打ち消して A4 ページが右へずれる (実測: scrollLeft 166 → 0、ページ左端 16px → 182px)。(2) 復帰直後の `refreshViewer` の fit 再計算が load 直後の `currentPage` = 先頭ページ基準 — 横長ページで幅合わせ (94%) していたタブが 133% (先頭 A4 の幅) になってはみ出す。beta.3 の「fit 系なら applyFit*Now が同じ値を算出して early-return」という前提は混在文書では成り立たなかった。**対策 (タブ復帰経路のみ。通常の fit / ResizeObserver / fit-guard / setZoom / 回転は不変)**: ①snapshot に `tab.scrollLeft` / `viewportW` / `viewportH` を追加 ②`applyStateFromTab` / `onAdopt` が `_tabReturnFit` (見ていたページ・寸法) を refreshViewer に 1 回だけ渡す (PDF 未オープンのタブは null = 次に開くファイルの初回 fit を飛ばさない) ③refreshViewer: viewport が離れたときと同寸法なら fit を**再計算せず** presetZoom 済みの倍率のまま + fit-guard の基準寸法 `_fitLastW/H` を今の値に合わせる (unload でスクロールバーが消える等の一時的な寸法変化を ResizeObserver がリサイズと誤認して再フィットしないように)。寸法が変わっていたら (ウインドウ幅変更等) 見ていたページ (`_fitAnchorPageNo` → `fitBasePageNo()`) 基準で再フィット ④横位置: 同寸法 / 固定倍率 → 離れたときの scrollLeft、再フィット時 → 見ていたページを中央 (`viewer.scrollLeftToCenterPage`、β76 と同じ規則のレイアウト計算版)。単一サイズ文書は inner ≦ viewport で scrollLeft が 0 に clamp されるので従来と同じ。**実アプリ検証 (合成 a4 / a3l / mixed、3 タブ)**: A4 p1 幅合わせ → 往復で scrollLeft 166・133% のまま / 横長 p3 幅合わせ 94% → 往復で 94%・p3 のまま / A4 で幅合わせ → 横長 p4 へスクロール → 往復で倍率・横位置とも同じ / 別タブ中にウインドウ幅変更 → 新しい幅で再フィットしページ中央 / 単一サイズ A4 は従来どおり。⚠️ `viewer.js` は NUL バイトを含むため Edit ツールが拒否する → python のバイト列置換で編集した (改行 LF、他は 1 バイトも不変)。test: `tab-scroll-anchor.test.mjs` 6 → 8。
- **v2.0.28-beta.4** = **墨消し入り文書の保存が「上書き保存失敗: Error invoking remote method 'kpdf3:export-pdf-rasterized': Error: Failed to parse PDF document (line:0 col:0 offset=0): No PDF header found」で失敗するバグの修正** (fix `57de491`・release `406763b`、2026-11-13、Windows β 配信 — **実機確認済み 2026-11-13 (ユーザー「確認OK」)**)。**決め手**: pdf-lib のこのエラーは `offset=0` = 入力が**厳密に 0 バイト** (1 バイトでもあれば offset が進む。11 バイトなら offset=11)。workspace DB の source_pdf / inserted_source_pdfs は全件 `%PDF-` 始まりで無傷 → 保存途中で空になる経路を追跡。**根因**: `src/main/redact-source.js` (真の墨消し v2、2026-07-10 `a3707fa`) が `doc.saveToBuffer("garbage").asUint8Array()` を `.slice()` せずに返していた。mupdf の `asUint8Array()` は WASM ヒープ (`HEAPU8.subarray`) へのビューにすぎず、main の `_pendingRedactedSource` に保持している間 (`kpdf3:prepare-redacted-source` → `export-pdf-rasterized` の間) に mupdf が大きく確保して WASM メモリが grow すると ArrayBuffer が detach されて長さ 0 に化ける → `assembleHybridPdf` の pdf-lib load が失敗、修復 retry (`repairPdfBytes`) も空入力は直せず元エラーがそのまま出る。大きい PDF ほど grow しやすい。同種の `asUint8Array()` 素返しは src 内でここだけ (他は `.slice()` / `Buffer.from` 済み)。**安全性**: 失敗時は何も書き込まれない (元ファイル破損・墨消し未適用の出力は起きない)。**修正**: `.slice()` で WASM ヒープ外へ複製 + mupdf Buffer を `destroy()`。test: `vector-redaction.test.mjs` +1 (墨消し後に 64MB 確保で grow させても戻り値が有効 — 修正前コードで fail を確認済み)。**教訓**: mupdf のバッファを関数外へ返す / 保持するときは必ず `.slice()`。
- **v2.0.28-beta.3** = **(a) タブごとの倍率 + 復帰位置をページ基準で復元 / (b) フォーム枠の連動グループ** (fix `bff4167`・feat `8870a9f`・release = 直後の version bump コミット、2026-10-08、Windows β 配信 — **実運用で問題なし → 確認済み扱い (ユーザー判断 2026-12-01「問題がないからいままでスルーしている」)**)。**(a) ユーザー報告**「一つのタブで倍率を変えると別のタブに戻ったときにも適用される」「タブを変えてスクロールして戻ると違うページが表示されることがある」。**根因**: 倍率モード (fit-width / fit-page / 固定%) が renderer のタブ共通変数 `zoomMode` で、`saveActiveTabSnapshot` は `tab.zoom` を保存するが**復元していなかった**。戻ったタブは直前タブの倍率でページを組み、保存していた生 `scrollTop` は倍率違いで別ページを指す (fit-width が先頭ページ幅で再計算される混在サイズ / 回転ページでも同じ)。**対策**: TabState に `zoomMode` / `scrollAnchor` を追加。`applyStateFromTab` で `zoomMode` 復元 + `viewer.presetZoom` (再構築なしで値だけ差し替え → 直後の `load` がその倍率で組む)。復帰位置は `viewer.getScrollAnchor` (viewport 上端が属するページ + ページ内相対位置 + nav pin) を保存し `scrollTopForAnchor` で現在レイアウトに引き直す (`tab-manager.restoreTabScroll`、即時 + RAF + 2RAF は β.94 のまま、pin 中は `scrollToPage` で行き先ページごと、anchor ページ消失時だけ生値 fallback)。新規タブは直前タブの倍率を引き継ぐ (従来の暗黙挙動)。別ウインドウ detach / dock にも乗せた (従来は先頭で開いていた)。既存の setZoom / fit-guard / 回転経路は不変。**(b) ユーザー要望**「フォーム①で入力した内容がフォーム③に自動で入るように」→ 方法 1 (radio の `radioGroupId` と同じ「同じ名前 = 同じ仲間」) を採用 + 「③は別途書き換え可、ただし①を直せば③も揃う」(ユーザー指定)。`form_field` text の `properties.linkGroup`、連動元 = グループ内で Tab 順が最初の枠。連動元 commit → 連動先は全部その値 / 連動先 commit → 伝播なし (別内容にできる)、空で commit → 連動元の現在値に戻る。純関数 `src/renderer/form-link.js` (`planLinkPropagation`)、`overlay-edit.handleTextEditCommit` が `CompositeCommand` で Undo 1 回にまとめる。テキスト枠パネルに「連動:」入力 (配置既定値 / 後付け編集で複数選択にまとめて付与)。描画・出力は各枠の value をそのまま描くので exporter 変更なし。test: `tab-scroll-anchor.test.mjs` 6 / `form-link.test.mjs` 7。
- **v2.0.28-beta.2** = **「編集可能として別名保存」(ADR-0030) — フォーム枠・書き込みを焼き込まず新ファイルで記入を続けられる別名保存 + 元ファイルに別名側の記入が残る事故の根治** (feat `99f4008`・release `cc5a852`、2026-10-08、Windows β 配信 — **実運用で問題なし → 確認済み扱い (ユーザー判断 2026-12-01「問題がないからいままでスルーしている」)**)。**ユーザー報告**「フォーム入力して別名保存したあと、元のファイルを開くと別名側のフォーム入力が表示される」「別名でフォームを保存したいとき、上書きかつ編集可能としないとフォームが維持されない」。**根因**: `form_field` の記入値は元 PDF の workspace の overlay。別名保存は書き込みがあれば必ずラスタ再合成 (焼き込み) でフォーム枠が残らず、フォームを保つ手段が「上書き → 下書き保存」(元 workspace のみ更新) しか無い → 元 workspace に別名側の記入が永続化され、元ファイルを開くと記入済みに見えた。元バイト列をそのまま別名コピーしても fingerprint 一致 (ADR-0007) で同じ workspace を共有するので解にならない (ADR-0026 で fingerprint 再登録 / パス依存キーは却下済)。**対策**: ①`src/backend/editable-copy-bytes.js` `makeDistinctPdfBytes` — mupdf **増分保存**で Info に `/KPDF3EditableCopy <時刻 乱数>` を追記し「同じ見た目で fingerprint だけ違う PDF」を作る (元バイト列は前方一致で温存、200MB 超 / 失敗時は `%%EOF` 後ろにコメント 1 行追記の fallback)。②`src/domain/workspace-clone.js` `cloneWorkspaceAsEditableCopy` — `db.backup` で .kpdf3 複製 → `Workspace.replaceSourceBytes` (source 差し替え、**pages テーブル温存** = 回転・削除・並び順・挿入・しおり・画像アセットそのまま) → 画面の overlay スナップショット + 未確定削除を反映 → predecessor / exports / 暗号化フラグを消す。③main `kpdf3:save-as-editable` (preload `saveAsEditable`): 新バイト列を書く → 複製 → registry 登録。複製失敗時は書いた PDF を消す。④renderer `save-flow.actionSaveAsEditable`: **元タブを「最後に保存した状態」に reset** (Word の Save As 流儀、記入内容は新ファイル側へ) → 新タブで開く。⑤UI: 名前を付けて保存ダイアログに「確定して保存 (既定 = 従来) / 編集可能として保存」ラジオ (書き込みがあるときのみ表示、編集可能選択時は secure / mono を灰色化、永続化なし)、ファイルメニュー「編集可能なまま名前を付けて保存...」(`export-editable`、ラジオ初期選択)。既定を編集可能にしないのは焼き込まれていない新ファイルをそのまま送る事故を避けるため。新ファイルの実体は元 PDF と同じ見た目 (書き込みは乗らない = 下書き同等、確定は新ファイル側で「上書き保存 → 確定」)。既存の確定 / byte-copy / 上書き / 戻せる確定経路は不変。test: `editable-copy-bytes.test.mjs` 5 (node) / `editable-copy-clone.test.mjs` 31 (Electron ランナー 9 本目、元 workspace の overlay・バイト列・fingerprint 不変を固定)。
- **v2.0.28-beta.1** = **途中ページ回転で画面が「ちかちか」してフリーズする問題の根治 + 回転の処理中インジケーター** (fix `fc6042f`・release `4d70f30`、2026-09-10、Windows β 配信 — **実運用で問題なし → 確認済み扱い (ユーザー判断 2026-12-01「問題がないからいままでスルーしている」)**)。ユーザー報告 (2026-09-09)「ページ数の多い PDF の途中のページを回転させようとすると、画面がちかちかしてフリーズする」。**根因 (実アプリ + CDP トレースで確定)**: 回転で横長になった p.150 の幅に fit-width 再適用 (0.943) → `viewer.setZoom` の比率スクロールで現在ページ判定 (v2.0.27 の上端 1/3 probe) が縦長の隣 p.151 に落ちる → 横スクロールバーが消えて clientHeight が変わり `ResizeObserver` 発火 → p.151 幅で再フィット (1.334) → p.150 が画面幅を超えて横バー出現 → 再発火 → p.150 に再フィット → … を **0.5 秒周期で無限往復**。1 周ごとに全ページ再構築 + 重いページ描画 5〜6 枚が走り main / renderer とも CPU 100%・renderer RSS 1.5〜2.8GB 往復・DevTools も応答不能。成立条件は「表示領域の高さ ÷ 3 > 横長ページの高さ (その幅にフィットしたズームで)」= **幅が狭く縦に長い viewer**。ユーザーは PDF を縦回転モニターの全画面で見ているため常態的に成立 (2026-09-10 ユーザー確認)。ページ数は直接原因ではなく再構築コストの増幅要因。**対策 (rotatePageBy / resolveRotationTargets 本体は不変)**: (a) `src/renderer/fit-guard.js` (新規) — fit-width は clientWidth が変わったときだけ再フィット (横バー出没 = 高さだけの変化では再フィットしない)、fit-page は幅か高さ、さらにズームが A,B,A,B と往復したら 2 秒クールダウン (安全網)。(b) `viewer.setZoom` — `scrollToPage` の `_navPin` が有効 (移動後に scroll していない) なら比率スクロールではなく pin ページ先頭に揃える (回転直後に隣ページが current になる入口を塞ぐ。自由 scroll 中は従来どおり比率維持)。(c) 案 1 (ユーザー選択) = `src/renderer/rotate-progress.js` (新規) + renderer.js `runRotationWithIndicator` — 回転の再入ガード (処理中の追加クリックは「回転処理中です」で拒否。合成 300 ページで旧コードは 3 連打 = 再構築 9 回・サムネ全消去 3 回・最終 270° だった)、busy モーダルに段階 (PDF に記録中 → 画面とサムネイル更新中) / 何ページ目 / 経過秒 / % (5 秒超で「大きな PDF は再読込に時間がかかります (秒数が進んでいればフリーズではありません)」)、**「中止して元に戻す」** (未処理ページは回転せず、処理済み・処理中は終わり次第 `rotatePageBy(pageNo, -delta)` で戻す)。ツールバー・メニュー・サムネ右クリック (`initSidebarThumbs` の `rotatePageBy` 注入) の全経路が通る。段階検出は viewer の `kpdf3:pages-rebuilt` 観測のみ。テスト: `fit-guard.test.mjs` (7) / `rotate-progress.test.mjs` (7) を `npm test` に追加、全緑。実アプリ検証 (Linux、300MB・300 ページ合成、以前ループした窓寸法 826×1727): 縦→横回転が 1 回で収束 (ズーム 0.943・現在ページ 150 維持)、連打 2・3 回目は拒否、中止で 0° に復帰、ズーム選択変更で pin ページが先頭に揃い、自由 scroll 後は従来の比率動作。**調査の教訓**: 合成データ + 実アプリ (`--remote-debugging-port` + CDP) で再現 → 事前接続セッションの `Runtime.enable` で `console.warn` トレースを流すと、レンダラーが応答不能でも通知は届く (Debugger.pause は効かなかった)。CDP CPU スロットリング下の停止は「往復が起きやすくなっただけ」でアーティファクトではなかった。**残課題 (未着手)**: main `kpdf3:set-page-rotation` が DB 1 行更新の後に毎回 `reopenActiveDoc()` = ソース PDF 全バイト再読込 + mupdf 再パース + 全ページ再列挙 (300MB で main 停止 1.0 秒、Linux tmpfs)。大容量での「記録中」待ち時間はここが支配的。
- **v2.0.27** = **stable 昇格 (2026-08-29、3 OS)** — β1〜7 の内容そのまま、コード差分なし (release `f6d1cbd`、`releaseType` を `release` に復帰)。昇格判断: β1〜6 は 1 週間の実運用で問題報告なし + β7 は同日実機 OK。v2.0.23 の教訓 (実機未検証の差分を混ぜて昇格 → 全 UI 無反応) に反しない形 = 「β として配信済みの中身だけを stable にする」。Mac/Linux にはこの stable で v2.0.27 系の全変更 (現在ページ判定 / A4 切り取り / 白紙位置 / Cmd+A / 改名) が初めて届く (Mac 実機未確認)。
- **v2.0.27-beta.7** = **「白黒印刷」ボタン/メニューを「印影黒印刷」に改名 + 「文字選択」をアイコンのみボタンに** (feat `3e6164b`・release `92b487e`、2026-08-29、Windows β 配信 — **実機 OK 2026-08-29 → 同日 v2.0.27 stable に昇格**)。ユーザー「白黒印刷ボタンと印刷ボタンの違いが分かりにくい」→ 違いの整理: **白黒印刷 = プリンタの白黒設定ではなく、K-PDF3 の書き込み overlay (テキスト / 日付・文字スタンプ / 印影画像 / 図形 / 吹き出し / フォーム枠) の色を印刷用合成で黒に投影するワンショット** (`actionPrint({mono:true})` → `monoOverlays`、v2.0.14-beta.1 (7) で sticky トグルから変更)。元の PDF の中身はグレー化しない・マーカー (蛍光) は原色維持 (`exporter.js` `drawOverlay` で意図的に monoize しない)・プリンタ設定は触らない (Adobe 経由)。**書き込みが無い PDF では「印刷」と結果が同一**。直接違いが出るのは (a) カラープリンタで赤印影を黒で出したい (b) 白黒プリンタで赤印影が薄く出る事故の回避 (β.88 の原動機)。印刷ダイアログの「カラー/白黒」ラジオは CUPS (Mac/Linux) 専用のドライバ指示で別物 (Windows では非表示)。ユーザー「印影黒印刷ということね」→ 改名指示。変更は `src/renderer/index.html` のみ: メニュー項目 (`data-action="mono-print-toggle"`) と toolbar `#btn-mono-print` のラベル/title (「元の PDF の中身とプリンタ設定はそのまま」を明記)、`#btn-mode-select-text` を `tb-iconlabel` → `tb-icon` にして `<span>文字選択</span>` を削除、title 先頭を「文字選択 — …」に (β146 の » 退避メニューはアイコンのみボタンのラベルを title の「—」より前から自動生成するため)。動作コード・テストは不変 (npm test 16 スイート + Electron ランナー 8 本 fail 0)。
- **v2.0.27-beta.6** = **分割サムネで Ctrl+A (Cmd+A) → 全サムネ選択 + Electron テストランナーの静かな早期終了を修正** (feat `bac2036`・test `2812e43`・release `533ce2b`、2026-08-29、Windows β 配信 — **実運用で問題なし → 2026-08-29 v2.0.27 stable に昇格**)。**(A) Ctrl+A** (ユーザー要望 2026-08-29): 分割パネル表示中、テキスト入力欄以外での Ctrl/Cmd+A で `#split-flow` の全サムネ (白紙等の synthetic 含む・見た目順 = Shift+click が跨げる集合と同じ) を選択し、ステータスバーに「分割サムネ N ページを全選択しました」。`explicit=true` にするので右クリック 保存/印刷/削除 と印刷ボタンの範囲 preselect にそのまま乗る。**実装**: `sidebar-thumbs.js` (`splitThumbSelection` の持ち主) に `selectAllSplitThumbs()` + document レベル keydown。分割モード中はビューア/サイドバーが `display:none` なので、renderer.js の overlay 全選択 (window リスナー、β.107) より先に bubble で拾って `stopPropagation` — 両者は競合しない。通常表示の左サイドバー Ctrl+A は**未実装のまま** (要望があれば同型で追加)。**(B) テストランナー事故 (副産物・重要)**: v2.0.24 で `renderer-load-smoke.mjs` を `ELECTRON_TESTS` の先頭に置いて以降、その BrowserWindow の `destroy()` → Electron 既定の `window-all-closed` → quit (exit 0) で **`npm run test:m1` が smoke の直後に静かに終了し、m1 / m3 / workspace-cleanup / source-encrypted-flag / workspace-portability / stamp-export-import (+ β5 の inserted-page-order) が約 1 か月一度も走っていなかった** (npm test は緑のまま)。`test/electron-runner.cjs` に `app.on("window-all-closed", noop)` を足して runner 自身の `app.exit()` まで生かす。8 本 199 項目は現行コードで全通過 = 隠れ回帰なし。教訓: **npm test が緑でも Electron ランナー分は「=== Result」行が 8 本ぶん出ているかを見る**。**実機確認チェックリスト**: ①分割ビューで Ctrl+A → 全サムネが選択色 (白紙・挿入ページ含む) ②その状態で右クリック 保存/印刷/削除 が全ページ対象 ③白紙ダイアログ等の入力欄にカーソルがあるときの Ctrl+A は文字全選択のまま ④分割を閉じて通常表示の Ctrl+A は従来どおり overlay 全選択。memory [[project_split_ctrl_a_and_runner_fix]]
- **v2.0.27-beta.5** = **未保存の追加ページ (外部 PDF/画像/Word/別ウインドウ D&D) の直後の＋で入れた白紙が、追加ページの前に回り込む** (fix `df1778c`・release `198a324`、2026-08-29、Windows β 配信 — **実運用で問題なし → 2026-08-29 v2.0.27 stable に昇格**)。ユーザー報告「ページを追加した後に、保存せずそのまま追加したページの後に白紙ページを差し込むと、追加ページの前に差し込まれてしまう」。HANDOVER に同件の記録なし → **合成データで再現を確立してから修正** (Workspace を直接叩く再現スクリプト: p1 の後に外部 2 ページ → `-1@1.333 / -2@1.667`、-2 の後ろの＋で白紙 → `-3@1.502` が -2 の**前**に落ちる)。**根因**: 追加ページは β77 の仕組みで**区間を等分した小数 display_order** を持つが、白紙 (`addInsertedPage`) は display_order を持たず `Workspace.getPages` のスロット由来キー `anchor + 0.5 + orderInSlot×0.001` で並ぶため、その間に挟まる。確定保存すると追加ページが source 化されるので「保存前だけ」に見える (複数追加なら 2 枚目の前・1 枚追加なら偶然正しい)。**修正 (afterKey 未指定の旧経路は不変)**: renderer の＋gap が既に持つ `afterKey` (見えている直前ページの key、正=source / 負=synth / 0=先頭) を `kpdf3:add-inserted-page` に同乗 → main が `Workspace.visualGapAfter(afterKey)` (外部 PDF 挿入 `_insertPdfBytesIntoWorkspace` の lower/upper 算出をそのまま抽出した共用ヘルパ、ロジック不変) で隣接 2 ページの orderKey を取り**中点**を `displayOrder` として `inserted_pages.display_order` に保存。store/workspace の `addInsertedPage` に `displayOrder` を追加 (省略時は従来どおり NULL)。サイドバー・分割ビューの両 gap 経路に適用。**テスト**: `test/inserted-page-order.test.mjs` (Electron ランナー登録、12 項目: 旧経路での再現ガード / 修正後の並び / 追加 1-2 枚目の間 / 先頭・末尾・通常ページ間 / 並び替えで slot から離れた追加ページの後ろ / 旧経路の display_order NULL 不変)。⚠️ このテストは beta.6 のランナー修正まで npm test で走っていなかった (単体は `ELECTRON_RUN_AS_NODE=1 npx electron test/inserted-page-order.test.mjs` で通過確認済み)。**実機確認チェックリスト**: ①外部 PDF (2 ページ以上) をサムネ間の＋にドロップ → 保存せず、追加した最後のページの後ろの＋で白紙 → 追加ページの直後に入る ②追加 1 枚目と 2 枚目の間の＋ → その間 ③画像 / Word 追加でも同様 ④分割ビューのサムネ列の＋でも同様 ⑤従来どおり: 先頭の＋ / 通常ページ間 / 最終ページの後ろ / 白紙の後ろにもう 1 枚 ⑥その状態で別名保存 / 下書き保存 / 印刷のページ順が画面と一致。memory [[project_blank_after_added_page_order_fix]]
- **v2.0.27-beta.4** = **A4 サイズに切り取りを「選択した *その* 1 ページだけ」原則に変更** (feat `48a60ac`・docs(adr) `8cdeebe`・release `163200f`、2026-08-25、Windows β 配信 — **実運用で問題なし → 2026-08-29 v2.0.27 stable に昇格**)。ユーザー報告「1 つのファイル中に複数の切り出し可能なページがあるとき、いまはそのすべてのページについて同じ枠の位置で一斉に切り出して、新しくできたファイルは複数の切り出したページを 1 つのファイルにして出力される。選択した『その』ページだけの切り取りを原則にして、対象となるページ全てに適用するのは例外的に明示のときだけにしたい」。**β3 の実装は「ダイアログを開いた時点で全非 A4 ページに初期枠を配る」(そのまま保存 = 全ページ一斉切り取り) だったのを反転**: **①初期枠は右クリックした開始ページ (`primaryPageNo`) にだけ置く** — 他の非 A4 ページは「前/次の対象」で巡回はできるが枠なし = 切り取らない (巡回先で「枠を追加」すれば個別に対象化。ページラベルに「枠 2」/「枠なし: 切り取らない」を表示) **②例外の一括はダイアログ内チェックボックス「同じ枠位置を他の非 A4 ページにも適用する（他に N ページ）」を明示 ON にしたときだけ** (寸法が同じページは枠座標をそのままコピー、A3/B4 混在など違うサイズはそのサイズの既定枠。ON 後に個別ページで手調整したページ = `touched` は 以降の再配布で上書きしない。OFF に戻すと他ページの枠は落ちて「その 1 ページだけ」に戻る。対象が 1 ページの文書ではチェックは無効化) **③出力は「枠を置いたページだけ」の新ファイル** — `composePagesForExport` に枠付きページだけを渡す形 (= `actionSavePagesAsPdf` のページ部分保存と同型。A3 横 1 ページを切れば出力は A4 縦 2 ページだけ)。**副作用として、出力に含まれないページとそのしおりは付いてこない** (部分保存と同じ性質。文書全体を残す構成が要るなら保存前に選ばせる形を追加する余地あり)。1 ページだけ切ったときの初期ファイル名は `元名_pN_A4.pdf` (挿入ページは `元名_insertedN_A4.pdf`、複数ページなら従来どおり `元名_A4.pdf`)。**main 側 (`applyCropFramesToPdf` / `expandPageOrderForCrop`)・`_assembleHybridPdfOnce`・回転ベイク (`rotate-place.js`)・byte-copy は 1 バイト不変** (cropFrames は payload の pages 順で index を引く契約なので、部分集合を渡しても main 側の契約は変わらない。0 枠ページ素通しの経路も残っている)。変更は `src/renderer/crop-a4.js` (原則の反転・propagateFromPrimary / noteFrameEdit / updatePageLabel の追加・保存時の rows 絞り込み)、`index.html` (チェックボックス行 + 説明文)、`style.css` (`.crop-a4-options`)、ADR-0029 §3/§4 の追記のみ。npm test 全 16 スイート fail 0。**実機確認チェックリスト**: ①A3 横ページを右クリック →そのまま「切り取って保存」→ **出力が A4 縦 2 ページだけ** (他ページが混ざらない — 本丸) ②非 A4 ページが複数ある文書で開いたとき、他ページに枠が入っていない (「次の対象 ▶」で回して「枠なし: 切り取らない」表示) ③チェック ON → 他ページに同じ位置の枠が入る / その状態で保存すると全対象ページぶんが 1 ファイルに出る ④チェック ON の後に 1 ページだけ枠をずらす → 他ページは巻き添えにならない・その後に開始ページの枠を動かしても手調整したページは動かない ⑤チェック OFF に戻す → 他ページの枠が消えて開始ページだけになる ⑥巡回して手で「枠を追加」した 2 ページを保存 → その 2 ページぶんだけが出る ⑦回帰 (β3 のチェックリストと同じ): 回転ページ / 吹き出し・マーカー付きページの切り出し位置、A5 の白余白 A4 化、セキュア書き出し・白黒との併用、新タブで開く。memory [[project_crop_a4_feature]]
- **v2.0.27-beta.3** = **A4 サイズに切り取り (ADR-0029) + 「名前を付けて保存」名前欄のクリック選択維持** (fix `054c4dd`・feat `cbbecba`・release `8dee302`、2026-08-24、Windows β 配信 — **実運用で問題なし → 2026-08-29 v2.0.27 stable に昇格**)。**(A) A4 サイズに切り取り (新機能)**: 動機 = ユーザー「A3 横の PDF を A4 縦 2 枚に分割したい」。サムネ右クリック「A4 サイズに切り取り…」→ 文書内の全非 A4 ページ (canonical 寸法が A4 縦 ±2pt でない。A4 横も対象) を 1 ページずつ巡回するダイアログで、**A4 縦固定サイズの枠** (ドラッグ移動のみ・リサイズなし、ページ端/半分位置スナップ) を配置 →「切り取って保存」で**枠 1 つ = 出力 1 ページ**の別ファイルを作り新タブで開く。**元ファイル / workspace は不変** (書き出し系機能として実装 — 可逆確定 / byte-copy / overlay 座標には一切乗らない)。初期枠は **A3 横だけ左右 2 枠** (ちょうど A4 縦 2 枚ぶん)、他サイズは中央 1 枠 +「枠を追加/削除」(B4 横なども 1 枠スタート = ユーザー決定)。A4 未満のページは枠がグレー背景にはみ出して**白余白付き A4 化**。枠 0 のページは素通し。保存はいつもの保存ダイアログ (セキュア書き出し / 白黒トグル付き、初期名 `元名_A4.pdf`)。**実装**: 既存 IPC `kpdf3:export-pdf-rasterized` の payload に `cropFrames` ({pageNo:[{x,y,w,h}]}、canonical top-left pt) を追加し、**組み立て後の後処理** `src/main/crop-a4.js` (`applyCropFramesToPdf`) が embedPage + drawPage で A4 ページに差し替える — **`_assembleHybridPdfOnce` / 回転ベイク (`rotate-place.js`) / byte-copy は 1 バイト不変** (cropFrames 無しの呼び出しは従来と完全同一)。⚠️ 組み立ての verbatim 高速パスは intrinsic /Rotate を持ったままページを運ぶ (sourceRot≠0/userRot=0 等) ため、後処理側が `rotatedSourcePlacement` で /Rotate をベイクしながら配置して吸収 (mupdf ピクセル検証済み)。しおりは `expandPageOrderForCrop` で切り取り後の構成に付け替え (2 枠目以降は null 埋め = 先頭枠に乗せる。pageNo を重複させると Map の後勝ちで最後の枠に乗る罠)。白紙ページ (Contents なし) は pdf-lib embedPage 不可 + **throw が save() まで遅延**するため `page.node.Contents()` の事前チェックで空 A4 に fallback。プレビューは exporter 側 `composeSinglePageCanvas` = 出力と同一描画 (viewer/exporter 二重実装問題を新 UI に持ち込まない)。UI は `src/renderer/crop-a4.js` (循環 import 回避のため actionCropToA4 は renderer.js から sidebar-thumbs へ注入 — v2.0.23 TDZ 事故の教訓)。**(B) 名前欄クリック**: 保存ダイアログを開いた直後は名前欄の stem が事前選択されているが、focus 済み input へのクリックの mousedown 既定動作 (キャレット配置) で選択が即解除されていた → ワンショットフラグで**最初の 1 クリックだけ既定動作を吸収し、2 クリック目から通常動作** (`file-browser.js`。タイプ後 / blur 後は吸収しない。別名保存 / 画像書き出し / ページ保存 / 分割保存の全経路共通)。テスト: `test/crop-a4.test.mjs` 5 件 (A3 左右分割 / /Rotate=90 ベイク / A5 余白 A4 化 / 素通し + pageOrder 展開 / 入力正規化 — mupdf ピクセル検証)、npm test 全 16 スイート fail 0 (renderer-load smoke 含む)。**実機確認チェックリスト**: ①A3 横 → そのまま「切り取って保存」で左右ぴったり 2 枚 (本丸) ②枠ドラッグ / スナップ / 追加・削除の操作感 ③スキャン由来の横向きページと、アプリで回転させたページの両方で切り出し位置が枠と一致 (経路が別) ④吹き出し・マーカー付きページが枠どおりに切れる (WYSIWYG) ⑤A5 → 白余白付き A4 ⑥しおり付き文書で飛び先維持 ⑦セキュア書き出し / 白黒との併用 ⑧名前欄: 開いた直後クリック → 選択維持、再クリック → カーソル配置、先にタイプ → 従来どおり。memory [[project_crop_a4_feature]]
- **v2.0.27-beta.2** = **現在ページ判定の両端規則 — 文書末尾が見えていれば最終ページ / 先頭が見えていれば 1 ページ目** (fix `0798e3a`・release `c30bf06`、2026-08-22、Windows β 配信 — **末尾項目は実機確認済み 2026-08-22 OK「ちゃんと最終ページにスクロールしたときにサムネの選択が最終ページになった」、他項目も実運用で問題なし → 2026-08-29 v2.0.27 stable に昇格**)。beta.1 実機報告「最終ページを末尾まで表示させてもサムネの選択 (紺色の現在枠) が最終ページにならない」。**根因**: 最下部 clamp では最終ページ下端が viewport 下端に張り付く (`.viewer-container` は `padding: 16px 0`) ため、最終ページの高さが viewport × 2/3 未満 (横長ページ・縮小表示・縦長画面) だと beta.1 の 1/3 probe が前ページに落ちる。beta.1 の fallback は「probe が全ページより下」しか拾っていなかった。対称に、先頭ページが viewport × 1/3 より低い縮小表示では scrollTop=0 でも 2 ページ目が current になる穴もあった。**修正** = `currentPagePos` (`src/domain/page-registry.js`) に両端規則を追加: ①scrollY ≤ 0 → 1 ページ目 ②scrollY + viewportH ≥ totalHeight かつ最終ページが viewport に掛かる → 最終ページ (これ以上 scroll できない以上、末尾を見ているとみなす) ③それ以外は probe 判定。**viewer.js は不変**。`test/page-registry.test.mjs` [13] に短い最終ページ (842/842/200、viewport 900 の clamp) の再現 (旧規則 `visiblePageRange` = 2 ページ目 / 新規則 = 3 ページ目) を追加、npm test 全スイート fail 0。注意: サムネの**紺色背景** (`.is-current`) が scroll 追従する「現在ページ」、**破線枠** (`.is-selected`) は Ctrl/Shift クリックの「選択」で scroll では動かない (従来どおり)。
- **v2.0.27-beta.1** = **「現在ページ」判定を viewport 上端基準 → 上端 + 高さ 1/3 の点に変更 + scrollToPage の pin を全件に拡大** (fix `791727e`・release `0e1d5b3`、2026-08-22、Windows β 配信、**`releaseType` を `prerelease` に戻した** — **実機: 末尾で最終ページにならない報告 → beta.2 で修正。他項目も実運用で問題なし → 2026-08-29 v2.0.27 stable に昇格**)。ユーザー報告「しおりを付ける時や 1 ページだけ回転させようとしたとき、選択されていたページが一つ前のページであることがよくある」→「紙のどのあたりまで scroll したとき current になるのか」の確認依頼から。**旧規則** (v1 から不変): current = **「viewport 最上端に掛かっているページ」** (`visiblePageRange().first`、scroll listener は rAF キャッシュ `_currentPage`、回転は同期読み `visiblePageNow()`、どちらも同規則) — 前ページの下端が画面上端に 1px でも残れば前ページのまま = 次ページの本文を読み始めていても current は前ページ。ページ間 8px の隙間は次ページ側。25-beta.3 / 23-beta.3 の clamp 修正は特殊ケース対処で規則自体は触っていなかった。**規則変更の影響範囲 (事前調査、`viewer.currentPage` / `visiblePageNow` / `onPageChange` の全消費者)**: しおり追加 (`bookmark-pane.js`) / 回転ターゲット `resolveRotationTargets` / 分割サムネ自動選択 (25-β2) / 印刷ダイアログ「現在のページ」+ 初期値 / 画像書き出し「現在のページ」/ 別窓ポップアップ / Ctrl+V フォールバック (`activePage`) / ステータス N/M・Ctrl+G 初期値 / 左サムネ現在枠 (`highlightCurrentThumb`) / メニュー前・次有効判定 / fit-width・fit-page の基準ページ (β76 `recenterCurrentPageHorizontally`)。**壊れやすい所**: 前/次・Ctrl+G・ページ番号入力は `scrollToPage(N)` = N の上端を viewport 上端に揃える作りなので、判定点を下げるとページ高さ < viewport × 1/3 の縮小表示で current が N+1 になり「次へ」で 1 ページ飛ぶ / 入力と表示が食い違う。**採用案** (「viewport 中央のページ」「最大面積のページ」は scrollToPage との整合が崩れるため不採用): ①`src/domain/page-registry.js` に純関数 **`currentPagePos(layout, scrollY, viewportH, probeRatio)`** を新設 (probeRatio=0 が旧規則と等価。`visiblePageRange` 自体と既存テストは不変)。viewer.js の scroll listener と `visiblePageNow` が **`CURRENT_PAGE_PROBE = 1/3`** で同じ関数を使う (β10 の「同期 scrollTop 読み」は不変 = 速い scroll 直後の回転レース耐性維持。**2 箇所は必ず同じ規則にすること**) ②25-beta.3 の `_clampPin` (最下部 clamp 専用) を **`_navPin`** に改名し、`scrollToPage` 全件で「行き先ページが見えていれば current として採用・pin し、scrollTop がそこから動くまで維持」に拡大 — サムネクリック / 前・次 / Ctrl+G / しおり / 検索ジャンプ / 回転後の復帰 (`scrollToPage` 呼び出し 16 箇所すべて) が縮小表示でもずれない。手 scroll で即・通常判定へ戻るのは従来どおり、クリック anchor 破棄の副作用も維持。**体感**: 前ページの尻尾が画面上 1/3 より上に消えた時点で次ページが current (前ページの最後の数行を読んでいる間はまだ前ページ)。**描画 (IntersectionObserver) / exporter / 保存 / 印刷パイプライン / `rotatePageBy` / byte-copy は 1 バイト不変**。旧挙動に戻すなら `CURRENT_PAGE_PROBE = 0` (両端規則を除き等価)。テスト: `test/page-registry.test.mjs` [11]〜[14] (旧規則等価性 / 1/3 規則 / 末尾規則 / 隙間・400 ページ) 追加、npm test 全スイート fail 0 (renderer-load smoke 含む)。**実機確認チェックリスト**: ①次ページ本文を読み始めた状態でしおり追加 / ↺↻ → そのページに乗る、N/M も一致 (本丸) ②尻尾が画面上 1/3 以上残っていればまだ前ページ ③前/次連打・Ctrl+G・ページ番号入力が 100% と縮小表示 (50% 以下、ページが画面の 1/3 未満) の両方で行き先と N/M 一致・1 ページ飛ばない ④最終ページ: サムネクリック → N/N、分割 → 最終ページ選択、回転 → 最終ページ (25-β3 回帰)、手で最下部まで scroll → 最終ページ (**beta.1 では NG → beta.2 で修正・実機 OK**) ⑤回帰: サムネクリック後に大きく scroll → 回転が見ているページに乗る / 左サムネ枠の追従 / 分割自動選択 / 印刷「現在のページ」/ Ctrl+V 先 / A3・A4 混在 PDF の fit-width 中央寄せ。
- **v2.0.26 (stable、3 OS)** = **v2.0.25-beta.1〜3 + v2.0.26-beta.1〜4 の昇格** (2026-08-20、release コミットで `releaseType` を `release` に復帰)。全 7 本をユーザーが実機で確認してから昇格 (v2.0.23 の教訓を遵守)。内訳は上記「現在のバージョン」参照。
- **v2.0.26-beta.4** = **タブが増えて見切れたとき、見切れたタブを選べるように** (fix `27882ac`・release `ff8cb5f`、2026-08-20、Windows β 配信 — **実機確認済み 2026-08-20 OK → v2.0.26 stable に収録・クローズ**)。ユーザー報告「タブが増えて見切れるようになった時、見切れたタブが選択できない」。**原因**: `#tab-list` は `overflow-x: auto` だがスクロールバーをユーザー要望で非表示にしており (`scrollbar-width: none` / `::-webkit-scrollbar { display: none }`)、縦ホイールは横スクロールに変換されないため、溢れた右端のタブに届く手段が Shift+ホイール以外になかった (新規タブは右端=画面外に生まれる)。**対処 (`src/renderer/tab-manager.js` 末尾の「Tab-bar overflow」節 + `index.html` / `style.css`、既存のタブ DOM・D&D 並び替え・別ウインドウ経路は不変で追加のみ)**: ①タブ列上の縦ホイール → 横スクロール (deltaX 優勢ならネイティブに任せる) ②`renderTabBar` のたびに `scrollActiveTabIntoView()` (bounding rect 差分で list の scrollLeft だけ動かす、祖先はスクロールしない) ③溢れているときだけ `◀ ▶` スクロールボタン (端で disabled) と `▼`「すべてのタブ」一覧メニュー (`#ctx-tab-list`、✓=現在 / ●=未保存、ボタン直下に右寄せ) を表示 — `updateTabOverflowUi()` は scroll / ResizeObserver (rAF 遅延) / render で更新、表示判定は「ボタン表示状態で収まるか」の厳しい側なので振動しない ④タブ D&D 中に list の端 28px 内で自動スクロール。**落とし穴**: `#tab-list` は `#tab-bar` の直接の子を維持すること (renderer.js `reportTabBarRect` が `list.parentElement` を .tab-bar として読む、B3-γ の別ウインドウ dock 判定に使う) / `[hidden]` な button は 98.css の display に負けるので `display: none !important` を明示 / `◀ ▶` は smooth ではなく即時スクロール (非表示ウインドウでは smooth が進まず、Win9x 風には不要)。**検証**: `npm test` 全通過 + WSL の Electron で index.html を実ロードし 30 タブ溢れ → ボタン表示 / ホイール / ▶ / 端の disabled / ▼ 開閉 / タブ削減でボタン消失を自動確認。
- **v2.0.26-beta.3** = **確定/別名保存で workspace しおりが 0 件のとき、元 PDF の /Outlines を書き戻す** (fix `8b9abf0`・release `1f3179d`、2026-08-18、Windows β 配信 — **実機確認済み 2026-08-20 OK → v2.0.26 stable に収録・クローズ**)。beta.2 の実機 OK 後に残していた穴を、ユーザー決定「**しおりを意図的に全部消す運用は無い**」を前提に塞いだもの。**構造**: `export-pdf-rasterized` は workspace しおりが 0 件だと /Outlines の write-back を丸ごとスキップする設計だったが、**pdf-lib 再合成は元 PDF の /Outlines を運ばない** — つまり 0 件のまま確定するとファイルからしおりが消える。beta.2 の事故 (下記) で助かったのは、確定元のマスター workspace にしおりが 38 件残っていたからにすぎない。0 件の実態は「取込前」か「取込失敗」しかないので、**元 PDF のしおりをそのまま書き戻す**。**副作用**: 全消し → 保存で復活する (上記ユーザー決定により許容、コード内にも明記)。**実装**: ①`outlineToFlatBookmarks()` (`src/backend/pdf-outlines.js`) = OutlineNode 木 → `addFlatOutlinesToPdf` が食う flat 形 (ページ無し見出しは親のページを継承 = renderer の手動［取込］と同じ規則) ②`readSourceOutline(ws, {preferQpdf, bytes})` (main.js) にしおり読取を集約し get-outline IPC と保存経路で共有。**保存経路は `preferQpdf: true`** — 出力 PDF を抱えたまま 700MB の確保を試すのは危険なので、サイドカー実体があるときは安い qpdf から入る。既に読んである `sourceBytes` を渡して再読込も回避 ③元しおりが削除ページを指す場合は既存の prune + 子繰り上げ規則がそのまま効く。`test/outline-rescue.test.mjs` 5 件追加 (往復一致 (階層 + CJK) / **救済しないとしおりが消えること自体の見張り** / 削除ページの繰り上げ / 境界)。npm test 全スイート fail 0 (skip 1 は既存)。**実機確認チェックリスト**: ①しおり入り PDF を開いて**すぐ** (しおりタブを見ずに) ページ追加 → 上書き確定 → Adobe でしおり全件生存 ②741MB の実機ファイルでも同じ ③しおりをリネーム/追加してから確定 → **その編集内容が**出力に載る (救済が編集を上書きしていない) ④しおりを何件か削除して確定 → 削除分は消えたまま (0 件でない限り救済は発動しない) ⑤回帰: 元からしおり無しの PDF の確定 (余計なしおりが生えない) / 別名保存 / byte-copy (無編集の上書き)
- **v2.0.26-beta.2** = **巨大 PDF でしおりが「全部消えた」ように見える問題 — /Outlines 読取の qpdf fallback + 失敗の可視化** (fix `8911373`・release `0c152a7`、2026-08-18、Windows β 配信 — **実機確認済み 2026-08-18 OK → クローズ**)。**実機事故**: 741MB の記録 PDF (裁判所謄写) にページ追加 → 上書き (確定) 保存 → しおりが全件消えて見え、［編集に戻す］も `malloc (740227416 bytes) failed`。**しおりは実際には消えていなかった** — 保存ファイルの /Outlines 38 件も、確定元のマスター workspace (`20260717-210228_bdd46b7d`) の bookmarks 38 件も無傷で、消えたのは確定後の新フラット workspace の表示だけ。**根因は 1 つ**: 元 PDF を丸ごと Buffer に読み、さらに mupdf の WASM ヒープへコピーする経路が 700MB 級で OOM する。確定後の自動取込 (`autoImportOutlinesIfEmpty` → `getOutline` → `extractOutline`) がこの OOM で**無言失敗** (console.warn のみ) → workspace しおり 0 件 → ペインは書き戻された /Outlines のフォールバック表示に落ち、しおりを 1 件足した瞬間に「全部消えた」状態になる (v2.0.23-beta.1 で直した症状の再来だが穴は別: 前回=自動取込を呼んでいない / 今回=呼んでいるが落ちている)。`restore-editable-master` も `openPdfDocument(bytes)` で同じ壁。**対策 (2 段構え)**: ①**逃がす** — `kpdf3:get-outline` を try/catch し、mupdf が落ちたら同梱 qpdf にファイル経路で読ませる (`src/main/qpdf-outline.js`、`--json=2 --json-key=outlines`)。qpdf は逐次読みなのでメモリを食わず、**実機の 741MB でも 0.1 秒で 38 件**を復元。`Workspace#getSourcePath()` を追加 (β.134 サイドカー実体の解決、getSourceBytes と同じ stale-path 救済つき)。既存 mupdf 経路は不変で throw 時だけ通る追加分岐 ②**黙らせない** — `autoImportOutlinesIfEmpty` が `{ok, imported, error}` を返すようにし、確定保存後 (save-flow) と PDF オープン時 (renderer) の両方で失敗をステータス表示。`refreshBookmarks` も throw を握って「(しおりを読み取れませんでした)」を出す (**無言 0 件はしおり消失と見分けが付かない**、が今回の教訓)。［編集に戻す］の OOM も生エラーではなく「他のタブを閉じて再起動し、開いた直後に再試行」の案内文に。`test/qpdf-outline.test.mjs` 5 件追加。**消えたしおりの復旧レシピ** (同種事故が起きたとき): アプリ終了 → qpdf `--json=2 --json-key=outlines <保存ファイル>` でしおりを吸い出し → 該当 workspace の `bookmarks(id,parent_id,title,page_no,sort_order)` へ直接 INSERT (実施前に .kpdf3 を退避)。今回はこれで 38 件を復元し、実機で確認済み。**残していた穴 (0 件のまま再確定するとファイルからしおりが消える) は beta.3 で対処**
- **v2.0.26-beta.1** = **OCR 済み PDF のテキスト選択・コピー (文字選択モード) + マーカー「範囲」タイプの I-beam カーソル化** (feat `4b59e9f`・release `a3e89ac`、2026-08-08、Windows β 配信 — **実機確認済み 2026-08-20 OK → v2.0.26 stable に収録・クローズ**)。ユーザー要望「OCR された PDF を選択してコピーできるようにしたい」。ページは canvas (画像) 描画のため従来は文字を選択できなかった。**ユーザー決定 2 点**: ①対象は「すでに OCR 済みの PDF」のみ (アプリ内 OCR 機能は作らない — スキャン PDF の文字認識は別プロジェクト級) ②操作はツールバー「文字選択」ボタンで切替 (常時有効は既存クリック操作と衝突するため不採用)。**方式 = pdf.js textLayer と同じ透明テキストレイヤー** (追加パッケージなし — mupdf 1.27.0 同梱の structured text を使用): `backend/mupdf-text.js` (新規) の `extractPageTextLines` が行単位 box を **fitz 空間 (post-/Rotate・page bounds 左上原点 = pixmap と同一空間)** で返し、main `kpdf3:get-page-text` (render-page と同じ activeForEvent 流儀、synthetic page は空)、`renderer/text-select.js` (新規) が `placementMode "select-text"` でページ canvas の上に透明文字レイヤーを構築。**設計要点**: 可視ページのみ IntersectionObserver で構築・pageNo キーで cache (point 座標なので zoom 非依存、タブ切替/PDF 差し替えは refreshViewer の reset で破棄) / userRotation は canvas 描画と同じ「中央合わせ + rotate」でレイヤーごと回すので回転ページでも位置一致 / 行 = block 要素なので複数行コピーに改行が入る / 実測幅→bbox 幅の scaleX で当たり位置補正 / 縦書き行 (wmode=1) は writing-mode: vertical-rl の簡易対応。**UI**: コピーは Ctrl+C (選択中は overlay コピーより優先で native に譲る分岐) と右クリック「選択テキストをコピー」(選択中のみ表示)、右クリックメニューに「テキスト選択」も追加、Esc で解除。モード中は `.overlay` を pointer-events: none にして文字ドラッグ優先 + オプションバー非表示。**墨消し済みページは文字が物理削除済み (β.85 真の墨消し) なのでコピーで漏れない**。未 OCR ページは選択対象が無いだけでエラーにしない。**既存経路への変更は viewer.js `_buildPageDoms` 末尾の `kpdf3:pages-rebuilt` CustomEvent 通知 1 行のみ — exporter / 保存 / 印刷 / 回転 / byte-copy は 1 バイト不変** (表示専用の追加レイヤー)。同乗: マーカー「範囲」(行で塗るタイプ) のカーソルを crosshair → I-beam に (`syncMarkerCursor`、行を狙う操作のため。「直線」は crosshair のまま、マーカーモード中の種類切替にも追従)。テスト: `test/mupdf-text.test.mjs` 3 本 (フラット bbox / Rotate90 空間 / テキストなし) を npm test チェーンに追加、全スイート fail 0 (renderer-load smoke 含む)。**分割ビュー・別窓ポップアップは v1 対象外** (本体ビューアのみ。要望が出たら拡張)。**実機確認チェックリスト**: ①OCR 済み PDF で文字選択 → Ctrl+C → メモ帳貼り付け (文字化け・脱落) ②選択ハイライトの位置ずれ (ズーム 50/100/200%) ③回転ページでの選択位置 ④モード中に誤配置しない / 解除後は従来どおり配置できる ⑤タブ切替直後に前 PDF の文字を拾わない ⑥回帰: 印刷・別名保存・確定保存・サムネ (経路不変だが各 1 回) ⑦マーカー「範囲」= I-beam /「直線」= crosshair、種類切替で即追従
- **v2.0.25-beta.3** = **最終ページが「現在ページ」になれない問題の解消** (fix `a2b9889`・release `01a7f4f`、2026-08-02、Windows β 配信 — **実機確認済み 2026-08-20 OK → v2.0.26 stable に収録・クローズ**)。beta.2 実機 OK 後のユーザー報告「最終ページを選択して分割画面に行けない・最終ページだけの回転ができない (前からの不具合かも)」。**根因は v2.0.23-beta.3 と同じ最下部 clamp**: viewport より背の低い最終ページはスクロールがページ先頭に届かず、現在ページ判定 (= viewport 最上部) が 1 つ前のまま — つまり**最終ページは構造的に current になれなかった**。v2.0.23-beta.3 は回転ターゲット側だけ症状回避したが、beta.2 の分割自動選択が `viewer.currentPage` を使うため前ページを選択し、さらに `resolveRotationTargets` は分割選択を最優先するので**分割画面での回転も前ページに乗る**形で顕在化 (縮小表示では最終ページ以外でも起きる)。**修正**: ①`viewer.scrollToPage` に **`_clampPin`** — clamp で届かなくても行き先ページが見えていれば current に採用して onPageChange 発火し、scrollTop がその位置から動くまで scroll listener の「最上部ページ」巻き戻しを抑止 (クリック anchor 破棄の既存副作用は維持)。`visiblePageNow` も pin を尊重 (**同期 scrollTop 比較なので β10 の「scroll 直後 rAF 未反映」レース耐性は不変**。手でスクロールした瞬間に通常判定へ戻る)。unload でクリア。サムネクリックだけでなく **PageDown / Ctrl+G / しおり / 検索ジャンプで最終ページへ行く経路も同時に直る** ②分割自動選択 (beta.2) に v2.0.23-beta.3 と同規則の保険: 単一のサイドバー選択が viewport 内に見えていれば current より優先 (複数選択・画面外 stale 選択は従来どおり無視)。**`rotatePageBy` / `resolveRotationTargets` 本体は 1 バイト不変** (回転系不動ルール)。npm test 全スイート fail 0。**実機確認チェックリスト**: ①最終ページを左サムネクリック → ステータス N/N + 現在枠が最終ページ ②その状態で分割ボタン → 分割側で最終ページが選択・中央表示 ③分割のまま回転 → 最終ページだけ回る ④分割に行かず回転 → 最終ページだけ回る (v2.0.23-beta.3 回帰) ⑤PageDown 連打 / Ctrl+G 最終ページ指定 → N/N ⑥回帰: 最終ページから手でスクロールで戻る → 現在ページ表示が追従して戻る (pin 解除) / 中間ページのサムネクリック / 複数選択一括回転 / 縮小表示でサムネクリック → クリックしたページが current
- **v2.0.25-beta.2** = **分割サムネを開いたとき、いま見ていたページを選択して中央に表示** (feat `672c409`・release `9dad091`、2026-08-02、Windows β 配信 — **実機確認済み 2026-08-02 OK「問題なく実行できている」→ クローズ**)。ユーザー要望「スクロールで見ていたページを、分割サムネ移行時に選択してその位置を表示してほしい」。`actionSplitSave` の rebuildSplitUI 後に**追加分岐**: `viewer.currentPage` のサムネを `splitThumbSelection` に単独選択 (plain クリックと同じ非明示選択 = 前セッションの explicit 残りもリセット) + `scrollIntoView (block: center)`。observer 生成前にスクロールするので、見ている位置のサムネから優先生成される副次効果あり。`refreshSplitView` (split 中の再構築) は従来どおり選択復元のみで不変。**仕様上の注意**: 選択の意味は plain クリックと同一なので、分割を開いた直後に印刷するとそのページ 1 枚が「分割画面選択」として preselect される (範囲欄に表示されるので気付ける。違和感が出たら「自動選択は印刷 preselect に乗せない」調整が可能)。→ **最終ページで前ページが選択される問題が発覚 → beta.3 で修正**。npm test 全スイート fail 0。
- **v2.0.25-beta.1** = **ページ跨ぎスクロールのカクつき軽減** (fix `4ff2c29`・release `073f9b7`、2026-08-02、Windows β 配信 — **実機第一印象「だいぶいい」(同日ユーザー明言) → 様子見中、問題なければ stable 昇格**)。ユーザー報告「ページを跨ぐ際に一瞬カクつく・止まる」— HANDOVER に前例のない未着手領域。**根因は「境界を跨ぐ瞬間」に重い処理が 2 系統重なる構造**: (A) ページの遅延 render が rootMargin 200px のため境界直前に始まり、`putImageData` が数十 MB のピクセルバッファ (画質 high = 2×DPR オーバーサンプルで A4 20〜30MB 級) を renderer メインスレッドで同期コピー — 初見ページを下へ読み進めるとき毎回発生 (B) `_currentPage` が切り替わった瞬間の `onPageChange` → `highlightCurrentThumb` の `scrollIntoView` (同期レイアウト強制 + サイドバー側サムネ遅延 render の IPC 連鎖) — 既読ページ間の跨ぎでも毎回発生。**修正 3 点 (すべて表示専用経路 — exporter / compositePage / 回転系 / 印刷は 1 バイト不変)**: ①`_ensureRendered` (viewer.js) の `putImageData` → **`createImageBitmap` + `drawImage`** (デコードは別スレッド・描画は GPU、回転ページの offscreen バウンスも解消。await 追加に伴い「ページ div が差し替わっていたら stale 結果を捨てる」ガード追加 — 捨てないと開き直し後の canvasEls に幽霊 canvas が残り空白ページになる) ②`ROOT_MARGIN` 200px→**1600px** (高 zoom の A4 ≈1300px でも 1 ページ強先に render 開始。canvas は破棄しない設計なので定常メモリ不変) ③`highlightCurrentThumb` (sidebar-thumbs.js) の scrollIntoView を **150ms debounce** (ハイライト自体は即時、追従スクロールだけ連続切替が落ち着いてから 1 回。タブ復帰 / F4 の中央寄せは switchSidebarTab 等が直接 scrollIntoView する別経路 = 不変。v2.0.23 の TDZ 事故を踏まえ timer 変数は関数より前に宣言)。npm test 全スイート fail 0 (renderer-load smoke 含む)。**実機確認チェックリスト**: ①初見の長い PDF を下へ連続スクロール → 跨ぎのカクつき減 (本丸) ②既読ページ間の上下往復 ③スクロール停止後にサムネハイライトが追従 (ワンテンポ遅れて動くのが新仕様) ④回帰: 回転ページの表示向き / ズーム・画質変更後の再描画 / 罫線抑制 ON 表示 / サムネタブ復帰・F4 の中央寄せ (従来どおり即時) / 別 PDF を開き直した直後に空白ページが出ないか ⑤印刷・保存・FAX は経路不変だが普段の操作で各 1 回
- **v2.0.24 (stable、3 OS)** = **v2.0.23 の全 UI 無反応 (「ファイルが開かない」) の緊急 patch** (fix `a77a60b`・release `98088ec`、2026-08-01、**実機 OK 同日**)。**根因**: beta.5 (`1522b15`) が sidebar-thumbs.js のモジュールトップレベルに追加した `let ctxThumbSelection = sidebarThumbSelection;` (88 行目) が、ファイル末尾 1073 行目で宣言される `export const` を **TDZ 中に参照 → ReferenceError → renderer の単一 module graph (index.html → renderer.js のみ) 全体が評価失敗**。窓は出るが全操作無反応 (3 OS とも)。98 風更新ダイアログも renderer 表示のため **autoUpdater でも自己復旧不能** (ヘルプ > 更新を確認も無反応に見える) — 復旧は installer の手動実行。ブラウザ DL がセキュリティで弾かれる場合は WSL から `gh release download` で Downloads に直置き + latest.yml の sha512 照合が有効だった。**修正** = `null` 初期化 + dispatch 側 `?? sidebarThumbSelection` fallback の最小変更 (関数実行時なら宣言済みで TDZ 無し。beta.5 の機能 = 分割側複数選択の右クリック 保存/印刷/削除 はそのまま)。**すり抜けた構造的原因 → 再発防止**: ①**CI に renderer をロードするテストが皆無だった** (node --test 系は関数単位 import、test:m1 は main プロセス専用ランナー) → renderer.js 末尾に module-load sentinel (`window.__rendererLoaded`) を追加し、実 BrowserWindow で本番同一 webPreferences の index.html をロードして graph 完走を assert する **`test/renderer-load-smoke.mjs` を electron-runner 先頭に新設** (導入時にバグあり状態で本番と同一の ReferenceError を捕捉 → 修正後にパス、の有効性検証済み。以後この事故クラスは push ごとに 3 OS CI で自動検知)。②beta.5/6 が実機未走行のまま当日昇格し、**実機初走行 = stable 更新の瞬間**になった → **運用ルール: β は最低 1 回実機で触ってから昇格する** (PDF を 1 つ開くだけの 1 分確認で防げた)。memory [[v2023-beta-status]]
- **v2.0.23 (stable、3 OS — ⚠️ 欠陥版、v2.0.24 で置換)** = **β1〜6 の昇格** (2026-08-01)。内訳: beta.1=確定保存後のしおり自動取込 / beta.2=Electron 42.7.1 + better-sqlite3 12.11.1 / beta.3=回転ターゲット修正 / beta.4=サムネ右クリック印刷 / beta.5=分割サムネ右クリック複数選択 / beta.6=回転吹き出し誤軸フィット。Mac/Linux へは本 stable で β1〜6 の内容が初配布 (Electron 42 化含む — Mac は自前アップデータ、Linux は deb 自動更新)。`releaseType` を `prerelease`→`release` に戻した (次の β で再度 `prerelease` へ)。
- **v2.0.23-beta.6** = **回転済み吹き出しの自動フィット誤軸スナップを先回り修正** (fix `5a70e1d`・release `949b149`、2026-08-01 — 実害報告前のユーザー依頼「不具合が出ないうちに解消したい」)。v2.0.13-beta.3 で記録した未対応エッジ。**契約** (viewer 回転 textNode / exporter drawOverlay): rotation 90/270 の overlay は canonical w/h が回転後の外枠、本文は回転前 (natural) frame = 縦横入替で折り返す。ところが overlay-edit.js の自動フィット 3 経路が全部直立前提で canonical w を折返し幅に使っていた — ①`handleOverlayResizeEnd` (リサイズ後スナップが誤軸) ②`fitCalloutBox` (options bar のフォント/サイズ変更後の自動拡大が誤軸) ③`handleTextEditCommit` (直立エディタの可視サイズを転置せず保存 = 縦横転置。**調査中に判明した同族の未記録バグで、回転済みテキスト枠にも同じ穴 — 同時修正**)。修正 = isVert (90/270) のときだけ natural frame で採寸→canonical に転置する追加分岐。**rot=0/180 は従来式と同値で不変** (回帰テストで固定)。描画側 (viewer/exporter) は v2.0.13-beta.3 で修正済みのため不変更。`test/callout-rotation-fit.test.mjs` 10 件新設 (stub canvas は text-layout-measure と同じ規約)、npm test 全 13 スイート fail 0。実機で見る場合: ページ 90° 回転で吹き出し本文が縦に流れる状態を作り、リサイズ縮小→正しい向きで最小に戻る / フォントサイズ変更→本文方向に拡大 / 本文編集確定→枠が転置しない、＋無回転の吹き出し回帰。
- **v2.0.23-beta.5** = **分割サムネ右クリックの 保存/印刷/削除 が分割側の複数選択を拾うように** (fix `1522b15`・release `1fe46a0`、2026-08-01)。⚠️ **この fix にモジュールレベル TDZ 参照が混入しており、実機未検証のまま stable 昇格した結果 v2.0.23 が全 UI 無反応になった (v2.0.24 エントリ参照)**。機能自体は v2.0.24 で健在。beta.4 の既知仕様 (複数選択判定がサイドバー選択のみ) を、ユーザー要望「左サムネも分割サムネも同じ操作感を期待している。メニューがあるのに機能が異なるのは違和感」で解消。右クリックメニュー自体はサイドバー/分割で共有のまま、`attachThumbContextMenu` に選択セット引数を追加 (**default = sidebar で従来経路は不変**)、split-view 側の呼び出しだけ `splitThumbSelection` を渡す追加分岐。メニューを開いた列の選択で 保存/印刷/削除 のラベルと対象を決める (Del キーが既に per-context な `deleteSelectedPages(state)` と同じ型)。セマンティクスは左サムネと同一 (右クリックページが選択に含まれれば選択全体 / 含まれなければ 1 ページ)。印刷本体・`actionSavePagesAsPdf`・Adobe `/p` 経路は不変。npm test 全 12 スイート fail 0。
- **v2.0.23-beta.4** = **サムネ右クリックに「このページを印刷…/選択した N ページを印刷…」を追加** (feat `bb527ec`・release `ce35201`、2026-07-27、Windows β 配信 — **実機確認済み 2026-08-01 OK → クローズ**)。ユーザー要望「選択ページの PDF 保存に加えて印刷も右クリックから」。メニューは「PDF として保存…」の直下、**save-page と同じ複数選択セマンティクス** (右クリックページがアクティブな複数選択に含まれるなら選択全体 / それ以外はクリックした 1 ページ — プレーンクリック 1 ページや選択外ページの単独印刷がこれで確実にできる。ツールバー印刷の従来絞り込み = 2 ページ以上 or Ctrl/Shift 明示 1 ページ (v2.0.14 の `_sidebarSelectionUsable`) は不変)。実装 = `actionPrint({forcePages})` を print-flow.js に**追加分岐** (指定時は split/sidebar 選択の推測をスキップして明示リストを preselected に採用 — 右クリックは選択状態を変えないため推測では表現できない)、以降は既存 Adobe `/p` 経路 (案 D) / legacy ダイアログにそのまま流れる = **印刷本体・白黒・FAX・下敷きは 1 バイトも不変**。配線は S6 callback 注入 (initSidebarThumbs に actionPrint)。⚠️ 既知の仕様: split-view サムネの右クリックでも同メニューが出るが、複数選択判定は**サイドバー選択のみ**参照 (既存の保存/削除項目と同じ) — split の複数選択印刷は従来どおりツールバーで (→ **beta.5 で解消** — 分割側の複数選択を拾うようになった)。npm test 全 12 スイート fail 0。**実機確認チェックリスト**: ①右クリック「このページを印刷…」→ Adobe ダイアログで対象がそのページのみ ②Ctrl/Shift 複数選択 → 選択内サムネ右クリック → ラベル「選択した N ページを印刷…」で N ページ対象 ③複数選択がある状態で**選択外**サムネを右クリック → クリックページのみ ④回帰: ツールバー印刷/白黒印刷/FAX/下敷きが従来どおり
- **v2.0.23-beta.3** = **最終ページを左サムネで選択して回転すると 1 つ前のページが回転するバグの修正** (fix `cbe1176`・release `710e8c7`、2026-07-27、Windows β 配信 — **実機確認済み 2026-08-01 OK → クローズ**)。**根因**: サムネのプレーンクリックは選択 + `scrollToPage` するが、最終ページが viewport より背が低いと**スクロールが最下部で clamp されページ先頭に届かない**。単一選択は β8/β9 対策 (stale 選択で関係ないページが回転) で意図的に無視され `visiblePageNow()` = **viewport 最上部のページ**に落ちるため、最上部に残っている 1 つ前のページが回転していた。縮小表示 (全ページが 1 画面に収まる等) では最終ページ以外でも起きる (常に p.1 が回る)。**修正** = `resolveRotationTargets` (renderer.js) に**追加分岐**: 単一のサイドバー選択でも「選択ページが今 viewport 内に見えている」なら回転対象に採用 (`viewer.isPageVisibleNow(pageNo)` を viewer.js に**新設** — visiblePageNow と同じ同期 scrollTop 読み)。画面外の stale 選択は従来どおり無視 = β8/β9 挙動維持、**`rotatePageBy` 本体・複数選択・split-view・右クリック回転は 1 バイトも不変** (回転系不動ルール遵守)。⚠️ §8.2 🔴(2)「一括回転で回転自体が効かない」(再現待ち) とは**別問題** — あちらは rotatePageBy 冒頭の find 失敗による無言 skip 疑い、今回はターゲット解決層の選定ミス。npm test 全 12 スイート fail 0。**実機確認チェックリスト**: ①最終ページをプレーンクリック → ↺/↻ → 最終ページだけが回転 ②縮小表示でサムネクリック → 回転 → クリックしたページが回る ③回帰: サムネクリック後に別ページへ大きくスクロール → 回転 → **見ているページ**が回る ④回帰: 複数選択一括回転 / split-view 選択回転 / サムネ右クリック回転
- **v2.0.23-beta.2** = **Electron 41.7.1→`42.7.1` + better-sqlite3 12.10.0→`12.11.1` の単独載せ替え β** (chore `7c17123`・release `daad609`、2026-07-24、Windows β 配信 — **実機確認済み 2026-08-01 OK → クローズ**)。Electron 41 EOL (2026-08-25) 対応、ADR-0004 の解除条件充足 (better-sqlite3 v12.11.1 が **electron-v146 prebuild を win32-x64/darwin-x64/darwin-arm64/linux-x64 の全 4 つで提供** — release assets を gh api で確認済み。Windows ビルドエラー修正 PR #1488 収録、issue #1474/#1475 closed)。42.7.1 = 42 系最新 (CVE-2026-34781 clipboard DoS / CVE-2026-34769 commandLineSwitches injection とも修正済み版数)、better-sqlite3 13.x は major のため見送り (単独載せ替えの切り分け優先)。いずれも exact 固定、ADR-0004 に 2026-07-24 更新節を追記。**旧 `security/electron-42-upgrade` ブランチ (v2.0.11 分岐・42.5.2) はマージせず main へ載せ直しで supersede — ブランチは破棄してよい**。**42 化完了により月次監視 routine (`trig_014hyr1dE1yVZZWf23J1PRZN`) は役割終了 — 停止してよい**。npm test 全 pass (全スイート fail 0、skip 1 は既存)・CI test.yml (3 OS、実 Electron 42 起動 = test:m1) 緑・release ビルド一発成功。Electron 42 のサポート期限 〜2026-10-20。**実機確認チェックリスト (42 = Chromium 更新の影響を見る)**: ①beta.1→beta.2 のアプリ内更新が当たる (autoUpdater 回帰) ②既存 workspace が開く (better-sqlite3 native) ③**テキスト overlay の折返し・位置が v2.0.22 と同一** (Chromium のフォントメトリクス変化領域 — ADR-0028 の canvas 採寸なら一致するはずだが本 β の本丸) ④blob 画像 (サムネ/ページ描画) ⑤Adobe `/p` 印刷 1 回 ⑥98 風ダイアログの表示崩れなし ⑦しおり (beta.1 修正) 引き続き正常。問題なければ v2.0.23 stable 昇格
- **v2.0.23-beta.1** = **確定保存 (上書き) 後にしおりを追加すると既存しおりが全部消えたように見えるバグの修正** (実装 `d95915e`、2026-07-24、Windows β 配信 — **実機確認済み 2026-07-24 OK → クローズ**)。症状: ページ挿入 → 上書き (確定) 保存 → しおり追加で、それまでのしおりが消え新規 1 件だけ表示 (新規を消すと復活・アプリ再起動で正常化 — ユーザー実機報告と全一致)。**根因**: しおりペインは「workspace しおりが 1 件でもあればそれを表示 / 0 件なら元 PDF の /Outlines を読み取り専用フォールバック表示」の二層構造 (bookmark-pane.js `refreshBookmarks`) だが、**/Outlines → workspace の自動取込が `openPdfPath` (「開く」操作) にしか無く、確定保存後の新フラット workspace への切替 (save-flow.js が `kpdf3.openPdfFile` を直接呼ぶ ADR-0026 経路) では走らない**。確定直後はしおりテーブルが空 → 書き戻された /Outlines がフォールバック表示 (「(元 PDF / 編集不可)」ラベル付きだが見た目はほぼ従来どおりで気づかない) → 1 件追加した瞬間に workspace 表示 (新規のみ) へ切替 = 「全部消えた」。再起動で直るのは開き直しが openPdfPath 経由で自動取込が走るため。**潜在バグも同時解消**: この状態のまま再確定すると workspace しおり 0 件で /Outlines write-back (main.js `export-pdf-rasterized`) がスキップされ、**ファイルからしおりが全消失**するところだった。**修正** = 自動取込ガードを `autoImportOutlinesIfEmpty()` (bookmark-pane.js) に共通化 (0 件かつ /Outlines ありのときだけ取込、1 件でもあれば no-op = 再取込によるユーザー編集の複製/破壊なし) し、openPdfPath の既存インラインを置換 (挙動同一) + save-flow.js の確定後切替直後 (`_refreshViewer` 後) に呼び出しを追加。byte-copy (無編集上書き = 同一 workspace 再利用でしおり生存) は自動 no-op、別名保存は `newTabAndOpen` → openPdfPath 経由で従来から取込済みのため無関係。npm test 全 pass (181 pass / fail 0、skip 1 は既存)。実機確認項目 (2026-07-24 に確認済み): ①しおり入り PDF → ページ挿入 → 上書き確定 → しおりタブに「(元 PDF / 編集不可)」ラベルが**出ない**こと → しおり追加で既存＋新規が並ぶ ②新規削除で既存がそのまま残る ③再編集 → 再確定 → Adobe で開いてしおり全件生存 (潜在バグ側) ④回帰: 普通に開いた時の自動取込 / 別名保存 (新タブ) でしおりが見える / しおり無し PDF の確定保存
- **v2.0.22 (stable、3 OS)** = **ADR-0028「テキスト表示レイアウトの正を canvas 採寸に統一」(案 C) + paste 正規化** (2026-07-24。β `v2.0.22-beta.1`/`beta.2` の実機確認を経て同日昇格 `cc0e992`、3 OS 一発成功)。**(1) 案 C 本体 (`7fcdd88`)** — マルチディスプレイのテキスト表示ずれ根治 (§8.2 ✅ 参照)。非編集時の text (回転含む) / form_field(text) の viewer 表示を、DOM 自動折返しから **exporter と同一の canvas 採寸 (`wrapCanvasText` @ EXPORT_ZOOM 固定) による「1 行=1 span」絶対配置**に変更 — どのモニタ幅/DPR でも折返し・行位置が確定出力 (真の位置) と一致する。exporter.js に共有採寸 `measureOverlayTextLayout(ov, ctx?)` を**追加のみ** (既存出力経路は 1 バイトも不変更、ctx 注入で node テスト可)。DOM ベースライン合わせ = span の line-height を fontBoundingBox ascent+descent 実測に固定 (half-leading 0) + top = baseline×zoom − ascent (`_domLineMetrics`、viewer.js)。text overlay の画面クリップを exporter と同じ**枠+8pt** (`clip-path: inset(−8pt×zoom)`) に統一。編集中は contentEditable 維持 (IME 制約)、編集キャンセル (Esc) は textContent 復元 → ページ再描画に変更。**対象外 (非干渉): stamp / callout 本文は従来 DOM のまま**。挙動変化 (ユーザー許容済): 編集終了時の文字スナップ / リサイズ中のライブ再折返し廃止 (確定時に再折返し) / 禁則なし折返し。ADR-0002 の layout-engine 部分を supersede (mupdf-layout.js は復活させない)。`test/text-layout-measure.test.mjs` 6 件 (stub ctx で wrap/align/baseline/回転 natural frame/空行スキップを固定) を npm test に追加。**(2) beta.2 = paste 正規化 (`3c604f7`)** — β.1 実機報告「テキストを繰り返し貼り付けて確定すると貼り付けごとに全部改行される」の根治。**根因 = 行単位コピー (メモ帳/Word 等) の text/plain は末尾改行付き「テキスト\r\n」で、contentEditable の default paste に任せると貼り付けごとに `<div>` 分割された DOM になり、コミットの innerText 抽出で 1 貼り付け = 1〜2 個の改行が本文データに焼き込まれていた** (v2.0.21 以前からの潜在挙動。合成再現 = Electron `clipboard` + `webContents.paste()`、WSLg で実行可)。修正 = `enterTextEdit` に paste ハンドラ (finish で解除): 常に text/plain を正規化して挿入 — CRLF/CR→LF、**末尾の改行のみ除去 (文中の改行 = 複数行貼り付けは保持)**、リッチ書式 (コピー元 font-size span 等) 排除、テキスト無し clipboard (画像等) は無挿入。テキスト/吹き出し/スタンプ/フォーム欄のインライン編集全部に効く。**実機確認済 (2026-07-24)**: マルチディスプレイ表示一致・paste 連続貼り付けの改行解消とも OK。⚠️ 既に改行が焼き込まれた既存 overlay は自動では直らない (再編集で削除)。memory [[project_text_layout_unification_plan]]
- **v2.0.21 (stable、3 OS)** = **S6 リファクタ (REVIEW-2026-07 #8) 完了 — renderer.js を 6 モジュールに分割、純移動・機能変更ゼロ** (2026-07-23。β `v2.0.21-beta.1` で実機一巡 → 同日 stable 昇格。**これで 2026-07 全体レビュー 11 件は全完了**)。renderer.js 8,050 → 4,997 行 (B2 完了時 4,472 行にほぼ復帰)。**(その1)** `image-export.js` 新設 (β97 画像書き出し 2 機能: `actionExportAsImage`/`startRegionImageDrag`/`saveRegionImage`/`showImageExportDialog`、~390 行) **(その2)** `save-flow.js` 新設 (確定/上書き/別名の共通パイプライン + ADR-0026 戻す: `actionSave`/`actionExportToPath`/`actionRestoreEditableMaster`/`refreshRestoreMasterUI`/`isPdfOutOfSync`/`refreshDocStateField`、~420 行) **(その3)** `sidebar-thumbs.js` 新設 (最大の塊 ~1,280 行: サムネ描画 observer 遅延 `rebuildThumbs`/`renderThumb`、D&D 並び替え + 外部ファイル/別ウインドウ挿入、＋gap と白紙挿入ダイアログ、複数選択 `sidebarThumbSelection`/`splitThumbSelection`、削除経路 `deleteSelectedPages`、右クリックメニュー `actionSavePagesAsPdf` 含む、サイドバー開閉/タブ切替。`rotatePageBy` は callback 注入で回転系本体は不動、`currentSidebarTab` はタブ snapshot 連携のため get/set export = §4.4 パターン 4、split-save パネルは selection/D&D/gap ヘルパーを import 共有) **(その4)** `split-view.js` 新設 (~575 行: 分割保存パネル `actionSplitSave`/`setSplitMode`/分割確定/`refreshSplitView` + β.123 プログレッシブサムネ生成 + 日付プレフィックス/サムネサイズ UI。sidebar-thumbs.js の selection/D&D/gap/コンテキストメニューを import 共有、`isSplitMode` は `isSplitModeActive()` で export し print-flow / sidebar-thumbs への注入は従来どおり renderer 経由 = 両モジュール無変更、`splitState` は export して renderer の thumbCache invalidate / `rotatePageBy` 経路は不変。renderer 側の死に import 除去も同 commit) **(その5)** `page-numbers.js` 新設 (`1bea32a`、~200 行: ＋ページ番号一括 `openPageNumbersDialog`/`applyPageNumbers` + β.119 プリセット永続化。isOpen/projectStore/history/pendingDeletedPages を getter 注入。移動で未使用化した `getTextFontStack`/`measureTextOverlaySize` の import も同 commit で除去) **(その6)** `form-tab-order.js` 新設 (`a1a2b74`、~465 行: β.82 B-6 Tab 順編集モード一式 — `setTabOrderEditMode`/番号バッジ + MutationObserver/バッジ D&D/リスト popup の並べ替え・クリック強調・位置永続化。`tabOrderEditMode` は state ごと移動し `isTabOrderEditMode()` で公開 = §4.4 パターン 3、記入モードとの排他は `setFormFillMode` callback 注入で双方向維持、projectStore 購読からの popup 再描画は `refreshTabOrderListPopupIfOpen()` に集約、トグルボタン配線もモジュール側へ) **(+cleanup)** `9e09cd9` で exporter 未使用 import 3 件 (`composePageImage`/`composeRegionImage`/`byteCopyEligible`、その1/その2 時点からの残置) を除去。**いずれも純移動・機能変更ゼロ** (§4.4 パターン 1 の getter 注入。`workspaceMutated` 書込は setter 注入、menuBar は `setMenuEnabled` callback — early boot の TDZ throw は従来どおり catch)。各 commit で npm test 全緑 (11 スイート fail 0)。回転系 (`rotatePageBy` 周辺) は完成領域のため**不動のまま** (callback 注入経由のみ)。**実機一巡は v2.0.21-beta.1 (Windows β、`5375dce`) で実施 — ユーザー所感「おおむね OK。厳密にはすべてチェックできていないが前に進める」で stable 昇格を判断** (`3e46a6f`、3 OS 一発成功)。⚠️ チェックリスト全項目の厳密網羅はしていないため、S6 で動かした箇所 (サムネ/分割/保存/画像書き出し/ページ番号/Tab 順) で今後不審な挙動が報告されたら、まず「純移動の取りこぼし (getter 注入漏れ・配線漏れ) = v2.0.20 との差分」を疑うこと。**着手動機 = 下記テキスト表示ずれ (§8.2 🆕) の根治 (案 C) を「次の大物」と位置づけたため — S6 完了により案 C (ADR-0002 supersede ADR 起草) に着手可能**。memory [[project_s6_refactor_progress]]
- **v2.0.20** = **Mac の FAX 送信ルート成立 — プレビュー.app 手動送信 (案 A-2、2026-07-15、実機 OK)**。Mac の FAX ボタン = 白黒組み立て PDF (`assembleHybridPdf`) を temp に書き `open -a Preview` でプレビュー.app に渡す (新 IPC `kpdf3:fax-open-preview-mac`) → ユーザーが ⌘P → FAX キュー選択 → プリント → **宛先ダイアログはプリント後にポップアップ** (Windows と同じ後出し方式、FF Direct Fax Driver) → K-PDF3 は「送信完了」明示確認モーダル (β.129 と同思想、完了自動検出は Mac でも構造的に不可能)。案内にはプリンタ表示名を使用。⌘P の自動化は**プレビューが AppleScript 非対応**で GUI スクリプティング (アクセシビリティ権限必須 + 脆) しか無く却下。Windows/Linux 経路は不変。⚠️ **最重要の教訓: 宛先なしジョブを FAX キューに流し込むと FF ドライバの宛先ヘルパーが壊れ、以後どのアプリからも宛先ダイアログが出なくなる** (18/19 の試行で実発生。キュー掃除・再起動でも直らず**ドライバ再インストールで復旧**) — Mac で FAX キューへ silent 送信する実装は絶対にしない。付随知見: プリンタ情報の「場所」欄空白は正常 (CUPS location は任意メタデータ)。残確認 2 点 = プレビューのプリント設定「実際のサイズ」で実寸照合 / ドライバのアドレス帳・履歴オフ運用。memory [[project_mac_fax_route]]
- **v2.0.19** = **(Mac FAX 試行 2/2 — 経路は直したが Chromium 案自体が却下に)** FAX 判定を表示名でも照合 (Mac は CUPS キュー ID = 装置名が**変更不可・fax 文字なし**のことがあり、β.89 最終チェック警告が毎回出て main も CUPS 直送に流れていた) + FAX ボタン経路に `faxHint:true` (print-pdf-silent / silentPrintPdf の isFax 判定に OR、既定 false で Windows 不変)。これで silent:false 経路には到達したが、**macOS の `webContents.print({silent:false}) は印刷ダイアログを出さず既定設定で即時投入することが実機確定**(宛先なしジョブがキューに入るだけ)。printWindow の PDF viewer も白紙表示 = 白紙送信リスク。**→ Chromium 経由の Mac FAX/印刷ダイアログ案は全面却下** (β72 の Linux teardown crash 却下歴に「Mac はダイアログ不発」が加わった)。faxHint と表示名照合の修正自体は正しく v2.0.20 でも現役
- **v2.0.18** = **(Mac FAX 試行 1/2)** Mac の FAX ボタンが「No PDF Reader detected」で必ず落ちる問題 (pdf-reader-finder は win32 専用) に darwin 分岐を追加し既存 Chromium silent:false 経路へ→ FAX 判定が装置名のみで CUPS 直送に流れ不発。「Adobe 経由」UI は Mac 非表示化 (これは現役)
- **v2.0.17** = **給紙トレイの表示名を日本語化** (2026-07-14)。実機 (Apeos C2360、Mac) でトレイ欄が `auto` / `tray-1` … と **IPP 標準キーワード直出し**になった — PPD が無い (or 翻訳行を持たない) driverless/IPP キューでは `lpoptions -l` がキーワードしか返さないため。表示名の優先順位を **①PPD の翻訳 (ドライバの言い回しが正) → ②IPP 標準キーワードの和訳 (`ippTrayLabel`: auto→自動選択 / tray-N→トレイ N / manual→手差し 等、表記揺れは畳む) → ③キーワードそのまま (未知の値は意訳しない — 取り違えて別トレイから刷る方が事故)** に整理。`lp` に渡す値は従来どおり広告キーワードそのもの (表示名は UI だけの話)。実機で日本語表示を確認済。
- **v2.0.16** = **Mac アプリ内更新の実地検証用リリース** (中身は v2.0.15 と同一、version のみ)。**2026-07-14 に実機で全経路 OK** — 2.0.15 手動インストール → 自動チェック → DL → sha512 検証 → ditto 差し替え → 再起動 → 2.0.16。以降 Mac は手動 ditto 不要。
- **v2.0.15** = **Mac 更新の「無言失敗」を構造的につぶす 4 点** (2026-07-14)。**まず判明したこと: v2.0.13 以前の Mac 版は electron-updater が動いており、macOS では「確認/DL は成功するが適用は Squirrel.Mac の署名検証で必ず失敗する」** — かつ自動チェックのエラーを renderer が握り潰す設計だったため「進捗が終わって何も起きない・版も上がらない」としか見えなかった (実機報告の正体)。修正: **(1) エラーの可視化** — ダウンロード開始後の失敗は自動チェックでも必ずモーダル表示 (「更新の適用に失敗」)。更新サーバーに繋がらないことと、掴んだ更新の適用に失敗したことは別物 **(2) 「次回起動時に適用」の Mac 実装漏れ** — Windows は electron-updater の autoInstallOnAppQuit が担うが Mac は自前層なので `will-quit` で自分で適用する必要があった (無いと右ボタンを選んでも永遠に何も起きない) **(3) 適用ログ** `~/Library/Logs/K-PDF3/mac-update.log` — 差し替えは「アプリ終了後に別プロセスのシェルスクリプト」が行うため失敗しても画面に出せない。check/download/extract/apply の全段階 + スクリプト自身 (`exec >> log`, `set -x`) を記録し、エラーモーダルにもログのパスを出す **(4) 強制終了フォールバック** — app.quit() が阻まれると差し替えが始まらない (スクリプトは**起動中の .app を壊さないため中止する**)。4 秒待って `app.exit(0)`。あわせて zip 展開をダウンロード直後に前倒し (130MB の ditto に数秒かかるため、終了直前だと固まって見える)。Windows/Linux の更新経路は不変。
- **v2.0.14 (stable、3 OS)** = **β トライアル (beta.1〜4) の昇格 + Mac 向け 2 機能** (2026-07-14)。**(A) 別名保存まわりの 3 修正 (すべて実機確認済)** — 詳細は §8.2。**(B) CUPS 直送に「給紙トレイ」選択** (`src/main/print-trays-cups.js` 新設)。動機=ユーザー「用紙サイズごとにトレイを用意しているので指名したい」。従来は macOS プリセットを作らないと指定できなかった。プリセット対応と同じ安全設計 — `lpoptions -p <q> -l` が**実際に広告している**給紙キーワード (InputSlot / MediaSource / InputTray) とその選択肢だけを扱い、印刷時点で PPD 再照合 (消えていたら黙ってプリンタ任せで刷らず**明示エラー**)、**ダイアログで明示したトレイはプリセットの給紙指定に勝つ**、選択は記憶せず毎回「(プリンタ任せ)」に戻す (FAX 誤送信の教訓)。Windows (Adobe `/p`) は対象外 = 従来どおり「プロパティ...」(DEVMODE)。**(C) macOS のアプリ内更新** (`src/main/updater-mac.js` 新設)。**なぜ electron-updater に乗せないか: macOS の autoUpdater は Squirrel.Mac が実体で、コード署名された .app しか受け付けない** (K-PDF3 は未署名配布の決定、§15.6)。そこで Sparkle 相当を自前実装 — `/releases/latest` の `latest-mac.yml` を読む → zip を DL → **sha512 検証** → `ditto -x -k` で展開 → **切り離しシェルスクリプト**が「親の終了待ち → ditto で /Applications を差し替え → quarantine 除去 → open で再起動」。**renderer に飛ばすイベント名と IPC の返り値は electron-updater と同一**なので 98 風 UX (確認 → 進捗 → 再起動) はそのまま流用、Windows/Linux 経路は不変。⚠️ **`cp -R` は Electron Framework の symlink を壊すので必ず ditto**。⚠️ Mac の zip + `latest-mac.yml` は **stable タグでのみ** publish される (β は Win のみビルド)。memory [[project_mac_in_app_update]] / [[project_export_rotation_and_encryption_fixes]]
- **v2.0.14-beta.1** = **印刷/FAX まわりの頻用 UI 強化 7 件** (実装 `393a8d3`、2026-07-11、Windows β 配信)。ユーザー要望の対話セッションで一括実装: **(1) 印刷/FAX ボタンをアイコン+文字ラベル化** (`tb-iconlabel` 化のみ、» 退避は既存設計) **(2) Ctrl+F = FAX 送信** (検索は **Ctrl+Shift+F** へ移動。メニュー/placeholder/ヒント表記も追従。FAX ボタン title に Ctrl+F 明記) **(3) 左サムネの Ctrl/Shift 明示選択なら 1 ページでも印刷/FAX/下敷きの範囲を絞る** — 従来から 2 ページ以上のサイドバー選択絞り込みは実装済 (β88 期) で、1 ページだけ仕様で除外されていた (プレーンクリック=ページ移動の副作用対策)。selection に `explicit` フラグを追加し「修飾キーで作られた選択」だけ 1 ページでも採用、判定は `_sidebarSelectionUsable` (print-flow.js) に集約。プレーンクリック 1 ページ=全ページ印刷は不変、削除後のフォーカス復元も explicit=false で事故防止 **(4) スタンプ管理に「書き出し/取り込み」** — stamps.db をダウンロードフォルダへオンラインバックアップコピー (`K-PDF3-stamps-YYYYMMDD.db`、アプリ起動中でも整合)、取り込みは probe 検証 → `.bak` 退避 → 丸ごと置き換え → 失敗時自動復元 (マージではない旨をダイアログ明記)。`test/stamp-export-import.test.mjs` 13 件を electron-runner に追加 (userData 差し替えのため実行順最後) **(5)(6) サムネタブ復帰・F4 開き直しで現在ページのサムネへ中央スクロール** — しおりタブ/サイドバー閉中は highlightCurrentThumb の scrollIntoView がスキップ + hidden 中にスクロール位置が先頭へ戻るのが原因 **(7) 白黒トグル (β.88 sticky、localStorage 永続) を廃止し、ワンショット「白黒印刷」ボタンへ** — 押した 1 回だけ overlay 黒化して通常印刷フローへ (`actionPrint({mono:true})`)。「ON 忘れで以降の印刷が全部黒」のモード事故を根絶、Mac プリセット (7/10) と同じ**毎回明示方針**。メニューも「白黒印刷モード」(チェック)→「白黒印刷」(実行) に変更。**下敷き印刷は常に色そのまま** (記入値は通常黒、白黒の選択肢不要とユーザー判断 2026-07-11。必要になれば下敷き確認ダイアログにチェックで復活)。FAX=白黒強制・保存/書き出しの白黒チェックは不変。**実機確認待ち**: ①印刷/FAX ボタンの見た目 + » 退避 ②Ctrl+F で FAX 直送 / Ctrl+Shift+F で検索 ③Ctrl+クリック 1 ページ選択→印刷がそのページのみ / プレーンクリック→全ページ (回帰) / 削除直後→全ページ ④スタンプ書き出し→取り込み往復 (別 PC 想定) ⑤タブ・F4 復帰でサムネが現在ページ ⑥白黒印刷→紙で書き込みが黒・直後の通常印刷はカラー (ワンショット確認)・下敷き印刷は色そのまま (旧トグル ON 運用だった場合は挙動変化に注意)。あわせて同日、**2026-07-10 Mac 実機作業分 4 件 + Linux updater fix (下記 2 エントリ) も本タグに収録** (β は Win ビルドのみのため Mac/Linux バイナリへの配布は次 stable 時)
- **(v2.0.14-beta.1 タグに収録済・Mac/Linux への配布は次 stable、2026-07-10 Mac 実機作業分)** = 4 件: **(a) mupdf CJK フォント代替の Mac 対応 + font-fallback.json ユーザー指定** (`affdd42`、§8 の積み残し消化。MS フォントがあれば優先 → ヒラギノ。Mac のみ明朝/ゴシック区別、Win/Linux 不変) **(b) Mac/Linux 印刷を CUPS 直送 (lp) エンジンに** (`1e39631` + 品質 fix、§15.6 Step 1 実装。実寸 100% + ベクター品質、Apeos C2360 実機で印刷/寸法 OK 確認済。Win/FAX 経路不変) **(c) 真の墨消し v2 — mupdf applyRedactions でベクター維持の物理削除** (β.85 の「ページ全面 900dpi ラスタ」を置換。墨消しページの印刷が滲む問題の根本解決。準備失敗時は従来ラスタへ自動フォールバック、assembleHybridPdf は token 照合で「見た目だけ黒塗り・中身未削除」を構造的に throw。`test/vector-redaction.test.mjs` 20 件 = 回転 16 組合せ + スキャン画素 + 罫線保持 + 入力検証。synthetic/external ページは従来ラスタのまま) **(d) macOS 印刷プリセット + カラー/白黒 選択** (`af25f5f`+`b36baba`、`src/main/print-presets-mac.js` 新設。動機=ユーザー「プリセットを使いたい」。自作印刷ダイアログの「経由」下にプリセット欄と カラー/白黒 radio — どちらも CUPS エンジン選択時のみ表示。プリセットの実体は custompresets plist の PPD オプションで、customPresetsInfo 記載のユーザープリセットだけを `lpoptions -l` の PPD 広告と照合して `lp -o` に渡す (「最後に使用した設定」等の Cocoa 内部エントリ・ドライバが知らない設定は構造的に落とす)。白黒は print-color-mode=monochrome + PPD 検出の白黒オプション (Apeos=ColorModel=Gray) を併送し、プリセットがカラー系キーを持っていても明示の白黒が勝つ。名前→内容の解決は印刷時点で plist 再読 = システム側でのプリセット変更に常時追従、選択後に消えていたら素通しせず明示エラー。**選択は記憶せず毎回「(使わない)」/「カラー」に戻す** (FAX 誤送信教訓の毎回明示方針)。⚠️ **システムダイアログ (`webContents.print({silent:false})`) 案は β72 の PDF プラグイン teardown crash 却下歴により不採用** — プリセット目的ならこの plist 直読で足りる。Apeos C2360 実機でトレイ1/2・白黒・「再生紙印刷+白黒」併用を確認済。`test/print-presets-mac.test.mjs` 9 件 + print-cups +5。Win/FAX 経路不変)。**(2026-07-14 追記: この「手動インストール」運用は v2.0.14 の自前アップデータで解消済 — Mac もアプリ内更新で最新に追従する。入れ替えに ditto を使う点は不変で、自前アップデータも内部で ditto を使っている)**
- **(v2.0.14-beta.1 タグに収録済・Linux への配布は次 stable)** = **fix(updater) `cb36a26` — Linux の更新適用時に GNOME「アプリケーションが応答していません (強制終了/待機)」が出る問題の回避** (2026-07-10 実機で確認)。「今すぐ適用」経路で Linux のときだけ全 BrowserWindow を先に destroy してから `quitAndInstall` (固まる対象の窓を無くす。install は別プロセスで完走、Windows の実績経路は不変)。あわせて同日 **Linux deb の自動更新が実際に機能することを実機実証** (v2.0.10→v2.0.13 自動適用) — 詳細と運用注意は §15.6「Linux 自動更新の実証」
- **v2.0.13** = **stable 昇格 (β トライアル終了、2026-07-10)**。v2.0.12-beta.1〜v2.0.13-beta.3 の全内容を実機確認のうえ 3 OS ビルドで正式配信 (配信 `1adb6f3`)。昇格時に 3 件を追加同乗: **(1) 確定版/下書きステータスの常時表示** (REVIEW-2026-07 #9。ステータスバー ws-status の右に固定フィールド `#doc-state` — `確定版〔戻せます〕`/`確定版〔編集用データなし〕`/`下書き`、tooltip 付き。既存 `refreshRestoreMasterUI` (open/タブ切替/確定/戻す/close 全経路で発火) に表示更新を同乗させただけで**保存コア不変**。「編集に戻す」文言は β トライアルで紛らわしさ報告なし→現状維持。ADR-0026 の UI 追補参照) **(2) 一括回転の無言スキップ診断** (`rotatePageBy` 冒頭の無言 return 2 箇所に console.warn + ステータスバー表示、`rotateCurrentPage` が「p.X が見つからず回転をスキップ (N/M 件)」と集計表示 — §8.2 🔴(2) 再現不能バグへの安全網、次に遭遇した瞬間にどの pageNo が外れたか確定できる。既存回転経路は不変) **(3) Mac 移行/PC 買い替え向け可搬性 fallback** (2026-07-08 実装分、`docs/mac-migration-workspaces.md`)。**リリース時の教訓**: タグ push が手元に残っていた古い alpha タグ 3 つ (`v2.0.0-alpha.M2..M4`) と同時になり release workflow が発火しない webhook 取りこぼしが再発 (β.138 と同型) → alpha タグをリモートから削除 + **v2.0.13 タグを単独で削除→再 push** で復旧、3 OS 一発成功。**Electron 41→42 は本 stable に含めず、次の v2.0.14-beta.1 で単独配信の方針** (切り分けの一意性優先)。npm test 全 18 スイート fail 0 (528 pass)。
- **v2.0.13-beta.3** = **回転ページの吹き出し本文が印刷/別名保存/サムネで枠からはみ出す修正** (実装 `b5c778c`・配信 `313198d`、2026-07-07、**実機確認済み=同日クローズ**)。症状: ページ回転で吹き出しの**枠・矢印は正しく追従するのに本文だけ直立のまま**回転後の (縦横入替済) 枠幅で折り返して出力され、枠からはみ出す。**画面 (下書き編集ビュー) は正常で、印刷・別名保存など出力だけで発症** — この観察事実が層の特定の決定打。根因: overlay 描画の二重実装 (画面=viewer.js DOM / 出力=exporter.js `drawOverlay` canvas) のうち、**exporter の callout 分岐だけが content rotation (`props.rotation`) を無視**していた。text overlay 分岐 (rot 0/90/180/270 対応) と viewer.js の rotated callout (naturalW/H で流し込み→中心 anchor で回転) には対応が既にあり、`rotatePageBy` の carry (`ec93884`) 自体も正常。修正 = callout 分岐に text 分岐と同じ回転処理を追加 (回転前の枠幅 − padX×2 で wrap → 枠中心 anchor で回転描画)。**rot=0 経路は 1 バイトも不変** (「治った所非干渉」遵守)。印刷/確定・別名保存/サムネ (サイドバー・分割ビュー) は全経路 `drawOverlay` 共通なので 1 箇所で全カバー。⚠️ §8.2 🔴(2) の「一括回転で**回転自体が効かない**」とは**別問題** (あちらは依然未解決・再現待ち)。既知の残エッジ (未対応): β143 の吹き出し自動フィット (`fitCalloutBox`/`handleOverlayResizeEnd`) は直立前提の採寸のため、**回転済み吹き出しをリサイズ/書式変更すると枠が誤った軸でスナップし得る** — 実害報告があれば着手。あわせて**プロジェクト規約 `CLAUDE.md` を新設** (HANDOVER 先読み/タグ push CI/viewer↔exporter 二重実装の落とし穴/NG リスト等の恒久ルールをセッション自動読込に昇格)。memory [[project_callout_rotation_exporter_fix]]
- **v2.0.13-beta.2** = **3 修正まとめ配信** (実装 `f687333`・配信 `dc45a51`、2026-07-06)。**(1) workspace 整理 (ADR-0027) の wal/shm 消し残し修正** — K-SystemZ 側のバックアップ容量調査 (`Desktop/K-PDF3_workspaces肥大化_調査報告_20260706.md`、回答書 `..._回答_20260706.md` 作成済) で発覚: cleanup-execute が `.kpdf3`/`.source.pdf` のみ道連れで `-wal`/`-shm` を残し、7/5 の整理実行で**孤児 1,338 組/169MB が残存** (実フォルダ実測で件数完全一致=原因確定)。修正 = execute で `-wal`/`-shm` を直接削除 (本体なしでは読めない派生物なのでごみ箱不要) + 起動時 `sweepOrphanWalShm` (sidecar-sweep.js) で既存孤児を自動回収 (**兄弟 `.kpdf3` 生存中の wal/shm には不可触** — 未 checkpoint データ保護)。なお同調査への回答骨子 = workspaces の「7/6 急増 5.3GB」は肥大化でなく **7/5 開始のバックアップ運用 (REVIEW #2) の初回同期**が K-SystemZ 側ミラーに載っただけ/`.kpdf3` 保持は設計が正 (ADR-0026 マスターを外部から消すな)/`.source.pdf` は現役サイドカーで正常/バックアップ除外 (案C) は非推奨・現状維持。**(2) MS明朝を「フォント一覧」から選んでもベクター濃度化を発火** (§8.2🟡 解消) — `fonts.js` に `isMsMinchoFontName` 新設 (全角半角・空白揺れを正規化し **"MS 明朝"/"MS Mincho" 系のみ真**。**MS P明朝=字幅違い・游明朝等=字形違いは意図して除外** — 埋め込み実体が msmincho.ttc subfont0 なので、本当に MS明朝のときだけベクター化しないと画面と紙で行分割がズレる)、`vectorTextCandidate` の fontId/fontFace 両判定 + `_needsHairlineStroke` (legacy/FAX ラスタの濃度補強) を拡張。採寸は従来通り `getTextFontStack(選択フォント名)` なので画面一致は構造維持。**(3) 大部 PDF 別名保存の pdf-lib flate エラーを mupdf 修復 retry で救済** (§8.2🔴(1) 実装) — 新設 `src/backend/pdf-repair.js` `repairPdfBytes`。**重要な知見: mupdf save opts は `"compress"` 単独では壊れ flate バイトが素通しされて直らず、`garbage,clean,sanitize,compress` (clean/sanitize が content stream を再シリアライズ) が必要** — 合成 raw-deflate PDF (pdf-lib が実事例と同署名 `Unknown compression method in flate stream` で落ち mupdf は開ける) の実験で確認し、§8.2 の当たり (`saveToBuffer("compress")`) を補正。`assembleHybridPdf` を「一回試行 → 失敗時のみ修復 retry」のラッパー + `_assembleHybridPdfOnce` に分割 (保存/別名/範囲/分割/Adobe 印刷/下敷き印刷の全経路共通)、retry 時は inserted_source_pdfs の**外部 blob も修復** (Word 先頭差し込みケースに備え)。自前検証エラー (`assembleHybridPdf:` 接頭辞) は retry しない (大部 PDF の無駄な再保存回避)、vector-text 層は retry 対象外 (入力同一なら結果同一)。**正常系は分岐にすら入らず挙動不変** (byte-copy / verbatim copyPages 不干渉)。テスト: `test/pdf-repair.test.mjs` 4 件 (署名再現→修復固定・健全 PDF round-trip・非PDF throw) + sidecar-sweep +8 + vector-text 判定表拡張、npm test 全 pass。**実機確認待ち**: ①β.2 初回起動後に workspaces の wal/shm が ~1,800→~500 に減る ②フォント一覧の MS明朝で印刷が内蔵「明朝」と同濃度 ③例の大部 PDF で別名保存が通る (fallback 本番初発火、DevTools に `retrying with mupdf-repaired bytes` warn) ④修復発火時の出力 PDF のベクター/文字/寸法/回転が崩れない (テストでは保持確認済、実 PDF で要確認)。memory [[project_large_pdf_flate_and_batch_rotate]]
- **v2.0.13-beta.1** = **MS 明朝テキストのベクター埋め込み印刷 — 「テキスト入力/フォームで記入した MS 明朝が印刷で薄い (色文字の白黒印刷のよう)」の構造解決** (2026-07-06)。**根因はテキストを 900dpi グレースケール AA ラスタ (透過 PNG) として印刷する経路そのもの**: ①AA 縁の中間グレーがプリンタのハーフトーン網点になる ②900→600dpi の非整数リサンプリングで α ブーストずみ画素もエッジで中間グレーに戻る ③明朝の横画は 10.5-12pt で約 0.2pt=900dpi でも 2〜3px しかなく線のほぼ全体が「エッジ」→線ごと網点化 (ゴシックが無事で明朝だけ薄い理由)。β31 (600→900dpi)/β76 (hairline stroke)/β.140-141 (fillText 4 回打ち=α0.9375) は全てラスタ濃度側の対症で理論上限に到達済みだった。**検証シート `spike/print-density-sheet.mjs`** (①現行方式シミュレーション/②2値化/③1-bit ImageMask/④ベクター埋め込み/⑤β.139 相当を同一サンプル文で A4 1 枚に並べる) を実機レーザーで印刷し、**「④=Word 印刷と同一の濃さ」をユーザーが紙で確定** (Word 同文比較も実施。①⑤のシミュレーションより実機 K-PDF3 の方が薄い=実経路には SMask 透明平坦化等の追加劣化も乗る、いずれにせよラスタ廃止で解決)。実装: text / form_field(text) overlay を overlay PNG から除外し、新設 `src/backend/vector-text-layer.js` が組み立て済み PDF に **MS 明朝サブセットの実テキスト**として焼く (msmincho.ttc subfont0、fsType=8=埋め込み許可を確認済 / mupdf `addFont`=Identity-H CID・コンテンツは gid 直書き / サブセットは隔離 scratch PDF で `subsetFonts()`→FontFile2 抽出=gid 番号維持・**元 PDF のフォントに不干渉** / cmap 無しサブセットでは ToUnicode が自動生成されないため自作=Adobe でのコピー・検索も正常)。renderer 側 (`splitVectorTextOverlays` ほか exporter.js) は canvas 採寸 (`wrapCanvasText` + top/alphabetic の actualBoundingBoxAscent 実測差で baseline offset) で行分割・整列・回転を確定してから「1 行=1 op」で main へ送る=**画面と紙の行分割が構造的に一致**。適用点は `assembleHybridPdf` 末尾 1 箇所で保存/別名/範囲/分割/Adobe 印刷/下敷き印刷に共通。**セルフレビュー (8 観点並列) で 8 件検出→6 件修正**: (a) 墨消し overlay を持つページはベクター全面禁止 — 通常経路は β.85 の full 格上げで元々ラスタだが、**下敷き印刷は full 格上げ対象外**で「墨消しの上に抽出可能テキスト」が出る穴があった (b) 候補テキストより**後段の不透明 overlay (白塗り矩形/スタンプ等) と bbox 交差するものはラスタ維持** — ベクターは常に最上層に乗るため「隠したはずの文字が紙に再出現」する z-order 反転の防止 (マーカーは半透明ハイライトなので対象外) (c) **クリップ枠+8pt** を各 op に付与 — viewer は `.overlay-text{overflow:hidden}` で枠外を隠すので「画面に見えない溢れ行が紙にだけ出る」の防止 (d) form_field の fontFace 欠落は mincho 扱いにしない (viewer/raster は gothic で描くため) (e) **legacy 印刷 (Adobe 不在=Sumatra) と FAX はベクター化しない** — β63 ζ で「C2360 ドライバは embedded CID TrueType を見ると全面 raster fallback」を実機確認して撤回した経緯 (main.js β64 コメント) があり、Adobe `/p` 委譲経路のみ (=検証シート印刷自体が実機実証済) に限定 (f) probe を全ページのユニーク文字 1 本化。適格条件 = fontId/fontFace === "mincho" 厳密一致 (システムフォント名・serif・gothic は従来ラスタ)・digitsHanko OFF・グリフ欠落なし (事前 probe IPC `kpdf3:vector-text-probe`)。**フォント無し環境 (Mac/Linux/CI) は probe available=false → 全自動で従来ラスタ** (挙動不変)。`test/vector-text-layer.test.mjs` 13 件 (TTC 抽出/probe/サブセット gid 安定/位置/回転/色/太字/クリップ/z-order・墨消しガード/既存コンテンツ保持/ToUnicode 抽出) を npm test に組込み、既存含め全 pass。新規依存なし (同梱 mupdf 1.27 のみ)。**実機確認待ち**: ①通常印刷・下敷き印刷で明朝記入文字が Word 同等の濃さになるか (本丸) ②画面と紙で行分割・位置・折返しが一致するか ③テキスト overlay 入りページの**元 PDF 本文の印字品質が従来と不変か (C2360 実機で要確認 — β63 の轍)** ④確定保存→他アプリで開いて文字正常・コピー/検索可 ⑤白塗り/マーカー/墨消しとの重なりが画面通りか。memory [[project_vector_text_mincho]]
- **v2.0.12-beta.4** = **byte-copy ゲートを純関数 `byteCopyEligible` (exporter.js) に一本化** (REVIEW-2026-07 #4。実装 `94f0b44`・配信 `f331ee9`、2026-07-06)。v2.0.7 (userRotation) / v2.0.11 (並び替え) と同型の「workspace 専用編集を byte-copy が素通しする」バグを型ごと封じる対応で、総当たりテーブルの作成過程で**同型バグ 2 件を発見し同時修正**: (a) **印刷 2 経路 (`actionPrintViaReader` / legacy) とも「末尾ページ削除」を見落とし** — 末尾削除は歯抜けを作らないので自然順チェックを素通り、可視ページ基準の allPagesSelected でも捕まらない (export 経路だけ meta.pageCount 比較で捕捉していた)。削除したはずの最終ページが印刷される実バグ。(b) **legacy 印刷経路 (Reader 不在 fallback) に v2.0.11 の並び替え手当てが未適用** (v2.0.11 の「既存チェックで弾くため無変更」判断は並び順でなく昇順選択しか見ていなかった)。ゲート判定 = forceMono / overlay / 部分選択 / pending 削除 / 自然順 (並び替え・挿入・中間削除) / userRotation / **ソースページ数比較 (末尾削除)**。3 呼出箇所 (`actionExportToPath` / `actionPrintViaReader` / legacy 印刷) 全て共通ゲートに差し替え。`test/byte-copy-gate.test.mjs` 20 件 (編集種別×可否テーブル + 末尾削除 mupdf e2e) を npm test に組込み、**ミューテーション検証 4/4** (各チェックを故意に外すと fail)。**運用ルール: 新しい workspace 専用変換 (元バイトに焼かれない編集) を足すときは `byteCopyEligible` に条件 1 つ + テーブルに 1 行をセットで** (§8.5 への追記は #7 で)。
- **v2.0.12-beta.3** = **パスワード PDF 平文化の警告** (REVIEW-2026-07 #3 MVP。実装 `f6fb811`・配信 `8fbc844`、2026-07-06)。実ユーザーパスワードを入力して復号した PDF を開いた直後に、98 風モーダル (OK のみ) で「保存・書き出しするとパスワード保護の無い PDF が作成される (Dropbox 同期先にも置かれる)」旨を警告。権限制限のみ/空パスワード PDF (プロンプトなしで開くもの) は対象外、「次から表示しない」は付けない (案件ごとに意識すべき情報。復号ゲートは毎オープンで走るため再オープンでも再入力→警告が毎回出る)。全 open 経路は `openPdfPath` (renderer.js) に集約されているので修正 1 箇所。**将来の再暗号化オプションの布石**として、復号を伴う取込時に workspace metadata `source_was_encrypted="1"` を記録 (`Workspace.markSourceWasEncrypted()`/`sourceWasEncrypted()`、パスワード自体は保存しない。既存 workspace も再オープンで後追い記録)。`test/source-encrypted-flag.test.mjs` 5 件を electron-runner に追加。実機確認は**実運用の中で確認する扱いでクローズ** (ユーザー判断 2026-07-06)。
- **v2.0.12-beta.2** = **ADR-0027「workspace 保持ポリシー + 手動お掃除 (ワークスペースの整理)」を実装** (実装 `bd73372`・配信 `796f585`、2026-07-05)。workspaces フォルダの無制限膨張 (実測 7.4GB / 1,808 個 / 35 個/日) を止める手動整理機能: ツール → **「ワークスペースの整理…」** → read-only スキャン → 候補プレビュー (件数/容量/一覧) → 確認 → **ごみ箱移動 + `index.db` 行同時削除**。判定 = predecessor (編集可能マスター、lineage fixpoint で多段保護) と開いているタブは無条件保持 / 「開いただけ」(overlay・削除・挿入・回転・並び替え・しおり全部ゼロ) は即候補 / 編集ありは最終アクセス (registry `updated_at` と mtime の新しい方) から N ヶ月超で候補 (N=3/6/12、既定 3)。実装: `src/main/workspace-cleanup.js` (判定コア、Electron 非依存) + IPC 2 本 (`workspace-cleanup-scan/execute`、execute 側で id 形式/open 中/存在を再検証) + 98 風ダイアログ (`workspace-cleanup-dialog.js`)。テスト 31 件 (編集種別×判定テーブル + fixpoint + 実ファイル e2e) を `electron-runner` に追加 (better-sqlite3 ABI 都合、ADR-0005) → 計 462 pass。**実機確認済み (2026-07-05)**: スキャン→1,338 件/2.9GB 移動→既存案件が開く→確定版「編集に戻す」生存→ごみ箱に .kpdf3→再スキャン 0、全て OK。**発見: 候補の大半は「開いただけ」** (レビュー時の「62 個」は 200KB 代理指標の誤り — workspace は元 PDF を丸ごと含むため開いただけでも大きい)。あわせて同日、**workspaces のアプリ外バックアップ運用を開始** (`docs/backup/` の robocopy /MIR バッチ + 手順書、タスクスケジューラ毎日 02:00 + 電源 ON 追いつき実行、復元リハーサル確認済み — 編集可能マスターは Dropbox に乗らないため PC 故障対策、REVIEW #2)。
- **v2.0.12-beta.1** = **ADR-0026「戻せる確定保存 (編集可能マスター / Model Y)」を実装** (commit `7b9b822`、β トライアル配信中)。下書き/確定の二律背反 (下書き=Dropbox 等で見えない / 確定=後から編集不可) を、**確定を破壊的でなくす**ことで解決: 確定＝①ディスクにフラット版を書き出す (Dropbox/Adobe で見える) ②その時点の編集可能状態を「編集可能マスター」として温存 (workspace lineage で紐づけ)、→ ツールバー **「編集に戻す」**/ファイルメニュー「編集可能な状態に戻す」で復元。**発見=確定は元々「編集可能 workspace (pristine source + overlays)」を作っては孤児化して捨てていた** (`sidecar-sweep` は `.kpdf3` 本体を消さない) ので、**捨てずに `predecessor` で紐づけるだけ＝容量増ほぼゼロ・保存コア (fingerprint 同定) 無改変**。ADR が想定した source dedup はマスター (元 PDF) と確定版 (焼き込み画像) が別物なので不要だった。実装: `workspace.js` に `workspaceId`/`setPredecessor`/`getPredecessor` (metadata 保持=`.kpdf3` と一緒に移動、パス非依存で Dropbox 移動に強い)、`main.js` の open-pdf-file に `linkPredecessorFromActive` opt (確定 reopen 時に直前 workspace を predecessor 記録。byte-copy=編集なしは fingerprint 不変で同一再利用=不要) + `restore-editable-master`/`get-editable-master-info` IPC + open 戻り値 `hasEditableMaster`/`masterMissing`、`renderer.js` に「編集に戻す」ボタン (`btn-restore-master`)・確定ダイアログ文言改訂 (「画像化=不可逆」→「ファイルに反映＋あとで戻せる」)・確定版を開いた時ヒント/lineage 切れ明示、`sidecar-sweep.js` に将来の孤児掃除で predecessor を消さない注記。**外部改変で fingerprint 変=lineage 切れは「編集可能版が見つかりません」と明示** (黙って編集不能版にしない)。**MVP スコープ=上書き確定のみ** (名前を付けて確定は元タブが編集可能なまま残るので lineage 見送り)。**過去世代ロールバック・孤児 workspace 掃除は ADR 通り将来 opt-in**。`test/m3-overlay-persistence.mjs` に predecessor が close→reopen で保たれる検証 5 件追加、`npm test` 全 **420 pass**。**実機確認待ち** (§8.2 先頭): テキスト確定→Dropbox 反映→「編集に戻す」で再編集、戻す→再編集→再確定の往復でマスター一意、挿入/回転/削除/並び替え込みで崩れない、「編集に戻す」が Undo と紛らわしくないか。UI 決定 (ユーザー承認 2026-07-01): 戻す導線=ツールバーボタンも追加 / 文言=「反映＋後で戻せる」。memory [[project_reversible_flatten_save_adr0026]]
- **v2.0.11** = 左サムネのページ並び替えが、上書き/別名保存・Adobe 印刷の **byte-copy 経路で元 PDF に焼かれず**、他アプリ (k-evi 等) で開くと元の順序に戻る不具合を修正。並び替えは `display_order` を書き換える **workspace 専用変換で元バイトに非ベイク** (userRotation と同型)。byte-copy 判定 `isCopy` が overlay/削除/挿入/回転は見ていたが **並び替えを見ておらず**、並び替えのみだと `isCopy=true`→`copySourcePdf` が元順序のままコピーしていた (K-PDF3 自身は DB の display_order を読むので正しく見え発見が遅れた=v2.0.7 userRotation 漏れと同構造)。修正は純関数 `pagesInNaturalSourceOrder(pages)` を `exporter.js` に新設し、**自然順 (1..N・synthetic 無し) でなければ byte-copy 禁止**→再合成経路 (`composePagesForExport`→`assembleHybridPdf`、未編集ページは `strategy="source"` で copyPages = ベクター/文字/画質維持・順序だけ焼く)。保存 (`actionExportToPath`) と Adobe 印刷 (`actionPrintViaReader`) の 2 経路に適用、legacy 印刷は既存 `allPagesSelected.every(n===i+1)` で既に弾くため無変更、**回転ベイク (`rotate-place.js`)/下敷きには非干渉**。`test/page-reorder-export.test.mjs` 追加 (ゲート単体 5 + mupdf で並び替え後の色順が PDF バイトに焼かれる end-to-end 1)、`npm test` 全 pass。**実機確認待ち**: 中間/末尾/複数移動の並び替え→上書き保存→他アプリで順序反映
- **v2.0.10** = サムネイルからページ削除後に選択が常に先頭ページへ戻る UX 不具合を修正 (`deleteSelectedPages`。従来は選択 set をクリア → `refreshViewer` の `viewer.load` がビューアを先頭に巻き戻し → `onPageChange` が先頭で発火 → `highlightCurrentThumb` が p.1 に `is-current` 付与、が正体。修正は削除適用前に最先頭削除ページの表示位置 0-based を記録し、`refreshViewer` 後にその位置へ繰り上がったページ=末尾削除なら新末尾を選択 + サイドバー文脈なら `viewer.scrollToPage`。registry の `count`/`pageNoAtPos`/`posOfPageNo` のみ使用、全 OS で挙動共通=win32 依存なし。`renderer.js` UI 層のため自動テスト対象外、実機で中間削除→隣選択 / 末尾削除→末尾選択を確認要)
- **v2.0.9** = 印刷ダイアログ調整中に Adobe が勝手に閉じて印刷が進まない事象を構造対策 (案D 監視ループの Path B `doc-closed` 早期発火。armed 後マーカー消失の 1 tick で無条件 kill 確定していたのを、消失 3 tick 連続のデバウンス + バッファ後の再確認に変更。調整中のタイトル一過性揺れで誤 kill しない / 本当に閉じれば β.138 の自動 close は維持=回帰なし。win32 専用で実機確認要。memory [[project_print_adobe_cleanup_history]])
- **v2.0.8** = 回転 (userRotation) のみページの上書き保存 (Ctrl+S) が no-op で他ビューア/紙に回転が反映されない不具合修正 (真因は v2.0.7 の一段手前: `rotatePageBy` が `markWorkspaceMutated` を呼ばず dirty を立てないため、回転のみページは `actionSave` 冒頭の dirty ガードで early-return し `actionExportToPath` に到達していなかった。別名書き出しはゲート無しで v2.0.7 修正済だった。修正は `rotatePageBy` に `markWorkspaceMutated()` 1 行=全回転経路をカバー + ダーティ表示も点灯。memory [[project_rotation_only_bytecopy_bug]])
- **v2.0.7** = 回転 (userRotation) のみページが byte-copy で書き出し/全ページ印刷時に回転落ちする不具合修正 (`isCopy` 判定 3 か所に rotation チェック追加、回転ページのみ `_placeRotatedSourcePage` でベクター維持ベイク。memory [[project_rotation_only_bytecopy_bug]])
- **v2.0.6** = 下敷き印刷の上下さかさま対策 (真因は Adobe「向き=自動」誤判定、自動補正せず赤枠警告+必須チェックで「縦」を毎回確認させる運用。memory [[project_underlay_print_180flip_adobe]])
- **v2.0.5** = 更新後 PDF 復元の検証用テストリリース (コード変更なし)
- **v2.0.4** = 更新後 PDF 復元のバグ修正 (最後の窓を閉じる瞬間に session.json を空[]で潰す根因)。復元は v2.0.4 以降の更新から実働
- **v2.0.3** = 分割ビューの白紙ページを k-bunkatu 風に刷新 + 分割UI整列 + 更新後 PDF 復元の初版
- **v2.0.1 / v2.0.2** = パスワード保護 PDF 対応 (qpdf `--decrypt`) + その白紙バグ修正 (詳細 §15.4)
以下は v2.0.0 stable の経緯: **🎉 v2.0.0 stable (2026-06-05 リリース、β 卒業 = M6 完了)**。β.1 (2026-05-10)〜β.150 の業務並走を経て stable へ。**Win + Mac + Linux の 3 OS 配布** (Win=nsis / Mac=dmg arm64 / Linux=AppImage+deb)、`draft:false prerelease:false` の正式リリース。3 OS CI 初実走が一発成功 (build-windows → build-macos+linux 並列、`needs:build-windows` で 422 race 回避)。**stable 残務は全クローズ** (#5 qpdf 3OS 同梱 / #6 クラッシュ診断ロガー撤去 / annotation proxy / qpdf sanitize / 真の墨消し / 「後で」恒久対応 / CI race / 巨大 PDF サイドカー)。最終 2 β: **β.149 = クラッシュ診断ロガー一式撤去 (判断A=uncaughtException の握りつぶし no-op ハンドラは残置・ログのみ撤去 / 判断B=「クラッシュログを開く」メニュー撤去、正味 −480 行) + byte-copy secure-export 修正** / **β.150 = 業務並走 UX 2 件 (スタンプ配置中の OS 十字カーソル非表示+ゴースト中心点 / 画像スタンプを印刷・書き出しでも縦横比保持=exporter を viewer の object-fit:contain に一致)**。リリース設定を stable 化: `package.json` `build.publish.releaseType` を `prerelease`→`release`、version `2.0.0-beta.150`→`2.0.0`。**⚠️ 次に β を切るなら `releaseType` を `prerelease` に戻すこと** (現状は full release で出る)。**業務でフル運用が実証済なのは Windows のみ。Mac/Linux は配布物が起動し中核 (閲覧/編集/セキュア書き出し) は動くが、印刷/FAX が Windows 専用実装 → Mac/Linux 同等化の作業見積りは §15.6 を参照**。β.145 で Electron 38(EOL)→41.7.1 化 + hardening (CSP / window.open・遷移制限) + CI Node24 SHA 固定。β 期間の全経緯は §6.4 の表。
リポジトリ: 開発リポ [windom21-cpu/k-pdf3](https://github.com/windom21-cpu/k-pdf3) (Public) / 配布フィード [windom21-cpu/k-pdf3-releases](https://github.com/windom21-cpu/k-pdf3-releases) (Public)

このドキュメントは、K-PDF3 の開発を引き継ぐ次の AI アシスタント（または別環境の自分）が会話履歴なしで作業継続できるよう書かれている。**着手前に §0 → §1 → §2 → §3 → §6 → §8 → §17 の順で必ず読むこと**。

> クローン同期メモ: 2026-05-12 に開発リポを Public 化する際 `git filter-branch` で全 commit/tag を rewrite + force push 済。同期済の環境では追加対応不要。古いクローンの場合のみ `git fetch --all --tags --force && git reset --hard origin/main` で再同期。

---

## 現状サマリ (1 分で把握)

**フェーズ**: **stable 運用 — 現在の stable は v2.0.27 (2026-08-29、3 OS — v2.0.27 β 7 本の昇格: 現在ページ判定の 1/3 基準 + 両端規則 + nav pin / A4 サイズに切り取り (ADR-0029、「選択した 1 ページだけ」原則) / 保存ダイアログ名前欄クリック選択維持 / 追加ページ直後の白紙回り込み修正 / 分割サムネ Ctrl+A / 「印影黒印刷」改名 + 文字選択アイコン化)。**β 配信中: v2.0.28-beta.1 (2026-09-10、途中ページ回転の fit-width 無限往復「ちかちか + フリーズ」根治 + 回転インジケーター) → beta.2 (2026-10-08、ADR-0030「編集可能として別名保存」) → beta.3 (2026-10-08、タブごとの倍率 + 復帰位置のページ基準復元 / フォーム枠の連動グループ) (beta.1〜3 は実運用で問題なし = 確認済み扱い、ユーザー判断 2026-12-01) → beta.4 (2026-11-13、墨消し入り文書の保存が「No PDF header found」で失敗するバグの修正) → beta.5 (2026-11-13、混在サイズ文書でタブ復帰すると紙が横にずれる / 倍率が変わる問題の修正) (beta.4/5 は 2026-11-13 に実機確認済み) → beta.6 (2026-12-01、8pt など小さい文字のテキストで行末が枠から見切れる問題の修正、実機で改善確認済み) → beta.7 (2026-12-01、スタンプ一覧のサムネがモニタ移動後にぼやける問題の修正、2026-12-01 実機確認済み) → beta.8 (2026-12-10、改行入りテキストの確定後に行が枠から見切れる問題の修正、実機確認待ち) → beta.9 (2026-12-21、文字サイズ後付け変更で枠が追従 / 置いた直後の枠を Ctrl+Z で取消 / 文字サイズ・色を毎回 12pt・黒へ戻す、実機確認待ち) → beta.10 (2026-12-21、Tab 後の Ctrl+Z / 打たずに離れたテキスト枠の自動取消、実機確認待ち) → beta.11 (2026-12-25、右ダブルクリックで幅合わせ / 180° 回転ボタン、実機確認待ち)、beta.1〜7 は全て確認済み・beta.8〜11 が実機確認待ち、`releaseType=prerelease`**。それ以前: v2.0.26 (2026-08-20、v2.0.25/26 β 7 本: スクロールカクつき軽減 / 分割サムネ追従 / 最終ページ clamp / 文字選択モード / 巨大 PDF しおり OOM fallback / 保存時しおり保護 / 見切れタブ選択)。それ以前: v2.0.22 (2026-07-24、ADR-0028 テキスト表示の canvas 採寸統一 + paste 正規化) → v2.0.23 (欠陥版) → v2.0.24 (緊急 patch)。2026-07-14 に v2.0.14 で stable 復帰 (β トライアル beta.1〜4 の昇格) し、同日中に 15/16/17 を patch 配信 (Mac 更新のつぶし込みと給紙トレイ表示名)。**2026-07-15 に 18/19/20 で Mac の FAX 送信が成立** (FAX ボタン → プレビュー.app 手動送信 + 送信完了明示確認。Chromium silent:false 案は「macOS ではダイアログ不発・即時投入」が実機確定で却下、宛先なしジョブで FF ドライバが壊れる教訓も獲得 — 詳細は冒頭 18/19/20 と §15.6)。β.1〜β.150 → 2026-06-05 に v2.0.0 stable → patch v2.0.11 まで → v2.0.12/13 の β トライアル 7 本 (2026-07-01〜07) → **2026-07-10 に v2.0.13 stable へ昇格**。**Windows で業務フル運用が実証済** (Mac/Linux は中核は動くが印刷/FAX が Windows 専用実装、§15.6)。v2.0.13 に含む主な新規: **戻せる確定保存 (ADR-0026)** / **ワークスペースの整理 (ADR-0027)** / パスワード平文化警告 / byte-copy ゲート `byteCopyEligible` 一本化 / **MS 明朝ベクターテキスト印刷** (一覧選択も対応) / 大部 PDF flate 修復 fallback / 回転ページ吹き出しはみ出し修正 / **確定版・下書きステータス常時表示** — **β トライアル項目は 2026-07-10 に全て実機確認済み** (flate 修復・MS明朝一覧・ADR-0026 往復・v2.0.11 並び替え反映を含む。v2.0.8〜10 patch も業務運用で問題報告なし)。**2026-07-14 に別名保存まわりの 3 バグを構造解決 (すべて実機確認済、§8.2)**: 暗号化 PDF を pdf-lib に生で渡していた / 打ち消し合う回転で verbatim copyPages に落ちていた / 挿入ページの intrinsic /Rotate がベイクで抜けていた。**Mac はアプリ内更新が実機で全経路 OK になり手動 ditto が不要に**、CUPS 直送に給紙トレイ選択も入った。**現在のオープン項目は 2 つ**: (1) 🔴 **A3 横向き PDF の通常印刷が天地さかさま (180°)** — 未確認のまま持ち越し (2026-07-14 ユーザー「すぐには分からない」)。**今回の回転 2 件と同根の可能性が高い** (`sourceRot=180 + userRot=180` が打ち消し合って /Rotate=180 のまま verbatim コピーされる形 = v2.0.14 で塞いだ穴そのもの) → 次に A3 を刷ったときに再確認する (2) 🔴 **一括回転の吹き出し非追従/回転不発** — 再現不能 (「先頭に Word 差し込み→下書き保存→同一セッション一括回転」の 1 回のみ)。最有力仮説=`rotatePageBy` 冒頭の無言 return で、**v2.0.13 に診断表示を同乗済み** — 次に遭遇した瞬間にステータスバーがどの pageNo が外れたかを表示する (§8.2 🔴 ブロック)。**2026-07-24 に Electron 42.7.1 + better-sqlite3 12.11.1 の単独載せ替えを v2.0.23-beta.2 として β 配信 (実機 OK → v2.0.23 に収録済み。数日運用 → 問題なければ v2.0.23 stable 昇格。EOL 脱却済、ADR-0004)**。**REVIEW-2026-07 は 2026-07-23 に 11 件全完了** — 最後の #8 renderer.js S6 リファクタは その1〜その6 + cleanup (`image-export.js` / `save-flow.js` / `sidebar-thumbs.js` / `split-view.js` / `page-numbers.js` / `form-tab-order.js`、renderer.js 8,050→4,997 行) を v2.0.21-beta.1 の実機一巡 (おおむね OK) を経て **v2.0.21 stable として同日配信** (冒頭エントリ参照)。**着手動機 = マルチディスプレイでのテキスト表示ずれの根治**: 2026-07-22 報告「横長で配置したテキストが縦長ディスプレイで数 px ずれて見え、縦長基準に微調整して確定したら誤位置」の原因を確定 (保存座標は正しく、viewer の DOM レイアウトが倍率/DPR 依存でずれる。確定出力 = exporter の canvas 採寸 900dpi 固定が真の位置)。**根治方針は案 C = 非編集時のテキスト表示を canvas 採寸「1 行=1 要素」絶対配置に統一** (編集中は contentEditable 維持 = IME 制約) をユーザー承認済み — **→ 2026-07-24 に ADR-0028 として実装し v2.0.22 stable で配信済み (クローズ。冒頭 patch 一覧と §8.2 ✅ 参照。β 実機一巡で paste 由来の改行焼き込みバグも同時発見 → beta.2 で修正)**。**遡及 ADR 0017〜0025 は 2026-07-10 に全 9 本起草済み** (§15.3、ADR-0016 は 0019 に吸収)。β.1〜β.150 の経緯詳細は `CHANGELOG-history.md` (2026-06-22 に本書から退避) と §6.4 のポインタを参照。

> **β71〜β147 の詳細変更ログ + β 卒業ロードマップ (2026-05-25 確定) は `CHANGELOG-history.md` へ退避 (2026-06-22 整理)。** 製品は stable v2.0.13 で β は履歴。設計の現役根拠は §2 (設計思想・禁止事項) / §15 (既知懸念) / `docs/adr/` / memory を参照。印刷・Adobe・FAX・render・D&D の試行錯誤経緯を追うときは `CHANGELOG-history.md` を grep (memory [[feedback_handover_first_before_judgment]])。

**HANDOVER 更新ルール**: HANDOVER.md は **ユーザーが明示的に依頼した時だけ** 書き換える。β タグを切る毎に勝手に refresh しない (2026-05-12 にユーザーから明示)。

---

## 0. このドキュメントの読み方

### まず必ず読む（5 分）

1. **冒頭ヘッダ + 「現状サマリ」** — 現在地と直近完了 / 残課題を 1 分で把握
2. **§1 プロジェクトの全体像** — 何を作っているか、何を作らないか
3. **§2 設計思想と禁止事項** — 絶対に守る制約
4. **§3 ユーザーとの協働方針** — どう振る舞うか
5. **§6 開発ロードマップ** — どこまで来てどこへ向かうか (β テストフェーズ)
6. **§8 次にやること** — 次セッションでスムーズに着手するための優先順
7. **§17 ユーザー要望タスクリスト** — 中期タスクの全体像 (大半は完了、未完了だけ詳細)

### 必要に応じて参照する

- §4: アーキテクチャ詳細（実装時の依存ルール）
- §5: 技術スタック
- §7: 実装済み機能カタログ
- §9: データモデル / SQLite schema
- §10: ファイル構成
- §11: 環境セットアップ・動作確認
- §12: リポジトリ・配布インフラ
- §13: K-PDF2 からの継承と破棄
- §14: AI セッション交代時の注意
- §15: 既知の制約・ADR 状況
- §16: 引き継ぎ運用

### 別ファイルで読む

- `docs/architecture.md` — レイヤ図と依存ルール
- `docs/glossary.md` — 用語定義
- `docs/adr/0001..0027.md` — 重要な設計判断の根拠
- `schema/schema.sql` — SQLite テーブル定義
- `ROADMAP.md` — マイルストーン一覧
- `REVIEW-2026-07-TODO.md` — **2026-07-05 全体レビューの対応タスク集** (目的・根拠・手順は全てそちらに集約、本書は §8.2 のポインタのみ)
- `CHANGELOG-history.md` — **2026-06-22 に本書から分離した履歴の保管庫**。完了 β (β.1〜β.150) の詳細変更ログ・§6.4 β 全表・各 patch の full 詳細・§8 完了済リストを保持。**HANDOVER.md = 現役の正 / これ = 経緯 (いつ何をなぜ)**。印刷・Adobe・FAX・render・D&D 等の試行錯誤の経緯を追うときは両方 grep する

---

## 1. プロジェクトの全体像（1 分で把握）

### このアプリは何か

**K-PDF3** は **法律実務向けの PDF Workspace アプリ**。Windows 98 風レトロ UI を継承しつつ、**「PDF を編集する」のではなく「PDF を背景にした workspace を編集する」** 設計。

### 3-layer 分離（最重要コンセプト）

| レイヤ | 役割 |
|---|---|
| **K-PDF3 workspace**（`.kpdf3` 単一ファイル）| 編集の唯一の真実源（overlay objects） |
| **PDF** | 配布・閲覧・印刷用の成果物（read-only artifact） |
| **annotation** | 外部との通信レイヤ（read-only visual proxy として表示のみ） |

### なぜ K-PDF2 を捨てて作り直しているか

K-PDF2 v0.27.1 で PDF Annotation 書き出しを 4 アプローチ試行 → **viewer 間の baseline / appearance 差異により法律実務に必要な位置精度を構造的に達成不可能** と判明（2026-05-09）。

「Adobe 互換」「他ビューア annotation 互換」「iPad 双方向」を **非目標** として撤回し、**workspace 中心 + flatten 配布** のアーキテクチャへ全面転換。

### 最終的に到達するもの

- 400 ページ PDF を滑らかに開ける軽量 PDF Workspace
- テキスト・スタンプ・印影・墨消し・しおり・ページ番号を **overlay として** 編集
- workspace を保存（Ctrl+S）→ PDF として書き出し（Ctrl+E）の 2 段操作
- 配布版 PDF は flatten された read-only 成果物
- 提出版を `.kpdf3` 内に bit-identical 履歴保管 → 法律実務の真正性要件を満たす
- 真の墨消し（300dpi ラスタ化 + sanitize）
- secure export（qpdf 経由で metadata strip / xref rebuild）
- Win/Mac/Linux クロスビルド配布

---

## 2. 設計思想と禁止事項（絶対に守る）

### 2.1 architecture-first 原則

機能追加より構造の純度を優先する。設計違反のコードは「動いても」マージしない。

### 2.2 PDF は truth ではない

- 真の編集状態は **project data（overlay objects）**
- PDF は **export/render result** として扱う
- 既存 PDF は **immutable background**
- 編集対象は **overlay object のみ**

### 2.3 非目標（向かうべきでない方向）

以下に向かう提案を見たら **stop して § 2.4 を確認**：

- Adobe Acrobat 互換完全編集
- 既存 PDF 文字の自然編集
- HTML→Canvas→PDF による精密再現
- annotation 完全互換往復
- DOM スクリーンショットベース保存
- viewer 依存 annotation 設計
- incremental save 依存
- ブラウザ pixel 基準座標

### 2.4 禁止事項（architecture 違反）

以下はコードレビューで rejected：

- annotation を editable overlay object に変換する
- viewer rendering を export source として使う（DOM screenshot 等）
- canonical 座標系を渡さずに PDF native 座標で object を保持する
- ブラウザ pixel 基準で位置を計算する
- backend layer の API（mupdf 型・pdf-lib 型）を domain layer に持ち込む
- 上位 layer から下位 layer の内部状態を直接いじる
- `domain/` から `backend/` を直接 import する（render layer 経由）

### 2.5 小手先修正の禁止

以下の方向に「逃げる」修正は禁止：

- annotation 位置オフセットの経験的調整
- CSS 微調整による pixel 一致の捏造
- html2canvas 系の workaround
- DOM snapshot hacks

→ **問題は構造で解く**。小手先で隠さない。

---

## 3. ユーザーとの協働方針（重要）

### 3.1 ユーザー像

- **法律実務家、プログラミングは素人**
- 業務で K-PDF2 を実利用している
- 全面作り直しのため業務凍結を許容している（K-PDF2 v0.27.0 を継続利用）
- 判断材料を整理して提示すれば、的確に決断する
- 字義通りより **趣旨を読み取って** 提案する方が喜ぶ

### 3.2 推奨される振る舞い

- **判断材料を整理** → 選択肢の比較とおすすめを提示 → 最終決定はユーザー
- **先回り提案**：「こうした方が良いと思います」を常に
- **趣旨優先**：プロンプトを字義通りに解さない
- **長期目的を見失わない**：目の前のステップに没頭して 3-layer 分離を破る変更をしない
- **重要判断時は §2 に立ち返る**
- **アーキテクチャ判断は ADR を新設してから着手**

### 3.3 やってはいけないこと

- 過度に技術用語で説明する（必要なら平易な表現に置き換える）
- 自動更新で HANDOVER.md を頻繁に書き換える（明示依頼時のみ）
- 黙って大規模変更を加える
- ユーザーの方針確認を待たずに architectural decision を作る

---

## 4. アーキテクチャ詳細

### 4.1 レイヤ構造

```
┌─────────────────────────────────────────────────────────────┐
│  UI Layer                                                   │
│  - DOM + 98.css chrome（ウィンドウ・メニュー・ダイアログ）  │
│  - tab bar / sidebar / panels                               │
│  - フォント: MS UI Gothic                                   │
└─────────────────────────────────────────────────────────────┘
                  ↓ events
┌─────────────────────────────────────────────────────────────┐
│  Application Layer                                          │
│  - Workspace manager（multi-project、タブ管理）             │
│  - Selection / focus / shortcut                             │
│  - Save / Export flow                                       │
└─────────────────────────────────────────────────────────────┘
                  ↓ commands
┌─────────────────────────────────────────────────────────────┐
│  Domain Layer (the truth)                                   │
│  - Project store: overlay objects                           │
│  - History store: command stack                             │
│  - Coordinate system: canonical (PDF point 72dpi)           │
│  - Pub/Sub store（自前、React 不採用）                      │
└─────────────────────────────────────────────────────────────┘
                  ↓ render request
┌─────────────────────────────────────────────────────────────┐
│  Render Layer                                               │
│  - Layout engine（mupdf.js Font + Text）                    │
│  - Viewer renderer（Canvas truth + DOM editing）            │
│  - PDF renderer（export、content stream 直接生成）          │
│  - Print pipeline（export → temp PDF → PDF Reader CLI）     │
└─────────────────────────────────────────────────────────────┘
                  ↓ persistence / IO
┌─────────────────────────────────────────────────────────────┐
│  Persistence Layer                                          │
│  - SQLite（better-sqlite3、WAL モード）                     │
│  - Asset library（アプリ全体で 1 つ、stamps.db）            │
│  - File I/O（Electron main process）                        │
└─────────────────────────────────────────────────────────────┘
                  ↓ adapters
┌─────────────────────────────────────────────────────────────┐
│  Backend Adapters (isolated)                                │
│  - mupdf.js（WASM、AGPL）— layout / page render / export    │
│  - pdf-lib（utility ops）— metadata / outline 等            │
│  - qpdf（Apache 2.0）— sanitize / xref rebuild (M6 残)      │
└─────────────────────────────────────────────────────────────┘
```

### 4.2 依存ルール（必須、将来 dependency-cruiser でチェック予定）

1. 上位 layer は下位 layer を呼んでよい
2. 下位 layer は上位 layer を **知らない**
3. `domain/` は `backend/` を **直接知らない**（render layer 経由）
4. `mupdf.js / pdf-lib / qpdf` は `backend/` 内に **閉じ込める**
5. 編集の真実は Domain Layer にしかない（render は読み取り、persistence は書き出し）

### 4.3 ディレクトリと責務

```
src/
├── main/         Electron メインプロセス（IPC、native dialog、file I/O、印刷経路）
├── renderer/     Electron レンダラ（UI、viewer、editor、12 モジュールに分散）
├── domain/       純 JS / 純粋 logic（store / coordinate / history / overlay model）
├── backend/      mupdf wrapper / pdf-lib wrapper
└── shared/       ipc 型定義 / 共通型（必要に応じて拡張）
```

依存方向：
- `renderer/` → `domain/` →（`backend/` を直接呼ばない、render layer 経由）
- `main/` → `domain/`（file I/O、persistence の orchestration）
- `backend/` → 外部 native lib のみ

### 4.4 renderer モジュール構成 (B2 で確立、β71)

renderer.js は中央 orchestrator として残し、機能別モジュールに分散 (B2 完了時 4,472 行 → 2026-07-10 実測 8,019 行に再肥大 → **S6 リファクタ = REVIEW-2026-07 #8 で 2026-07-23 にその1〜その6 + cleanup 完了、4,997 行**。v2.0.21 stable で配信済み):

| ファイル | 行数 | 役割 |
|---|---|---|
| `busy-modal.js` | 59 | showBusy / updateBusy / hideBusy + cancel handler |
| `dialogs.js` | 58 | customConfirm (98 風 window.confirm 代替) |
| `file-browser.js` | 351 | 自前 open/save/folder ファイルダイアログ + .lnk 解決 |
| `overlay-edit.js` | 297 | text/callout 編集 commit + measure helpers |
| `overlay-selection.js` | 353 | multi-select Set + Ctrl/Shift + alignment + Single/Double click 分離 |
| `overlay-placement.js` | 438 | placeText/Marker/Callout/Redaction + toolbar accessor |
| `stamp-helpers.js` | 124 | HiDPI canvas / tint / drawStampMixedText (純粋ヘルパー) |
| `stamp-presets.js` | 491 | preset cache + palette UI + ghost cursor + placeStamp |
| `stamp-dialogs.js` | 1109 | manager + 3 register dialog + font + 試し置き trial 統合 |
| `bookmark-pane.js` | 591 | CRUD + DnD + Tab indent/outdent + 右クリックメニュー |
| `print-flow.js` | 568 | printDialog + プロパティ→DocumentPropertiesW + actionPrint |
| `tab-manager.js` | 408 | tabs Map + applyTab + DnD reorder + 別ウインドウ間 docking |
| `image-export.js` | 390 | β97 画像書き出し (PDF→画像 / 範囲選択画像保存) — S6 その1 (2026-07-23) |
| `save-flow.js` | 423 | actionSave / actionExportToPath / ADR-0026 戻す + 確定版ステータス表示 — S6 その2 (2026-07-23) |
| `sidebar-thumbs.js` | 1367 | サムネ描画 (observer 遅延) + D&D 並び替え/挿入 + ＋gap/白紙挿入 + 複数選択 + 削除 + 右クリックメニュー + サイドバー開閉/タブ切替 — S6 その3 (2026-07-23)。selection/D&D/gap ヘルパーは split-view.js と共有 |
| `split-view.js` | 575 | 分割保存パネル (actionSplitSave / 分割点 UI / パート名 / 日付プレフィックス / β.123 プログレッシブサムネ / 分割確定 / refreshSplitView) — S6 その4 (2026-07-23)。isSplitMode は isSplitModeActive() で export、splitState も export (renderer の invalidate 経路用) |
| `page-numbers.js` | 226 | ＋ページ番号一括 (openPageNumbersDialog / applyPageNumbers + β.119 プリセット永続化) — S6 その5 (2026-07-23) |
| `form-tab-order.js` | 540 | β.82 B-6 Tab 順編集モード (番号バッジ + MutationObserver / バッジ D&D / リスト popup 並べ替え・強調・位置永続化) — S6 その6 (2026-07-23)。tabOrderEditMode は state ごと所有 (パターン 3)、isTabOrderEditMode() で公開。記入モードとの排他は setFormFillMode callback 注入 |

renderer.js に残る責務: `isOpen` / `projectStore` / `history` / `viewer` 等の core state、`refreshViewer` / `actionOpen` / `openPdfPath` / `actionExport` (別名ダイアログ→save-flow 委譲)、search、回転系 (`rotatePageBy` — 完成領域)、各種メニュー glue。**S6 は完了 (v2.0.21 で配信済み)**。

設計パターン:
1. state は renderer.js に残し、各モジュールは `init({ ...getters })` で getter callback を受ける (alias 切替が live で追従)
2. DOM 単独要素は `document.getElementById` で直接取得 (ID は stable)
3. state が頻繁に書き換わるモジュール (selection 等) は state も移動、外部参照は API 経由
4. TabState 連携モジュールは get/set/clear Snapshot を export し tab-manager 経由で読み書き
5. 双方向密結合は統合 (stamp-dialogs ↔ trial が典型)
6. Module 間の前方参照はアロー関数で遅延解決

### 4.5 主要モジュール (domain / backend / main)

| module | 役割 |
|---|---|
| `domain/coord.js` | canonical ↔ PDF native の transform (rotation 0/90/180/270 + userRotation、matrix + point) |
| `domain/workspace.js` | workspace 高レベル API (open/create、source PDF 取込、page メタ、overlay save/load、export 監査、outline) |
| `domain/page-registry.js` | virtualization 用 page metrics cache + 縦レイアウト + visiblePageRange + `currentPagePos` (現在ページ判定: 上端 + 高さ × 1/3 の点 + 両端規則、v2.0.27) |
| `domain/project-store.js` | overlay CRUD + per-page index + Pub/Sub + dirty flag (renderer 側で生存) |
| `domain/history.js` | command-pattern undo/redo stack |
| `domain/commands.js` | AddOverlay / UpdateOverlay / RemoveOverlay + CompositeCommand |
| `backend/mupdf-pdf-info.js` | page metrics 抽出 / fingerprint / outline |
| `backend/mupdf-layout.js` | layout engine wrapper (shapeLine / measureLine / wrapLines) |
| `backend/mupdf-render.js` | page → Pixmap → RGBA bytes |
| `backend/sqlite-store.js` | better-sqlite3 wrapper (WAL、schema migration、CRUD) |
| `main/main.js` | Electron skeleton + IPC surface (workspace lifecycle / viewer / overlay / export / print / bookmarks / recent / window-state / tab D&D / global-stamp / global-asset / printer-properties / autoUpdater) |
| `main/render-service.js` | page 描画オーケストレーション |
| `main/workspace-registry.js` | userData/index.db で fingerprint → kpdf3 索引 (ADR-0007) |
| `main/updater.js` | electron-updater のラッパ + 98 風 confirm/busy modal IPC。**darwin は自前層 (`updater-mac.js`) に委譲** (イベント名・返り値は同一) |
| `main/updater-mac.js` | **macOS 自前アップデータ** (v2.0.14)。Squirrel.Mac は署名必須で使えないため、latest-mac.yml → zip DL → sha512 検証 → ditto 展開 → 切り離しスクリプトで /Applications 差し替え + 再起動。ログ = `~/Library/Logs/K-PDF3/mac-update.log` |
| `main/print-trays-cups.js` | **CUPS 直送の給紙トレイ選択** (v2.0.14)。lpoptions の広告 + PPD 翻訳 / IPP キーワード和訳 (v2.0.17)。明示トレイはプリセットに勝つ |
| `main/global-stamp-store.js` | userData/stamps.db (全 PDF 共通プリセット) |
| `main/printer-properties-win.js` | DocumentPropertiesW + SetThreadDpiAwarenessContext (4K 対応) |
| `main/preload.cjs` | renderer に露出する `window.kpdf3` API |

---

## 5. 技術スタック

### 5.1 ランタイム

| 項目 | バージョン | 役割 |
|---|---|---|
| Electron | 41.7.1 | デスクトップアプリ化（2026-06-03 に 38→41 へ更新、ADR-0004 §更新。exact 固定） |
| Node.js | 22.22.2 | JavaScript 実行環境 |
| nvm | 0.40.4 | Node バージョン管理 |
| electron-builder | 26.8.1 | クロスビルド配布 |
| electron-updater | 6.8.5 (exact) | 自動アップデート (β5+) |
| koffi | 2.16.2 | Win API 直接コール (printer properties 4K 対応) |

### 5.2 主要ライブラリ

| 項目 | バージョン | ライセンス | 役割 |
|---|---|---|---|
| **mupdf** | ^1.27.0 | **AGPL-3.0** | layout engine / page render / export |
| **better-sqlite3** | ^12.0.0 | MIT | workspace persistence (.kpdf3) |
| pdf-lib | ^1.17 | MIT | utility ops (metadata、/Outlines、embedPdf for 回転ページ) |
| qpdf | 12.3.2 (Win+Mac+Linux 同梱) | Apache 2.0 | secure export sanitize |

### 5.3 同梱バイナリ

| 項目 | ライセンス | 配置 | 役割 |
|---|---|---|---|
| SumatraPDF.exe | GPLv3 (spawn なので link 制約なし) | `vendor/sumatrapdf/` | Win 印刷 fallback (Reader 不在時) |
| qpdf 12.3.2 msvc64 + DLL 群 | Apache-2.0 | `vendor/qpdf/win/` | β.84 secure export (`--remove-info --remove-metadata`)。spawn なので link 制約なし。Linux=`vendor/qpdf/linux/` (公式 portable, 2026-06-03)、Mac=`vendor/qpdf/mac/` (M1 自己完結バンドル, 2026-06-05) で 3 OS 同梱完了 |

### 5.4 フォント（同梱想定）

| 項目 | ライセンス | 役割 |
|---|---|---|
| MS UI Gothic | システム標準 | UI フォント (Win) |
| IPAex 明朝 | IPA フォントライセンス | PDF 出力時の日本語 fallback (M6 同梱予定) |
| CrashNumberingSerif / Gothic | PSY/OPS Freeware | 日付スタンプ数字 (同梱済) |
| CrashNumberingDigits | 同上 (β32 で派生作成) | unicode-range `U+0030-0039` で 0-9 限定、`digitsHanko` チェック用 |

### 5.5 ライセンス注意点

- **mupdf.js が AGPL** → 開発リポを Public 化済 (2026-05-12)、installer も公衆配布されているため AGPL の source 公開要件を厳密に満たす方向に。
- mupdf.js は `backend/` に閉じ込めて、将来の backend swap を可能にする設計。
- SumatraPDF は spawn として呼ぶだけなので GPLv3 の感染なし。

---

## 6. 開発ロードマップ

### 6.1 全体像

```
M1 Foundation → M2 Core → M3 Editing UI → M4 Export → M5 Feature Migration → M6 Polish
   ✅ DONE      ✅ DONE     ✅ DONE        ✅ DONE      ✅ DONE              🚧 大半完了
```

着手日：2026-05-09。実装速度は想定より速く、2026-05-09 の 1 セッション内で M1 → M5 大半まで進んだ。

### 6.2 マイルストーン進行ルール

- 各 M の **Exit criteria を満たすまで次へ進まない**
- 着手前に該当する ADR / glossary 項目を整備
- M5 完了で **v2.0.0-beta.1 release**（業務移行可能）
- M6 完了で **v2.0.0 stable release**
- ユーザー確認は M2 / M3 / M4 / M5 完了時に実施

### 6.3 各マイルストーン

| M | 状態 | 主な成果 |
|---|---|---|
| ✅ **M1** | 完了 | architecture / SQLite / coordinate / mupdf wrapper |
| ✅ **M2** | tag: `v2.0.0-alpha.M2` | object model / virtualization / page render / Win95 chrome (98.css) / PDF-first UX |
| ✅ **M3** | tag: `v2.0.0-alpha.M3` | text/stamp/redaction 編集 / IME / Undo/Redo / Ctrl+S / drag・resize / 右クリック削除 / zoom / page navigation |
| ✅ **M4** | tag: `v2.0.0-alpha.M4` | export pipeline / Smart Save As (byte-copy) / exports 監査ログ / userData 集中保管 |
| ✅ **M5** | tag: `v2.0.0-beta.104` (配布中) | K-PDF2 主要機能 + α (タブ並列編集 / タブ別ウインドウ / 自動アップデート / 印刷 (案 D) / しおり / スタンプ / 画像スタンプ / 検索 / 範囲書出 / 分割保存 / クロス窓ページ挿入 / 申請書テンプレ + 後付け編集 + Tab 順手動編集 / **PDF→画像書き出し + 範囲画像** (β.97) / **オートシェイプ 9 種 + 45° 回転** (β.100-104)) |
| 🚧 **M6 (大半完了)** | β に同梱 | UI ポリッシュ + 機能投入済 (自前タイトルバー / カスタムファイルダイアログ / 印刷プレビュー / 98 風アップデート / マーカー / 墨消し白 / 吹き出し / 編集可能しおり (階層 + drag-reorder) / フォント設定 / ページ番号フッター / B2 モジュール分離 / B3 タブ別ウインドウ / 案 D 印刷 / 4K DPI 対応)。**残**: annotation read-only proxy / qpdf sanitize / Wayland ショートカット / 「後で」恒久対応 / 診断ロガー撤去 |

### 6.4 β テストフロー（β.1〜β.150 → 2026-06-05 v2.0.0 stable へ卒業）

> β.1〜β.150 の全 β 表 (日付 + 内容) は `CHANGELOG-history.md` へ退避 (2026-06-22 整理)。要点: SumatraPDF 同梱で印刷フリーズ根治 (β4) → autoUpdater (β5) → ハイブリッド PDF 組立 (β4/β8) → B2 モジュール分離 + B3 タブ別ウインドウ (β71) → 印刷を案 D = Adobe `/p` に再設計 (β72) → 申請書テンプレ/下敷き印刷 (β80) → secure export/qpdf/真の墨消し (β84-85) → 巨大 PDF サイドカー (β134) → 回転 PDF 印刷天地修正 (β142) → Electron 41 化 + hardening (β145) → ツールバーアイコン化 (β146)。

## 7. 実装済み機能カタログ

### 7.1 ドキュメント (`docs/`)

- `docs/architecture.md` — レイヤ図と依存ルール
- `docs/glossary.md` — 用語定義
- `docs/adr/0001..0030.md` — 重要な設計判断 (詳細は §15.3 ADR 状況。0017〜0025 は 2026-07-10 遡及起草)

### 7.2 ユーザーから見える機能 (現状サマリ)

#### ファイル系

| 機能 | 操作 |
|---|---|
| PDF を開く | toolbar「開く」/ ファイル > 開く / 最近のファイル / PDF を画面に D&D / OS から関連付け起動 (singleInstance) |
| パスワード保護 PDF を開く (v2.0.1/2.0.2) | 暗号化 PDF を開くと自動判定。権限制限のみ/空ユーザーパスワードはそのまま開く。ユーザーパスワード必須なら入力モーダル → qpdf `--decrypt` で復号 → 復号版をワークスペースに保存 (再オープンは再入力不要)。詳細 §15.4 / ADR-0025 候補 |
| カスタム ファイル選択 | OS ダイアログを使わず Win95 風自前ブラウザ。Open / Save / Folder の 3 モード共有 |
| 上書き保存 | Ctrl+S / toolbar「上書き」(workspace flush + 元 PDF を rasterized で上書き、Word 流) |
| 名前を付けて保存 | Ctrl+Shift+S / toolbar「保存」/ ファイル > 名前を付けて保存 (Save As 後 workspace 自動切替)。**v2.0.28-beta.2 (ADR-0030)**: 書き込みがあるときはダイアログに「確定して保存 (既定、焼き込み) / 編集可能として保存」ラジオ。編集可能 = fingerprint だけ違う同じ見た目の PDF を書き、workspace を複製して新タブで開く (フォーム枠・書き込み・回転・しおりそのまま、元タブは最後に保存した状態に戻る、新ファイルの実体は下書き同等)。メニュー「編集可能なまま名前を付けて保存...」はラジオ初期選択版 |
| 範囲書き出し | ファイル > 範囲指定で書き出し |
| 画像として保存 (β97) | ファイル > 画像として保存… → PNG/JPEG、96/150/300/600/900 dpi、全/現/`1-3,5,7-10` 範囲、白黒モード。単一ページは 1 ファイル、複数はフォルダ + 連番 (`<base>_p001.png`) |
| 範囲画像保存 (β97) | toolbar「範囲画像」 / ファイル > 選んだ範囲を画像で保存… → 領域選択モード突入 → ドラッグで矩形指定 → 1 ファイル保存 |
| 分割保存 | toolbar「分割保存」→ サムネビュー + 区切りクリック + 各パート命名 + 日付プレフィックス。分割サムネは Ctrl/Shift click 複数選択 + **Ctrl+A 全選択 (v2.0.27)** + 右クリック 保存/印刷/削除 |
| 印刷 | Ctrl+P / toolbar「印刷」→ **案 D**: Adobe / Foxit / PDF-XChange のネイティブダイアログ直接起動。Reader 不在環境は K-PDF3 自前ダイアログ + Sumatra/Chromium silent fallback |
| 印影黒印刷 (旧「白黒印刷」、v2.0.27 で改名) | toolbar「印影黒印刷」/ 印刷メニュー → **この 1 回だけ** 書き込み overlay (テキスト / スタンプ / 印影 / 図形 / 吹き出し / フォーム枠) を黒に投影して通常印刷フローへ (`actionPrint({mono:true})`)。元 PDF の中身・マーカー (蛍光)・プリンタ設定は不変。書き込みが無い PDF では「印刷」と同一。用途 = 白黒プリンタで赤印影が薄くなる事故の回避。FAX は常にこれを強制、下敷き印刷は常に色そのまま |
| 文字選択モード (v2.0.26) | toolbar の I ビームアイコン (v2.0.27 でアイコンのみに、ラベル無し。ホバー / » 退避時は「文字選択」) → OCR 済み PDF の文字をなぞって選択 → Ctrl+C / 右クリックでコピー (透明テキストレイヤー方式、`text-select.js`) |
| 複数ページ→単一 PDF 保存 | サムネ複数選択 → 右クリック「N ページを PDF として保存…」 (連続=`p3-5` / 非連続=`Npages`) |
| 単ページ PDF 保存 | サムネ右クリック「このページを PDF として保存…」 (§17.2 の D&D 代替) |
| 閉じる時警告 | 未保存 (overlay / ページ削除 / 挿入) があれば確認 |

#### 編集系

| 機能 | 操作 |
|---|---|
| テキスト追加 | toolbar「テキスト」→ 1 クリック配置 → 自動編集モード (IME + フォント/サイズ/色 + 改行 + 編集中横拡張)。v2.0.28-beta.6: 8pt など小さい文字で行末が枠から見切れる問題を修正 (画面の行幅を canvas 採寸幅へ合わせる `_fitMeasuredTextLines`)。v2.0.28-beta.8: 改行入りテキストの確定後に行が枠から見切れる問題を修正 (確定時の枠を表示と同じ canvas 採寸で広げる `fitTextOverlayBoxToLayout`)。v2.0.28-beta.9: 配置済みの枠のサイズ / 書体を後から変えると枠も追従 (`refitTextOverlayBoxForStyle`) / 置いた直後・未入力の枠は編集中の Ctrl+Z で配置ごと取消 / 文字サイズ・色は記憶せず毎回 12pt・黒へ戻す。v2.0.28-beta.10: 編集中の Tab = 確定して離れるだけ (フォーカスを他へ移さない) / 1 文字も打たずに離れたテキスト枠は自動で取消 (連続入力は維持) |
| 印影・テキスト・画像スタンプ | toolbar「印影」/「スタンプ」→ palette popup から選択 → 配置。スタンプは **全 PDF 共通** (`stamps.db`) |
| スタンプ管理 | ツール > スタンプ管理。日付 / テキスト / 画像の 4 種 register dialog + 編集 (upsert) + 削除 + フォント設定 (全角/半角別 stack)。v2.0.28-beta.7: 一覧サムネを表示倍率 (モニタ移動) の変化で描き直す |
| 日付スタンプ | `-8.-5.-9` / `-8．-5．-9` (全角ピリオド) / `令和-8年-5月-9日` / **`-8 -5 -9` (字間調整 distribute-3)** の 4 形式 |
| 真の墨消し | toolbar「墨消し」→ ドラッグで範囲指定 (黒 / 白 切替)。v2.0.28-beta.4: 墨消し入り文書の保存が「No PDF header found」で失敗するバグを修正 (redact-source.js の WASM ヒープビュー detach) |
| マーカー | toolbar「マーカー」→ 横方向ドラッグ (4 色、opacity 0.3) |
| 吹き出し | toolbar「吹き出し」→ ドラッグでクリック=矢印先端、リリース=テキストアンカー (矢じり + 折返し対応 + 矢印先端ハンドル) |
| ページ番号フッター | toolbar ボタン + 位置/形式/開始番号/サイズダイアログ |
| オートシェイプ (β100-104) | toolbar「図形」→ shape palette popup から 9 種 (直線 / 矢印 / 双方矢印 / ブロック矢印 / 双方ブロック / 四角 / 角丸四角 / 楕円 / 楕円+×) を選択 → ドラッグで配置 (常に右向き)。配置後 popup の ↺↻ ボタンで 45° 単位回転 (`length`/`crossSize` 不変、bbox AABB 派生)。線色 5 色、太さ 4 段、中空 / 塗りつぶし切替 |
| overlay 操作 | drag で移動、四隅で resize、**シングルクリック=選択 / ダブルクリック=編集** (β74)、右クリックメニュー (コピー / 貼り付け / 削除) |
| Undo/Redo | Ctrl+Z / Ctrl+Y / Ctrl+Shift+Z / 編集 menu (`CompositeCommand` で多重削除・整列も 1 unit) |
| 複数選択 | Ctrl/Cmd+click = toggle、Shift+click = reading-order range、`#align-bar` (2+ 選択時、左/上/右/下 整列) |
| クリップボード | Ctrl+C/V + 右クリックメニュー。**OS 画像 paste** (β76): Ctrl+V / 右クリック「貼り付け」で PNG/JPEG/WebP を image stamp として挿入 |
| ページ削除 | サムネ複数選択 + Delete (pending workflow → Ctrl+S で flush) |
| ページ挿入 | サムネ間「+」hover → クリックでダイアログ (白紙 / テキスト付き、72pt 表示)。白紙も外部 PDF 挿入と同じ「見えている隣接ページの中点 display_order」で位置決め (v2.0.27、`afterKey` → `Workspace.visualGapAfter`) |
| 外部 PDF 挿入 | サムネ間 gap に外部 PDF を D&D → image-backed synthetic page (inserted_pages.image_blob、144 dpi raster + INSERT) |
| クロス窓ページ挿入 (β79) | A 窓のサムネ (sidebar / split-view) を選択 → B 窓の +gap / サムネ / split-view にドロップ → 選択ページを B 窓に synthetic page として挿入 (COPY 動作、A 窓不変、回転 + 多選択 + image-only synth 対応) |
| サムネ D&D 並び替え | pages + inserted_pages 両方に `display_order`、reorderAllPages IPC、複数選択一括移動 (相対順序保持) |
| ページ回転 | toolbar ↺/↻ + サムネ右クリック menu (split / sidebar / viewer の優先順、`visiblePageNow` = `currentPagePos` の同期 scrollTop 読みで race-free)。**v2.0.28-beta.1**: 全経路が `runRotationWithIndicator` を通る — 処理中は「ページを回転」モーダル (段階: PDF に記録中 → 画面とサムネイル更新中 / 何ページ目 / 経過秒 / %)、追加クリックは「回転処理中です」で拒否、「中止して元に戻す」で未処理は回転せず処理済みは逆回転。`rotatePageBy` 本体は不変 (`rotate-progress.js`)。**v2.0.28-beta.11**: toolbar「180°」ボタン + 表示メニュー「180° 回転」(サムネ右クリックの 180° と同じ `rotatePageBy(pageNo, 180)`、本体不変) |

#### 表示・ナビ系

| 機能 | 操作 |
|---|---|
| ページ表示 | スクロール、PageUp/PageDown、Ctrl+G、ステータス「N / total」 |
| 拡大縮小 | Ctrl+= / Ctrl+- / Ctrl+0 / fit-window / **Ctrl+3 = 幅をウィンドウに合わせる** (β76) / toolbar zoom dropdown / Ctrl+ホイール / **右ダブルクリック = 幅をウィンドウに合わせる** (v2.0.28-beta.11) |
| 混在サイズ PDF | fit-width で現在ページを viewport 中央寄せ (β76 `recenterCurrentPageHorizontally`) |
| 現在ページ判定 (v2.0.27) | viewport 上端 + 高さ × 1/3 の点を含むページ (`CURRENT_PAGE_PROBE`)。文書先頭が見えていれば 1 ページ目・末尾が見えていれば最終ページ。`scrollToPage` は行き先を `_navPin` で固定し手 scroll で解除。しおり / 回転 / 分割自動選択 / 印刷「現在のページ」/ N/M / サムネ枠すべて同規則。**v2.0.28-beta.1**: `setZoom` は pin が有効なら比率スクロールではなく pin ページ先頭に揃える (回転直後の fit 再適用で隣ページが current に落ちるのを防ぐ)。fit の自動再適用は viewport 寸法が実際に変わったときだけ (`fit-guard.js`) |
| 表示解像度切替 | ツール > 表示解像度: 標準 / 高 / 最高 (HiDPI canvas oversample) |
| サムネイル | サイドバー「サムネイル」タブ + IntersectionObserver lazy。非 A4 バッジ表示 (split-view も β76) |
| しおり | サイドバー「しおり」タブ / F4。階層 + drag-reorder + Tab で indent/outdent / 双クリックリネーム / 自動取込 |
| サイドバー開閉 | F4 / 左端の縦ハンドル / メニュー、幅は localStorage 永続化 |
| 検索 (Ctrl+F) | toolbar 右端 → ページ単位ヒットを順次ジャンプ (mupdf `Page.search()`) |
| ページポップアップ | toolbar「別窓」→ 現ページのスナップショット PNG を frameless BrowserWindow に表示 (📌 always-on-top、Esc 閉) |

#### タブ・ウインドウ系

| 機能 | 操作 |
|---|---|
| タブ | Ctrl+T (新規) / Ctrl+W (閉) / +/× ボタン / dirty マーク / 複数 dirty タブの一括確認 / ドラッグ並び替え。**v2.0.28-beta.3**: 倍率モード・倍率はタブごと (`TabState.zoomMode` / `zoom`、新規タブは直前タブを引き継ぐ)、復帰位置はページ基準アンカー (`viewer.getScrollAnchor` / `scrollTopForAnchor`、pin 中は行き先ページごと) で「見ていたページの同じ位置」に戻る。**v2.0.28-beta.5**: 混在サイズ文書 (A4 縦 + 横長) のタブ復帰 — viewport 寸法が同じなら倍率・横位置 (scrollLeft) を離れたときのまま (fit 再計算しない)、寸法が変わっていたら見ていたページ基準で再フィット + 中央寄せ |
| フォーム枠の連動グループ (v2.0.28-beta.3) | テキスト枠パネル「連動:」に同じ名前 (例: 氏名) を付けた枠が 1 グループ。連動元 = Tab 順で最初の枠。連動元に記入・確定 → 連動先は全部同じ値 (手入力で別内容にしていても揃う)。連動先は手入力で別内容にでき (連動元には伝播しない)、空にして確定すると連動元の値に戻る。Undo 1 回で連動分も戻る。`properties.linkGroup`、判定は純関数 `form-link.js` |
| **タブ別ウインドウ** (β71、B3) | 5 経路: タブ右クリック「別ウインドウへ移動」/ ツールバー「別窓化」/ ファイル > 別ウインドウで開く… / drag tearout (タブを bar 外へ) / drag dock-back (別窓のタブを本窓のバーへ)。子ウインドウは Chrome 風 last-tab-out で自動 close |
| 自前タイトルバー | 98.css 青いバー、frame:false で OS chrome なし。最小化/最大化/閉じる + double-click 最大化 + ドラッグ |
| タイトル動的反映 | 開いてる PDF のファイル名 + dirty マーク |
| ウインドウ位置永続化 | `userData/window-state.json` (β44) |
| 自動アップデート (β5+) | 起動 3 秒後に `autoUpdater.checkForUpdates()` → 98 風 confirm「ダウンロードしますか?」→ busy modal 進捗 → 「再起動して適用?」。ヘルプ > 更新を確認...で手動チェック |

#### UI 補助

| 機能 | 操作 |
|---|---|
| ホバーヒント | toolbar / メニューの項目 → 左下ステータス |
| 砂時計カーソル | 書き出し / 印刷 / 描画中、`body.is-busy` |
| バージョン情報 | ヘルプ > バージョン情報 → 自前モーダル (Electron / Node / Platform、リロード / 開発者ツール ボタンも兼ねる) |
| クラッシュログ表示 | ヘルプ > クラッシュログを開く (β51〜、stable 前撤去予定) |

### 7.3 設計上の決まりごと

- **ProjectStore は renderer 側に常駐**。main は SQLite I/O だけ (M3-1 確定)
- **kpdf3 は userData に集中保管** (`~/.config/K-PDF3/workspaces/`)。fingerprint 索引 (`index.db`) で PDF と紐付け (ADR-0007)
- **スタンプ preset は全 PDF 共通** (`<userData>/stamps.db`、β3 移行)。初回 workspace 開時に旧 workspace 内 preset を global へ自動マイグレート
- **Save = workspace state** (Ctrl+S、kpdf3 + 元 PDF 上書き)。**Save As = export + workspace 自動切替** (Ctrl+Shift+S)
- **ディスク上の PDF は普通の名前** (`契約書.pdf`)。kpdf3 はユーザーから見えない (ADR-0007)
- **Win95 風 UI** (98.css vendored、frame:false)。toolbar 押下状態 + ツールメニュー ✓ で同期 (ADR-0006)
- **ページ削除は pending workflow**、Ctrl+S で flush。**ページ挿入は即時 DB 反映** (`workspaceMutated` フラグで dirty)
- **synthetic ページのレンダは renderer 側 canvas で完結**。main は触らない
- **ハイブリッド PDF 組立** (β4〜、`assembleHybridPdf`): 編集なしページは元 PDF を vector 維持で copyPages、編集ありは元 vector + 600dpi overlay PNG、synthetic / 回転は full-rasterize JPEG (β8 で回転も embedPdf で vector 維持化)。`EXPORT_ZOOM = 900/72` (β31〜)
- **印刷経路** (案 D、β72〜): K-PDF3 印刷ボタン → temp PDF 生成 → Adobe `/p` → ネイティブダイアログ → ユーザ印刷確定 → Win32_PrintJob 監視 → 新規ジョブ検出 → 3 秒バッファ → `taskkill /F /T`。Reader 不在は Sumatra/Chromium fallback

### 7.4 テスト

| テスト | 結果 | 環境 |
|---|---|---|
| `coord.test.mjs` | 83 pass | plain node |
| `page-registry.test.mjs` | 48 pass | plain node |
| `project-store.test.mjs` | 59 pass | plain node |
| `history.test.mjs` | 45 pass | plain node |
| `sidecar-sweep.test.mjs` (β.147/beta.2) | 27 pass | plain node |
| `session-store.test.mjs` | 16 pass | plain node |
| `renderer-load-smoke.mjs` (v2.0.24、renderer module graph が評価完了するか) | 2 pass | Electron runner (先頭) |
| `m1-exit-criteria.mjs` | 51 pass | Electron runner |
| `m3-overlay-persistence.mjs` (ADR-0026 lineage 含む) | 76 pass | Electron runner |
| `workspace-cleanup.test.mjs` (ADR-0027) | 31 pass | Electron runner |
| `source-encrypted-flag.test.mjs` (REVIEW #3) | 5 pass | Electron runner |
| `workspace-portability.test.mjs` (Mac 移行 fallback) | 9 pass | Electron runner |
| `inserted-page-order.test.mjs` (v2.0.27-beta.5 白紙位置) | 12 pass | Electron runner |
| `stamp-export-import.test.mjs` (userData 差し替えのため最後) | 13 pass | Electron runner |
| `render.test.mjs` | 11 pass | plain node |
| `render-service.test.mjs` | 27 pass | plain node |
| `rotation-overlay.test.mjs` (v2.0.14 で総当たり化) | 54 pass | `node --test` (source 4×4 + 挿入 4×4×吹き出し有無) |
| `page-reorder-export.test.mjs` (v2.0.11) | 6 pass | `node --test` |
| `byte-copy-gate.test.mjs` (REVIEW #4) | 20 pass | `node --test` |
| `vector-text-layer.test.mjs` (v2.0.13-beta.1) | 14 tests / fail 0 | `node --test` (入れ子 suite 構成) |
| `text-layout-measure.test.mjs` (ADR-0028 共有採寸 + v2.0.28-beta.6 行幅 / 縮小率 + beta.8 確定時の枠フィット + beta.9 書式後付け変更の枠追従) | 17 pass | `node --test` (stub ctx で数式を固定。実フォントの見え方は実機確認) |
| `pdf-repair.test.mjs` (v2.0.13-beta.2 / 暗号化は v2.0.14) | 10 pass | `node --test` |
| `print-trays-cups.test.mjs` (v2.0.14/17 給紙トレイ) | 12 pass | `node --test` |
| `updater-mac.test.mjs` (v2.0.14 Mac 更新) | 7 pass | `node --test` |
| `crop-a4.test.mjs` (v2.0.27-beta.3 ADR-0029) | 5 pass | `node --test` |
| `fit-guard.test.mjs` (v2.0.28-beta.1 fit 再適用判定 / ズーム往復検知) | 7 pass | `node --test` |
| `rotate-progress.test.mjs` (v2.0.28-beta.1 回転インジケーターの % / 文言) | 7 pass | `node --test` |
| `editable-copy-clone.test.mjs` (v2.0.28-beta.2 ADR-0030 workspace 複製、元 workspace 不変) | 31 pass | Electron runner (inserted-page-order の次、stamp-export-import の前) |
| `editable-copy-bytes.test.mjs` (v2.0.28-beta.2 fingerprint 別個体化 / 増分保存 / fallback) | 5 pass | `node --test` |
| `tab-scroll-anchor.test.mjs` (v2.0.28-beta.3 タブ復帰のページ基準アンカー + beta.5 横位置の中央寄せ) | 8 pass | `node --test` (viewer.js は import 時に DOM を触らないので疑似 viewer で検証) |
| `form-link.test.mjs` (v2.0.28-beta.3 フォーム連動グループの伝播規則) | 7 pass | `node --test` |
| **合計** | **Electron ランナー 9 本 230 項目 + node 系すべて fail 0（2026-10-08 実測、npm test 全 pass）** | |

```bash
npm test                 # 全テスト
npm run test:coord       # 個別実行
npm run test:m1          # Electron ランナー 9 本 (renderer-load-smoke → m1 → m3 → workspace-cleanup → source-encrypted-flag → workspace-portability → inserted-page-order → editable-copy-clone → stamp-export-import)
ELECTRON_RUN_AS_NODE=1 npx electron test/inserted-page-order.test.mjs   # SQLite 系テストを 1 本だけ回す (better-sqlite3 は Electron ABI なので plain node は不可)
```

⚠️ **Electron ランナーの落とし穴 (2026-08-29 発見・v2.0.27-beta.6 で修正)**: 先頭の `renderer-load-smoke.mjs` が BrowserWindow を `destroy()` すると Electron 既定の `window-all-closed` → quit (exit 0) が走り、**v2.0.24 から約 1 か月、smoke 以降の 6 本が `npm test` で一度も走らず緑のままだった**。`test/electron-runner.cjs` に `app.on("window-all-closed", noop)` を入れて修正。**npm test が緑でも、Electron ランナーの出力に「=== Result」/「N pass」行が 8 本ぶんあるかを確認すること** (npm 経由だと stdout が途中で切れることもあるので、疑わしいときは `./node_modules/.bin/electron --no-sandbox test/electron-runner.cjs > out.txt 2>&1` で直接回す)。

2026-05-10 以降の追加機能 (ページ削除 / 挿入 / Save As / 検索 / スタンプ管理 / 画像スタンプ / 編集可能しおり / callout / タブ別ウインドウ) は手動確認のみ。Electron runner で round-trip テスト追加すべき (低優先)。

---

## 8. 次にやること（次セッション着手前ガイド）

### 8.1 起動・確認

```bash
cd ~/デスクトップ/k-pdf3
git fetch --all --tags --force
git pull --ff-only origin main
git log --oneline | head -20       # 最新は v2.0.27-beta.2 (Windows β、2026-08-22、CI 成功・配布物確認済み)。stable は v2.0.26 (2026-08-20、3 OS)
npm test                           # node --test 16 スイート + electron-runner、全 fail 0 (2026-08-22 実測)
npm run dev                        # electronmon (推奨、自動 reload。Wayland では reload が効かない時あり、その場合 dev を完全 kill + 再起動)
# または npm start                 # 単発起動
```

### 8.2 短期の優先順

#### 🟡 v2.0.28-beta.11 の実機確認 — 右ダブルクリックで幅合わせ / 180° 回転ボタン (2026-12-25 配信、Windows β、冒頭エントリ参照)

**右ダブルクリック**

1. **本丸**: 倍率を 150% などにして紙面を右ダブルクリック → 幅合わせになり、倍率欄が「幅をウィンドウに合わせる」になる
2. **右クリック 1 回**: 従来どおりメニューが出て、各項目 (テキスト / 貼り付け など) が使える
3. **誤発火なし**: テキスト枠・スタンプの上で右ダブルクリックしても、削除やコピーが勝手に実行されない
4. **サムネ**: サムネの右クリックメニューが従来どおり

**180° 回転**

1. **画面 (本丸)**: 見ているページが上下逆になり、テキスト・スタンプ・吹き出し (矢印の向き) も一緒に回る
2. **往復**: もう一度押すと元に戻る
3. **複数選択**: サムネで複数ページを選んで 180° → 選んだページだけ回る
4. **出力**: 180° 回したページを 印刷 / 別名保存 / 確定保存 / サムネ / FAX で個別に確認 → 画面と同じ向き
5. **大部 PDF**: 途中ページで押してもちかちかせず、処理中表示が出て「中止して元に戻す」が効く
6. **回帰**: ↺ ↻ の 90° 回転が従来どおり

#### 🟡 v2.0.28-beta.10 の実機確認 — Tab 後の Ctrl+Z / 打たずに離れたテキスト枠の自動取消 (2026-12-21 配信、Windows β、冒頭エントリ参照)

1. **ご報告の流れ (本丸)**: テキスト入力 → Tab → 別の場所を誤クリック →「テキスト」が出る → Tab → 枠が消えている
2. **枠外クリック / Esc**: 誤クリックで出た枠を、打たずに枠外クリックまたは Esc で離れても消える
3. **入力した枠は残る**: 文字を打って Tab → 枠が残り、内容が確定している (IME 変換・貼り付けでも)
4. **Tab 後の Ctrl+Z**: 文字を打って Tab → Ctrl+Z → 入力が取り消される
5. **連続入力**: A ボタンを押し直さずに、クリック → 入力 → Tab → クリック → 入力が続けられる
6. **フォーム記入**: 記入モードの Tab で次の欄へ移る動きが従来どおり
7. **吹き出し**: 置いて何も打たずに離れても消えない (従来どおり)

#### 🟡 v2.0.28-beta.9 の実機確認 — 文字サイズ後付け変更の枠追従 / Ctrl+Z / 12pt・黒へ戻す (2026-12-21 配信、Windows β、冒頭エントリ参照)

1. **枠の追従 (画面)**: 12pt で 2〜3 行のテキストを置く → 枠を選択 → 24pt に変更 → 枠が広がり見切れない。8pt に下げると枠も縮む
2. **枠の追従 (出力)**: 1 の枠を印刷 / 別名保存 / 確定保存 / サムネで見て、画面と同じ折返しで見切れていない
3. **右端**: 紙の右寄りに置いた枠を 36pt にして、右にはみ出さず下に伸びる
4. **手で狭めた枠**: 枠を手で狭めて 2 行に折り返させる → サイズを変更 → 折返し位置が変わらず、枠が横に広がり直さない (画面・印刷・別名保存で同じ)
5. **回転ページ**: 回転済みページ上のテキストでもサイズ変更で見切れない
6. **Ctrl+Z**: テキストモードでクリック → 何も打たずに Ctrl+Z → 枠が消える。吹き出しも同様
7. **Ctrl+Z (入力後)**: 文字を打ってから Ctrl+Z → 打った文字が戻るだけで枠は残る
8. **既定に戻る**: 赤・24pt で 1 つ入力して枠の外をクリック → バーが 12・黒に戻り、次の枠は 12pt・黒
9. **選択解除**: 赤い既存の枠を選択 → 外をクリック → バーが 12・黒に戻る
10. **再起動**: アプリを開き直すと 12・黒で始まる
11. **非干渉**: 色・太字だけの変更で枠が動かない / 吹き出しのサイズ変更・フォーム欄の書式が従来どおり

**「編集を抜けた後でも Ctrl+Z で消せない」** → ユーザー回答で「Tab で外した後」と判明、beta.10 で対応済み (上のブロック)。

#### 🟡 v2.0.28-beta.8 の実機確認 — 改行入りテキストの確定後の見切れ (2026-12-10 配信、Windows β、冒頭エントリ参照)

1. **新規入力 (本丸)**: 改行を含む 3 行以上のテキストを入力して枠外をクリック → 全行が見え、行末の 1 文字が次行へ落ちていない。表示倍率を変えて数回 (幅合わせ / 75% / 125% など)、MS 明朝と MS ゴシックで
2. **再編集 (本丸)**: 確定済みの枠をダブルクリック → 行を追加して枠を離れる → 枠が広がって全行が見える
3. **既に見切れている枠**: ダブルクリックして 1 文字でも変更して確定すると直る (変更なしで枠を離れただけでは直らない = 既知の制約)
4. **紙の右端まで届く長い行**: 右端で折り返し、その分だけ枠が下に伸びる
5. **出力**: 1・2 のテキストを印刷 / 別名保存 / 確定保存 → 画面と同じ行分けで見切れない。サムネも同様
6. **非干渉**: 吹き出し・フォーム欄の入力、回転ページ上のテキスト再編集が従来どおり

**OK なら (上の beta.9 / beta.10 / beta.11 ブロックも OK なら)** beta.1〜11 をまとめて v2.0.28 stable に昇格できる状態 (`releaseType` を `release` に。昇格はユーザーの指示で)。

#### ✅ v2.0.28-beta.1〜beta.7 の実機確認 — 全て確認済み (2026-12-01。beta.4/5 = 11-13 確認OK、beta.6/7 = 12-01 確認OK、beta.1〜3 = 実運用で問題なし・ユーザー判断で確認済み扱い)。以下は当時の確認項目 (beta.2/3 = 2026-10-08、beta.4/5 = 2026-11-13、beta.6/7 = 2026-12-01 配信、Windows β)

**beta.7 スタンプ一覧サムネのぼやけ (冒頭エントリ参照) — ✅ 2026-12-01 実機確認済み**:
1. 倍率の低いモニタで起動 → 倍率の高いモニタへウインドウを移す: スタンプ一覧のサムネがくっきりしている (本丸)。逆方向も同様
2. 移動の前後で選択中のスタンプ (ハイライト) が変わらない
3. 一覧から選んでページに置く動作は従来どおり

**beta.6 小さい文字のテキスト見切れ (冒頭エントリ参照) — ✅ 本丸 (8pt で行末が切れない) は 2026-12-01 実機で改善確認済み**。残りは実運用で検知:
1. 10pt / 12pt の既存テキスト・フォーム記入欄 (特に右寄せ / 中央寄せ) の見え方が変わっていない
2. 8pt テキストの印刷プレビュー / 別名保存 PDF の折返しが画面と同じ

**beta.5 混在サイズ文書のタブ復帰 (冒頭エントリ参照) — ✅ 2026-11-13 実機確認済み (以下は当時の確認項目)**:
1. 個人添付資料一式 (A4 縦 + 横長混在) の A4 ページを幅合わせで表示 → A3 横の書類のタブ → 戻る: 紙が画面幅いっぱいでずれない (本丸。「背景半分・紙半分」にならない)
2. 同じ文書の横長ページ (p.10 付近) で「幅をウィンドウに合わせる」→ 別タブ → 戻る: 倍率・ページともそのまま
3. A4 で幅合わせ → 横長ページへスクロール → 別タブ → 戻る: 倍率が変わらない
4. 別タブにいる間にウインドウ幅を変えてから戻る: 新しい幅で再フィット、見ていたページが中央
5. 固定 150% 等で横スクロールしてから往復: 横位置もそのまま / A4 だけの文書: 従来どおり

**beta.4 墨消し入り文書の保存 (冒頭エントリ参照) — ✅ 2026-11-13 実機確認済み (以下は当時の確認項目)**:
1. 墨消し入りの大きめの PDF で上書き保存 → エラーなく保存できる (本丸)
2. 同じ文書で名前を付けて保存 / 印刷も通る (同じ `prepare-redacted-source` 経路)
3. 出力を Adobe で開き、墨消し部分の文字が検索・コピーで出ない / 墨消し以外はベクターのまま (くっきり)
4. 墨消しの無い文書の保存・印刷は従来どおり

**全部 OK になった (2026-12-01)** → beta.1〜7 は昇格できる状態。**ただし 2026-12-10 に beta.8 を追加配信したので、昇格は上の beta.8 ブロックの確認後** (`releaseType` を `release` に。昇格はユーザーの指示で)。


**beta.2「編集可能として別名保存」(ADR-0030、冒頭エントリ参照)**:
1. テンプレ A を開いて記入 → 名前を付けて保存 → ラジオ「編集可能として保存」で B → B が新タブで開き記入済み、Tab 巡回・追記できる
2. A のタブは最後に保存した状態 (記入前) に戻っている。A を閉じて開き直しても同じ
3. B を閉じて開き直すと記入が残る (ステータスバー「下書き」)
4. B で下敷き印刷が従来どおり動く
5. B で上書き保存 → 確定保存 → Adobe で記入が見える。「編集に戻す」も効く
6. 非干渉: ラジオ「確定して保存」(既定) の別名保存 / 書き込みのない PDF の別名保存 (ラジオが出ない) / 上書き保存の確定・下書き / 回転ページの別名保存が従来どおり
7. メニュー「編集可能なまま名前を付けて保存...」でラジオが「編集可能」初期選択で開く

**beta.3 (a) タブごとの倍率 + 復帰位置**:
1. A をページ 7 の途中まで読む → B に切替えてスクロール・倍率変更 → A に戻ると元の倍率でページ 7 の同じ位置
2. A で「次へ」でページ 3 先頭に揃えた直後に B へ → A に戻るとページ 3 先頭、ページ表示も 3
3. 最終ページ表示中に切替えて戻る → 最終ページのまま。サイズ混在 / 回転ページでも同じページ
4. A を 150% にした状態で新しいファイルを開く → 150% で開く (従来どおり)。ウインドウ幅を変えてから幅合わせタブに戻る → 新しい幅で再フィット
5. タブを別ウインドウへ出す → 倍率そのまま・見ていたページで開く

**beta.3 (b) フォーム連動グループ**:
1. 枠①と③に連動「氏名」(③は Tab 順で後)。記入モードで①「山田」→ ③も「山田」。①を「田中」に直す → ③も「田中」
2. ③を「佐藤」に直す → ①は「田中」のまま。①を「鈴木」に直す → ③も「鈴木」(ユーザー指定)
3. ③を空にして Enter → ①の値に戻る。Ctrl+Z で連動分も一緒に戻る
4. 下敷き印刷・別名保存 (確定) で③の値がそのまま出る。連動欄が空の枠は従来どおり単独
5. 通常運用で問題なし → beta.1 (回転) と合わせて v2.0.28 stable 昇格 (`releaseType` を `release` に)

#### 🟡 途中ページ回転の「ちかちか + フリーズ」 — 2026-09-09 報告 → 09-10 根因確定・v2.0.28-beta.1 配信 (実運用で問題なし → 2026-12-01 確認済み扱い)

**症状**: ページ数の多い PDF の途中ページを回転すると画面がちかちかしてフリーズ。ユーザーは PDF を縦回転モニターの全画面で見ている (2026-09-10 確認) = 成立条件そのもの。

**根因 (実アプリ + CDP トレースで確定、冒頭 v2.0.28-beta.1 エントリ参照)**: fit-width の `ResizeObserver` 再適用 × `setZoom` の比率スクロール × 現在ページ判定 1/3 probe の三つ巴で、回転した横長ページと隣の縦長ページの間でズーム 0.943 ↔ 1.334 を 0.5 秒周期で無限往復。1 周ごとに全ページ再構築 + 重い描画 → main / renderer とも 100%。

**対策 (fix `fc6042f`)**: `fit-guard.js` (幅が変わったときだけ再フィット + 往復検知クールダウン) / `viewer.setZoom` の pin 維持 / `rotate-progress.js` + `runRotationWithIndicator` (再入ガード・段階/経過秒/% モーダル・中止して元に戻す)。`rotatePageBy` / `resolveRotationTargets` / `rotate-place.js` は不変。

**実機確認 (Windows、縦回転モニター全画面)**:
1. 300 ページ級の途中ページを ↻ → ズームが 1 回だけ変わって止まる (ちかちかしない)、現在ページ表示が回転したページのまま
2. ダイアログの経過秒が進む。大容量なら「記録中」が数秒続くのが正常
3. 処理中に ↻ を押し直す → ステータスバー「回転処理中です」、最終角度は 90° のまま
4. 「中止して元に戻す」→ 元の向きに戻り「回転を中止しました (1 ページを元に戻しました…)」
5. Ctrl+ホイール / ズーム選択で、直前に移動したページが先頭に揃ったままズームされる (仕様変更点。自由 scroll 後は従来どおり)
6. 通常運用 1 週間で回転・ズーム・fit-page に違和感なし → v2.0.28 stable 昇格 (`releaseType` を `release` に復帰)

**残課題 (未着手、次の候補)**: main `kpdf3:set-page-rotation` (main.js `reopenActiveDoc()`) が DB 1 行更新のたびにソース PDF 全バイト再読込 + mupdf 再パース + 全ページ再列挙。300MB で main 停止 1.0 秒 (Linux tmpfs)、Windows の大容量サイドカーではさらに長い想定。`activePages` の該当行だけ更新する追加分岐で解消できる見込み (render 経路は `activePages` の寸法しか見ない)。

**調査の手順メモ (再利用可)**: 合成 PDF は pdf-lib で生成 (A4 300 ページ、2480×3508 PNG をページごとに別画像にすると 300MB 級 = サイドカー経路)。実アプリを `electron . --remote-debugging-port=9333` で起動し、2 つ目のインスタンス起動で PDF パスを渡す (second-instance → `kpdf3:open-pdf-by-os`)。CDP で `page-num-input` に Enter → `btn-rotate-right` click。事前に `Runtime.enable` した常時接続セッションなら、レンダラーが応答不能でも `console.warn` 通知は届く (`Debugger.pause` は効かなかった)。

#### ✅ ADR-0026 戻せる確定保存 の β トライアル — 2026-07-01 → **2026-07-10 実機確認完了・v2.0.13 stable へ昇格 (クローズ)**

**クローズ済**: 実機確認項目 (1)〜(5) 全て問題なし (2026-07-10 ユーザー確認、「編集に戻す」の紛らわしさ報告もなし) → v2.0.13 stable に収録、ADR-0026 ステータスを実装済へ、確定版/下書きの常時表示 (REVIEW #9) も同時実装。以下は当時の記録。

**実装済で β 配信中** (commit `7b9b822`、詳細は冒頭 patch 一覧 v2.0.12-beta.1 / `docs/adr/0026`。**現行配信は v2.0.12-beta.4 = パスワード平文化警告 (beta.3) + byte-copy ゲート一本化 (beta.4) を追加同梱、2026-07-06**)。ユーザーが自分の業務でしばらく運用して不具合を洗い出す方針。**次セッションでは実機フィードバックの反映が最有力タスク** (出れば β.5 で対応 → 同手順 = `releaseType=prerelease` のまま version を上げてタグ `v2.0.12-beta.N` を push、CI が Windows のみビルドし autoUpdater で降る)。なお項目 (1)(2) のうち「編集に戻す」の生存自体は ADR-0027 の掃除検証 (2026-07-05) で実機確認済み。実機で見る項目: (1) テキスト追加→**確定保存**→Dropbox/Adobe で反映→ツールバー**「編集に戻す」**でまた動かせる (2) 戻す→再編集→再確定→また戻せる (マスターは常に最新で一意) (3) 挿入/回転/削除/並び替えを含む状態でも往復して構造が崩れない (4) 「編集に戻す」が Undo (元に戻す) と紛らわしくないか・文言/配置の使い勝手 (5) 確定ダイアログの新文言。**不具合なく安定したら stable v2.0.12 へ昇格** (`releaseType` を `release`、`version` を `2.0.12`、ADR-0026 ステータスを「実装済」へ、stable タグは 3 OS ビルド)。**MVP スコープ外 (将来 opt-in)**: 名前を付けて確定の lineage / 過去世代ロールバック (Model X) / 孤児 workspace 掃除。

#### 🆕 全体レビュー対応シリーズ (2026-07-05 起票) — 詳細・手順は `REVIEW-2026-07-TODO.md` に集約

開発一段落を機に全体レビューを実施し、対応タスク 11 件を専用文書 **`REVIEW-2026-07-TODO.md`** に起票 (本書には二重記載しない)。**進捗 (2026-07-06): 8 件完了** — ✅ #10 ゴミログ削除 / ✅ #6 依存 exact 固定 / ✅ #5 Electron 41 EOL = (a) 一時容認 + 監視継続 (ADR-0004 §更新 2026-07-05) / ✅ #11 PAT 失効 2027-05-11・リマインド routine 設定 / ✅ 🔴 #1 workspace 膨張 → **ADR-0027 + v2.0.12-beta.2「ワークスペースの整理」で解決・実機確認済み (2.9GB 回収)** / ✅ #2 バックアップ → `docs/backup/` バッチ + スケジューラ運用開始・復元リハ済 / ✅ #3 パスワード平文化警告 → **v2.0.12-beta.3 配信済・実運用で確認** / ✅ #4 byte-copy ゲート総当たり → **`byteCopyEligible` 一本化 + テスト 20 件、印刷の末尾ページ削除落ち 2 件を同時修正、v2.0.12-beta.4 配信済** (冒頭 patch 一覧参照)。**さらに 2026-07-10 (v2.0.13 stable 昇格時) に 2 件完了**: ✅ #9 確定版ステータス可視化 → ステータスバー常時表示 (v2.0.13 同乗、ADR-0026 UI 追補) / ✅ #7 ドキュメント乖離修正 + 遡及 ADR 0017〜0025 全 9 本起草 (本書の本更新)。**✅ #8 renderer.js S6 リファクタも 2026-07-23 に完了し 11 件全完了** — その1 `image-export.js` (`97c7243`) + その2 `save-flow.js` (`e86f5ef`) + その3 `sidebar-thumbs.js` (`ee3e03f`、最大の塊 ~1,280 行) + その4 `split-view.js` (`cd6a79d`) + その5 `page-numbers.js` (`1bea32a`) + その6 `form-tab-order.js` (`a1a2b74`) + 残置 import cleanup (`9e09cd9`)。renderer.js 8,050→4,997 行、純移動・毎 commit npm test 全緑。実機一巡は v2.0.21-beta.1 で「おおむね OK」→ **v2.0.21 stable (3 OS) へ昇格・配信済み**。完了記録表も ✅ 済み (`a8a380d`)。**着手順・各項目の目的/根拠/手順/完了条件は同文書の「推奨着手順」表と完了記録表に従う** (同文書は随時更新可、本書は従来通り明示依頼時のみ)。

#### ✅ マルチディスプレイでテキスト挿入位置が数 px ずれて見える — 2026-07-22 → **ADR-0028 (案 C) 実装・v2.0.22 stable で解決・実機確認済 (2026-07-24 クローズ)**

**クローズ済**: 案 C を ADR-0028 として起草・実装 (`7fcdd88`)、v2.0.22-beta.1 → beta.2 (paste 正規化 `3c604f7` — β 実機一巡で発見した「貼り付けごとに改行が本文へ焼き込まれる」潜在バグの修正) → **2026-07-24 に v2.0.22 stable 昇格 (`cc0e992`、3 OS)**。マルチディスプレイの表示一致・paste とも実機確認 OK。実装詳細は冒頭 patch 一覧 v2.0.22 と `docs/adr/0028` が正。以下は当時の検討記録。

**症状 (2026-07-22 ユーザー報告)**: 横長ディスプレイ (最大化) でテキストを挿入 → 下書き保存のまま縦長ディスプレイで表示すると挿入位置が若干ずれて見える。縦長側の表示を基準に微調整して確定保存したら、実は横長側の表示が正しく、意図と違う位置に焼かれた。

**原因 (2026-07-23 分析確定)**: 保存座標 (canonical PDF pt) は表示に依存せず**最初から正しい**。ずれるのは表示側 — テキストの見た目レイアウトは ①横長画面の DOM ②縦長画面の DOM ③確定出力 (exporter) の **3 つの別エンジンが各自再計算**しており、③ = `wrapCanvasText` canvas 採寸 (EXPORT_ZOOM=900/72 固定、exporter.js) が事実上の真の位置。viewer は canonical×zoom の CSS px で DOM に組ませるため (viewer.js `_createOverlayElement`)、**fit-width 既定 (renderer.js `zoomMode`) でモニタ幅により倍率が変わる** + モニタごとの DPR で、Chromium の折返し判定・字送り丸め・ベースラインスナップが数 px 級にずれる。倍率の大きい横長画面が③に近かったのは必然 (量子化誤差が相対的に小さい)。

**重要な経緯の発見**: **ADR-0002 (2026-05-09 採用) がまさに「viewer/pdf 共通レイアウトエンジン (mupdf)」を決定済み**で、ラッパー `src/backend/mupdf-layout.js` も M1 で作られたが、**import ゼロのまま休眠** (IME=contentEditable 制約 §13.1 で立ち消え)。NG リスト入りの却下案ではなく「採用済み ADR の未完部分」。

**決定 (ユーザー承認 2026-07-23)**: 根治 = **案 C: 非編集時のテキスト表示を wrapCanvasText 採寸の「1 行=1 要素」絶対配置に統一** (v2.0.13 ベクターテキスト層の 1行=1op 資産を流用)。編集中は contentEditable 維持 (IME 制約)。**ユーザーが許容済みの制約**: ①編集終了時に文字がスナップして動くことがある ②編集中は従来のずれが残る (位置判断は編集を抜けてから) ③禁則の見え方が編集中/確定表示で変わる (wrapCanvasText は禁則なし) ④既存文書の画面折返しが変わって見える。**順序 = #8 S6 リファクタ完了 (✅ 2026-07-23、v2.0.21) → 次セッションで ADR-0002 の supersede/追補 ADR 起草 (正は mupdf でなく canvas 採寸に変更、mupdf-layout.js は復活させない) → 案 C 実装 → β トライアル**。案 B (確定表示トグル) は C 決定により見送り。**つなぎ運用: 位置の最終確認は印刷プレビュー (exporter 経路 = 真の位置) で行う**。なお今回の誤位置ファイルは ADR-0026「編集に戻す」で復旧可能。memory [[project_text_layout_unification_plan]]

#### 🔴 最優先・調査中: A3 横向き PDF の通常印刷が天地さかさま (180°) — 2026-06-30

A3 横向き PDF を Adobe `/p` で通常印刷すると **180° 上下逆さま** (打ち出した紙を 180° 回すと一致)、A4 縦は正常。**切り分け済**: K-PDF3 が生成する PDF ページ自体は**プレビュー通り正立** (横向き MediaBox・overlay も正しい=生成バグではない)。**原因の最有力仮説=印刷経路の「回転の二重がけ」**: 横向きページは回転が要るため、Adobe「向き=自動」とドライバ(プリセット)の「横」が**両方 90° 回し合計 180°** になる。縦向き (A4) は回転不要なので失敗しようがない=正常。**下敷きの 180° (v2.0.6) とは別機構**: あちらは「ほぼ白紙ページで Adobe が天地を判定できない」content ambiguity、こちらは横向きの回転二重がけ (どちらも結果は 180°)。**v2.0.6 で実証済の制約**: Adobe `/p` 経路の向きは K-PDF3 から確実に制御できない (✗白埋め込み誘導 / ✗DEVMODE 向き強制=silent 経路専用 / ✗180°先回り=Adobe 仕様変更でサイレント故障)。**事務所複合機でテスト依頼中** (2026-06-30〜): Adobe 縦/横/自動 × プリセット横/縦 の組合せで「回す担当を 1 つに」すれば正立するか確認。結果次第で方針確定 — **②二重回転なら**横向きページだけ印刷経路 (`actionPrintViaReader`) で回転を 1 回に固定して自動でプレビュー通りに、**①Adobe 自動の誤判定なら**下敷き同様の向き警告運用。**いずれも回転ベイク (`rotate-place.js`)・下敷き修正には非干渉で対応する方針** (ユーザー要望「治った所は絶対に触らない」)。詳細な切り分け会話は 2026-06-30 セッション。**画像焼付保存しても直らない** (天地は文字層でなくページの横長形状で決まる、保存ファイル自体は正立=印刷時の設定重なりの問題) ことも確認済。

#### ✅ 別名保存の 3 バグ (暗号化 PDF / 打ち消し合う回転 / 挿入ページの /Rotate 抜け) — **v2.0.14 で構造解決・実機確認済 (2026-07-14)** + (2) 複数ページ一括回転で吹き出し非追従 (未解決・再現待ち — **v2.0.13 で診断表示を同乗済み**) — 2026-07-06

**2026-07-06 にユーザーが実業務の 100 ページ超 PDF で 2 件同時報告。(1) は同日中に mupdf 修復 fallback を実装して β.2 配信済 (詳細は冒頭 patch 一覧 v2.0.13-beta.2。⚠️ 検討時の当たり `saveToBuffer("compress")` は実験で否定され `garbage,clean,sanitize,compress` に補正した — compress 単独は壊れ flate バイトを素通しする)。(2) は再現不能のため未着手。以下は検討記録。** 重要な切り分け: **問題ページだけを非機密のページに絞って切り出す (範囲/選択エクスポート)** と (1)(2) とも**正常に再現しなくなる** → どちらも「元 PDF の特定ページ (おそらく同一) 固有」+「大部・複数ページ一括操作」でだけ顕在化する。問題ページ本体は機密のため共有不可。次回は**非機密の合成再現データを自前で作る** (下記各項の再現手順) 前提。

**🆕 2026-07-14 追記 — flate エラーの真因は「暗号化 PDF」だった (v2.0.14 で構造解決、実機 OK)。以下 3 件は「画面は正しく出力だけ壊れる」= exporter/assembler 側の分岐抜けという同じ形。**

**(1-a) 暗号化 PDF が pdf-lib に生で渡っていた** — v2.0.13-beta.2 の修復 fallback 実装後も `Unknown compression method in flate stream: 190, 7` が再発。**cmf/flg が乱数値なのは「壊れた zlib」ではなく暗号化されたままのストリームを inflate した症状**で、合成の権限付き暗号化 PDF (RC4/AES、ユーザーパスワード空) で同署名を再現した。**pdf-lib には復号機能が一切無い** (`ignoreEncryption:true` は throw しないだけ) → **embedPdf 経路 (回転ベイク/overlay) は throw、copyPages 経路 (無回転・overlay なし) は生ストリームを素通しして**無言で白紙ページを出力**する** (エラーより悪い事故)。**穴は挿入した外部 PDF** — 本体 source は import 時に qpdf 復号済 (ADR-0025) だが `_insertPdfBytesIntoWorkspace` は復号ゲートを通さず生 blob 保存していた。暗号化 PDF は mupdf なら開けるので画面・サムネは正常、pdf-lib を通る書き出し/印刷だけが破綻する。**修復 fallback が救えなかった理由も同根: mupdf の save は既定で暗号化を維持する (PDF_ENCRYPT_KEEP)** ので、修復後も暗号化のままで retry が別の乱数バイトで落ち直していた。修正 = `decryptPdfBytesIfEncrypted` (pdf-repair.js、mupdf `saveToBuffer("decrypt")` 単独 — clean/sanitize は掛けないのでベクター/フォント/構造を保持) を **pdf-lib に渡す直前の全 load 箇所** (assembleHybridPdf の source / 外部 blob、_extractPagesAsPdfBuffer の同 2 箇所) に。非暗号化なら入力オブジェクトを素通しするので正常系は挙動不変。`REPAIR_SAVE_OPTS` にも `decrypt` を追加。test/pdf-repair.test.mjs 4 → 10 件。

**(1-b) 打ち消し合う回転で吹き出しページが横向き出力** — overlay/external の verbatim copyPages 高速パスの条件が `effRot === 0` だった (source 戦略は正しく `userRot === 0` で守られていた)。**effRot = sourceRot + userRot は打ち消し合う**ので、intrinsic /Rotate=90 のページをユーザーが 270° 回して画面で縦にすると effRot=0 → **/Rotate=90 を持ったまま verbatim コピー** → 画面は縦なのに出力だけ横・幅高さ入れ替わり (A3 が A3 でなくなり見切れる)、overlay も content 座標に落ちてズレる。修正 = 条件を `verbatimOverlayCopyEligible(sourceRot, userRot)` (= 両方 0、rotate-place.js) に。effRot=0 でも sourceRot≠0 ならベイクへ回す。**`sourceRot=180 + userRot=180` は「A3 天地さかさま」の形 — 下の 🔴 未解決項目と同根の可能性が高い**。

**(1-c) 挿入ページの intrinsic /Rotate が書き出しで抜ける** — 挿入ページ (synthetic 行) は **/Rotate を DB に持たない** (`_insertPdfBytesIntoWorkspace` が記録するのは mupdf `getBounds()` = 回転適用後の表示寸法だけで rotation 列が無い → renderer が送る sourceRotation は常に 0)。画面は回転適用済みの描画を見ているので正しいが、**embedPdf は /Rotate を無視して native content を描く**ため、ベイク経路で外部ページ自身の 90° が抜け、**紙は canonical 寸法のまま中身だけ左 90° 回って半分見切れる** (A3 挿入ページの実機報告)。verbatim copyPages は /Rotate ごと運ぶので無事 = 「ユーザーが回転を掛けた瞬間だけ壊れる」という見え方になっていた。修正 = external 戦略で外部ページの /Rotate を pdf-lib から読み、ベイク量を `extRot + effRot` にする。高速パス判定も extRot を見る (overlay 無しは従来どおり userRot===0 で verbatim = 実機で正しく出ている経路を変えない / overlay ありは extRot===0 も要求 → 回転した挿入ページに吹き出しを載せたときの overlay ズレも同時に解消)。

**回帰テストは `test/rotation-overlay.test.mjs` に総当たりで固定** (source 4×4 = 16 + 挿入 4×4×吹き出し有無 = 32、計 54 件)。出力 PDF が **mupdf で実際に表示される寸法**・内容の向き・吹き出し位置を検証する形にしてあるので、経路選択のミスが構造的に落ちる。memory [[project_export_rotation_and_encryption_fixes]]

---

**(1) (2026-07-06 当時の記録) 別名保存で `Error: Unknown compression method in flate stream: 175, 253` → ✅ 実装済 (`src/backend/pdf-repair.js` + `assembleHybridPdf` ラッパー化、`test/pdf-repair.test.mjs` で署名再現→修復を固定。残タスク=実 PDF での動作確認のみ)** — 以下当時の検討: **エラーの出所は pdf-lib** (`node_modules/pdf-lib` の `FlateStream`。cmf=175=0xAF → 圧縮メソッド番号 15=無効、FCHECK も不一致 → zlib として解釈できないバイト列)。**構図: 元 PDF は mupdf では正常に開けて閲覧・編集できている**のに、別名保存 (`kpdf3:export-pdf-rasterized` ハンドラ `main.js:3288` → `assembleHybridPdf` `main.js:2146`) の中で **pdf-lib が `PDFDocument.load(sourceBytes, {ignoreEncryption:true})` / `copyPages` する際、元 PDF 内の特定ストリームを inflate できずに throw** する。mupdf は寛容にパース/自己修復するが pdf-lib は厳格なので、壊れかけ flate・非標準のオブジェクトストリーム等で落ちる **pdf-lib の堅牢性ギャップ**。復号は不関与の見込み (開く経路 `main.js:1434` が空パスワード先行で権限のみ暗号化も復号済にする)。**切り出すと直る理由**: bad object を含むページ/共有リソースが部分選択から外れる (範囲エクスポートは `strategy="full"` の always-rasterized 経路も混じり pdf-lib の copyPages を回避する)。**直し方の当たり (検証済に近い、低リスク・正常系不変)**: `assembleHybridPdf` の pdf-lib `PDFDocument.load` / `copyPages` が throw したときだけ、**mupdf で元 sourceBytes を開き直して `doc.saveToBuffer("compress").asUint8Array()` で再保存 (=clean な flate に書き直し) → その修復バイト列で pdf-lib を retry** するフォールバックを噛ませる。mupdf 修復再保存は既に `src/backend/vector-text-layer.js:453` で実績あり (`mupdf.PDFDocument.openDocument` + `saveToBuffer`)、同梱 mupdf 1.27 のみで新規依存なし。フォールバックは**失敗時のみ発火**なので「治った所」の高速 byte-copy / verbatim copyPages 経路には一切触れない。**要検証**: (a) ユーザーの実 PDF (or 同型の合成 PDF) で fallback が実際に成功するか、(b) 修復再保存でベクター/文字層・ページ寸法・/Rotate が崩れないか、(c) secureExport (qpdf) 併用時も破綻しないか、(d) 印刷経路 (`actionPrintViaReader`) にも同じ pdf-lib load があるので**同じ穴が印刷でも出るはず** → fallback は両経路 (export / print) に入れる。

**(2) 複数ページを選択して一気に回転 → 吹き出し (callout) の場所・向きが追従しない** — **単一ページの回転では正常に追従する** (ユーザーが問題ページ 1 枚を切り出して回転→追従 OK を確認)、**複数ページ一括回転でだけ非追従**。**コード上は追従する実装が既に出荷済** (`ec93884 fix(M6): callout follows page rotation`): 一括回転も `rotateCurrentPage` (`renderer.js:4528`) → `resolveRotationTargets` で対象ページ列 → **各ページ `rotatePageBy` を await ループ**で、`rotatePageBy` (`renderer.js:4405`) が箱位置 (`transformRectForRotation`)・矢印ベクトル (`transformArrowForRotation`)・content rotation を projectStore に書き戻す。数式は 4 回転とも検算 OK、`refreshViewer` は overlay を再取得しない (projectStore=メモリの変換済みを viewer が subscribe 描画)、`set-page-rotation` (`main.js:3813`) は main の activePages を更新するだけで overlay に不干渉、overlay は open 時に `loadOverlays()` で**全ページ分**ロード済 (遅延ロードではない)。**→ ここまでの静的解析では「一括でも per-page carry が回るはず」で、非追従の再現経路をコードだけからは特定できていない**。次回の最有力候補と最初の実験: **(i) まず非機密で 3 ページ・page1 に吹き出しの合成 PDF を作り、3 ページ multi-select → 一括回転**して再現するか。再現すれば**バッチループ固有** (候補: ループ内で各 `rotatePageBy` が `await refreshViewer()` を N 回回す間の再入・`viewer._pages` / 選択状態の取り違え、`resolveRotationTargets` が想定外の対象を返す)。**(ii) 3 ページ合成で再現しないなら、問題ページ固有** (最有力=そのページが**元 PDF 由来の intrinsic `/Rotate`≠0** を持つ、あるいは (1) と同じ壊れストリームを持つスキャン/謄写ページ) → `sourceRotation` を絡めた `W_old/H_old` 算出か、大部での特定ページのデータ異常を疑う。**制約 (厳守)**: 単一ページ回転・回転ベイク (`rotate-place.js`)・下敷き (v2.0.6/β142) は「治った所」なので**非干渉で直す** (ユーザー明示ルール)。まず再現を (i)(ii) で二分してから触ること。

**⚠️ 2026-07-06 追報 (再現条件が変わった・現状は再現不能)**: ユーザーが再試行したところ、**今度は複数ページ一括回転でも普通に追従した**。**ダメだった 1 回の具体手順**= ①ファイル**先頭に別の Word ファイルを差し込み** (Office→PDF→挿入経路、β130) → ②**下書き保存** → ③複数ページを掴んで一括回転 → **回転そのものも効かず・吹き出し追従もせず** → ④別名保存もエラー。**一度閉じてから開き直して**同じ一括回転をやると**追従した**。→ **重要な再解釈**: ユーザー表現「**追従も回転もダメ**」=callout の carry 以前に**回転操作自体が適用されていない**。これは `rotatePageBy` の数式バグではなく、**外部差し込み (特に先頭挿入) 後の同一セッション状態の不整合**を強く示唆する。切り分け済の事実: source ページの `page_no` は差し込みで不変・位置は `display_order` 管理で、挿入時 main は `reopenActiveDoc()` (`main.js:3842`) を走らせる → **その後の renderer 側 `viewer._pages` / projectStore / display_order↔page_no マッピングが同一セッション内で一時的にズレ**、`resolveRotationTargets`→`rotatePageBy` が stale/誤対象を掴んだ疑い (close→reopen で全再インデックスされ解消)。(1) の別名保存エラーが同じ失敗インスタンスで併発したのも、同セッションの状態不整合、あるいは**差し込んだ Word→PDF 変換物のストリームを pdf-lib が読めない** ((1) と同型) のどちらか。**次セッションの再現手順 (更新)**: 大きめ or 数ページの PDF に対し **先頭に Word (or 外部 PDF) を差し込み → 下書き保存 → 同一セッションのまま複数ページ選択して一括回転**、を試す。再現したら reopenActiveDoc 後の状態同期 (差し込み → viewer/projectStore/registry の再同期漏れ) を疑う。**現状ユーザー環境では再現不能なので、まず合成データでの再現確立が最初の仕事。** **両バグが「同じ問題ページ」に見える統一仮説** (スキャン/謄写系で intrinsic `/Rotate` + 非標準ストリーム併有) は依然候補だが、上記追報で**「先頭差し込み × 同一セッション」という別軸**が有力化した。memory [[project_large_pdf_flate_and_batch_rotate]]

**➕ 2026-07-06 コード精査の追記 — 最有力仮説を一段具体化**: 症状 (回転そのものが不発・エラー表示なし・reopen で治る) を一点で説明できる箇所は **`rotatePageBy` 冒頭の無言 return** (`renderer.js:4406-4408`): `viewer._pages?.find((p) => p.pageNo === pageNo)` が外れると**何も表示せず全処理をスキップ**する。一括回転の対象列は `resolveRotationTargets` (`renderer.js:4510`) が**サムネ DOM の `data-page-no` × 選択 Set** から取るため、先頭差し込み (全ページの display_order が 1 個シフトする唯一のケース) → `reopenActiveDoc()` 後の renderer 再同期が非同期の間に stale な pageNo が残ると、全対象が find 失敗 = 症状どおり。単一回転が正常なのは `visiblePageNow()` で「見えているページ」を直接取るから。回転は元 PDF のストリームを読まないので「壊れページが回転を止める」経路は無く、flate エラーとの併発は**「原因が同じ」でなく「Word 差し込みという同じ引き金」**と解釈するのが筋。**次の一手 (β.3 候補、5 行)**: 無言 return 2 箇所にステータスバー表示 (「p.X が見つからず回転をスキップ (N/M 件)」) + console.warn を足す診断段階強化 — 次に遭遇した瞬間にどの pageNo が外れたか確定する ([[project_print_adobe_cleanup_history]] と同じ流儀)。合成再現 (先頭に Word 差し込み→下書き保存→同一セッション一括回転) は実機 Office が要るためユーザー側での再試行に価値あり。

#### 🆕 Mac 版への workspace 資産引き継ぎ — 検討完了 + 可搬性 fallback 2 箇所実装 (2026-07-08 → **v2.0.13 で配信済み**)

Mac 正式リリース時に Windows 機の workspace 資産 (overlay・編集可能マスター・`.kpdf3`/`.source.pdf`) を引き継げるかを検討 → **結論: 可能。詳細は `docs/mac-migration-workspaces.md` が正** (前提整理・引っ越し手順・非推奨事項・FAX 追加調査を集約)。データ形式は全て OS 非依存 (SQLite / fingerprint / ADR-0026 系譜は元々パス非依存) で、障害は**絶対パス埋め込み 2 箇所だけ** → 両方に fallback を実装済み: **(1)** `workspace-registry.js` `findWorkspaceByFingerprint` — `workspace_path` (登録時絶対パス) が stale なら `workspacePathFor(workspace_id)` を試し行を自己修復 (これが無いと移行先で新規 workspace 作成=「編集が消えた」ように見える、`main.js:1494` の existsSync ガード) **(2)** `workspace.js` `getSourceBytes` — β.134 巨大 PDF サイドカーの `external_path` が stale なら「`.kpdf3` の隣の `.source.pdf`」(命名規約) を読む。**どちらも正常系は分岐に入らず 1 バイトも不変**。Mac 移行に限らず PC 買い替え・userData 移動全般に耐える。`test/workspace-portability.test.mjs` 9 件 (electron-runner、移行合成 + 正常系回帰) 追加、npm test 全 pass。次の β タグに同乗して配信される。**あわせて FAX の従来認識を訂正**: Apeos C2360 には FUJIFILM 公式の Mac 用ダイレクトファクスドライバが現役提供 (macOS 11〜Tahoe 26) — §15.6 追記参照。workspaces を Dropbox に置く共有・Win/Mac 並行運用は非推奨のまま (同 doc に理由)。memory [[project_mac_workspace_migration]]

#### ✅ 回転ページの吹き出し本文が印刷/別名保存/サムネでだけ枠からはみ出す — 2026-07-07 → **v2.0.13-beta.3 で修正・実機確認済み (クローズ)**

**上の 🔴(2)「一括回転で回転自体が効かない」とは別問題** (今回は枠・矢印が正しく追従している=`rotatePageBy` は正常に走っている)。症状: 回転したページの吹き出しで、**画面 (下書き編集ビュー) は本文も枠に収まって正しい**のに、印刷・別名保存すると**本文だけ直立のまま**枠からはみ出す。根因: overlay 描画は「画面=viewer.js (DOM)」「出力=exporter.js `drawOverlay` (canvas、印刷/確定・別名保存/サムネ共通)」の**二重実装**で、viewer と text overlay 分岐には content rotation (`props.rotation`) の回転描画があるのに **callout 分岐だけ抜けていた**。修正は callout 分岐へ text 分岐と同じ「回転前の枠幅で wrap → 枠中心 anchor で回転」を追加 (rot=0 経路は不変)。詳細は冒頭 patch 一覧 v2.0.13-beta.3。**教訓 (CLAUDE.md にも収載): 「画面は正しいのに出力だけおかしい」WYSIWYG バグは exporter 側の分岐抜けをまず疑う**。残エッジ: β143 自動フィットは直立前提採寸のため回転済み吹き出しのリサイズ/書式変更で誤軸スナップの可能性 (実害報告があれば着手)。memory [[project_callout_rotation_exporter_fix]]

#### ✅ MS 明朝を「フォント一覧から選択」するとベクター濃度化 (v2.0.13) が効かず薄いまま — 2026-07-06 → **v2.0.13-beta.2 で解消・実機確認済み (2026-07-10 クローズ)**

**クローズ済**: `fonts.js` の `isMsMinchoFontName` (MS明朝系フォント名の正規化、MS P明朝・他明朝系は意図除外) を `vectorTextCandidate` と `_needsHairlineStroke` に適用 — 詳細は冒頭 patch 一覧 v2.0.13-beta.2。実機確認済み (2026-07-10 ユーザー確認)。以下は当時の記録。

**v2.0.13-beta.1 のベクターテキスト濃度化は `fontId === "mincho"` (内蔵プリセット「明朝」) の厳密一致でしか発火しない** (`exporter.js:246`・`vectorTextCandidate`)。一方、**ツールバーのフォント一覧 (システムフォント、β.80) から「MS明朝」を選ぶと `fontId` は preset トークンでなくフォント名文字列 "MS 明朝" になる** (`system-fonts.js:59` `opt.value = name`、`getTextFontStack` が未知 fontId をシステムフォント名として扱う `fonts.js:68-73`)。→ **`vectorTextCandidate` が null を返しラスタのまま=印刷で薄い**。**紛らわしさの核心**: 内蔵「明朝」プリセットの CSS スタックは Windows では先頭が `"MS 明朝"` (`fonts.js:19`) なので**画面上の字形は両者ほぼ同一**、違うのは印刷濃度だけ → ユーザーには「MS明朝を選ぶと薄い」と映る。**当面の回避策 (ユーザー周知済 2026-07-06)**: フォント一覧で MS明朝を選ばず**内蔵「明朝」ボタンを使う** (Windows では実質 MS明朝表示 + 濃度化が効く)。**直し方 (次セッション、小改修)**: `vectorTextCandidate` の適格判定に「システムフォント名が MS明朝系 (`MS 明朝`/`MS Mincho`/`ＭＳ 明朝` 等の別名・全角半角/空白揺れ) なら mincho 相当として正規化」を追加。**ただし埋め込む実体は `msmincho.ttc` なので、選択フォントが本当に MS明朝のときだけ適用する** (別の明朝系システムフォントに適用すると画面 (選択フォント) と紙 (MS明朝埋め込み) で字形・行分割がズレる=v2.0.13 が厳密一致にした理由そのもの)。form_field(text) 側の `fontFace` 判定 (`exporter.js:258`) も同様に正規化が要る。memory [[project_vector_text_mincho]]

1. **β.131 を機能凍結ラインに、bug fix のみで業務並走** — 2026-05-29 時点で β.141 まで進行 (β.134 巨大 PDF / β.135 読込モーダル / β.136 墨消し黒背景 / β.138 印刷モーダル消失 / β.139 installer 関連付け sentinel + portable target 撤去 / β.140 フィードバック 9 件 + 明朝印刷密度 / β.141 明朝印刷密度 4 回打ち + テキスト options bar 表示漏れ修正)、いずれも構造修正。残り ~3 日間で重大バグが追加で出なければ stable へ
2. ✅ **qpdf Mac/Linux バンドル** (stable 残務 #5) — Win 同梱済。**2026-06-03 に Linux 完了** + **2026-06-05 に Mac 完了 (commit `5a52bbb`)**。Mac は事務所 M1 実機で Homebrew qpdf 12.3.2 を `install_name_tool` 手動バンドル (dylibbundler 1.0.5 が病的ループのため) で自己完結化し `vendor/qpdf/mac/{bin,lib}/` に配置 (arm64 専用、`@executable_path/../lib` + ad-hoc 署名、`otool -L` で homebrew 依存ゼロ確認、git 100755)。**コード/ビルド配線は全 OS 完了**。**2026-06-05 に M1 実機 (macOS 26.5) でローカルビルド検証 PASS** (`MAC-VERIFY-RESULT.md` / `MAC-VERIFY-M1.md` 手順3-5): Resources/qpdf/{bin,lib} 配置・単体 12.3.2 起動・`otool -L` 依存ゼロ / GUI セキュア書き出しでメタ全除去 (Electron spawn + extraResources) / quarantine 付き (`xattr` 付与→右クリック開く) でも ad-hoc 署名で子プロセス qpdf 起動。**残務 #5 は実質クローズ** (任意の dmg インストール手順6 は手順5 で代替済)。memory `[[project-qpdf-mac-arm64-pending]]`
3. **クラッシュ診断ロガー一式の撤去** (stable 残務 #6、最後) — β.51-.138 で累積した診断系を撤去。**#2 (qpdf Mac) と現行 β.131-.140 修正の安定確認が完了してから着手** (= 1 週間並走後)。**β.131-.146 は 2026-06-01 の安定確認窓を過ぎ、β.146 まで実機 OK で安定確認はほぼ満たした**。**2026-06-05 に #2 qpdf Mac 実機検証も PASS したので、残るゲートは実質この #6 のみ → stable タグを切る直前に撤去**。撤去対象に β.133 `open-pdf-stage` / `open-pdf-renderer-error` + β.137-138 `print-tick` も含める。**前倒しは NG** (Mac ビルド待ちの間に印刷/Adobe 系が再発しても診断データが取れなくなるため、安全網は最後まで残す)
4. **β.132 autoUpdater 修正の実機検証** — β.133→β.139 で実際の update を経験して順調 (ラベル「閉じる」/ 「次回起動時にもう一度」/ autoInstallOnAppQuit など機能している)。残課題: β.138 タグで GitHub Actions webhook 取りこぼし 1 件、`git push :tag` → 再 push で復旧。β.139 は webhook 取りこぼしなく 1 発で起動 (2m10s 完走)
5. **β.139 installer 修正の実機検証** — テスター環境で autoUpdater 経由 β.139 受け入れ後、(a) 次の β タグ受信時に「規定アプリがリセットされました」通知が出ないか、(b)「プログラムから開く」の K-PDF3 が 1 つだけ表示されるか (旧 ProgID `K-PDF3.pdf` 残骸の自動掃除確認)、(c) ユーザ手動で「PDF を Adobe で開く」に既定を戻した状態が以降の β 更新で維持されるか。**過去に portable 版を実行した PC は version 名付き Applications 残骸が customInstall で自動掃除できないため、必要なら PowerShell 手順 or アンインストール再インストールで個別掃除**
6. **β.131 Save As タブ表示 + paste aspect の実機検証** — Save As でリネーム保存 → タブラベルが新ファイル名に。クリップボード paste 画像 → 四隅ハンドルで縦横比を保ったまま変形
7. **β.134 巨大 PDF サイドカーの実機継続観察** — 200MB 超 PDF を反復 open / 切替 / 印刷 / 書き出しで問題ないか。~~orphan サイドカー掃除~~ ✅ **β.147 で実装** (force 上書き時の発生源封鎖 + 起動時に「兄弟 `.kpdf3` 無しの `*.kpdf3.source.pdf`」を best-effort 回収)。**空 `.kpdf3` 累積の掃除は引き続き未着手** (overlay 作業を持つため保持ポリシーが要る。stable 前に方針検討の余地、ただし低優先)
8. **β.136 墨消し書き出しの実機検証** — 透過背景 PDF を墨消し → セキュア書き出し / 通常書き出し / 印刷で「枠の外側が黒くならず白のまま」を確認
9. **β.138 印刷送信中モーダルの実機継続観察** — 様々な印刷経路 (LAN / USB / FAX 以外) で `reason: doc-closed` 自動 close が安定して効くか、別ウィンドウフォーカス時に title 取得が崩れないか
10. **BIOS 起動失敗の別原因切り分け** — 2026-05-26 ユーザー報告のうち「BIOS から OS 起動に至らずフリーズ」は K-PDF3 が干渉できる経路が構造的に無いため、別原因 (Windows Update / ドライバ / hiberfil.sys 不整合 / CMOS 電池 / SSD 劣化) を疑うべき。β.139 後も継続するか観察 → 続けばハードウェア / OS 側の問題が確定的
11. **下敷き印刷の精度キャリブレーション** (β.80 で本体実装済) — 用紙送り誤差で X/Y 数 mm ズレる可能性。実機テストでズレ量を測定 → 必要なら (a) プリンタ別 X/Y オフセット (b) 倍率補正 (c) トレイ別 (d) 申請書別キャリブ を段階追加
12. **印刷後 temp PDF が K-PDF3 に再オープンされる副次現象** (β.95 ログで発見) — 実害は軽微だが余計動作。低優先
13. **β.96 Adobe 残留拡張 kill の実機検証 → 必要なら exe whitelist 調整** — 次回 Adobe 残留が再発したら crash.log の `pdfreader-cleanup` 内 `adobeRelatedAtCleanup` を共有してもらう (現状は `Acro|Adobe Acrobat|AdobeAcrobat|adcef|acrobat` パターンで拾い)

#### ✅ 直近で根治済 (旧オープン項目)

> 完了済みの根治項目一覧は `CHANGELOG-history.md` へ退避 (2026-06-22 整理)。要点のみ: D&D「開かない」zombie 自己復旧=β90 / FAX 縮小=β92・宛先記憶=β93 / タブ切替しおり混在=β94 / Adobe 残留=β95-96-116-118-126 + FAX は β129 明示確認モーダル / Save As タブ表示・paste aspect=β131 / 「後で」恒久対応・CI 3OS race=β132 / 巨大 PDF=β134 / 墨消し黒背景=β136 / 印刷モーダル消失=β138 / 規定アプリ暴れ・2重表示=β139 / 業務 FB 9 件・明朝印刷密度=β140-141 / 回転オーバーレイ天地=β142 / 吹き出し後付け書式=β143。

#### 🟡 確認待ち項目（実機テスター側）

- **β71 B3 タブ別ウインドウ**: 5 経路の業務での体感。tearout / dock-back 中に画面の見え方や残留ウインドウがおかしくないか
- **β72-β76 印刷経路 + 編集機能**: 案 D で Adobe ダイアログの体感、太字化バグ解消、クリップボード paste、明朝の濃さ、混在サイズの中央寄せ
- **β79 クロス窓ページ挿入**: 多窓並列で他の案件のページを引き込む業務シナリオでの体感、回転 + 多選択 + 分割画面ドロップが期待通りか
- **β80〜β82 申請書テンプレ + 下敷き印刷**: 業務で実際の申請書 (公的書類等) を雛形化して下敷き印刷した時の精度・操作性。β82 後付け編集の操作感 (選択 → options bar 自動表示で値変更) と Tab 順手動編集 (番号バッジ / 縦リスト popup でのドラッグ並べ替え、行クリック → 本文 pulse highlight) が業務で使い物になるか。丸囲み click 配置 → 楕円変形が直感的か
- **β83 annotation read-only proxy**: Adobe で付箋 / ハイライト / 取消線 / 押印 (Stamp) を付けた PDF を開いて、種別ごとに視覚分岐 (黄付箋 T / 緑下線 / 赤取消等) が業務で「これは外部 annotation」と即判別できるか、ホバーで内容と作成者の tooltip が出るか
- **β84/β85/β86 セキュア書き出し + 真の墨消し**:
  - 通常書き出しを「セキュア」チェック ON のまま実行 → 出力 PDF を Adobe で開いて「文書のプロパティ」を確認、Author/Title/Subject/Producer/CreationDate/ModDate が全部空 (or qpdf 12.3.2) になっているか
  - しおりが書き出し後も残っているか
  - 範囲書き出し / 右クリック「N ページを PDF として保存」もチェックボックス出るか (β.86 で可視化されたチェックボックスが業務で気付きやすい配置になっているか)
  - 墨消しを置いたページで Adobe テキスト選択 / 検索 / 抽出ができないことを確認 (β.85 真の墨消し)
- **β85 ステ ンプ管理 ▲▼ + テキストスタンプ細字 + D&D 挿入後 scroll + palette 縦スクロール**: 業務での操作感
- **β87 画像スタンプ濃度 ramp**: カラー印影 (赤・青等) 1 つ登録で押印 / 印刷が白黒版と同等の濃さか。中間グレーが濃くなりすぎていないか。閾値 (LO=0.5/HI=0.85) を調整したい場面があるか
- **β88-β93 白黒モード + FAX 経路**: (a) 白黒トグル ON で overlay 色が黒になるか (マーカーは除外、redaction "white" は維持)、(b) FAX ボタン左クリック → Adobe ダイアログが FAX 選択済で開くか、(c) Adobe で「実際のサイズ」を 1 回選んで以降記憶されるか、(d) 宛先記憶が消えているか、(e) ページサイズ混在 PDF で 3 択ダイアログが期待通り動くか
- **β94 タブ切替**: Tab A でしおりクリック後 Tab B 切替 → Tab B が前回位置 / 先頭で開く + Tab A のしおり混在無し
- **β95-β96 印刷後 Adobe 自動 close**: 印刷後 Adobe が画面から消えるか。消えない場合は crash.log の `pdfreader-cleanup` 内 `adobeRelatedAtCleanup` を共有
- **β14/β15 4K DPI**: プリンタプロパティダイアログ + NSIS installer のシャープさ
- **β140 フィードバック 9 件**: (a) ② システムフォント (例: メイリオ) 選択 + 半角数字独立軸チェックで半角数字だけ印鑑風になるか、(b) ③ システムフォント選択 → 再起動で復元されるか、(c) ④ 配置済みテキスト枠を選択 → ツールバーの font/size/color/太字/数字独立軸を変更で即反映、複数選択時は同種一括反映、(d) ⑤ テキスト枠コピー → 別位置の空き右クリックで「貼り付け」が出てクリック位置に paste、(e) ⑥ ページ A コピー → ページ B 空き click → Ctrl+V でページ B に paste、(f) ⑦+⑧ 別名保存で元タブ残存 + 元タブ編集で dirty 警告継続発火、(g) ⑨ 範囲・単ページ書き出し後に新タブで書き出し PDF 自動表示
- **β140 MS 明朝印刷密度**: MS 明朝 + 太字 OFF で書き出し or 印刷 → 紙でドット感が解消されているか / 太く感じないか。万一足りなければ `paintGlyphRun` の `fillText` を 3 回打ちに増やす余地あり (`exporter.js:158`)
- **β142 回転 PDF の印刷天地 (最重要・実害再発防止)**: `/Rotate` 付き元 PDF (スキャン申請書 / 裁判所謄写) または手動で180°/90°/270°回転したページに記入値を入れて → (a) **下敷き印刷**で天地が正しく出るか (今回の実害シナリオ)、(b) 通常印刷・PDF 書き出しでも天地・左右が正しいか、(c) 記入値の位置が画面表示と一致するか (切り落とし・ズレ無し)、(d) `/Rotate=0` の通常フォームが従来通り変化なしか (回帰無し)。全 4 回転を mupdf レンダリングで自動検証済だが、実機の Adobe 印刷ダイアログ「実際のサイズ」経由で最終確認したい
- **β143 吹き出しの後付け書式変更 + 枠はみ出し**: (a) 配置済み吹き出しをクリック → text オプションバー (フォント/サイズ/色/太字/数字 hanko) が自動表示され、変更で即反映されるか、(b) 複数の吹き出し (or 吹き出し + テキスト枠) を選択 → 一括で書式変更できるか、(c) **吹き出しの枠を本文より小さくドラッグ → 本文が収まる最小サイズに自動で戻るか (はみ出さない)**、(d) フォント/サイズを大きくすると枠が本文に合わせて自動拡大するか、(e) **サムネ・印刷・書き出しで本文が枠からはみ出さないか (今回の主目的、入力画面と一致)**、(f) 既存ドキュメントの吹き出し (β.143 以前に配置) が極端に小さくリサイズされていた場合は一度選択 or リサイズし直すと是正される (旧データは触れるまで旧寸法のまま)
- **β144 直線マーカー + テキスト連続入力**: (a) マーカーモードの options bar に `種類` (範囲/直線) と `太さ` が出るか、(b) **種類=直線で横にドラッグ → 一定の太さの帯が水平にまっすぐ引けるか (縦にブレても水平を保つ)**、(c) 太さ 細/中/太 で帯の厚みが変わるか、(d) 種類=範囲で従来どおり矩形マーカーが引けるか (回帰なし)、(e) 種類/色/太さが再起動後も復元されるか、(f) **印刷・書き出しで直線マーカーが黄のまま (白黒モードでも黒く塗り潰されない) か**、(g) **テキストモードで枠を置く → 入力 → Esc/Ctrl+Enter で確定 → もう一度クリックで次の枠が置ける (ボタンを押し直さず連続配置)**、(h) 編集を空き領域クリックで終えたとき、その同じクリックで余計な空枠が落ちないか (二重配置なし)、(i) テキストモードを抜けるのは「テキスト」ボタン再押下 / 別モード / 編集していない状態の Esc
- **β145 (Electron 41 化の Windows 初配布・要重点確認)**: (a) アプリが起動し PDF を開ける・編集できる (better-sqlite3 41 ABI 正常)、(b) **別窓 (ページポップアップ) が開き、ページ縦横比にフィットしてリサイズされる** (ESM `require` 回帰の修正確認、β.144 までは Electron 38)、(c) 印刷 (Adobe `/p`) / FAX / 下敷き印刷が従来どおり動く、(d) **画像スタンプ (クリップボード貼り付け) が Windows ネイティブで表示される** (WSLg では検証できなかった経路)、(e) 一般操作で白画面・崩れ・落ちが無い (CSP/hardening が正常機能を阻害しない)。**何か壊れたら hardening は CSP コミット `6c6b004` のみ revert 可、Electron は ADR-0004 §更新の手順で 38 へ戻せる**
- **β146 ツールバー アイコン化 + 動的退避**: (a) PDF を開いた状態でツールバーの各アイコンが意図どおりか・**ホバーで用途解説 (title) が出るか**、(b) **ウインドウ幅を狭めると、ボタンが折り返さず高さ一定のまま、表示倍率→検索→回転→… の順で右端「»」に入っていくか**、(c) 「»」を開いて中の **表示倍率の変更・検索入力・回転** が機能するか、(d) 幅を広げると退避項目がツールバーに戻るか、(e) **どの幅でもアイコンと枠がズレない**か (縮小由来のズレ解消確認)、(f) 白黒トグル ON でアイコンが白に反転して見えるか、(g) △ (下敷き印刷/ページ番号/別窓/別窓化) が「»」の静的ゾーンから従来どおり起動するか・メニューバー経由も無事か。**Wayland 実機でのウインドウリサイズ追従** (ResizeObserver) を特に確認したい (β.146 はアップデート配信でユーザー実機確認済・OK)
- **β147 orphan サイドカー掃除**: 主に内部整理 (新 UI なし)。確認するなら (a) 200MB 超 PDF を開いて編集→保存後、`userData/workspaces/` に `*.kpdf3.source.pdf` が `.kpdf3` 無しで残っていないか、(b) 巨大 PDF ワークスペースを通常利用していて、起動時掃除で**生きているワークスペースのソースが誤って消えていない**か (兄弟 `.kpdf3` がある限り保持される設計)。実害が出る経路ではないので低優先
- **v2.0.10 サムネ削除後の選択位置**: 左サイドバーのサムネで (a) 中間ページ (例 3/10 ページ目) を削除 → 選択と表示が**元 4 ページ目=今の 3 ページ目**へ移り、先頭に戻らないか、(b) **末尾ページを削除 → 新しい末尾**が選択されるか、(c) 複数選択削除 → 最も先頭側の削除位置に繰り上がったページが選択されるか、(d) 全ページ削除で空表示になり例外が出ないか、(e) 挿入(白紙)ページを混在させた状態でも表示位置ベースで正しく繰り上がるか。分割保存ビュー側は選択復元のみ (メインビューアはスクロールしない) なので、分割の選択ハイライトが残ることも併せて確認
- ✅ **v2.0.11 サムネ並び替えの保存・他アプリ反映** (**2026-07-10 実機確認済み・クローズ**): 左サムネでページ順を入れ替え (中間移動 / 末尾へ移動 / 複数選択ブロック移動) → **上書き保存 (確定保存)** → **k-evi など他アプリで開いて並び替えが反映されているか** (これが報告された不具合の本丸)。加えて (a) 別名保存でも同様か、(b) Adobe で印刷しても並び替え順で出るか、(c) 並び替え+他編集 (テキスト/印影/削除/挿入/回転) 併用時も従来どおり正しいか (回帰なし)、(d) 並び替え無しの未編集 PDF は従来どおり byte-copy で高速・ベクター維持か。**未編集ページのベクター/文字層が維持されている**ことも確認 (再合成経路でも `strategy="source"` で copyPages するため画質劣化しない想定)

#### 🟠 繰越項目 (β 卒業前の検討候補)

- **既存マーカーの opacity 移行** — β15 で default 0.3 化、既存 0.5 はそのまま。一斉に淡くしたい場合 migration スクリプト
- **画像スタンプ vector 化** — 印刷時の bbox raster 制約 (β62) を vector で置き換える研究 (現状は受容)
- **IPAex 同梱** — 配布先での字形差異が問題化したら検討
- **dock-back 視覚フィードバック** — 現状 cross-window drop は無告知 dock。target tab-bar のハイライト追加余地
- ~~**font-fallback の Mac 対応** (β.113 で Win + Linux のみ実装)~~ ✅ **2026-07-10 実装 (main コミット済・未リリース → 次タグに同乗)** — `pickFontFile` に darwin 分岐: MS フォント (`~/Library/Fonts` / `/Library/Fonts{,/Microsoft}` の msgothic/msmincho.ttc、Office 由来) があれば最優先、無ければヒラギノ (角ゴシック W3/W6、明朝 ProN subfont 0=W3/2=W6)。**Mac のみ明朝/ゴシックを font name から区別** (Win/Linux は従来の常にゴシック系のまま不変)。あわせて **`userData/font-fallback.json` によるユーザー指定を全 OS で追加** (キー: gothic/gothicBold/mincho/minchoBold、値は path or {path,subfont}。ファイル無し = 従来挙動と完全一致)。`test/font-fallback.test.mjs` 10 件 (platform/existsFn 注入で全 OS の CI で全分岐が走る + Mac 実機のみ ttc subfont 実開検証)。M1 実機 (macOS 26.5) で未埋め込み MS-Mincho/MS-Gothic PDF の E2E render 確認済

#### v2.0.0 stable に向けた残作業 (β 卒業ロードマップ)

**機能実装** (✅ 完了済 — 詳細は `CHANGELOG-history.md`): annotation read-only proxy=β83 / qpdf sanitize (3 OS 同梱)=β84 + Linux β145 + Mac 2026-06-05 / 真の墨消し=β85 / D&D zombie 自己復旧=β90 / FAX 100% native scale=β92-93 / Save As・paste aspect=β131 / 「後で」恒久対応・CI race=β132 / 巨大 PDF サイドカー=β134 / 墨消し黒背景=β136 / 印刷モーダル=β138 / installer 関連付け=β139 / 業務 FB + 明朝印刷=β140-141 / 回転オーバーレイ天地=β142 / 吹き出し書式・枠=β143 / orphan サイドカー掃除=β147。

**残作業** (stable タグ前の TODO):
- ~~orphan `.source.pdf` サイドカー掃除~~ ✅ **β.147** (force 上書き時の発生源封鎖 + 起動時 best-effort 回収、`sidecar-sweep.js`。空 `.kpdf3` 掃除は別途・低優先)
- ✅ **qpdf Mac/Linux バンドル** (stable 残務 #5) — **Linux 完了 (2026-06-03)** + **Mac 完了 (2026-06-05、commit `5a52bbb`)**。Linux: 公式 portable v12.3.2 を `vendor/qpdf/linux/` に同梱 (SHA256 検証・実機起動確認)、`findQpdfBinary` を win=flat / mac・linux=bin+lib 対応、`package.json` mac/linux `extraResources` 設定。**Mac: M1 実機で Homebrew qpdf 12.3.2 を自己完結バンドル**して `vendor/qpdf/mac/{bin,lib}/` に配置 (arm64 専用、universal2/Rosetta/lipo 不要)。`dylibbundler` 1.0.5 が病的ループに陥ったため `install_name_tool` で手動バンドル (依存は閉じグラフ 3 個 = libqpdf.30 / libjpeg.8 / libcrypto.3、参照を `@executable_path/../lib` に固定 + ad-hoc 署名)。`otool -L` で homebrew/local 依存ゼロ・`env -i` で 12.3.2 起動・実 PDF で Info 除去を確認、git mode 100755、`NOTICE.txt`/`README.md` 整備。**⚠️ 最低 OS = macOS 26.0** (bundle は Tahoe bottle 由来で全ファイル minos=26.0、26 未満は dyld 起動拒否。配布先全台 26+ を 2026-06-05 ユーザー確認済。26 未満対応が必要なら低 deployment target で作り直し)。**実機確認 ✅ 完了 (2026-06-05、M1 macOS 26.5)**: ローカルビルド (`npm run build:mac`, publish なし) → Resources/qpdf/{bin,lib} 配置・単体 12.3.2 起動・依存ゼロ / GUI セキュア書き出しでメタ全除去 (Electron spawn + extraResources) / `xattr` で quarantine 付与 (配布相当) → 右クリック開く後も ad-hoc 署名で子プロセス qpdf 起動。`MAC-VERIFY-RESULT.md` 参照。**検証中に byte-copy 経路 (未編集 PDF セキュア保存) で qpdf を迂回しメタが残る全 OS 共通バグを発見・同日修正** (commit `1927e64`、`copy-source-pdf` に secureExport 追加、未タグ)
- 🔴 **クラッシュ診断ロガー撤去** (stable 残務 #6、最後): `crashLogPath()` / `logCrash()` / `kpdf3:log-diag` IPC / preload `openCrashLog` / index.html の `data-action="open-crash-log"` / `actionOpenCrashLog` / `drop-*` / `gap-drop-file` / `os-open-received` / `j5-zombie-kill-*` / `second-instance-*` / `primary-window-closed` / `pdfreader-cleanup` の `survivors`/`survivorsExtra`/`killDetails`/`newPidsByExe`/`preExistingPidsByExe`/`adobeRelatedAtCleanup`/`extraKilled` / `pdfreader-process-closed` / `pdfreader-jobs-drained` / `print-cancel-by-user` / `pdfreader-followup-snapshot` / `font-fallback-callback` / **`open-pdf-stage`** / **`open-pdf-renderer-error`** / **`print-tick`**。**他残務の安定確認後に適用**
- 🟡 **業務並走 1 週間で重大バグなしの確認** (2026-05-25〜06-01 目安、Day 1 = 05-26 で β.134/.135/.136/.138/.139 を投入済、残 ~5 日間)
- 🟢 Mac 署名/公証は不要 (ダイレクト dmg 配布 + 初回「右クリック→開く」案内で運用、memory `[[feedback-mac-signing-not-needed]]`)。Win コードサインも未署名で OK
  - **ただし「未署名」の代償は自動更新**: macOS の electron-updater (Squirrel.Mac) は **署名された .app しか適用できない** — 確認/DL は成功するのに適用だけ必ず失敗する (しかも従来は自動チェックのエラーを握り潰していたので無言だった)。**v2.0.14 で自前更新層 `updater-mac.js` を実装し、2026-07-14 に実機で全経路 OK** (2.0.15 手動 → アプリ内で 2.0.16 へ更新成功)。以降 Mac も手動 ditto 不要。**v2.0.13 以前からは構造的に自己更新できないので、一度だけ手動インストールが要る** (zip + ditto。dmg/ブラウザ不要)。memory `[[project_mac_in_app_update]]`

### 8.3 詰まったら確認するポイント

- §4.4 — renderer モジュール構成 (B2 完結後の責務分担)
- `docs/adr/` 全部 — 設計判断の根拠
- `git log --oneline` — どの commit で何をしたか
- `test/electron-runner.cjs` — Electron 内テスト実行の枠組み
- `src/main/main.js` — IPC surface 全体像 (B3 で per-window state)
- `src/renderer/renderer.js` — 中央 orchestrator (B2 で 4,472 行に圧縮 → 8,019 行に再肥大 → S6 リファクタ = REVIEW-2026-07 #8 で 2026-07-23 に 4,997 行へ)

### 8.4 ユーザーへの確認タイミング

- ADR 起草後 → 反映前
- 大物機能の UI 提案 → 実装前
- CI 緑後 → アーティファクトのインストール確認
- stable リリース前 → 全機能の動作確認 + 業務移行の準備

### 8.5 やってはいけないこと

- pdf.js 再導入（mupdf に統一）
- React / Vue / Svelte の導入（自前 Pub/Sub 維持）
- ProjectStore を main に戻す（renderer 側で確定）
- 直結 print（落ちる、案 D で解決済の枠組みを崩さない）
- ProjectStore に同期書き込み（dirty workflow を維持）
- ページ削除を即時 DB 反映に戻す（pendingDeletedPages の意義）
- 新しい「workspace 専用変換」(元 PDF バイトに焼かれない編集) を byte-copy ゲートに知らせず追加する — 追加時は `byteCopyEligible` (exporter.js) に条件 1 つ + `test/byte-copy-gate.test.mjs` の総当たりテーブルに 1 行をセットで足すこと（v2.0.7 userRotation / v2.0.11 並び替え / beta.4 末尾削除、と同型バグ 3 連の教訓）
- HANDOVER.md を黙って大幅編集（明示依頼時のみ）
- destructive 操作 (force push / reset --hard) をユーザー承認なしで実行

---

## 9. データモデル

### 9.1 SQLite schema

詳細は `schema/schema.sql`。要点：

| table | 主な役割 |
|---|---|
| `metadata` | key/value（schema_version, created_at, source_fingerprint, ...） |
| `source_pdf` | 元 PDF を bit-identical で BLOB 保管（1 行のみ） |
| `pages` | 各ページの mediabox / cropbox / rotation / userRotation / is_deleted / display_order |
| `inserted_pages` | 挿入ページ (negative pageNo 同定、image_blob 対応) |
| `inserted_source_pdfs` | 外部 PDF 挿入の source 保持 (SHA-256 dedup) |
| `overlays` | overlay object（canonical 座標、type / properties JSON） |
| `overlays_spatial` | R*Tree spatial index（hit-test 高速化） |
| `assets` | 画像 asset（hash dedup） |
| `bookmarks` | しおり (id + title + pageNo + parentId + sortOrder) |
| `exports` | 監査ログ (BLOB は ADR-0008 で廃止、メタのみ) |
| `history` | undo/redo + 監査ログ（command pattern） |
| `settings` | viewport / zoom 等 UI state |
| `overlay_fts` | FTS5 全文検索 |

**全 PDF 共通の `<userData>/stamps.db`** (β3〜): `assets` + `stamp_presets` テーブル。

### 9.2 canonical coordinate（ADR-0003）

- 単位：**PDF point (72dpi)**
- origin：**top-left**
- rotation：**rotation 適用後のユーザー視点**（紙アナロジー）
- 基準矩形：**cropbox**

overlay object はこの座標系のみを保持。PDF native 座標は知らない。変換は `domain/coord.js` 経由でのみ行う。

### 9.3 overlay object spec

```typescript
type OverlayType = 'text' | 'stamp' | 'image' | 'redaction' | 'line' | 'rect' | 'signature' | 'page_number' | 'form_field' | 'shape';

interface Overlay {
  id: string;          // UUID v4
  pageNo: number;      // 1-based (synthetic は negative)
  type: OverlayType;
  x: number; y: number; w: number; h: number;  // canonical bbox (top-left origin)
  zOrder: number;
  properties: object;  // type-specific (text content, font, color, ...)
  assetId?: string;    // for image-based overlays
  createdAt: string;
  updatedAt: string;
}
```

主要 type の `properties`:

```typescript
// text (+ kind='callout' で吹き出し、+ rect type)
{ text: string, fontSize: number, fontId: string, color: string,
  bold?: boolean, lineHeight?: number,
  arrowDx?: number, arrowDy?: number,  // callout のみ
}

// stamp
{ kind: 'date' | 'image' | 'text-frame', text?: string, color?: string,
  frame?: 'circle' | 'rect' | 'none', fontSize?: number, dateFormat?: string }

// redaction
{ color: 'black' | 'white', mode: 'draft' | 'applied' }

// line (+ kind='marker')
{ color: string, opacity?: number }

// shape (β.100-104 オートシェイプ)
{ kind: 'line' | 'arrow' | 'double-arrow'
       | 'block-arrow' | 'double-block-arrow'
       | 'rect' | 'rounded-rect' | 'ellipse' | 'ellipse-x',
  strokeColor: string,             // "#000000" 等
  strokeWidth: number,             // pt (1/2/3/5 等)
  fillColor?: string,              // null = 中空、設定で塗りつぶし
  // directional shape (line/arrow/block-arrow 系) のみ:
  arrowDir?: 'right' | 'down-right' | 'down' | 'down-left'
           | 'left'  | 'up-left'   | 'up'   | 'up-right',
  length?: number,                 // 矢印の長さ (pt、方向不変)
  crossSize?: number,              // 軸に直交する方向の大きさ (pt、方向不変)
  thickness?: number,              // block-arrow shaft 太さ比 (0..1、def 0.5)
  // rounded-rect のみ:
  cornerRadius?: number,           // pt (def 8)
}

// form_field (β.80 申請書テンプレ)
{ fieldKind: 'text' | 'check' | 'circle' | 'radio',
  value?: string,
  // fieldKind === 'text': fontFace / fontSize / color / alignH / alignV
  // fieldKind === 'check'/'radio': checkStyle, radioGroupId (radio のみ)
  // fieldKind === 'circle': strokeWidth / color
  tabOrder?: number,               // β.82 explicit Tab 順
}
```

---

## 10. ファイル構成

```
k-pdf3/
├── package.json                          # v2.0.27 (stable、releaseType=release — β を切るときは prerelease へ)
├── package-lock.json
├── README.md
├── ROADMAP.md
├── HANDOVER.md                           # 本書 (現役の正)
├── CHANGELOG-history.md                  # β.1〜β.150 の経緯保管庫 (2026-06-22 分離)
├── CLAUDE.md                             # プロジェクト規約 (セッション自動読込、2026-07-07 新設)
├── REVIEW-2026-07-TODO.md                # 2026-07-05 全体レビューの対応タスク集
├── .gitignore
│
├── docs/
│   ├── architecture.md
│   ├── glossary.md
│   ├── mac-migration-workspaces.md       # Mac への workspace 資産引き継ぎ手順 (2026-07-08)
│   ├── backup/                           # workspaces バックアップ運用 (REVIEW #2)
│   │   ├── BACKUP.md
│   │   └── backup-workspaces.bat
│   └── adr/
│       └── 0001..0027-*.md               # 0017〜0025 は 2026-07-10 遡及起草
│
├── schema/
│   └── schema.sql
│
├── src/
│   ├── domain/
│   │   ├── coord.js
│   │   ├── workspace.js                  # ADR-0026 predecessor / 可搬性 fallback / ADR-0030 replaceSourceBytes
│   │   ├── workspace-clone.js            # v2.0.28-beta.2 ADR-0030 workspace 複製 (db.backup + source 差し替え)
│   │   ├── project-store.js
│   │   ├── page-registry.js
│   │   ├── history.js
│   │   └── commands.js
│   ├── backend/
│   │   ├── sqlite-store.js
│   │   ├── mupdf-pdf-info.js
│   │   ├── mupdf-layout.js
│   │   ├── mupdf-render.js
│   │   ├── mupdf-annotations.js          # β.83 C3 annotation proxy 抽出 (ADR-0021)
│   │   ├── mupdf-font-fallback.js        # β.113 フォント fallback (Win/Linux)
│   │   ├── pdf-outlines.js
│   │   ├── pdf-repair.js                 # flate 修復 fallback + 暗号化 PDF の復号 (v2.0.14)
│   │   ├── vector-text-layer.js          # v2.0.13-beta.1 MS 明朝ベクター埋め込み
│   │   └── editable-copy-bytes.js        # v2.0.28-beta.2 ADR-0030 fingerprint だけ違う PDF (mupdf 増分保存 / 末尾コメント fallback)
│   ├── main/
│   │   ├── main.js                       # 大物 (4,521 行)、IPC surface
│   │   ├── render-service.js
│   │   ├── workspace-registry.js         # 可搬性 fallback (2026-07-08)
│   │   ├── workspace-cleanup.js          # ADR-0027 ワークスペースの整理 判定コア
│   │   ├── sidecar-sweep.js              # β.147 orphan サイドカー掃除 + wal/shm 掃除
│   │   ├── session-store.js              # 更新後 PDF 復元 (v2.0.3/2.0.4)
│   │   ├── rotate-place.js               # β.142 回転オーバーレイベイク (治った所・非干渉)
│   │   ├── file-to-pdf.js                # β.130 Office→PDF 変換挿入
│   │   ├── updater.js
│   │   ├── global-stamp-store.js
│   │   ├── printer-properties-win.js
│   │   ├── qpdf-sanitize.js              # β.84 secure export wrapper (ADR-0022)
│   │   ├── pdf-reader-finder.js
│   │   └── preload.cjs
│   └── renderer/
│       ├── index.html
│       ├── renderer.js                   # 4,997 行 (中央 orchestrator、S6 その1〜6 抽出後)
│       ├── viewer.js                     # 2,364 行 (画面描画。grep は -a 必須)
│       ├── exporter.js                   # 2,241 行 (出力描画 drawOverlay + byteCopyEligible)
│       ├── menu-bar.js
│       ├── fonts.js                      # isMsMinchoFontName ほか
│       ├── system-fonts.js               # β.80 システムフォント一覧
│       ├── form-fill.js                  # β.80 申請書テンプレ記入モード (ADR-0020)
│       ├── form-link.js                  # v2.0.28-beta.3 フォーム枠の連動グループ (純関数)
│       ├── line-suppress.js
│       ├── page-popup.html / page-popup.js
│       ├── style.css
│       ├── busy-modal.js
│       ├── fit-guard.js                  # v2.0.28-beta.1 fit 再適用判定 (幅変化のみ) + ズーム往復検知
│       ├── rotate-progress.js            # v2.0.28-beta.1 回転インジケーターの % / 文言 (純関数)
│       ├── dialogs.js
│       ├── file-browser.js
│       ├── overlay-edit.js
│       ├── overlay-selection.js
│       ├── overlay-placement.js
│       ├── stamp-helpers.js
│       ├── stamp-presets.js
│       ├── stamp-dialogs.js
│       ├── bookmark-pane.js
│       ├── print-flow.js
│       ├── tab-manager.js
│       ├── image-export.js               # S6 その1 (β97 画像書き出し)
│       ├── save-flow.js                  # S6 その2 (確定/上書き/別名 + ADR-0026 戻す)
│       ├── sidebar-thumbs.js             # S6 その3 (サムネ描画/D&D/挿入/削除/複数選択)
│       ├── split-view.js                 # S6 その4 (分割保存パネル)
│       ├── page-numbers.js               # S6 その5 (＋ページ番号一括)
│       ├── form-tab-order.js             # S6 その6 (Tab 順編集モード)
│       ├── workspace-cleanup-dialog.js   # ADR-0027 の 98 風ダイアログ
│       └── vendor/98.css + ms_sans_serif*.woff
│
├── test/                                 # 22 スイート (§7.4)、electron-runner.cjs が Electron 内実行の枠組み
│
├── spike/
│   └── print-density-sheet.mjs           # v2.0.13-beta.1 印刷濃度の実機検証シート
│
├── vendor/
│   ├── sumatrapdf/SumatraPDF.exe         # Win 印刷 fallback (Reader 不在時)
│   └── qpdf/{win,mac,linux}/             # secure export (qpdf 12.3.2、3 OS 同梱)
│
├── build/
│   ├── icon.png / icon.ico (auto-generated)
│   └── installer.nsh                     # DPI manifest inject
│
├── scripts/
│   └── build-icon.mjs                    # 512×512 PNG → ico 変換
│
├── .github/workflows/
│   ├── test.yml                          # npm test (push/PR、3 OS matrix)
│   └── release.yml                       # 案 B-2: β=Win / stable=3 OS
│
├── fonts/                                # IPAex 同梱予定 (問題化したら)
└── node_modules/                         # gitignore
```

---

## 11. 開発環境

### 11.1 必須環境

- Linux ネイティブ（kernel 6.17.0-generic、Ubuntu 24.04 系）
- Node.js v22.22.2（nvm 経由）
- npm
- gh CLI（GitHub 操作）
- git
- `build-essential`（Electron native module rebuild 用）

### 11.2 セットアップ

```bash
# Node 環境
. ~/.nvm/nvm.sh
nvm use 22.22.2

# プロジェクト
cd ~/デスクトップ/k-pdf3
npm install
npm run postinstall   # better-sqlite3 を Electron ABI で rebuild
```

### 11.3 起動・ビルド

```bash
npm start                # Electron 起動（--no-sandbox 付き）
npm run dev              # electronmon 経由（自動 reload／restart、推奨）
npm test                 # 全テスト（18 スイート fail 0、528 pass）
npm run build:linux      # 配布バイナリ (publish=never)
npm run build:win
npm run build:mac
npm run publish:win      # CI 専用 (publish=always)
```

### 11.4 動作確認の入口

- **architecture が壊れていないか**: `npm test` (380/380)
- **mupdf 経路確認**: `npm run test:render` / `test:render-service`
- **Electron 起動確認**: `npm run dev`、PDF 開いて編集・保存・書き出し・印刷を一巡
- **手動 sanity check**: PDF を開き、テキスト/印影/墨消し配置 → 保存 → 閉じる → 再オープンで復元、Ctrl+E 書き出し、Ctrl+P 印刷、F4 しおり、分割保存、タブ別ウインドウ tearout/dock-back まで一巡

### 11.5 fontconfig 警告

K-PDF2 と同じく、起動時に fontconfig 警告が出る場合があるが機能影響なし。

---

## 12. リポジトリ・配布

### 12.1 GitHub

- **開発リポ**: [windom21-cpu/k-pdf3](https://github.com/windom21-cpu/k-pdf3) (**Public** に変更、2026-05-12 後半)
  - デフォルトブランチ: `main` / GitHub アカウント: windom21-cpu
  - ソースコード一式 + HANDOVER + ADR + CI workflow
  - **Public 化の経緯**: β12〜β32 の連続リリースで GitHub Actions Free 枠 (Private リポ 2,000 分/月) を使い切り → Public 化で Actions 完全無料に。AGPL (mupdf.js) 観点でも installer は既に公衆配布されていたため、source 公開要件を厳密に満たす方向に。HANDOVER.md の個人メアド記載は `git filter-branch` で全 commit/tag から抹消済 (詳細はメモリ `project_kpdf3_repo_public_force_push`)
- **公開リリース feed リポ**: [windom21-cpu/k-pdf3-releases](https://github.com/windom21-cpu/k-pdf3-releases) (**Public**、β5 で新設)
  - 中身はビルド済 installer + `latest*.yml` + `*.blockmap` のみ
  - autoUpdater (`electron-updater`) がここを feed として参照、未認証で読み取り可能
  - 開発リポ → CI (`release.yml`) → fine-grained PAT `RELEASES_REPO_TOKEN` (Contents=Write, Metadata=Read、k-pdf3-releases のみ) で `electron-builder --publish=always` → 自動 push
  - 手動 push 禁止 (CI のみが書き込む)
- **PAT 管理**: 開発リポ Settings → Secrets → Actions に `RELEASES_REPO_TOKEN` を登録、期限 1 year。**現 token の失効日 = 2027-05-11** (2026-07-05 確認)。失効 1 ヶ月前 (2027-04-11) に claude.ai routine `trig_012m8K2K27rp2hzN6iwruAyo` が開発リポへ GitHub Issue を自動起票してリマインドする。更新手順: 新 fine-grained token 発行 (k-pdf3-releases のみ、Contents=Write / Metadata=Read) → 開発リポ Secrets の `RELEASES_REPO_TOKEN` 差し替え → 次回タグ push で publish 成功を確認
- **CI 案 B-2** (β34〜、`release.yml`): β タグ (`v*-beta.*`) は **Windows のみ** build、stable タグ (`v[0-9]+.[0-9]+.[0-9]+`) で **3 OS 全部**。β iteration を 10分→5分に短縮、β 配布での matrix race が構造的に消滅。**stable タグでの race リスクは残る** ので stable 時は手動シーケンシャル trigger or `needs:` 化

### 12.2 旧アプリ（業務継続用）

- リポジトリ: [windom21-cpu/k-pdf2](https://github.com/windom21-cpu/k-pdf2)
- 状態: **v0.27.0 で凍結**、hotfix なし
- K-PDF3 β 卒業後、徐々に業務移行

### 12.3 配布計画

- **v2.0.0-beta.1〜β4**: Google Drive 経由でテスターに手動配布 (β5 以前は autoUpdater 無し)
- **v2.0.0-beta.5+**: autoUpdater 経由で自動配布。新規テスター初回のみ Google Drive または k-pdf3-releases の直リンクから installer DL、以降は起動時にダイアログから 1 クリック更新 (β7+ は完全 silent)
- **v2.0.0 stable**: M6 完了時。`releaseType: prerelease` → `release` に切替 (または field 削除) が必要
- 配布フォーマット: Win NSIS (oneClick silent install) + portable / Mac DMG (x64 + arm64) / Linux AppImage + deb

---

## 13. K-PDF2 から継承するもの・捨てるもの

### 13.1 概念として継承

- レトロ UI（98.css + MS UI Gothic）の方向性
- 紙アナロジーの座標系
- IPAex 明朝同梱 (K-PDF2 では未同梱、K-PDF3 では M6 で同梱予定)
- CrashNumberingSerif/Gothic（日付スタンプ用、K-PDF3 では同梱済）
- 真の墨消し（300dpi ラスタ化）
- ページ単位の回転
- しおりの PDF /Outlines 出力
- PDF 分割保存（カットマーカー）
- タブ・detach window (B3 で完成)
- IME 対応 (DOM contentEditable 維持)

### 13.2 完全破棄

- `edits.json` 添付方式 (K-PDF3 では SQLite に置換)
- `pdf.js` (K-PDF3 では mupdf.js に統一)
- `pdf-lib` を保存処理に使う設計 (utility に降格)
- `html2canvas-pro` (v0.27.1 で導入したが完全不要)
- `@pdf-lib/fontkit` (mupdf.js が代替)
- v0.27.1 working tree のすべて
- DOM ベース overlay 描画 (Canvas + DOM hybrid に移行)

### 13.3 K-PDF2 からのコード移植は禁止

K-PDF3 はゼロから設計しているため、K-PDF2 の app.js (約 3,800 行) を「参考にして書き直す」のは避ける。代わりに：

- 機能要件は K-PDF2 の HANDOVER.md (旧) から拾う
- 実装は K-PDF3 architecture に沿って **新規に書き起こす**
- K-PDF2 の関数名・データ構造に縛られない

K-PDF2 のソースが必要な時は `~/デスクトップ/k-pdf2/` を参照 (gitignore 外、ローカルにある)。

---

## 14. AI セッション交代時の注意

### 14.1 着手手順（毎回）

1. このファイル（HANDOVER.md）を §0 → §1 → §2 → §3 → §6 → §8 → §17 の順で読む
2. `docs/adr/` 配下を全部読む（重要設計判断の根拠）
3. `docs/glossary.md` で用語確認
4. `git log --oneline | head -20` で最新コミット確認
5. `npm test` で既存テストが pass しているか確認 (380/380)
6. ROADMAP.md で現在のマイルストーンを確認

### 14.2 architecture-first の維持

- 機能追加の前に「これは architecture を破らないか」を確認
- 破る場合は **新たな ADR を起草してユーザー確認** → 承認後に着手
- 「動けば良い」ではなく「設計通りか」を優先

### 14.3 設計違反を見つけたら

- 直近で書かれたコードに architecture 違反があれば、修正提案を上げる
- 黙って修正するのではなく、ユーザーに「この箇所が依存ルールに違反しています、修正案として X を提案します」と提示

### 14.4 ADR を新設するタイミング

以下のとき、必ず ADR を新設してから実装着手：

- レイヤ構造に影響する変更
- 新しい外部ライブラリの追加
- 保存形式・schema の変更
- 座標系・unit の変更
- 大規模な refactor
- backend 抽象化の変更

ADR ファイル名：`docs/adr/00NN-{slug}.md`、連番。

### 14.5 やってはいけないこと

- HANDOVER.md を黙って大幅編集（明示依頼時のみ）
- ユーザーに無断で `git push --force` / `git reset --hard` 等の destructive 操作
- K-PDF2 から大量コード移植
- pdf.js / html2canvas / React 等の再導入
- pixel 一致を CSS 微調整で誤魔化す

---

## 15. 既知の懸念・残課題

### 15.1 現在の制約・運用上の注意

- **Electron 版数の固定** (ADR-0004 + 2026-06-03 §更新): **2026-06-03 に Electron 38.8.6 → `41.7.1` (exact) へ更新**。Electron 38 が 2026-03-10 で EOL となりパッチ供給が止まったため、固定継続が「アップグレード起因の脆弱性を避ける」本来目的に反する状態となったため前進。ブロッカーだった better-sqlite3 が **12.10.0** で Electron 39/40/41 prebuild を全 OS 提供したのが解決の鍵 (mupdf は wasm で ABI 非依存)。**Electron 42 はまだ不可** (better-sqlite3 が 42 対応を取り下げ済 PR #1470、upstream issue #1474/#1475 オープン)。41 のサポートは **〜2026-08-25**、それまでに 42 が通れば再度上げる。→ **2026-07-24 に `42.7.1` (exact) + better-sqlite3 `12.11.1` へ更新済 (v2.0.23-beta.2、ADR-0004 の 2026-07-24 更新節)** — 解除条件 (electron-v146 prebuild 全 4 プラットフォーム + issue #1474/#1475 closed) が充足。Electron 42 のサポートは **〜2026-10-20**。
- **Electron 脆弱性 (旧: 38 の高セベリティ 4 件)**: ~~offscreen UAF / clipboard クラッシュ / window.open スコープ~~ → **Electron 41 化 (2026-06-03) で 4 件とも解消済**。現役サポート版でパッチ供給あり。併せて hardening を投入: 全 webContents で `setWindowOpenHandler` deny + `will-navigate`/`will-redirect` のリモート遷移拒否 (`src/main/main.js`)、index.html / page-popup.html に CSP メタ (`script-src 'self'`)。**CSP は実機 WSLg スモークで合格 (2026-06-03)**: 画面フル描画 / 画像スタンプ blob: 表示 / 別窓描画、CSP 違反ゼロを確認 (CSP は Chromium が OS 非依存で適用するため WSLg 検証で代表可。問題時は CSP コミット `6c6b004` のみ revert 可)。**同スモークで Electron 41 の ESM 回帰 1 件を発見・修正**: ESM 化済 `main.js` の `kpdf3:resize-popup-to-fit` が `require("electron").screen` を呼び Node 24 の厳格 ESM で `require is not defined` → 別窓のページ追従リサイズが失敗していたのを、import 済 `screen` に置換 (`af224ad`)。
- **CI / 依存監視整備 (2026-06-03)**: (a) GitHub Actions ランナーの Node 20 ランタイム撤去 (2026-06-16 で Node24 強制 / 09-16 削除) に追従し、`actions/checkout`・`actions/setup-node` を Node24 対応の最新メジャーへ更新し **commit SHA で固定** (checkout v6.0.3 / setup-node v6.4.0。tag 再ポイント攻撃 [tj-actions/changed-files CVE-2025-30066] 対策、release は `package-manager-cache:false` で no-cache 維持)。アプリのビルド Node は `node-version:22.22.2` 固定のまま不変。(b) **Electron 42 化を月次自動監視する claude.ai routine を作成** (`trig_014hyr1dE1yVZZWf23J1PRZN`、毎月1日 09:05 JST。`gh api` で better-sqlite3 の electron-v146 prebuild + issue #1474/#1475 を判定し、揃えば 42 化 PR を自動準備・マージはしない)。GitHub は `/web-setup` で接続済、テスト実行で動作確認済。**(2026-07-24 追記: Electron 42 化完了 (v2.0.23-beta.2) により本 routine は役割終了 — 停止してよい)**
- **直結 print が落ちる**: OS 印刷ダイアログを `webContents.print({silent:false})` で出すと、ユーザーが dialog を閉じた瞬間に Electron の PDF プラグイン teardown が crash する。**β72 案 D で構造的に解決** (Adobe `/p` でネイティブダイアログを使う = Electron 経路を完全に避ける)
- **空の `fonts/` ディレクトリ**: IPAex は M6 で同梱予定
- **userData 集中保管の副作用**: kpdf3 が `~/.config/K-PDF3/workspaces/` に置かれる (ADR-0007)。machine 間移植は手動コピーが必要。M6 で「workspace export package」UI 検討余地あり
- **書き出しはラスタライズ + ハイブリッド組立**: 編集なしページは元 PDF を vector 維持で copyPages、編集ありは元 vector + 600dpi overlay PNG、回転は embedPdf + drawPage で vector 維持 (β8)
- ~~**外部 PDF 挿入 synth の viewer プレビューが image_blob fallback で動作している**~~ **(β.80 commit a1678ce で根治済)**: β34〜β79 全期間、`kpdf3:render-inserted-source-page` (vector 経路) が存在しない `Workspace.listInsertedPages` を呼んで常に throw → viewer の try/catch が握り潰し image_blob fallback に縮退していたバグ。`Workspace` に sqlite-store の関数を thin wrap する method を追加して復活

### 15.2 将来の判断ポイント

- **IPAex 明朝の同梱方法** (M6): fonts/ 配下に置く方針は確定。テキスト層 flatten export が要件化したら本格実装
- ~~**qpdf の同梱方法** (M6)~~ ✅ **3 OS 同梱完了** — Win (β.84 `vendor/qpdf/win/`) / Linux (β.145 公式 portable v12.3.2) / Mac (2026-06-05 M1 で自己完結バンドル `vendor/qpdf/mac/{bin,lib}/`、arm64 専用・最低 OS 26.0)。全経路 `--remove-info --remove-metadata`
- ~~**annotation read-only proxy** (M6)~~ ✅ β.83 で実装 (種別ごとアイコン分岐 + native title tooltip)
- **userData の workspace を別 PC へ持ち運ぶ UI** (M6): 現状は手動コピー、export package (zip) で集約する案。**アプリ外の定期バックアップは 2026-07-05 に運用開始済み** (`docs/backup/backup-workspaces.bat` + `BACKUP.md`、robocopy /MIR で X:\K-system\K-PDF3-backup へ、タスクスケジューラ毎日 02:00 + 電源 ON 追いつき、復元はフォルダ書き戻しだけ=fingerprint 索引がパス非依存、REVIEW-2026-07 #2)
- **asset DB 共有 by SHA-256 dedup** (M5 / M6): source_pdf BLOB の重複削減

### 15.3 ADR 状況

| ADR | 内容 | 状態 |
|---|---|---|
| 0001 | workspace 保存形式 = SQLite | ✅ |
| 0002 | mupdf layout engine 採用 | ✅ |
| 0003 | canonical coordinate (PDF point 72dpi / top-left / 紙アナロジー) | ✅ |
| 0004 | Electron 版固定 → 2026-06-03 に 41.7.1 → **2026-07-24 に 42.7.1 へ更新** (better-sqlite3 12.11.1 の electron-v146 prebuild 提供・41 EOL 脱却、v2.0.23-beta.2、§更新節) | ✅ |
| 0005 | Electron 内テスト runner (`test/electron-runner.cjs`) | ✅ |
| 0006 | PDF-first UX + 98.css vendored | ✅ |
| 0007 | userData/workspaces 集中保管 + fingerprint 索引 | ✅ |
| 0008 | exports BLOB 廃止、Smart Save As | ✅ |
| 0009 | ページ削除 (is_deleted + pending workflow) | ✅ |
| 0010 | ページ挿入 (inserted_pages + 負 pageNo + synthetic) | ✅ |
| 0011 | Save As workspace 切替 (Word 流) | ✅ |
| 0012 | HiDPI render quality (DPR 連動 oversample) | ✅ |
| 0013 | 自前タイトルバー + ファイルダイアログ (frame:false) | ✅ |
| 0014 | 編集可能しおり (workspace bookmarks + /Outlines write-back) | ✅ |
| 0015 | タブ + multi-window (案 B: renderer 主体タブ管理 + main per-window active 維持、Phase 1-7 で実装、B3 で別ウインドウ D&D 完成) | ✅ |
| 0016 | stamp templates MVP | ✅ (ADR-0019 へ吸収済・歴史文書として残置) |
| 0017 | image stamps / asset library | ✅ 起草済 (2026-07-10 遡及、実装は MVP 済) |
| 0018 | asset DB / source_pdf BLOB 共有 | ✅ 起草済 (2026-07-10 遡及 — workspace 間 BLOB 共有は不採用/先送りの判断を記録。容量問題は ADR-0027 で解決) |
| 0019 | stamp preset management (全角/半角フォント別 + image PDF プレ押印) | ✅ 起草済 (2026-07-10 遡及、ADR-0016 を吸収) |
| 0020 | 申請書テンプレ機能 (form_field 4 サブタイプ + 記入モード + 下敷き印刷 + システムフォント + 後付け編集) | ✅ 起草済 (2026-07-10 遡及、実装は β.80〜82) |
| 0021 | annotation read-only proxy (mupdf 経由抽出 + 15 種別 viewer 表示) | ✅ 起草済 (2026-07-10 遡及、実装は β.83) |
| 0022 | secure export / qpdf sanitize (--remove-info --remove-metadata、書き出しダイアログにチェックボックス=**既定 ON**) | ✅ 起草済 (2026-07-10 遡及、実装は β.84〜・qpdf 3 OS 同梱済) |
| 0023 | image export (PDF→PNG/JPEG + 範囲画像、`composePageImage` / `composeRegionImage`、main 側 `save-image-file(s)` IPC) | ✅ 起草済 (2026-07-10 遡及、実装は β.97) |
| 0024 | autoshape overlay type "shape" (9 kind + 8 方向 + length/crossSize モデル、中心基準描画 + ctx.rotate、bbox AABB 派生、↻↺ ボタン UI) | ✅ 起草済 (2026-07-10 遡及、実装は β.100-104) |
| 0025 | パスワード保護 PDF 復号 (import 境界で qpdf `--decrypt`、空パスワード先行→必要時のみ 98 風プロンプト、復号版をワークスペースに保存、`pdfIsEncrypted` 検出 + 既存ワークスペース self-heal) | ✅ 起草済 (2026-07-10 遡及。平文化警告 + `source_was_encrypted` フラグ (v2.0.12-beta.3) と将来の再暗号化方針も収載) |
| 0026 | 戻せる確定保存 (確定を可逆化。フラット版をディスク書出 + 編集可能マスターを温存 →「編集可能な状態に戻す」で復元。単一マスター型 Model Y、workspace lineage 紐づけ) | ✅ 実装済 (v2.0.12-beta.1、commit `7b9b822`)・**β トライアル実機確認済 → v2.0.13 stable 収録 (2026-07-10)**。UI 追補=確定版/下書き常時表示 |
| 0027 | workspace 保持ポリシー + 手動お掃除「ワークスペースの整理」(手動のみ / predecessor・開タブ無条件保持 / 開いただけ即候補 / 編集あり N ヶ月・既定 3 / ごみ箱 + index.db 同時削除) | ✅ 実装済 (v2.0.12-beta.2、ADR `3f83f6f`・実装 `bd73372`)・実機確認済 (2026-07-05)・**v2.0.13 stable 収録** |
| 0028 | テキスト表示レイアウトの正を canvas 採寸に統一 (案 C — 非編集時 text/form_field を「1 行=1 span」絶対配置、マルチディスプレイ表示ずれ根治) | ✅ 実装済 (`7fcdd88`)・**v2.0.22 stable 収録 (2026-07-24)**・実機確認済 |
| 0029 | A4 サイズに切り取り (非 A4 ページに A4 縦固定枠をドラッグ配置 → 枠 1 = 1 ページの別ファイル化。cropFrames 後処理方式で既存組み立て経路は不変。**切り取りは選択した 1 ページだけが原則・一括はチェックで明示・出力は切り取ったページだけ**) | ✅ 実装済 (feat `cbbecba` → 原則変更 `48a60ac`)・**v2.0.27-beta.3/4 で β 配信 (2026-08-24/25)・実機確認待ち** |
| 0030 | 編集可能として別名保存 (workspace 複製 + mupdf 増分保存で fingerprint 別個体化、元タブは最後に保存した状態へ、既定は「確定」のまま) | 実装済 (v2.0.28-beta.2、実機確認待ち) |

### 15.4 architecture decision 待ち（未確定）

- ~~共通 asset library の DB 配置~~ ✅ **実装済** — `<userData>/stamps.db` (global-stamp-store.js、β3 で workspace 単位から移行)。経緯は ADR-0017 / ADR-0019 (2026-07-10 遡及起草)
- ~~パスワード保護 PDF 対応: 将来検討~~ ✅ **v2.0.1/2.0.2 で実装** (ADR-0025 候補)。開く経路 (`kpdf3:open-pdf-file`) で `pdfIsEncrypted(pdfBytes)` 判定 → qpdf `--decrypt` を **パスワード stdin 経由** で実行。空パスワードを先に試し、権限制限のみ/空ユーザーパスワードの PDF はプロンプトなしで復号、実ユーザーパスワードが要るときだけ 98 風入力モーダル (`customPasswordPrompt`, `dialogs.js`)。復号版をワークスペースに保存するので下流 (閲覧/編集/書き出し/印刷) は不変。ワークスペースは**元 (暗号化) ファイルの fingerprint** で索引するので再オープン時も同一 workspace が再利用され編集は保持される (**ただし復号ゲートは毎オープンで on-disk の暗号化バイトに走るため、実ユーザーパスワード PDF は再オープンごとに再入力が必要** — 2026-07-06 コード確認。旧記述「再入力不要」は誤り)。**残課題/スコープ外**: (a) 書き出し/保存はパスワードを外した PDF になる (再暗号化は未実装) — **v2.0.12-beta.3 (REVIEW #3) で開いた直後の警告を実装済**。実ユーザーパスワード入力時のみ 98 風モーダルで「保存・書き出しで保護が外れる」と毎回警告し、workspace metadata に `source_was_encrypted` を記録 (パスワードは保存しない、将来の再暗号化オプションの判定用)、(b) 外部 PDF の D&D ページ挿入経路は未対応 (`kpdf3:import-pdf` / insert 系は復号ゲート未通過)、(c) `pdfIsEncrypted` は毎オープンで mupdf openDocument を 1 回追加で走らせる (lazy parse なので軽微)
- ブランディング: アプリ表示名は K-PDF2 のまま維持 (リポジトリ名のみ k-pdf3)
- **戻せる確定保存 (ADR-0026、実装済 v2.0.12-beta.1・β トライアル中 — 以下は設計当時の記述)**: 下書き/確定の二律背反 (下書き=Dropbox/他アプリで編集が見えない / 確定=画像化で後から編集不可) を、確定の可逆化で解決。確定はフラット版をディスクへ書き出しつつ、その時点の編集可能状態を『編集可能マスター』として温存し「編集可能な状態に戻す」で復元する。**単一マスター型 (Model Y)** = ドキュメント 1 つにつきマスター 1 つ、過去世代ロールバックは Dropbox 上のフラット PDF (版名) に委ねる (ADR-0008 思想)。同一性は **workspace lineage** (焼き込み workspace に predecessor、パス非依存で Dropbox 移動に強い、外部改変で切れたら「編集可能版が見つかりません」と明示)。容量は元 PDF バイト共有 (dedup) で overlay 差分のみ=据え置き (保持ポリシー N 不要)。保存モードは下書き/確定の 2 つのまま・新ボタンなし、「戻す」は別の復元アクション、確定ダイアログ文言を「動かせなくなります」→「あとで戻せます」に改訂。qpdf メタ除去はディスクのフラット版のみ、内部マスターは編集可能を維持。既存の印刷/回転/下敷き/byte-copy ゲートには非干渉 (新経路の追加)。**次は実装細部** (predecessor スキーマ配置 / 巨大 PDF external sidecar の source 共有 refcount / 戻す導線 / マスター一意性 / 下書き併用の状態遷移)。前提: 描画は `workspace.getSourceBytes()` 内部コピー (`main.js:1424`)・fingerprint 索引 (ADR-0007)・確定は現状も旧 workspace を孤児化して残すだけ。memory `[[project_reversible_flatten_save_adr0026]]`

### 15.5 リファクタ候補

- **S6 (renderer.js 分割)**: B2 残置責務。**2026-07-23 に完了 (REVIEW #8、v2.0.21 で配信済み)** — その1 image-export / その2 save-flow / その3 sidebar-thumbs / その4 split-view / その5 page-numbers / その6 form-tab-order + import cleanup (8,050→4,997 行、冒頭 v2.0.21 エントリ参照)
- **`workspaceMutated` フラグは hacky**: 挿入も pending workflow に統合する方が綺麗 (temp pageNo 採番 + Ctrl+S で flush)。ただし削除と並列管理になり複雑度増、現状の hack で実用上は十分
- **テストカバレッジ不足**: 2026-05-10 以降の追加機能 (ページ削除 / 挿入 / Save As / 検索 / スタンプ管理 / 画像スタンプ / 編集可能しおり / callout / タブ別ウインドウ) は手動確認のみ。Electron runner で round-trip テストを追加すべき

### 15.6 Mac/Linux を Windows 同等にするには（後学メモ、2026-06-06）

> v2.0.0 stable は 3 OS で配布できる（インストーラが起動し、中核機能は動く）が、**業務でフル運用が実証済なのは Windows のみ**。Mac/Linux で「Win 機同等」に使うには追加開発が要る。2026-06-06 にユーザーから「後学のために」必要作業とハードルの整理を依頼され、コードを確認した上でまとめたもの。**Acrobat を Mac/Linux に入れても解決しない**（後述①）点が要旨。

#### 何が Windows 専用か（OS 依存は「外界とやり取りする層」に集中）

中核（mupdf レンダリング / overlay 編集 / qpdf sanitize / PDF 組み立て）は OS 非依存。Windows 専用なのは:

1. **印刷エンジン** — Sumatra (`vendor/sumatradpf`, Win exe) / Adobe `/p` / Chromium silent fallback。`process.platform==="win32"` ガード (`main.js` `printPdfViaReaderDialog` 周辺)
2. **PDF Reader 検出** (`src/main/pdf-reader-finder.js`) — `C:\Program Files\Adobe\...\Acrobat.exe` 等の **Windows パス/exe のみ** 探索。Mac の `/Applications/Adobe Acrobat.app` は見ない → **Mac に Acrobat を入れても呼ばれない**
3. **印刷キュー監視 / 自動クローズ** — Win32_PrintJob (PowerShell `Get-CimInstance`) / Adobe MainWindowTitle (PowerShell `Get-Process`) / `taskkill`。すべて win32 専用 (`snapshotPrintJobs` / `snapshotAdobeTitles` / `killNewPdfReaderProcesses`)
4. **印刷設定の反映** — 用紙/トレイ/両面/カラー = Windows DEVMODE (`src/main/printer-properties-win.js`)
5. **FAX 送信** — FUJIFILM 等の driver-private DEVMODE 処理 (`applyCleanFaxDevmode` / 宛先 0 埋め)
6. **Office 挿入** (β.130 `file-to-pdf.js`) — Word/Excel を **COM 自動化** (PowerShell) で PDF 化 → Windows + Office インストール前提
7. **フォント** — システムフォント列挙 (Win=PowerShell InstalledFontCollection / Linux=fc-list / **Mac=未対応**)、CJK fallback (`mupdf-font-fallback.js` は **Win+Linux のみ、Mac 未実装**、β.113)
8. **インストーラ/関連付け** — NSIS + `customInstall` sentinel (Win)。Mac=Info.plist、Linux=.desktop で別機構

非 win32 では上記をスキップし `silentPrintPdf` (Chromium `webContents.print()`) にフォールバック → 印刷自体は可だが低精度・FAX 不可・β.91 の縮小懸念。

#### 必要な作業（機能別）

- **印刷（最大の山）**: Mac/Linux 共通の **CUPS** を直接使うのが筋。`lp`/`lpr` で組み立て済み PDF を直送（CUPS は PDF をネイティブ処理 = むしろ Adobe 経由より素直に高品質になり得る）。用紙/両面/トレイは CUPS オプション (`-o media=A4 -o sides=... -o InputSlot=...`) に対応付け = **プリンタの PPD 依存** → PPD を読む層 (DEVMODE 層の作り直し) が要る。**嬉しい副作用**: 外部アプリ (Adobe) 起動→監視→kill の機構 (案 X / taskkill / タイトル監視) が**丸ごと不要**になり構造が単純化、ジョブ状態は `lpstat` で取れる。**追記 2026-07-10: Step 1 実装済み** — CUPS 直送エンジン (`print-cups.js`、`1e39631`) + macOS プリセット/カラー白黒 (`print-presets-mac.js`、`af25f5f`+`b36baba`)。「PPD を読む層」は libppd 相当の作り込みではなく **`lpoptions -p <q> -l` の広告と照合する軽量形**で実現 (トレイ/両面はプリセット plist から、白黒は既知キーワード表 ColorModel/ColorMode の検出で足りた)。Apeos C2360 実機で業務印刷 OK
- **FAX（最難関）**: 複合機 FAX が CUPS キューとして見えれば `lp` に宛先番号をオプションで渡す形だが、**宛先の渡し方はメーカー/ドライバ完全依存**で汎用解が無い可能性 (Windows の FUJIFILM 個別対応と同質の作り込み)。**追記 2026-07-08: Apeos C2360 には FUJIFILM 公式の Mac 用ダイレクトファクスドライバ (FF Direct Fax Driver) が現役提供されている (macOS 11〜Tahoe 26 対応・最新 OS 追従継続)** — 「Mac から複合機 FAX に到達できるか」という最難関の前提はクリア。手動運用 (任意アプリのプリントメニュー → FAX キュー → ドライバダイアログで宛先入力) なら開発ゼロで可能。K-PDF3 組み込みは依然別実装で、Mac ドライバのアドレス帳/履歴は誤送信対策としてオフ運用を要確認。出典・詳細は `docs/mac-migration-workspaces.md`。**追記 2026-07-15: 解決 — v2.0.18〜20 の 3 段試行で「FAX ボタン → プレビュー.app 手動送信」の形で実機成立** (冒頭 v2.0.20 エントリ参照)。宛先ダイアログはプリント後ポップアップ方式で `lp` オプション渡しは不要だった。⚠️ 却下歴 2 件を残す: ①Chromium `webContents.print({silent:false})` は **macOS では印刷ダイアログを出さず既定設定で即時投入** (実機確定) ②**宛先なしジョブを FAX キューに投入すると FF ドライバの宛先ヘルパーが壊れ、ドライバ再インストールでしか復旧しない** — Mac の FAX キューへの silent 送信は絶対禁止。memory [[project_mac_fax_route]]
- **Office 挿入**: COM が無いので **LibreOffice headless** (`soffice --headless --convert-to pdf`) に置換。ただし同梱は +300MB (過去に却下)、ユーザー別途インストールかの二択
- **フォント (Mac)**: `pickFontFile` に Mac の CJK パス (ヒラギノ `/System/Library/Fonts/...`) 追加 = 小。システムフォント列挙は `system_profiler SPFontsDataType` 等 = 小
- **配布/インストール**: Mac=**署名 + 公証**(Apple Developer $99/年 + 証明書 + 毎リリース公証、**未署名だと Mac の autoUpdater も効かない**)、最低 OS 26.0 の見直し。Linux=AppImage の **`--no-sandbox` ラッパ or user namespaces**（2026-06-05 実機で素の起動が SUID サンドボックスで FATAL を確認、`--no-sandbox --ozone-platform-hint=x11` で正常起動）、.desktop 関連付け、Wayland のショートカット不発 ([[project_kpdf3_shortcut_unresolved]])

#### ハードル

1. **実機テスト必須** — 印刷バグは実プリンタ×実ドライバ×実 OS でしか出ない。Windows の印刷経路は β.54〜.138（案 M/N/N'/ζ/C/D/X の約3週間）かかった。CUPS は Windows ドライバより統一的なので短縮見込みだが、各 OS で実機サイクルは要る
2. **FAX は別格** — 機種依存で汎用解が無い恐れ。「その複合機で本当に必要か」を見極めてから着手
3. **Mac 署名/公証は恒常コスト** — 一度きりでなく毎リリース。これ無しでは Mac autoUpdater も動かない
4. **Office 変換のジレンマ** — 機能パリティ(LibreOffice +300MB)と配布サイズのトレードオフ

#### Linux 自動更新の実証 (2026-07-10、開発機 ThinkPad L570 / Ubuntu GNOME)

- **deb でも自動更新が機能する** — electron-updater 6.8.5 の DebUpdater (electron-builder が `resources/package-type`="deb" を同梱し自動判別、新 deb を feed から取得して pkexec/dpkg でインストール)。開発機で **v2.0.10 → v2.0.13 の自動適用を実機実証**。「deb は自動更新非対応」という旧版 electron-updater の知識は誤りと判明。**別 Linux 機への配布は deb 推奨** (メニュー/アイコン登録も付く。AppImage は Ubuntu の SUID サンドボックス問題で `--no-sandbox` が要る + OS 統合なし)
- **挙動の注意 3 点**: ①適用時に polkit の管理者認証が 1 回出る ②「今すぐ適用」だと適用中 main プロセスが同期 install で十数秒固まり、GNOME が「応答していません (強制終了/待機)」を出す → **fix `cb36a26` (v2.0.14 同乗予定) で窓を先に閉じて回避**。それまでの正解は「待つ」を選ぶ、または更新ダイアログで「閉じる」を選び通常終了で適用させる (この経路は窓が閉じた後に install が走るので元々ダイアログが出ない)。なお強制終了を押しても install は別プロセスで完走する ③**適用後の自動再起動は無い** (Windows と違い手動でメニューから起動し直す)
- **Mac の autoUpdater は不可で確定** — 未署名 (Squirrel.Mac が署名検証必須) + 配布物が dmg のみで zip が無い、の二重障害。手動 dmg 入れ替え運用で確定 (memory [[feedback-mac-signing-not-needed]]。5/25 の署名不要方針とセットの割り切り)
- **開発機固有の解決済み事項**: GNOME アプリ一覧に K-PDF3 が出なかったのは deb 登録でなく GNOME 側キャッシュの陳腐化 → `sudo update-desktop-database && sudo gtk-update-icon-cache /usr/share/icons/hicolor` で解決。deb の `.desktop` は `MimeType` 未宣言で PDF 関連付けが無い (右クリック「開く」候補に出ない — 改善余地・低優先)。開発機の deb は 2.0.13 へ更新済み、`release/` の旧ローカルビルド残骸 633MB は削除済み
5. **分岐の保守コスト** — `process.platform` 分岐と OS 別経路が増える（3-layer 分離で印刷は main 側に閉じてはいる）
6. **人的リソース** — Windows 版は専属テスター1名+約1ヶ月。Mac/Linux 同等化は特に印刷でプラットフォームごとに相応の工数

#### 現実的な進め方（段階）

- **Step 1（軽・効果大）**: Mac/Linux の印刷を Chromium 印刷 → **CUPS 直送 (`lp`) + 用紙サイズ指定**に置換（「普通に正しく印刷」+ Adobe 監視の複雑さ不要）。Mac の CJK フォント追加も併せて
- **Step 2（中）**: 印刷設定 (両面/トレイ) の PPD 対応、システムフォント列挙 (Mac)、関連付け・ランチャ整備
- **Step 3（重・要判断）**: FAX、Office 挿入 (LibreOffice)、Mac 署名/公証 ← **その OS の利用者が実際に必要とするかで取捨選択**

要点: **印刷の土台 (CUPS) は意外と素直で、むしろ Windows より単純になり得る。重いのは FAX・Office・Mac 署名という周辺の特殊事情**。どの OS を本気で使うか（誰が使うか）を先に決めると範囲が絞れる。現状の業務主力は Windows。

---

## 16. 引き継ぎ運用

### 16.1 HANDOVER.md 更新ルール

- **明示的に依頼された時のみ大幅更新**
- マイルストーン完了時は §6.3 の状態欄と §7（実装済み機能）を更新
- 新しい ADR を起草したら §4.5 / §15.3 に反映
- **履歴の退避先 (2026-06-22 整理)**: 肥大化対策 (本書が 264KB に達し Read 上限超) として、完了 β の詳細変更ログ・§6.4 β.1〜β.150 全表・各 patch の full 詳細・§8 の完了済リストを `CHANGELOG-history.md` へ分離した。**役割分担: `HANDOVER.md` = 現役の正 (現状サマリ / 設計思想・禁止事項 / オープン項目 / ユーザー要件)、`CHANGELOG-history.md` = 経緯の保管庫 (いつ何をなぜ)**。本書の各ポインタ (現状サマリ / §6.4 / §8) から該当章を案内している。再び肥大したら、完了・確定したものを同様に archive へ移し、本書は要約 + ポインタに保つ。印刷 / Adobe / FAX / render の試行錯誤を追うときは両ファイルを grep ([[feedback_handover_first_before_judgment]])。

### 16.2 バージョンバンプ運用

- マイルストーン完了ごとに pre-release タグ (例: `v2.0.0-alpha.M2`)
- M5 完了で `v2.0.0-beta.1`
- M6 完了で `v2.0.0`
- 影響箇所:
  1. `package.json` の `version`
  2. `package-lock.json` の `version`
  3. About ダイアログ表示は package.json から動的取得

### 16.3 コミット運用

- メッセージ規約: Conventional Commits (feat / fix / chore / docs / refactor / test / diag)
- マイルストーン完了は `feat(MN): ...` のプレフィックス
- 重要な commit には Co-Authored-By を残す
- destructive 操作 (force push / reset --hard) は **ユーザーの明示同意なしに行わない**

### 16.4 Pull Request

- 個人 + スタッフ規模なので main 直接コミット OK
- 大規模変更 (新マイルストーン) は feature ブランチ + PR が推奨
- マージ前に `npm test` 必須

---

## 17. ユーザー要望タスクリスト

§17.1-17.9 / §17.11-17.17 は完了済 (詳細は git log / commit message)。未完了は **§17.2 (D&D OUT)** と **§17.4 ライブ同期版 (B3 で代替可能)** のみ。

### 完了済タスク (要点のみ)

| # | 要望 | 完了 |
|---|---|---|
| 17.1 | 警告ダイアログの独自モーダル化 | ✅ 2026-05-10 |
| 17.3 | サムネ間に外部 PDF を D&D 挿入 | ✅ 2026-05-10 (image-backed synthetic) |
| 17.4 (prelim) | 別ウインドウでページ分離表示 (スナップショット型 popup) | ✅ 2026-05-11 β2 (📌 always-on-top) |
| 17.5 | スタンプ管理実装 (M6 大物) | ✅ 2026-05-10/11 (日付4種 / テキスト / 画像 / フォント設定 / 全 PDF 共通 stamps.db / 画像スタンプ色 tint) |
| 17.6 | マーカー機能 | ✅ 2026-05-10 (4 色 + opacity 0.3 + thumb 反映) |
| 17.7 | 吹き出しテキスト | ✅ 2026-05-10 (rect/callout + 折返し + 矢印先端ハンドル) |
| 17.8 | テキスト入力時のカーソル / 配置位置 | ✅ 2026-05-10 (I-beam + 垂直中心一致) |
| 17.9 | テキストのフォント指定 | ✅ 2026-05-10 (明朝/ゴシック/Serif/Sans、デフォルト明朝、localStorage 永続) |
| 17.10 | タブのウインドウ外 D&D | ✅ 2026-05-15 β71 (B3、5 経路) |
| 17.11 | 回転機能 | ✅ 2026-05-10 (toolbar + サムネ右クリック + 挿入ページも対応 + overlay 紙メタファ追従) |
| 17.12 | フォントサイズ調整 | ✅ 2026-05-10 (8/10/12/14/18/24/36 プリセット) |
| 17.13 | 墨消し白 | ✅ 2026-05-10 (黒/白 select、localStorage 永続) |
| 17.14 | しおり追加・編集 (互換性維持) | ✅ 2026-05-10/11/β3 (workspace bookmarks + 階層 + drag-reorder + 自動取込 + /Outlines write-back UTF-16BE 再帰) |
| 17.15 | 自動アップデート組込み | ✅ β5 (electron-updater + 98 風 confirm/busy + 公開 feed リポ) |
| 17.16 | β3→β4 テスター指摘 14 件 | ✅ β4-β8 (詳細は §6.4 表) |
| 17.17 | サムネ D&D で別ウインドウへ選択ページ挿入 | ✅ β79 (B3-γ activeTabDrag のページ版、4 ドロップ経路 + COPY 動作 + 多選択 + 回転 + image-only synth 対応) |
| 17.18 | 申請書テンプレ機能 (フォーム枠 + 記入モード + 下敷き印刷) | ✅ β80/β81 (form_field 4 サブタイプ + popup + Tab nav + 下敷き印刷 + システムフォント + 後付け編集 + Shift+Enter 改行 + 上下左右揃え) |
| 17.20 | 申請書テンプレ UX 強化 (B-5 後付け編集 + B-6 Tab 順手動編集) | ✅ β82 (選択で options bar 自動切替 + 現在値 populate + 4 サブタイプ後付け対応 / tabOrder プロパティ + 番号バッジドラッグ + 別 popup 縦リスト + pulse highlight) |
| 17.19 | overlay の multi-select コピー/ペースト + 幅/高さ揃え | ✅ β80 (_overlayClipboard を Array 化、align-bar に「幅揃え」「高さ揃え」追加) |
| C3   | annotation read-only proxy (M6) | ✅ β83 (mupdf 経由 15 種別抽出 + 種別ごとアイコン分岐 + native title tooltip) |
| —    | qpdf sanitize / セキュア書き出し (M6) | ✅ β84 (qpdf 12.3.2 同梱 + --remove-info --remove-metadata + 書き出しダイアログにチェックボックス、デフォ ON) |
| —    | 真の墨消し (M6) | ✅ β.85 (redaction overlay があるページを 900dpi raster で焼き、ソース vector text 層を消去。書き出し / 印刷の全 8 経路) |
| —    | β.84 配布フィードバック 6 件まとめ改善 | ✅ β.85 (真の墨消し / stamp palette 横スクロール禁止 / text stamp 細字 / D&D 挿入後 scroll / stamp 並び順 ▲▼ / Adobe 残留診断) |
| —    | セキュア書き出しチェックボックスが見えない (β.84 来 hotfix) | ✅ β.86 (98.css 非互換 HTML を `<input><label>` 並列に修正 + 区切り線 + bold) |
| —    | カラー画像スタンプが薄くて 2 重登録を強いられる | ✅ β.87 (lum→alpha を閾値 ramp に変更、1 登録で押印 / 印刷の濃度担保) |
| —    | PDF を画像として保存 (PNG/JPEG)、PDF 内の一部を選択して画像として保存 | ✅ β.97 (`composePageImage` / `composeRegionImage`、解像度 5 段階、白黒モード、連番出力) |
| —    | 分割保存 part 名 textbox で Backspace 効かない | ✅ β.99 (`_isTextInputTarget` で textbox 入力時は browser default に逃がす) |
| —    | オートシェイプ的な図形 (直線・矢印・ブロック矢印・楕円 + 拡張で四角・角丸・×・双方・斜め) | ✅ β.100-104 (新 overlay type `shape` + 9 kind + 8 方向 + length/crossSize で太さ・長さ不変の 45° 回転、↻↺ ボタン UI) |
| —    | 上書き / Save As 後、開いているタブが新ファイル名に切り替わるように | ✅ β.131 (post-save 経路で `tab.activeSourcePdfPath` / `activeSourceName` を更新、タブラベル + タイトル + detach-to-window snapshot がすべて新ファイル基準に) |
| —    | クリップボードペースト画像の拡大縮小で縦横比を維持 | ✅ β.131 (`aspectLocked` プロパティ + 主軸方式 resize、palette 画像スタンプは従来通り自由) |

### 未完了

#### 17.2 サムネ → アプリ外への D&D で当該ページを名前付き保存 🚧 MVP 完了

サイドバーまたは分割保存のサムネを、デスクトップ等に D&D したら、そのページだけを抽出して新規 PDF として保存。

**現状**: サムネ右クリック → 「このページを PDF として保存…」/ 「N ページを PDF として保存…」 で代替済。純粋な D&D OUT は Electron `startDrag` の sync 問題があり別セッションで検討。

#### 17.4 別ウインドウでページ分離表示 (ライブ同期版) 🚧 代替可能

β2 で MVP 完了のスナップショット型 popup (`actionOpenPagePopup`) は「特定 1 ページだけを軽量に並べたい」用途で残置。**ライブ同期版が必要なら B3 (β71) の「タブを別ウインドウへ分離」で代替可能**。

---

## 18. ユーザー要件・嗜好（メモリ情報）

### 18.1 最重要要件

- **「レトロなアプリの再現を重要視」** (98 風)
- ローカル完結 (個人情報を扱うため、クラウド送信 NG)
- 配布範囲: 自分中心 + スタッフ数名 (Public リポになったが、業務的に隠す価値のあるノウハウ無し)

### 18.2 UI / フォント

- UI フォント: **MS UI Gothic** (2026-05-10 で確定、Kosugi は不採用)
- PDF 出力フォント: **IPAex 明朝** (M6 で同梱必須)
- 日付スタンプ用: **CrashNumberingSerif** (PSY/OPS Freeware、同梱)
- 文字レンダ: AA off、`font-render-hinting=none`、`disable-font-subpixel-positioning` で pixel-grid 寄せ

### 18.3 業務想定

- 法律実務 (回転日付印書式 `-8.-5.-7`、真の墨消し、再編集可能保存)
- 提出版の真正性確保 (workspace 内に export 履歴メタ保管)
- iPad 双方向ワークフローは **諦める** (§13.2)

### 18.4 ユーザー属性（再掲、§3.1 とリンク）

- 法律実務家、プログラミングは素人
- 業務で K-PDF2 v0.27.0 を継続利用中
- 全面作り直しの 6〜10 週間業務凍結を許容

---

## 付録 A：用語クイックリファレンス

| 用語 | 意味 | 詳細 |
|---|---|---|
| workspace | `.kpdf3` 単一 SQLite ファイル | docs/glossary.md |
| project | 1 workspace = 1 project | docs/glossary.md |
| canonical coordinate | PDF point 72dpi / top-left / 紙アナロジー | docs/adr/0003 |
| overlay object | text/stamp/image 等の編集対象 | §9.3 |
| source PDF | 編集の出発点となる元 PDF (immutable) | docs/glossary.md |
| synthetic page | 挿入された白紙 / テキスト / 外部 PDF page、negative pageNo | ADR-0010 |
| export | workspace → flatten PDF | docs/glossary.md |
| ハイブリッド組立 | source / overlay / full / external の per-page 戦略 | §7.3 |
| 案 D 印刷 | Adobe `/p` でネイティブダイアログ直接起動 (β72) | §7.3 |
| 案 X | Win32_PrintJob 監視で Pro DC を auto-kill (β72) | §6.4 |
| secure export | metadata strip 等を施した export (M6 残務) | §15.2 |
| revision id | export ごとに発行される ID | docs/glossary.md |
| dirty | workspace 未保存 (overlay / 削除 / 挿入) | docs/glossary.md |
| unexported | 最後の export 以降に変更あり | docs/glossary.md |
| safe mode | source PDF mismatch 時の停止モード | docs/glossary.md |

---

## 付録 B：困った時のチェックリスト

### 「機能が増えていくほど構造が乱れている気がする」

→ **§2 を再読**。3-layer 分離が破られていないか確認。違反箇所を ADR で議論。

### 「位置がずれる」「pixel 一致しない」

→ **§2.5 禁止事項に該当しないか**。CSS 微調整で誤魔化していないか。layout engine が viewer / pdf 両方で同じか確認。

### 「複雑な実装になりそう」

→ **§2.1 architecture-first 原則**。簡単な構造で書けないか再考。ADR で議論。

### 「ユーザーへの確認が必要かわからない」

→ **§3 ユーザー協働方針**。判断材料を整理して提示し、選択を仰ぐ。決め打ちしない。

### 「セッションが進まない / コードベースが大きすぎる」

→ **§14 AI セッション交代時の注意**。着手前のチェックリストを実行。renderer.js は §4.4 のモジュール構成表で責務を辿る。

---

以上。質問があれば過去の git log (`git log --oneline`)、`docs/adr/`、`docs/glossary.md`、ユーザーのメモリディレクトリ (`~/.claude/projects/-home-sk--------k-pdf3/memory/`) も参照しつつ進めてください。

新しいセッションでは、まず以下を実行してから着手すること：

```bash
cd ~/デスクトップ/k-pdf3
git fetch --all --tags --force
git pull --ff-only origin main
git log --oneline | head -20
npm test
```
