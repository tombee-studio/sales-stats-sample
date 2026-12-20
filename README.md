# sales-stats-sample

サンプル商事（架空の会社）の 2026 年の売上明細と来店者数を集計するスクリプトです。依存パッケージはなく、Node.js 22 以上で動きます。

## データ

| ファイル | 内容 |
|---|---|
| `data/sales_2026.xlsx` | シート「売上明細」（日付・支店コード・商品名・商品カテゴリ・数量・単価）と「支店マスタ」（支店コード・支店名・地域） |
| `data/visitors_2026.csv` | 東京本店・大阪支店・福岡支店の日別の来店者数（日付・支店コード・イベント・来店者数・天気） |

- 売上金額は「数量 × 単価」です（税抜）。
- 売上明細の日付は Excel の日付（シリアル値）です。
- データはすべて架空のものです。

## 使い方

```sh
node src/cli.mjs summary --by region   # 地域別の売上金額
node src/cli.mjs summary --by month    # 月別の売上金額
node src/cli.mjs visitors              # 支店ごとの来店者数の統計
npm test
```

## 構成

| ファイル | 内容 |
|---|---|
| `src/zip.mjs` / `src/xlsx.mjs` | xlsx の読み込み（最小限の実装） |
| `src/dates.mjs` | Excel の日付（シリアル値）の変換 |
| `src/stats.mjs` | 合計・平均・中央値・標準偏差・キーごとの合計 |
| `src/csv.mjs` | CSV の読み込み |
| `src/sales.mjs` / `src/report.mjs` | 売上明細の読み込みと集計 |
| `src/visitors.mjs` | 来店者数の読み込みと統計 |
| `src/cli.mjs` | コマンドライン |

## 営業会議と経営方針（架空）

[経営方針の履歴](docs/policy.md) ・ [Word版](docs/policy.docx)

- [1月　初売り後の案内](docs/2026-01.md) ・ [Word版](docs/2026-01.docx)
- [2月　再来店の重複](docs/2026-02.md) ・ [Word版](docs/2026-02.docx)
- [3月　年度末の集計](docs/2026-03.md) ・ [Word版](docs/2026-03.docx)
- [4月　新指標の集計](docs/2026-04.md) ・ [Word版](docs/2026-04.docx)
- [5月　関連商品の提案](docs/2026-05.md) ・ [Word版](docs/2026-05.docx)
- [6月　イベント日の分類](docs/2026-06.md) ・ [Word版](docs/2026-06.docx)
- [7月　雨天時の売場](docs/2026-07.md) ・ [Word版](docs/2026-07.docx)
- [8月　お盆の応援体制](docs/2026-08.md) ・ [Word版](docs/2026-08.docx)
- [9月　上期速報の欠測](docs/2026-09.md) ・ [Word版](docs/2026-09.docx)
- [10月　年末企画の判断](docs/2026-10.md) ・ [Word版](docs/2026-10.docx)
