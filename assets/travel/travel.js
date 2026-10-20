// 旅行で訪れた国と写真の一覧。トップページの「趣味」欄に表示される。
//
// 国を追加する: 下の配列に { country, flag, folder, photos } を1件足す（写真がなくても国のタグは表示される）。
// 写真を追加する: 写真を assets/travel/<folder>/ に、縮小版を assets/travel/<folder>/thumb/ に同じ名前で置き、
//   photos に { file: "ファイル名.jpg", place: "撮影した場所", year: 2025 } を足す（place と year は省略可）。
// 写真は長辺1600px（縮小版は640px）程度にし、位置情報などのメタデータを消してから置くこと。
//
// 例:
//   {
//     country: "台湾",
//     flag: "🇹🇼",
//     folder: "taiwan",
//     photos: [
//       { file: "jiufen.jpg", place: "九份", year: 2025 },
//     ],
//   },
window.TRAVEL = [
  { country: "ニュージーランド", flag: "🇳🇿", folder: "new-zealand", photos: [] },
  { country: "カナダ", flag: "🇨🇦", folder: "canada", photos: [] },
  { country: "アメリカ", flag: "🇺🇸", folder: "usa", photos: [] },
  { country: "台湾", flag: "🇹🇼", folder: "taiwan", photos: [
    { file: "jiufen.jpg", place: "九份" },
  ] },
  { country: "イギリス", flag: "🇬🇧", folder: "uk", photos: [] },
  { country: "フランス", flag: "🇫🇷", folder: "france", photos: [] },
  { country: "イタリア", flag: "🇮🇹", folder: "italy", photos: [] },
  { country: "韓国", flag: "🇰🇷", folder: "korea", photos: [
    { file: "buchon-yukhoe.jpg", place: "부촌육회（プチョンユッケ）" },
  ] },
  { country: "ベルギー", flag: "🇧🇪", folder: "belgium", photos: [] },
  { country: "タイ", flag: "🇹🇭", folder: "thailand", photos: [] },
];
