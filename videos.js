/* =====================================================================
   Salon Training Hub — カタログデータ
   ---------------------------------------------------------------------
   このファイルが動画一覧の「中身」です。
   ふだんの追加・編集は admin.html（管理画面）から行うのが簡単です。
   （admin.html でフォーム入力 → 「videos.js を書き出す」→ この file を置き換え）

   手で編集することもできます。その場合は下の videos 配列に1件ずつ追加します。
   各動画の項目：
     id        : 数字。重複しない通し番号
     category  : settings.categories の key（cut/color/perm/style/treatment/counseling）
     title     : 動画タイトル
     instructor: 講師名（自由入力）
     duration  : 再生時間 "分:秒"（例 "18:32"）
     level     : beginner / middle / advanced
     tags      : タグの配列（例 ["ショート","ボブ"]）
     youtubeId : YouTube動画ID（限定公開でOK）。URLではなくID部分だけ
                 例) https://youtu.be/aqz-KE-bpKQ → "aqz-KE-bpKQ"
     isNew     : true なら NEW バッジ表示
     desc      : 概要文
   ===================================================================== */

window.SALON_DATA = {

  settings: {
    siteTitle: "Salon Training Hub",
    brandInitial: "S",               // ヘッダー右上の丸バッジ文字
    passwordHash: 5278912869288681,  // 共通パスワード（初期: salon123）。変更は admin.html から
    categories: [
      { key: "cut",        label: "カット",         emoji: "✂️", color: "#667eea" },
      { key: "color",      label: "カラー",         emoji: "🎨", color: "#f5576c" },
      { key: "perm",       label: "パーマ",         emoji: "🌀", color: "#30cfd0" },
      { key: "style",      label: "スタイリング",   emoji: "✨", color: "#e6a4d4" },
      { key: "treatment",  label: "トリートメント", emoji: "💆", color: "#43e97b" },
      { key: "counseling", label: "カウンセリング", emoji: "💬", color: "#a18cd1" }
    ],
    hairTypes: ["ショート", "ボブ", "ミディアム", "ロング"],
    levels: [
      { key: "beginner", label: "初級" },
      { key: "middle",   label: "中級" },
      { key: "advanced", label: "上級" }
    ]
  },

  /* ↓↓↓ 以下はサンプルデータです。youtubeId は仮の公開動画を入れています。
     実際の研修動画（YouTube限定公開）に置き換えてください。 ↓↓↓ */
  videos: [
    { id:1,  category:"cut",        title:"ショートボブの基本カット技法",            instructor:"田中 美里",  duration:"18:32", level:"beginner", tags:["ショート","ボブ","基本","ハサミ"],                youtubeId:"aqz-KE-bpKQ", isNew:true,  desc:"ショートボブの基礎となるカット技法を丁寧に解説。セクションの取り方から毛量調整まで、新人スタイリスト必見の内容です。" },
    { id:2,  category:"cut",        title:"レイヤーカット — 動きと軽さを出す",       instructor:"佐藤 健太",  duration:"24:10", level:"middle",   tags:["ミディアム","ロング","レイヤー","動き"],          youtubeId:"aqz-KE-bpKQ", isNew:false, desc:"ミディアム〜ロングヘアに動きと軽さをプラスするレイヤーカット。スライド技法とテクスチャリングの組み合わせを学びます。" },
    { id:3,  category:"cut",        title:"メンズショート刈り上げテクニック",        instructor:"鈴木 涼",    duration:"20:45", level:"middle",   tags:["ショート","メンズ","バリカン","刈り上げ"],        youtubeId:"aqz-KE-bpKQ", isNew:false, desc:"メンズショートの刈り上げからブレンドまで。バリカンの番手選びとハサミとのつなぎ目処理を詳しく解説します。" },
    { id:4,  category:"cut",        title:"ウルフカット — 輪郭補正テクニック",       instructor:"山田 優子",  duration:"32:00", level:"advanced", tags:["ミディアム","ウルフ","輪郭補正","レイヤー"],      youtubeId:"aqz-KE-bpKQ", isNew:true,  desc:"人気のウルフカットを顔型に合わせて仕上げる応用テクニック。前髪・サイド・バックの連携カットを一連で学べます。" },
    { id:5,  category:"color",      title:"バレイヤージュ入門 — 自然なグラデーション", instructor:"田中 美里",  duration:"35:20", level:"middle",   tags:["ロング","バレイヤージュ","グラデーション","ブリーチ"], youtubeId:"aqz-KE-bpKQ", isNew:false, desc:"今最も人気のバレイヤージュの基本から応用まで。ブリーチの塗り方、フェザーリング技法で自然なグラデーションを実現。" },
    { id:6,  category:"color",      title:"ワンプロセスカラーの塗り分けと時間管理",   instructor:"中村 あかり", duration:"22:15", level:"beginner", tags:["全体カラー","白髪染め","時間管理","根元"],        youtubeId:"aqz-KE-bpKQ", isNew:true,  desc:"ワンプロセスカラーの基本的な塗り分け手順と、複数のお客様を掛け持ちするための時間管理術を解説します。" },
    { id:7,  category:"color",      title:"インナーカラーのデザイン設計",            instructor:"山田 優子",  duration:"28:40", level:"middle",   tags:["インナーカラー","ボブ","ミディアム","ビジュアル"],  youtubeId:"aqz-KE-bpKQ", isNew:false, desc:"インナーカラーのセクション取り方とデザイン設計。色の選び方とベースの明度に合わせたブリーチ調整を学びます。" },
    { id:8,  category:"color",      title:"ブリーチオンカラー — ムラなく染める",     instructor:"佐藤 健太",  duration:"40:00", level:"advanced", tags:["ブリーチ","ダブルカラー","ムラ消し"],             youtubeId:"aqz-KE-bpKQ", isNew:false, desc:"ブリーチ毛へのオンカラーで起こりがちなムラを防ぐ技術。薬剤選定から塗布手順、流しのタイミングまで詳しく解説。" },
    { id:9,  category:"color",      title:"グレイカラー — おしゃれ白髪染めの提案",   instructor:"田中 美里",  duration:"26:30", level:"middle",   tags:["白髪染め","グレイ","提案","40代"],                youtubeId:"aqz-KE-bpKQ", isNew:false, desc:"白髪を活かすグレイカラーの提案テクニック。カウンセリングのポイントと、仕上がりイメージの共有方法も学べます。" },
    { id:10, category:"perm",       title:"デジタルパーマ — 基礎と薬液調整",         instructor:"鈴木 涼",    duration:"45:10", level:"middle",   tags:["デジタルパーマ","ミディアム","ロング","薬液"],     youtubeId:"aqz-KE-bpKQ", isNew:false, desc:"デジタルパーマの施術全体像を解説。ロッドの選択から熱の管理、薬液の塗布タイミングまでをステップバイステップで。" },
    { id:11, category:"perm",       title:"コールドパーマ — ロッド選択と巻き方",     instructor:"山田 優子",  duration:"38:00", level:"beginner", tags:["コールドパーマ","ショート","ボブ","ロッド"],      youtubeId:"aqz-KE-bpKQ", isNew:true,  desc:"コールドパーマの基本。毛髪診断からロッド選択・巻き方・薬液の放置時間の見極め方を、デモンストレーション形式で学びます。" },
    { id:12, category:"perm",       title:"ストレートパーマ vs 縮毛矯正 — 使い分け", instructor:"中村 あかり", duration:"30:20", level:"advanced", tags:["ストレート","縮毛矯正","クセ毛","薬液比較"],      youtubeId:"aqz-KE-bpKQ", isNew:false, desc:"ストレートパーマと縮毛矯正の違いと使い分けを徹底比較。クセの強さ・毛髪のダメージ度に応じた薬液選択と施術フローを解説。" },
    { id:13, category:"perm",       title:"エアウェーブ技術 — フワッと仕上げる",     instructor:"田中 美里",  duration:"42:15", level:"advanced", tags:["エアウェーブ","ミディアム","ナチュラル","柔らかさ"], youtubeId:"aqz-KE-bpKQ", isNew:false, desc:"エアウェーブで実現するふんわり柔らかなウェーブ。機器の操作方法と温度・時間管理、仕上がりコントロールを学びます。" },
    { id:14, category:"style",      title:"ブロースタイリング — ツヤと動きを両立",   instructor:"佐藤 健太",  duration:"19:50", level:"beginner", tags:["ブロー","ミディアム","ツヤ","ドライヤー"],         youtubeId:"aqz-KE-bpKQ", isNew:false, desc:"ブロー仕上げでツヤと動きを同時に出すテクニック。ブラシの選択、ドライヤーの角度、テンションのかけ方を丁寧に解説。" },
    { id:15, category:"style",      title:"ヘアアイロン — カールの種類と使い分け",   instructor:"中村 あかり", duration:"23:40", level:"middle",   tags:["アイロン","カール","ロング","ミディアム"],        youtubeId:"aqz-KE-bpKQ", isNew:false, desc:"26mm・32mm・38mmコテの特徴と使い分け。ゆるふわウェーブからしっかりカールまで、シーン別スタイリングを学びます。" },
    { id:16, category:"style",      title:"アップスタイル — 結婚式ヘアの基礎",      instructor:"山田 優子",  duration:"52:00", level:"advanced", tags:["アップ","ブライダル","結婚式","ピン留め"],         youtubeId:"aqz-KE-bpKQ", isNew:false, desc:"ブライダルシーンで使えるアップスタイルの基本構造。土台作りからピン留めの方法、飾りのつけ方まで体系的に解説。" },
    { id:17, category:"treatment",  title:"システムトリートメント — 手順と効果最大化", instructor:"鈴木 涼",   duration:"27:30", level:"beginner", tags:["トリートメント","ダメージケア","手順","全ヘアタイプ"], youtubeId:"aqz-KE-bpKQ", isNew:true,  desc:"システムトリートメントの正しい手順と、各工程での効果を最大化するポイント。お客様への説明トークも合わせて習得。" },
    { id:18, category:"treatment",  title:"ヘッドスパ技術 — 頭皮診断と手技",        instructor:"田中 美里",  duration:"34:00", level:"middle",   tags:["ヘッドスパ","頭皮ケア","リラックス","マッサージ"],  youtubeId:"aqz-KE-bpKQ", isNew:false, desc:"頭皮診断の方法と状態別のスパメニュー提案。圧のかけ方やリズムなど、リラクゼーション効果を高めるテクニックを解説。" },
    { id:19, category:"treatment",  title:"ケラチントリートメント施術全工程",        instructor:"佐藤 健太",  duration:"48:20", level:"advanced", tags:["ケラチン","艶髪","ダメージ補修","時短"],          youtubeId:"aqz-KE-bpKQ", isNew:false, desc:"ケラチントリートメントの前処理から仕上げまで全工程を解説。薬液の塗布量と温度管理、お客様へのアフターケア指導も。" },
    { id:20, category:"counseling", title:"初回カウンセリング — 信頼を築く傾聴技術", instructor:"中村 あかり", duration:"21:00", level:"beginner", tags:["カウンセリング","接客","ヒアリング","コミュニケーション"], youtubeId:"aqz-KE-bpKQ", isNew:true,  desc:"初めてのお客様との信頼関係を短時間で構築するカウンセリング技術。傾聴・質問・提案の3ステップを実例で学びます。" },
    { id:21, category:"counseling", title:"クレーム対応 — 感情を和らげるトーク術",   instructor:"山田 優子",  duration:"25:15", level:"middle",   tags:["クレーム","接客","リカバリー","ロールプレイ"],     youtubeId:"aqz-KE-bpKQ", isNew:false, desc:"お客様のクレームを円満に解決するための対話技術。ロールプレイ形式でNGワードと効果的な言い回しを体感的に習得。" },
    { id:22, category:"counseling", title:"メニュー提案 — 単価アップの提案フロー",   instructor:"鈴木 涼",    duration:"18:40", level:"middle",   tags:["提案","単価アップ","トリートメント","接客"],      youtubeId:"aqz-KE-bpKQ", isNew:false, desc:"自然な流れで追加メニューを提案するトークフロー。押し売りにならずにお客様のニーズを引き出す質問技法を解説。" }
  ]
};
