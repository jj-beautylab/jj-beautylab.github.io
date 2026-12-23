/* =====================================================================
   JJ BEAUTY LAB — 원장님 추천 뷰티템 (Picks) 제품 데이터
   ---------------------------------------------------------------------
   이 파일 하나만 고치면 페이지의 제품이 바뀝니다. (index.html은 건드리지 않아도 됩니다)

   · 새 제품 추가        : products 배열에 항목 하나를 더 넣고,
                           이미지는 picks/assets/ 에 올린 뒤 image 경로를 적습니다.
                           그 제품의 category가 categories에 없으면 필터 탭이 자동으로 생깁니다.
   · 새 카테고리 추가    : categories 배열에 { id, label:{ko,en,ja,zh} } 를 넣습니다.
                           (예: 색소 / 두피·속눈썹 제품)
   · 쿠팡 파트너스 링크로 교체 :
                           해당 제품의 links 배열 맨 앞에
                           { type: "coupang", url: "https://link.coupang.com/a/XXXXXXXX" }
                           를 넣으면 카드의 첫 버튼이 '쿠팡에서 구매'로 바뀝니다.
                           (type 은 coupang / naver / official / store / oliveyoung 중 아무거나,
                            버튼 이름은 index.html 의 i18n "buy.*" 문구를 따릅니다)
   · 검색 링크           : search.naver 에 검색어만 적으면 네이버쇼핑 최저가 검색으로 연결됩니다.
   · 이미지 초점          : 카드 사진은 정사각형(1:1)으로 잘립니다. 제품이 잘리면
                           imgPos 로 보이는 위치를 조정합니다. (예: "50% 20%" — 위쪽 기준)
   · 짧은 원장 코멘트    : 한두 문장짜리 짧은 코멘트는 commentShort: true 를 적으면
                           모바일 카드에서도 줄임표(...) 없이 끝까지 보입니다.
   · 가격                : priceHint 는 "2만원대"처럼 범위로만 적습니다(판매처마다 달라서).
   ===================================================================== */

window.JJ_PICKS = {
  updated: "2026-12-23",

  categories: [
    {
      id: "winter-dry",
      label: {
        ko: "겨울 건조 피부 필수템",
        en: "Winter dry-skin essentials",
        ja: "冬の乾燥肌の必需品",
        zh: "冬季乾燥肌必備"
      }
    }
    ,{
      id: "base",
      label: {
        ko: "베이스 메이크업",
        en: "Base makeup",
        ja: "ベースメイク",
        zh: "底妝"
      }
    }
    ,{
      id: "eyes",
      label: {
        ko: "아이 메이크업",
        en: "Eye makeup",
        ja: "アイメイク",
        zh: "眼妝"
      }
    }
    ,{
      id: "body",
      label: {
        ko: "바디 케어",
        en: "Body care",
        ja: "ボディケア",
        zh: "身體保養"
      }
    }
    ,{
      id: "cheek",
      label: {
        ko: "치크 메이크업",
        en: "Cheek makeup",
        ja: "チークメイク",
        zh: "腮紅"
      }
    }
    /* 다음 카테고리 예시
    ,{ id: "pigments", label: { ko: "색소", en: "Pigments", ja: "色素", zh: "色料" } }
    */
  ],

  products: [
    /* 1 ---------------------------------------------------------------- */
    {
      id: "aestura-cream-mist",
      category: "winter-dry",
      brand: "AESTURA",
      brandKo: "에스트라",
      size: "120 ml",
      image: "assets/aestura-atobarrier365-cream-mist.jpg",
      imgPos: "50% 48%",
      name: {
        ko: "아토베리어365 크림미스트",
        en: "Atobarrier365 Cream Mist",
        ja: "アトバリア365 クリームミスト",
        zh: "Atobarrier365 乳霜噴霧"
      },
      priceHint: { ko: "2만원대", en: "around ₩23,000", ja: "2万円台", zh: "約2萬韓元" },
      tags: {
        ko: ["장벽 보습", "수시 미스트"],
        en: ["Barrier moisture", "Mist any time"],
        ja: ["バリア保湿", "いつでもミスト"],
        zh: ["屏障保濕", "隨時噴霧"]
      },
      comment: {
        ko: "세안 직후, 시술 전 피부를 정돈할 때 가장 먼저 손이 가는 미스트입니다. 세라마이드가 10,000ppm 담긴 보습막이 얇게 올라가, 겨울 실내에서 수시로 뿌려도 화장이 밀리지 않습니다.",
        en: "The first thing I reach for after cleansing, and before a treatment. Its ceramide-rich veil sits lightly on the skin, so it can be misted through the day in heated rooms without disturbing makeup.",
        ja: "洗顔直後や施術前の肌を整えるとき、真っ先に手が伸びるミスト。セラミド10,000ppm配合のうるおいの膜が薄くのるので、冬の室内で何度吹きかけてもメイクがよれにくいです。",
        zh: "洗臉後或療程前整理肌膚時，最先拿起的噴霧。含10,000ppm神經醯胺的保濕膜輕薄附著，冬天在暖氣房裡隨時補噴，妝容也不易滑動。"
      },
      links: [
        { type: "official", url: "https://www.amoremall.com/kr/ko/product/detail?onlineProdCode=150100000244&onlineProdSn=59609" },
        { type: "oliveyoung", url: "https://www.oliveyoung.co.kr/store/goods/getGoodsDetail.do?goodsNo=A000000130138" }
      ],
      search: { naver: "에스트라 아토베리어365 크림미스트 120ml" }
    },

    /* 2 ---------------------------------------------------------------- */
    {
      id: "houseofb-glutathione-film",
      category: "winter-dry",
      brand: "House of B",
      brandKo: "하우스오브비",
      size: { ko: "1매 / 3매 / 4매 구성", en: "1, 3 or 4 sheets", ja: "1枚 / 3枚 / 4枚", zh: "1入 / 3入 / 4入" },
      image: "assets/houseofb-glutathione-face-film.jpg",
      imgPos: "50% 8%",
      name: {
        ko: "글루타치온 페이스 필름 마스크팩",
        en: "Glutathione Face Film Mask",
        ja: "グルタチオン フェイスフィルム マスク",
        zh: "穀胱甘肽面膜貼"
      },
      priceHint: { ko: "2만원대", en: "around ₩23,000", ja: "2万円台", zh: "約2萬韓元" },
      tags: {
        ko: ["광채", "탄력 케어"],
        en: ["Glow", "Firmness care"],
        ja: ["ツヤ", "ハリケア"],
        zh: ["光澤", "彈力照護"]
      },
      comment: {
        ko: "중요한 촬영이나 시술 전날 밤에 쓰는 팩입니다. 필름이 피부에 붙어 있는 동안 수분이 날아가지 않아, 다음 날 아침 피부가 얇게 광이 도는 느낌이 납니다. 1시간에서 3시간, 붙인 채로 쉬면 됩니다.",
        en: "The mask I put on the night before a shoot or a treatment. Because the film seals moisture in, skin looks lit from within the next morning. Leave it on for one to three hours and rest.",
        ja: "撮影や施術の前夜に使うパック。フィルムが密着している間はうるおいが逃げないので、翌朝は肌が内側から薄く光るように見えます。1〜3時間つけたまま休んでください。",
        zh: "拍攝或療程前夜使用的面膜。薄膜貼合期間水分不易流失，隔天早晨肌膚透出薄薄光澤。貼著休息一至三小時即可。"
      },
      links: [
        { type: "official", url: "https://houseofb.co.kr/surl/P/18" },
        { type: "oliveyoung", url: "https://www.oliveyoung.co.kr/store/goods/getGoodsDetail.do?goodsNo=A000000212579" }
      ],
      search: { naver: "하우스오브비 글루타치온 페이스 필름 마스크팩" }
    },

    /* 3 ---------------------------------------------------------------- */
    {
      id: "estee-lauder-double-wear-1n1",
      category: "winter-dry",
      brand: "ESTÉE LAUDER",
      brandKo: "에스티로더",
      size: "30 ml · 1N1 Ivory Nude",
      image: "assets/estee-lauder-double-wear-1n1.jpg",
      imgPos: "50% 50%",
      name: {
        ko: "더블웨어 스테이인플레이스 파운데이션",
        en: "Double Wear Stay-in-Place Foundation",
        ja: "ダブル ウェア ステイ イン プレイス ファンデーション",
        zh: "Double Wear 持久粉底液"
      },
      priceHint: { ko: "7만원대", en: "around ₩78,000", ja: "7万円台", zh: "約7萬韓元" },
      tags: {
        ko: ["밀착력", "들뜸 방지"],
        en: ["Grip", "No lifting"],
        ja: ["密着力", "浮きにくい"],
        zh: ["服貼", "不浮粉"]
      },
      comment: {
        ko: "겨울 베이스가 들뜨는 날, 얇게 여러 번 얹는 방식으로 쓰는 파운데이션입니다. 밀착력이 좋아 각질이 도드라지는 볼도 비교적 매끈하게 정리됩니다. 1N1은 밝은 뉴트럴 톤으로 무난한 편입니다.",
        en: "For winter days when base lifts, I layer this thin, a little at a time. It grips the skin, so dry patches on the cheeks read smoother. 1N1 is a bright neutral shade that suits many.",
        ja: "冬にベースが浮く日、薄く何度も重ねて使うファンデーション。密着力が高く、乾燥で角質が目立つ頬も比較的なめらかに整います。1N1は明るめのニュートラルで合わせやすい色です。",
        zh: "冬天底妝浮起時，薄薄分層疊擦的粉底。服貼度高，乾燥起屑的兩頰也能較為平滑。1N1 是明亮的自然色調，相對好駕馭。"
      },
      links: [
        { type: "oliveyoung", url: "https://www.oliveyoung.co.kr/store/goods/getGoodsDetail.do?goodsNo=A000000247177" },
        { type: "kurly", url: "https://www.kurly.com/goods/1001976165" }
        /* 브랜드 공식몰(esteelauder.co.kr)은 자동 접속을 막아 두어 링크 확인이 안 돼 넣지 않았습니다.
           필요하면 { type: "official", url: "https://www.esteelauder.co.kr/products/26415/product-catalog/makeup/makeup-collections/double-wear" } 를 추가하세요. */
      ],
      search: { naver: "에스티로더 더블웨어 파운데이션 30ml 1N1" }
    },

    /* 4 ---------------------------------------------------------------- */
    {
      id: "glow-lemon-vitamin-toner",
      category: "winter-dry",
      brand: "glow",
      brandKo: "글로우",
      size: "300 ml",
      image: "assets/glow-lemon-vitamin-toner.jpg",
      imgPos: "50% 29%",
      name: {
        ko: "레몬 비타민 토너",
        en: "Lemon Vitamin Toner",
        ja: "レモン ビタミン トナー",
        zh: "檸檬維他命化妝水"
      },
      priceHint: { ko: "3만원대", en: "around ₩30,000", ja: "3万円台", zh: "約3萬韓元" },
      tags: {
        ko: ["미백·톤 정돈", "수분"],
        en: ["Brightening", "Hydration"],
        ja: ["美白・トーン整え", "保湿"],
        zh: ["美白・提亮", "補水"]
      },
      comment: {
        ko: "비타민 8종을 담은 미백 기능성 토너입니다. 겨울에 칙칙해진 톤을 정돈하면서 수분을 먼저 채워 주니, 이어 바르는 크림이 훨씬 잘 흡수됩니다. 300ml라 화장솜 팩으로 쓰기에도 부담이 없습니다.",
        en: "A brightening toner with eight vitamins. It clears the dull look winter leaves and puts water in first, so the cream that follows sinks in far better. At 300 ml it is generous enough for cotton-pad packs, too.",
        ja: "8種類のビタミンを配合した美白機能性トナー。冬にくすんだ肌を整えながら水分を先に満たすので、後から塗るクリームがぐんと吸い込まれます。300mlなのでコットンパックにも惜しみなく使えます。",
        zh: "含8種維生素的美白機能性化妝水。整理冬天暗沉的同時先補水，後續乳霜吸收得更好。300ml，用來濕敷也不心疼。"
      },
      links: [
        { type: "official", url: "https://glowishere.co.kr/product/detail.html?product_no=75" },
        { type: "oliveyoung", url: "https://www.oliveyoung.co.kr/store/goods/getGoodsDetail.do?goodsNo=A000000249480" }
      ],
      search: { naver: "글로우 레몬 비타민 토너" }
    },

    /* 5 ---------------------------------------------------------------- */
    {
      id: "glow-aloe-barrier-cream",
      category: "winter-dry",
      brand: "glow",
      brandKo: "글로우",
      size: "50 ml",
      image: "assets/glow-aloe-barrier-support-cream.jpg",
      imgPos: "50% 50%",
      name: {
        ko: "알로에 배리어 서포트 크림",
        en: "Aloe Barrier Support Moisturizer",
        ja: "アロエ バリア サポート クリーム",
        zh: "蘆薈屏障修護乳霜"
      },
      priceHint: { ko: "5만원대", en: "around ₩52,000", ja: "5万円台", zh: "約5萬韓元" },
      tags: {
        ko: ["진정", "장벽 크림"],
        en: ["Calming", "Barrier cream"],
        ja: ["鎮静", "バリアクリーム"],
        zh: ["舒緩", "屏障乳霜"]
      },
      comment: {
        ko: "알로에베라잎수 32.8%로 진정에 초점을 둔 장벽 크림입니다. 건조로 붉어진 날 얇게 두드려 바르면 다음 날 아침 당김이 덜합니다. 무거운 제형이지만 펴 바르면 베이스가 잘 먹습니다.",
        en: "A barrier cream built on 32.8% aloe leaf water, made for calming first. On days when dryness leaves skin flushed, a thin tapped-on layer leaves less tightness by morning. Rich in texture, yet base makeup sits well over it.",
        ja: "アロエベラ葉水32.8%配合、鎮静に重きを置いたバリアクリーム。乾燥で赤みが出た日に薄く叩き込むと、翌朝のつっぱりが軽くなります。重めのテクスチャーですが、伸ばせばベースメイクものります。",
        zh: "以32.8%蘆薈葉水為基底、著重舒緩的屏障乳霜。乾燥泛紅的日子薄薄拍上，隔天早晨緊繃感較輕。質地偏厚，推開後底妝也很服貼。"
      },
      links: [
        { type: "official", url: "https://glowishere.co.kr/product/detail.html?product_no=88" }
      ],
      search: { naver: "글로우 알로에 배리어 서포트 크림" }
    },

    /* 6 ---------------------------------------------------------------- */
    {
      id: "fillimilli-bosongfit-brush-831",
      category: "base",
      brand: "Fillimilli",
      brandKo: "필리밀리",
      size: { ko: "브러시 831 + 퍼프 듀오 세트", en: "Brush 831 + puff duo set", ja: "ブラシ831＋パフデュオセット", zh: "刷具831＋粉撲組" },
      image: "assets/fillimilli-bosongfit-brush-831-puff-duo.jpg",
      imgPos: "50% 50%",
      name: {
        ko: "보송핏브러시831 & 퍼프듀오",
        en: "Bosongfit Brush 831 & Puff Duo",
        ja: "ボソンフィット ブラシ831＆パフデュオ",
        zh: "輕柔貼合刷具831＆粉撲組"
      },
      priceHint: { ko: "1만원대", en: "around ₩11,000", ja: "約1万1千ウォン", zh: "約1.1萬韓元" },
      tags: {
        ko: ["파운데이션 브러시", "보송 밀착"],
        en: ["Foundation brush", "Soft, even laydown"],
        ja: ["ファンデブラシ", "ふんわり密着"],
        zh: ["粉底刷", "輕柔服貼"]
      },
      comment: {
        ko: "원장이 직접 구매 후 에스티로더 파운데이션과 찰떡궁합",
        en: "I bought this myself — a perfect pairing with the Estée Lauder foundation.",
        ja: "院長が実際に購入し、エスティローダーのファンデーションと相性抜群です。",
        zh: "院長親自購買，和雅詩蘭黛粉底液超搭。"
      },
      commentShort: true,
      links: [
        { type: "oliveyoung", url: "https://oy.run/XDnL8xqD602vgw" }
      ],
      search: { naver: "필리밀리 보송핏브러시831 퍼프듀오" }
    },

    /* 7 ---------------------------------------------------------------- */
    {
      id: "thesaem-cover-perfection-concealer-pencil",
      category: "base",
      brand: "THE SAEM",
      brandKo: "더샘",
      size: { ko: "1호 클리어 베이지", en: "No. 1 Clear Beige", ja: "1号 クリアベージュ", zh: "1號 清透米色" },
      image: "assets/thesaem-cover-perfection-concealer-pencil.jpg",
      imgPos: "50% 50%",
      name: {
        ko: "커버 퍼펙션 컨실러 펜슬",
        en: "Cover Perfection Concealer Pencil",
        ja: "カバーパーフェクション コンシーラーペンシル",
        zh: "Cover Perfection 遮瑕筆"
      },
      priceHint: { ko: "6천원대", en: "around ₩6,300", ja: "約6千3百ウォン", zh: "約6,300韓元" },
      tags: {
        ko: ["잡티 커버", "펜슬형"],
        en: ["Spot cover", "Pencil type"],
        ja: ["スポットカバー", "ペンシルタイプ"],
        zh: ["斑點遮瑕", "筆型"]
      },
      comment: {
        ko: "잡티 커버의 완벽한 커버력. 1호 클리어 베이지 추천",
        en: "The most complete cover for spots. I recommend No. 1 Clear Beige.",
        ja: "シミ・ニキビ跡をしっかりカバー。1号クリアベージュがおすすめです。",
        zh: "遮瑕力很完整。推薦1號清透米色。"
      },
      commentShort: true,
      links: [
        { type: "oliveyoung", url: "https://oy.run/WakKAjJ8WNiOdJ" }
      ],
      search: { naver: "더샘 커버 퍼펙션 컨실러 펜슬 1호 클리어베이지" }
    },

    /* 8 ---------------------------------------------------------------- */
    {
      id: "etude-curl-fix-mascara",
      category: "eyes",
      brand: "ETUDE",
      brandKo: "에뛰드",
      size: { ko: "컬 픽스 마스카라 1+1 어워즈 한정 기획", en: "Curl Fix Mascara 1+1 Awards limited set", ja: "カールフィックス マスカラ 1+1 アワード限定セット", zh: "Curl Fix 睫毛膏 1+1 大賞限定組" },
      image: "assets/etude-curl-fix-mascara.jpg",
      imgPos: "50% 50%",
      name: {
        ko: "컬 픽스 마스카라 1+1",
        en: "Curl Fix Mascara 1+1",
        ja: "カールフィックス マスカラ 1+1",
        zh: "Curl Fix 捲翹睫毛膏 1+1"
      },
      priceHint: { ko: "1만원대", en: "around ₩15,000", ja: "1万ウォン台", zh: "約1.5萬韓元" },
      tags: {
        ko: ["마스카라 유목민", "컬링 고정력"],
        en: ["Mascara nomads", "Curl hold"],
        ja: ["マスカラ難民", "カールキープ"],
        zh: ["睫毛膏游牧民族", "捲翹定型"]
      },
      comment: {
        ko: "마스카라 유목민들, 이제 여기 정착하세요. 아침에 올린 컬이 저녁까지 내려오지 않아 하루 종일 또렷합니다. 올리브영 어워즈 아이메이크업 2년 연속 1위, 지금은 1+1 한정 기획으로 만날 수 있습니다.",
        en: "Mascara nomads, settle down here. The curl you lift in the morning holds through the evening without drooping. Two years running an Olive Young Awards eye-makeup winner, and right now it comes as a 1+1 limited set.",
        ja: "マスカラ難民の方、もうここに定住しましょう。朝上げたカールが夜まで下がらず、一日中くっきり。オリーブヤングアワードのアイメイク部門で2年連続1位、今は1+1の限定セットで手に入ります。",
        zh: "睫毛膏游牧民族，就在這裡定居吧。早上刷起的捲翹撐到晚上也不塌，整天都清晰有神。Olive Young 大賞眼妝部門連續兩年第一名，現在還是 1+1 限定組合。"
      },
      links: [
        { type: "oliveyoung", url: "https://www.oliveyoung.co.kr/store/goods/getGoodsDetail.do?goodsNo=A000000238632" }
      ],
      search: { naver: "에뛰드 컬 픽스 마스카라 1+1" }
    },

    /* 9 ---------------------------------------------------------------- */
    {
      id: "illiyoon-ato-top-to-toe-wash",
      category: "body",
      brand: "ILLIYOON",
      brandKo: "일리윤",
      size: { ko: "625ml + 500ml 리필 어워즈 기획", en: "625 ml + 500 ml refill Awards set", ja: "625ml＋500ml リフィル アワードセット", zh: "625ml＋500ml 補充包 大賞限定組" },
      image: "assets/illiyoon-ato-top-to-toe-wash.jpg",
      imgPos: "50% 50%",
      name: {
        ko: "세라마이드 아토 6.0 탑투토워시 어워즈 기획",
        en: "Ceramide Ato 6.0 Top to Toe Wash Awards Set",
        ja: "セラミド アト 6.0 トップトゥトゥウォッシュ アワードセット",
        zh: "Ceramide Ato 6.0 頂級全身沐浴乳 大賞限定組"
      },
      priceHint: { ko: "1만 4천원대", en: "around ₩14,000", ja: "約1万4千ウォン", zh: "約1.4萬韓元" },
      tags: {
        ko: ["각질 건성피부", "순한 보습"],
        en: ["Flaky dry skin", "Gentle moisture"],
        ja: ["乾燥・角質ケア", "やさしい保湿"],
        zh: ["乾燥角質", "溫和保濕"]
      },
      comment: {
        ko: "각질 많은 건성 피부에 딱입니다. 얼굴부터 몸까지 한 번에 쓸 수 있는 순한 보습 탑투토워시라, 샤워 후 당김 없이 매끄럽게 마무리됩니다. 625ml에 리필 500ml까지 들어간 어워즈 기획입니다.",
        en: "Made for dry skin with lots of flaking. This gentle, hydrating top-to-toe wash covers face and body in one step, so skin feels smooth after a shower without tightness. The Awards set adds a 500 ml refill to the 625 ml bottle.",
        ja: "角質の多い乾燥肌にぴったり。顔から体まで一度に洗えるやさしい保湿のトップトゥトゥウォッシュで、洗い上がりはつっぱらずなめらか。625mlに500mlリフィルが付いたアワード限定セットです。",
        zh: "很適合角質多、乾燥的乾性肌。從臉到身體一瓶搞定的溫和保濕全效沐浴乳，洗完不緊繃、觸感柔滑。625ml 大容量加上 500ml 補充包的大賞限定組合。"
      },
      links: [
        { type: "oliveyoung", url: "https://www.oliveyoung.co.kr/store/goods/getGoodsDetail.do?goodsNo=A000001005422" }
      ],
      search: { naver: "일리윤 세라마이드 아토 6.0 탑투토워시 기획" }
    },

    /* 10 --------------------------------------------------------------- */
    {
      id: "etude-kongkong-blusher",
      category: "cheek",
      brand: "ETUDE",
      brandKo: "에뛰드",
      size: { ko: "7g · 5컬러", en: "7g · 5 colors", ja: "7g・5カラー", zh: "7g・5色" },
      image: "assets/etude-kongkong-blusher.jpg",
      imgPos: "50% 50%",
      name: {
        ko: "콩콩 블러셔 5 Colors",
        en: "KongKong Blusher 5 Colors",
        ja: "コングコング ブラッシャー 5 Colors",
        zh: "KongKong 腮紅 5 Colors"
      },
      priceHint: { ko: "1만원대", en: "around ₩11,000", ja: "約1万1千ウォン", zh: "約1.1萬韓元" },
      tags: {
        ko: ["21호 파데", "자연스러운 생기"],
        en: ["Shade 21 base", "Natural flush"],
        ja: ["21号ファンデ", "自然な血色感"],
        zh: ["21號粉底", "自然好氣色"]
      },
      comment: {
        ko: "파데 21호에 01번 자연스러운 생기템",
        en: "For shade 21 foundation, No. 01 is the natural pick that brings a soft, healthy glow.",
        ja: "ファンデ21号に01番、自然な血色感が出るおすすめアイテム。",
        zh: "21號粉底配01號，自然好氣色的推薦單品。"
      },
      commentShort: true,
      links: [
        { type: "oliveyoung", url: "https://www.oliveyoung.co.kr/store/goods/getGoodsDetail.do?goodsNo=A000000249263" }
      ],
      search: { naver: "에뛰드 콩콩 블러셔" }
    }
  ]
};
