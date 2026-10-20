// 旅行の趣味欄（トップページ）に表示するデータ。国の一覧と写真は別々に管理する。
//
// countries: 訪れた国。タグとして並ぶだけで、写真とは連動しない。
// photos:    旅先の写真。並べた順に表示される。
//   file    assets/travel/ からのパス。縮小版は同じフォルダの thumb/ に同じ名前で置く
//           （例: taiwan/jiufen.jpg と taiwan/thumb/jiufen.jpg）。
//   country 任意。書くとキャプションに国旗と国名が付く（countries の name と同じ表記にする）。
//   place   任意。撮影した場所や説明。
// 写真は長辺1600px（縮小版は640px）程度にし、位置情報などのメタデータを消してから置くこと。
window.TRAVEL = {
  countries: [
    { name: "ニュージーランド", flag: "🇳🇿" },
    { name: "カナダ", flag: "🇨🇦" },
    { name: "アメリカ", flag: "🇺🇸" },
    { name: "台湾", flag: "🇹🇼" },
    { name: "イギリス", flag: "🇬🇧" },
    { name: "フランス", flag: "🇫🇷" },
    { name: "イタリア", flag: "🇮🇹" },
    { name: "韓国", flag: "🇰🇷" },
    { name: "ベルギー", flag: "🇧🇪" },
    { name: "タイ", flag: "🇹🇭" },
  ],
  photos: [
    { file: "taiwan/jiufen.jpg", country: "台湾", place: "九份" },
    { file: "korea/buchon-yukhoe.jpg", country: "韓国", place: "부촌육회（プチョンユッケ）" },
    { file: "flight/aurora.jpg", place: "ヨーロッパへ向かう機内から見たオーロラ" },
    { file: "france/paris.jpg", country: "フランス", place: "パリ" },
    { file: "belgium/manneken-pis.jpg", country: "ベルギー", place: "小便小僧（ブリュッセル）" },
    { file: "uk/harry-kane-mural.jpg", country: "イギリス", place: "ハリー・ケインの壁画" },
    { file: "new-zealand/sheep.jpg", country: "ニュージーランド", place: "羊の親子" },
  ],
};
