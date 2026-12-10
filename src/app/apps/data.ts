export type App = {
    id: string;
    name: string;
    shortDescription: string;
    description: string;
    githubUrl: string;
    siteUrl?: string;
};

export const AUTHOR = {
    name: 'TakuyaFukumura',
    githubUrl: 'https://github.com/TakuyaFukumura',
} as const;

export const apps: App[] = [
    {
        id: 'text-speaker',
        name: 'テキスト読み上げアプリ',
        shortDescription: '入力した文章をブラウザー内蔵の音声合成機能で読み上げます。',
        description:
            '入力した文章をブラウザー内蔵の音声合成機能で読み上げるアプリです。' +
            '日本語音声や読み上げ速度を選択でき、長文も分割して連続再生できます。',
        githubUrl: 'https://github.com/TakuyaFukumura/text-speaker-next-js-app',
        siteUrl: 'https://text-speaker-next-js-app.vercel.app/',
    },
    {
        id: 'divichart',
        name: '配当可視化アプリ',
        shortDescription: '配当金の受け取り状況をグラフで可視化します。',
        description:
            '株式や投資信託から受け取った配当金の履歴をグラフで可視化するアプリです。' +
            '銘柄ごとの配当金や年間推移を一目で確認でき、投資管理に役立てることができます。',
        githubUrl: 'https://github.com/TakuyaFukumura/divichart-next-js-app',
        siteUrl: 'https://divichart-next-js-app.vercel.app/',
    },
    {
        id: 'visuasset',
        name: '資産可視化アプリ',
        shortDescription: '保有資産の内訳や推移をグラフで可視化します。',
        description:
            '保有している資産の内訳や時系列での推移をグラフで可視化するアプリです。' +
            '資産のポートフォリオ管理や資産形成の進捗確認に活用できます。',
        githubUrl: 'https://github.com/TakuyaFukumura/visuasset-next-js-app',
        siteUrl: 'https://visuasset-next-js-app.vercel.app/',
    },
    {
        id: 'income-viewer',
        name: '収入可視化アプリ',
        shortDescription: '給与収入・配当金・その他の手取り収入を年ごとに可視化します。',
        description:
            '給与収入・配当金・その他の手取り収入を年ごとに積み上げ棒グラフとデータ表で確認できるアプリです。' +
            '収入の内訳や年ごとの推移を視覚的に把握できます。',
        githubUrl: 'https://github.com/TakuyaFukumura/income-viewer-next-js-app',
        siteUrl: 'https://income-viewer-next-js-app.vercel.app/',
    },
    {
        id: 'coast-fire',
        name: 'Coast FIRE 必要資金計算アプリ',
        shortDescription: 'Coast FIRE達成に必要な現時点での資金を計算するアプリです。',
        description:
            'Coast FIREとは、現時点で十分な資産を持っていれば、' +
            'その後は運用益のみで将来の目標資産額に到達できる状態を指します。' +
            'このアプリでは、目標退職年齢・目標資産額・期待利回りなどのパラメータを入力することで、' +
            'Coast FIRE達成に必要な現時点での資金を計算します。',
        githubUrl: 'https://github.com/TakuyaFukumura/coast-fire-next-js-app',
        siteUrl: 'https://coast-fire-next-js-app.vercel.app/',
    },
    {
        id: 'investment-simulator',
        name: '積立投資シミュレーター',
        shortDescription: '毎月の積立額・年利・期間を入力して将来の資産額をシミュレーションするアプリです。',
        description:
            '毎月の積立額・年利・積立期間などのパラメータを入力することで、' +
            '将来の資産額を複利計算でシミュレーションするアプリです。' +
            '元本と運用益の内訳をグラフで確認でき、長期投資の効果を視覚的に把握できます。',
        githubUrl: 'https://github.com/TakuyaFukumura/investment-simulator-vue-js',
        siteUrl: 'https://investment-simulator-vue-js.vercel.app/',
    },
    {
        id: 'nisa',
        name: 'NISA利用状況可視化アプリ',
        shortDescription: 'NISAの利用状況をグラフで可視化するアプリです。',
        description:
            'NISA（少額投資非課税制度）の利用状況をグラフで可視化するアプリです。' +
            '年間投資枠の使用状況や非課税保有残高などを一目で確認でき、' +
            'NISA枠の管理に役立てることができます。',
        githubUrl: 'https://github.com/TakuyaFukumura/nisa-next-js-app',
        siteUrl: 'https://nisa-next-js-app.vercel.app/',
    },
    {
        id: 'household-management',
        name: '家計簿アプリ',
        shortDescription: 'CSVファイルから収支データを読み込み、グラフで可視化する家計簿アプリです。',
        description:
            'CSVファイルから収支データを読み込み、サマリーカード・カテゴリ別集計・' +
            'ドーナツグラフ・横棒グラフ・一覧テーブルで収支を可視化するアプリです。' +
            '予算管理機能やCSVアップロード機能も備えており、家計の管理に役立てることができます。',
        githubUrl: 'https://github.com/TakuyaFukumura/household-management-next-js-app',
        siteUrl: 'https://household-management-next-js-app.vercel.app/',
    },
    {
        id: 'bmilog',
        name: 'BMI・体重可視化アプリ',
        shortDescription: '体重の推移とBMIを視覚化します。',
        description:
            '最新の体重・BMIや目標体重との差分、体重の推移を確認できるアプリです。' +
            'BMIの標準範囲や目標体重の基準線を表示します。',
        githubUrl: 'https://github.com/TakuyaFukumura/bmilog-next-js-app',
        siteUrl: 'https://bmilog-next-js-app.vercel.app/',
    },
    {
        id: 'life-time',
        name: '人生可視化アプリ',
        shortDescription: '人生の出来事や目標を、0歳から100歳までの時間軸上に表示します。',
        description:
            '人生の出来事や目標を年齢ごとのタイムラインに表示するアプリです。' +
            '現在年齢までの経過とこれからの目標を見比べながら、人生の時間軸を視覚的に確認できます。',
        githubUrl: 'https://github.com/TakuyaFukumura/life-time-next-js-app',
        siteUrl: 'https://life-time-next-js-app.vercel.app/',
    },
    {
        id: 'blog',
        name: 'ブログアプリ',
        shortDescription: 'Markdown形式のファイルをブログ記事として表示するアプリです。',
        description:
            'Markdown形式（.md）で書かれたファイルをブログ記事として表示するアプリです。' +
            '記事の一覧表示や個別記事の表示に対応しており、' +
            'シンプルなブログプラットフォームとして利用できます。',
        githubUrl: 'https://github.com/TakuyaFukumura/blog-next-js-app',
        siteUrl: 'https://blog-next-js-app-taupe.vercel.app/',
    },
    {
        id: 'reversi',
        name: 'リバーシアプリ',
        shortDescription: 'ブラウザ上でリバーシを遊べるアプリです。',
        description:
            'ブラウザ上でリバーシを遊べるアプリです。' +
            '盤面を見ながら石を配置し、対戦の進行にあわせてゲームを楽しめます。',
        githubUrl: 'https://github.com/TakuyaFukumura/reversi-next-js-app',
        siteUrl: 'https://reversi-next-js-app.vercel.app/',
    },
    {
        id: 'cost-share',
        name: '家計負担割合計算アプリ',
        shortDescription: '夫婦それぞれの手取り収入に応じて、家計の負担割合と拠出額を計算するアプリです。',
        description:
            '共働き夫婦向けに、完全収入比例で家計の負担割合と拠出額を計算するアプリです。' +
            '共通予算をもとに、夫婦それぞれの手取り収入に応じた負担割合をリアルタイムで確認できます。',
        githubUrl: 'https://github.com/TakuyaFukumura/cost-share-next-js-app',
        siteUrl: 'https://cost-share-iota.vercel.app/',
    },
    {
        id: 'story-snap',
        name: '画像加工アプリ',
        shortDescription: 'アップロードした画像を加工し、モザイク処理やトリミングができるアプリです。',
        description:
            'SNS投稿向けの9:16キャンバスで、アップロードした画像の配置・トリミング・モザイク加工ができるアプリです。' +
            '顔検出による自動モザイクに加え、手動で範囲を指定してモザイク強度を調整し、JPEGまたはPNGで保存できます。' +
            '画像処理はブラウザ内で行うため、元画像をサーバーへアップロードせずに利用できます。',
        githubUrl: 'https://github.com/TakuyaFukumura/story-snap-next-js-app',
        siteUrl: 'https://story-snap-next-js-app.vercel.app/',
    },
    {
        id: 'amply',
        name: '消費アンペア計算アプリ',
        shortDescription: '家庭で使う家電のアンペア数を一覧・集計し、設定した上限と比較できるアプリです。',
        description:
            '家電ごとの使用アンペア数を一覧・集計し、設定した契約アンペア上限と比較できるアプリです。' +
            '家電の使用状態や起動時の電流を考慮して、合計や上限までの余裕を確認できます。',
        githubUrl: 'https://github.com/TakuyaFukumura/amply-next-js-app',
        siteUrl: 'https://amply-next-js-app.vercel.app/',
    },
    {
        id: 'financial-literacy',
        name: '金融リテラシー学習サイト',
        shortDescription: '資産形成ロードマップに沿って、投資目的や家計の準備、投資の基礎、NISAについて学べます。',
        description:
            '投資目的と目標を整理し、家計の準備、投資の基礎、NISAについて段階的に学べる金融リテラシー学習サイトです。' +
            '金融知識の学習を目的としており、投資を始めることや特定の商品を買うことを勧めるものではありません。',
        githubUrl: 'https://github.com/TakuyaFukumura/financial-literacy',
        siteUrl: 'https://financial-literacy-kappa.vercel.app/',
    },
];
