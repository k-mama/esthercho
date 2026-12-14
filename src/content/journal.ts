import type { SiteLocale } from "@/config/languages";

/**
 * Publication-facing JOURNAL interface copy. Titles and book descriptions
 * below are editorial website copy, never represented as author quotations
 * or as a social platform post.
 */
type JournalCopy = {
  nav: string;
  seoTitle: string;
  seoDescription: string;
  heroLabel: string;
  heroFirst: string;
  heroEmphasis: string;
  heroLast: string;
  heroDescription: string;
  explore: string;
  discover: string;
  heroPhoto: string;
  ribbon: string;
  channelsLabel: string;
  channelsTitle: string;
  channelsIntro: string;
  all: string;
  authorInstagram: string;
  personalInstagram: string;
  youtube: string;
  pending: string;
  openProfile: string;
  pendingNote: string;
  storyLabel: string;
  storyTitle: string;
  storyIntro: string;
  archiveCaption: string;
  coverCaption: string;
  mannaHeading: string;
  mannaText: string;
  dreamHeading: string;
  dreamText: string;
  readMore: string;
  booksLabel: string;
  booksTitle: string;
  booksIntro: string;
  mannaEdition: string;
  dreamEdition: string;
  closing: string;
  aboutAuthor: string;
};

export const journalCopy: Record<SiteLocale, JournalCopy> = {
  en: {
    nav: "JOURNAL", seoTitle: "Journal — The Life Around the Books",
    seoDescription: "Explore the verified public channels, ordinary mornings, and stories behind Esther Cho’s books, Manna on the Table and Big Dreams in Every Color.",
    heroLabel: "THE AUTHOR’S JOURNAL · ESTHER CHO", heroFirst: "The life", heroEmphasis: "around", heroLast: "the books.",
    heroDescription: "From the morning table to the stories she writes and draws. A home for the days in between.",
    explore: "EXPLORE HER CHANNELS", discover: "BEHIND THE BOOKS", heroPhoto: "At the morning table", ribbon: "ESTHER CHO / 조성연 · WRITER / ARTIST / AUTHOR",
    channelsLabel: "01 / FROM ESTHER’S CHANNELS", channelsTitle: "Recently, from Esther.",
    channelsIntro: "Three windows into her days: the books, the everyday, and stories in motion.",
    all: "All channels", authorInstagram: "Author Instagram", personalInstagram: "Personal Instagram", youtube: "YouTube",
    pending: "Recent public posts will appear here when the official feed connection is active.",
    openProfile: "VIEW ORIGINAL POST", pendingNote: "These are real public posts verified on December 14, 2026. YouTube attempts to refresh from its public channel feed. Instagram is a dated snapshot until account-authorized automatic syncing is available.",
    storyLabel: "02 / BEHIND THE BOOKS", storyTitle: "Where the stories begin.", storyIntro: "A few of the real moments that led to her published work.",
    archiveCaption: "AUTHOR’S OWN BREAKFAST PHOTOGRAPH", coverCaption: "PUBLISHED BOOK COVER",
    mannaHeading: "The mornings behind the pages.",
    mannaText: "Breakfast, Scripture, and a notebook. Long before there was a book cover, there were mornings at the same table.",
    dreamHeading: "A dream, in every color.",
    dreamText: "A child’s unexpected dream became a picture-book world of color and imagination.",
    readMore: "DISCOVER THE BOOK",
    booksLabel: "03 / THE BOOKS", booksTitle: "A story to take home.",
    booksIntro: "Two kinds of stories, one unmistakable author. Discover the editions available to read.",
    mannaEdition: "English & Spanish editions", dreamEdition: "English, German & Spanish editions",
    closing: "The books have their own pages. The days around them deserve a place, too.",
    aboutAuthor: "GET TO KNOW ESTHER",
  },
  ko: {
    nav: "작가의 오늘", seoTitle: "작가의 오늘 — 조성연",
    seoDescription: "조성연 작가의 공식 인스타그램 두 계정과 유튜브, 『Manna on the Table』과 『Big Dreams in Every Color』가 태어난 이야기를 만납니다.",
    heroLabel: "작가의 오늘 · 조성연", heroFirst: "책 뒤에", heroEmphasis: "살아 있는", heroLast: "날들.",
    heroDescription: "아침 식탁에서 글과 그림이 시작되는 곳까지. 책으로 다 담지 못한 작가의 오늘을 전합니다.",
    explore: "작가의 채널 보기", discover: "책이 태어난 이야기", heroPhoto: "작가의 아침 식탁", ribbon: "ESTHER CHO / 조성연 · 작가 / 화가 / 그림책 작가",
    channelsLabel: "01 / 작가의 공식 채널", channelsTitle: "조성연의 오늘.",
    channelsIntro: "책을 이야기하는 계정, 일상의 기록, 영상으로 만나는 세 개의 창.",
    all: "전체 채널", authorInstagram: "작가 인스타그램", personalInstagram: "개인 인스타그램", youtube: "유튜브",
    pending: "공식 게시물 연동이 활성화되면 이곳에 최근 공개 게시물이 표시됩니다.",
    openProfile: "원본 게시물 보기", pendingNote: "2026년 12월 14일에 실제 공개 게시물의 원문과 날짜를 확인했습니다. 유튜브는 공개 피드에서 갱신을 시도하며, 인스타그램은 계정 인증 연동 전까지 확인일 기준 게시물만 표시합니다.",
    storyLabel: "02 / 책 뒤의 이야기", storyTitle: "이야기의 시작.", storyIntro: "작가의 실제 하루에서 출발해 책으로 이어진 장면들.",
    archiveCaption: "작가가 직접 촬영한 아침 식탁", coverCaption: "실제 출간된 그림책 표지",
    mannaHeading: "페이지가 되기 전의 아침.",
    mannaText: "아침밥을 만들고 성경을 읽고 생각을 적던 시간. 책의 표지가 생기기 오래전부터 이어져 온 식탁의 이야기입니다.",
    dreamHeading: "꿈은 색깔을 입고.",
    dreamText: "아이의 뜻밖의 꿈이 색과 상상으로 가득한 그림책의 세계가 되었습니다.",
    readMore: "책 알아보기",
    booksLabel: "03 / 작가의 책", booksTitle: "책이 되어 남은 이야기.",
    booksIntro: "아침 묵상에서 아이의 상상까지. 출간된 책과 읽고 싶은 판본을 만나보세요.",
    mannaEdition: "영어·스페인어판", dreamEdition: "영어·독일어·스페인어판",
    closing: "책은 책의 자리에. 그 책을 둘러싼 매일의 순간은 이곳에 남깁니다.",
    aboutAuthor: "조성연 작가 알아보기",
  },
  de: {
    nav: "JOURNAL", seoTitle: "Journal — Das Leben hinter den Büchern",
    seoDescription: "Entdecken Sie Esther Chos offizielle Kanäle und die Geschichten hinter Manna on the Table und Große Träume in allen Farben.",
    heroLabel: "DAS JOURNAL DER AUTORIN", heroFirst: "Das Leben", heroEmphasis: "hinter", heroLast: "den Büchern.",
    heroDescription: "Vom Frühstückstisch zu den Geschichten, die sie schreibt und zeichnet. Ein Ort für die Tage dazwischen.",
    explore: "KANÄLE ENTDECKEN", discover: "HINTER DEN BÜCHERN", heroPhoto: "Am Frühstückstisch", ribbon: "ESTHER CHO / 조성연 · AUTORIN / KÜNSTLERIN",
    channelsLabel: "01 / ESTHERS KANÄLE", channelsTitle: "Neues von Esther.", channelsIntro: "Drei Einblicke in ihre Tage: Bücher, Alltag und bewegte Geschichten.",
    all: "Alle Kanäle", authorInstagram: "Instagram der Autorin", personalInstagram: "Privates Instagram", youtube: "YouTube",
    pending: "Neue öffentliche Beiträge erscheinen hier, sobald die offizielle Verbindung eingerichtet ist.",
    openProfile: "ORIGINALBEITRAG ANSEHEN", pendingNote: "Echte Beiträge, geprüft am 14. Dezember 2026. YouTube lädt neue Videos nach Möglichkeit aus dem öffentlichen Feed; Instagram bleibt bis zur Kontoautorisierung eine Momentaufnahme.",
    storyLabel: "02 / HINTER DEN BÜCHERN", storyTitle: "Wo die Geschichten beginnen.", storyIntro: "Echte Augenblicke, aus denen Bücher wurden.",
    archiveCaption: "FRÜHSTÜCKSFOTO DER AUTORIN", coverCaption: "VERÖFFENTLICHTES BUCHCOVER",
    mannaHeading: "Die Morgen hinter den Seiten.", mannaText: "Frühstück, Bibel und Notizbuch. Lange vor dem Buchcover gab es die Morgen am selben Tisch.",
    dreamHeading: "Ein Traum in allen Farben.", dreamText: "Ein überraschender Kindertraum wurde zu einer Bilderbuchwelt voller Fantasie.",
    readMore: "BUCH ENTDECKEN", booksLabel: "03 / DIE BÜCHER", booksTitle: "Geschichten zum Mitnehmen.",
    booksIntro: "Entdecken Sie Esther Chos Bücher und die erhältlichen Ausgaben.", mannaEdition: "Englische und spanische Ausgabe", dreamEdition: "Englische, deutsche und spanische Ausgabe",
    closing: "Die Bücher haben ihren Platz. Auch die Tage darum herum verdienen einen.", aboutAuthor: "ESTHER KENNENLERNEN",
  },
  es: {
    nav: "DIARIO", seoTitle: "Diario — La vida detrás de los libros",
    seoDescription: "Conoce los canales oficiales de Esther Cho y las historias detrás de Manna on the Table y Grandes sueños de todos los colores.",
    heroLabel: "EL DIARIO DE LA AUTORA", heroFirst: "La vida", heroEmphasis: "detrás", heroLast: "de los libros.",
    heroDescription: "De la mesa del desayuno a las historias que escribe e ilustra. Un lugar para los días que quedan entre páginas.",
    explore: "VER SUS CANALES", discover: "DETRÁS DE LOS LIBROS", heroPhoto: "En la mesa del desayuno", ribbon: "ESTHER CHO / 조성연 · ESCRITORA / ARTISTA",
    channelsLabel: "01 / CANALES DE ESTHER", channelsTitle: "Lo último de Esther.", channelsIntro: "Tres ventanas a sus días: los libros, lo cotidiano y las historias en movimiento.",
    all: "Todos los canales", authorInstagram: "Instagram de la autora", personalInstagram: "Instagram personal", youtube: "YouTube",
    pending: "Aquí aparecerán las publicaciones públicas recientes cuando se active la conexión oficial.",
    openProfile: "VER PUBLICACIÓN ORIGINAL", pendingNote: "Publicaciones reales verificadas el 14 de diciembre de 2026. YouTube intenta actualizarse desde su feed público; Instagram muestra una selección fechada hasta autorizar la sincronización.",
    storyLabel: "02 / DETRÁS DE LOS LIBROS", storyTitle: "Donde nacen las historias.", storyIntro: "Momentos reales que encontraron su camino hasta los libros.",
    archiveCaption: "DESAYUNO FOTOGRAFIADO POR LA AUTORA", coverCaption: "PORTADA DEL LIBRO PUBLICADO",
    mannaHeading: "Las mañanas detrás de las páginas.", mannaText: "El desayuno, las Escrituras y un cuaderno. Antes de la portada ya estaban aquellas mañanas alrededor de la mesa.",
    dreamHeading: "Un sueño de todos los colores.", dreamText: "El sueño inesperado de un niño se convirtió en un mundo ilustrado lleno de imaginación.",
    readMore: "DESCUBRIR EL LIBRO", booksLabel: "03 / LOS LIBROS", booksTitle: "Historias para llevar a casa.",
    booksIntro: "Explora los libros de Esther Cho y elige la edición que quieras leer.", mannaEdition: "Ediciones en inglés y español", dreamEdition: "Ediciones en inglés, alemán y español",
    closing: "Los libros tienen sus páginas. Los días a su alrededor también merecen un lugar.", aboutAuthor: "CONOCER A ESTHER",
  },
  fr: {
    nav: "JOURNAL", seoTitle: "Journal — La vie autour des livres",
    seoDescription: "Découvrez les comptes officiels d’Esther Cho et les histoires à l’origine de Manna on the Table et Big Dreams in Every Color.",
    heroLabel: "LE JOURNAL DE L’AUTRICE", heroFirst: "La vie", heroEmphasis: "autour", heroLast: "des livres.",
    heroDescription: "De la table du petit-déjeuner aux récits qu’elle écrit et dessine. Un lieu pour les jours entre les pages.",
    explore: "VOIR SES COMPTES", discover: "DERRIÈRE LES LIVRES", heroPhoto: "À la table du matin", ribbon: "ESTHER CHO / 조성연 · ÉCRIVAINE / ARTISTE",
    channelsLabel: "01 / LES COMPTES D’ESTHER", channelsTitle: "Des nouvelles d’Esther.", channelsIntro: "Trois regards sur ses journées, ses livres et ses images.",
    all: "Tous les comptes", authorInstagram: "Instagram de l’autrice", personalInstagram: "Instagram personnel", youtube: "YouTube",
    pending: "Les publications publiques récentes apparaîtront ici après l’activation de la connexion officielle.",
    openProfile: "VOIR LA PUBLICATION", pendingNote: "Publications authentiques vérifiées le 14 décembre 2026. YouTube peut actualiser son flux public ; Instagram reste un relevé daté jusqu’à l’autorisation des comptes.",
    storyLabel: "02 / DERRIÈRE LES LIVRES", storyTitle: "Là où naissent les histoires.", storyIntro: "Quelques instants vécus qui ont nourri ses livres.",
    archiveCaption: "PETIT-DÉJEUNER PHOTOGRAPHIÉ PAR L’AUTRICE", coverCaption: "COUVERTURE DE L’ÉDITION PUBLIÉE",
    mannaHeading: "Les matins avant les pages.", mannaText: "Un petit-déjeuner, la Bible, un carnet. Bien avant la couverture, il y avait ces matins à la même table.",
    dreamHeading: "Un rêve de toutes les couleurs.", dreamText: "Le rêve inattendu d’un enfant est devenu un album illustré plein d’imagination.",
    readMore: "DÉCOUVRIR LE LIVRE", booksLabel: "03 / LES LIVRES", booksTitle: "Des histoires à emporter.",
    booksIntro: "Découvrez ses livres et les éditions disponibles.", mannaEdition: "Éditions anglaise et espagnole", dreamEdition: "Éditions anglaise, allemande et espagnole",
    closing: "Les livres ont leurs pages. Les jours qui les entourent ont aussi leur place.", aboutAuthor: "DÉCOUVRIR ESTHER",
  },
  it: {
    nav: "DIARIO", seoTitle: "Diario — La vita intorno ai libri",
    seoDescription: "Scopri i canali ufficiali di Esther Cho e le storie dietro Manna on the Table e Big Dreams in Every Color.",
    heroLabel: "IL DIARIO DELL’AUTRICE", heroFirst: "La vita", heroEmphasis: "intorno", heroLast: "ai libri.",
    heroDescription: "Dalla tavola della colazione ai racconti che scrive e disegna. Uno spazio per i giorni tra le pagine.",
    explore: "SCOPRI I CANALI", discover: "DIETRO I LIBRI", heroPhoto: "A tavola, al mattino", ribbon: "ESTHER CHO / 조성연 · SCRITTRICE / ARTISTA",
    channelsLabel: "01 / I CANALI DI ESTHER", channelsTitle: "Le novità di Esther.", channelsIntro: "Tre finestre sulla sua vita, sui libri e sulle storie in video.",
    all: "Tutti i canali", authorInstagram: "Instagram dell’autrice", personalInstagram: "Instagram personale", youtube: "YouTube",
    pending: "I nuovi post pubblici appariranno qui quando il collegamento ufficiale sarà attivo.",
    openProfile: "VEDI IL POST ORIGINALE", pendingNote: "Post autentici verificati il 14 dicembre 2026. YouTube prova ad aggiornarsi dal feed pubblico; Instagram rimane una selezione datata finché non è autorizzata la sincronizzazione.",
    storyLabel: "02 / DIETRO I LIBRI", storyTitle: "Dove nascono le storie.", storyIntro: "Momenti veri che hanno trovato spazio nei suoi libri.",
    archiveCaption: "COLAZIONE FOTOGRAFATA DALL’AUTRICE", coverCaption: "COPERTINA DEL LIBRO PUBBLICATO",
    mannaHeading: "Le mattine prima delle pagine.", mannaText: "La colazione, la Bibbia e un quaderno. Prima ancora della copertina c’erano le mattine alla stessa tavola.",
    dreamHeading: "Un sogno di tutti i colori.", dreamText: "Il sogno inatteso di un bambino è diventato un mondo illustrato di immaginazione.",
    readMore: "SCOPRI IL LIBRO", booksLabel: "03 / I LIBRI", booksTitle: "Storie da portare a casa.",
    booksIntro: "Scopri i libri di Esther Cho e le edizioni disponibili.", mannaEdition: "Edizioni inglese e spagnola", dreamEdition: "Edizioni inglese, tedesca e spagnola",
    closing: "I libri hanno le loro pagine. Anche i giorni che li circondano meritano un posto.", aboutAuthor: "CONOSCI ESTHER",
  },
  ja: {
    nav: "ジャーナル", seoTitle: "ジャーナル — 本のそばにある日々",
    seoDescription: "Esther Cho（조성연）の公式SNSと、『Manna on the Table』『Big Dreams in Every Color』が生まれた背景を紹介します。",
    heroLabel: "作家の日々 · ESTHER CHO", heroFirst: "本のそばに", heroEmphasis: "息づく", heroLast: "日々。",
    heroDescription: "朝の食卓から、文章と絵が生まれる時間まで。本には収まりきらない日常を綴ります。",
    explore: "公式SNSを見る", discover: "本が生まれた物語", heroPhoto: "朝の食卓で", ribbon: "ESTHER CHO / 조성연 · 作家 / 画家",
    channelsLabel: "01 / 公式チャンネル", channelsTitle: "Estherの近況。", channelsIntro: "本、日々の暮らし、動画から見える三つの窓。",
    all: "すべて", authorInstagram: "作家のInstagram", personalInstagram: "個人のInstagram", youtube: "YouTube",
    pending: "公式連携が有効になると、最近の公開投稿がここに表示されます。",
    openProfile: "元の投稿を見る", pendingNote: "2026年12月14日に確認した実際の公開投稿です。YouTubeは公開フィードからの更新を試みます。Instagramはアカウント認証による連携が完了するまで確認日時点の投稿です。",
    storyLabel: "02 / 本の舞台裏", storyTitle: "物語の始まり。", storyIntro: "作家が実際に過ごした日々から、本につながった場面。",
    archiveCaption: "作家本人が撮影した朝食", coverCaption: "刊行された絵本の表紙",
    mannaHeading: "ページになる前の朝。", mannaText: "朝食と聖書とノート。表紙ができるずっと前から、同じ食卓で朝が重なっていました。",
    dreamHeading: "夢が色をまとって。", dreamText: "子どもの思いがけない夢が、想像力あふれる絵本の世界になりました。",
    readMore: "本について知る", booksLabel: "03 / 著書", booksTitle: "本になって残る物語。",
    booksIntro: "刊行された作品と、読める言語の版をご案内します。", mannaEdition: "英語版・スペイン語版", dreamEdition: "英語版・ドイツ語版・スペイン語版",
    closing: "本には本の居場所があり、その周りの日々にも居場所があります。", aboutAuthor: "作家について",
  },
  "pt-br": {
    nav: "DIÁRIO", seoTitle: "Diário — A vida por trás dos livros",
    seoDescription: "Conheça os canais oficiais de Esther Cho e as histórias por trás de Manna on the Table e Big Dreams in Every Color.",
    heroLabel: "O DIÁRIO DA AUTORA", heroFirst: "A vida", heroEmphasis: "por trás", heroLast: "dos livros.",
    heroDescription: "Da mesa do café da manhã às histórias que ela escreve e desenha. Um espaço para os dias entre as páginas.",
    explore: "VER OS CANAIS", discover: "POR TRÁS DOS LIVROS", heroPhoto: "À mesa do café da manhã", ribbon: "ESTHER CHO / 조성연 · ESCRITORA / ARTISTA",
    channelsLabel: "01 / CANAIS DA ESTHER", channelsTitle: "Novidades da Esther.", channelsIntro: "Três janelas para seus dias: livros, cotidiano e histórias em vídeo.",
    all: "Todos os canais", authorInstagram: "Instagram da autora", personalInstagram: "Instagram pessoal", youtube: "YouTube",
    pending: "As publicações recentes aparecerão aqui quando a integração oficial estiver ativa.",
    openProfile: "VER PUBLICAÇÃO ORIGINAL", pendingNote: "Publicações reais verificadas em 14 de dezembro de 2026. O YouTube tenta atualizar pelo feed público; o Instagram permanece um registro datado até a autorização das contas.",
    storyLabel: "02 / POR TRÁS DOS LIVROS", storyTitle: "Onde as histórias começam.", storyIntro: "Momentos reais que deram origem a seus livros.",
    archiveCaption: "CAFÉ DA MANHÃ FOTOGRAFADO PELA AUTORA", coverCaption: "CAPA DO LIVRO PUBLICADO",
    mannaHeading: "As manhãs antes das páginas.", mannaText: "Café da manhã, Bíblia e um caderno. Muito antes da capa, já existiam as manhãs à mesma mesa.",
    dreamHeading: "Um sonho em todas as cores.", dreamText: "O sonho inesperado de uma criança se tornou um mundo ilustrado de imaginação.",
    readMore: "CONHECER O LIVRO", booksLabel: "03 / OS LIVROS", booksTitle: "Histórias para levar para casa.",
    booksIntro: "Conheça os livros da Esther Cho e as edições disponíveis.", mannaEdition: "Edições em inglês e espanhol", dreamEdition: "Edições em inglês, alemão e espanhol",
    closing: "Os livros têm suas páginas. Os dias ao redor deles também merecem um lugar.", aboutAuthor: "CONHEÇA ESTHER",
  },
  "zh-cn": {
    nav: "作者手记", seoTitle: "作者手记 — 书页之外的生活",
    seoDescription: "了解 Esther Cho（조성연）的官方社交账号，以及《Manna on the Table》和《Big Dreams in Every Color》背后的故事。",
    heroLabel: "作者手记 · ESTHER CHO", heroFirst: "书页之外", heroEmphasis: "真实的", heroLast: "日子。",
    heroDescription: "从早餐桌到文字与绘画诞生的时刻，记录书页未能容纳的日常。",
    explore: "浏览官方账号", discover: "书背后的故事", heroPhoto: "清晨的餐桌", ribbon: "ESTHER CHO / 조성연 · 作家 / 画家",
    channelsLabel: "01 / 官方账号", channelsTitle: "Esther 的近况。", channelsIntro: "从书、日常生活和视频三个角度认识作者。",
    all: "全部账号", authorInstagram: "作者 Instagram", personalInstagram: "个人 Instagram", youtube: "YouTube",
    pending: "正式连接账号后，这里将自动显示最新的公开帖子。",
    openProfile: "查看原帖", pendingNote: "这些公开帖子已于2026年12月14日核实。YouTube尝试从公开频道订阅源更新；Instagram在账号授权之前仅展示核实日期的帖子。",
    storyLabel: "02 / 创作背后的故事", storyTitle: "故事从这里开始。", storyIntro: "从作者真实生活中走进书页的片段。",
    archiveCaption: "作者亲自拍摄的早餐照片", coverCaption: "正式出版的绘本封面",
    mannaHeading: "写成书页之前的清晨。", mannaText: "早餐、圣经和笔记本。在书封诞生之前，那张餐桌早已陪伴作者度过许多个早晨。",
    dreamHeading: "梦想染上了色彩。", dreamText: "孩子出人意料的梦想，变成了充满想象力的绘本世界。",
    readMore: "了解这本书", booksLabel: "03 / 作者作品", booksTitle: "留在书页中的故事。",
    booksIntro: "探索已出版的作品与可选语言版本。", mannaEdition: "英语版、 西班牙语版", dreamEdition: "英语版、德语版、西班牙语版",
    closing: "书有自己的位置，围绕书页的每一天也值得被记录。", aboutAuthor: "认识 Esther",
  },
  "zh-tw": {
    nav: "作者手記", seoTitle: "作者手記 — 書頁之外的生活",
    seoDescription: "認識 Esther Cho（조성연）的官方社群帳號，以及《Manna on the Table》和《Big Dreams in Every Color》背後的故事。",
    heroLabel: "作者手記 · ESTHER CHO", heroFirst: "書頁之外", heroEmphasis: "真實的", heroLast: "日子。",
    heroDescription: "從早餐桌到文字與繪畫誕生的時刻，記錄書頁無法容納的日常。",
    explore: "瀏覽官方帳號", discover: "書背後的故事", heroPhoto: "清晨的餐桌", ribbon: "ESTHER CHO / 조성연 · 作家 / 畫家",
    channelsLabel: "01 / 官方帳號", channelsTitle: "Esther 的近況。", channelsIntro: "從書、日常生活與影片三個角度認識作者。",
    all: "全部帳號", authorInstagram: "作者 Instagram", personalInstagram: "個人 Instagram", youtube: "YouTube",
    pending: "正式連接帳號後，這裡將自動顯示最新的公開貼文。",
    openProfile: "查看原始貼文", pendingNote: "這些公開貼文已於2026年12月14日核實。YouTube嘗試從公開頻道訂閱源更新；Instagram在帳號授權之前僅展示核實日期的貼文。",
    storyLabel: "02 / 創作背後的故事", storyTitle: "故事從這裡開始。", storyIntro: "從作者真實生活走進書頁的片段。",
    archiveCaption: "作者親自拍攝的早餐照片", coverCaption: "正式出版的繪本封面",
    mannaHeading: "寫成書頁之前的清晨。", mannaText: "早餐、聖經和筆記本。在書封誕生之前，那張餐桌早已陪伴作者度過許多個早晨。",
    dreamHeading: "夢想染上了色彩。", dreamText: "孩子出人意料的夢想，變成了充滿想像力的繪本世界。",
    readMore: "認識這本書", booksLabel: "03 / 作者作品", booksTitle: "留在書頁中的故事。",
    booksIntro: "探索已出版的作品與可選語言版本。", mannaEdition: "英語版、西班牙語版", dreamEdition: "英語版、德語版、西班牙語版",
    closing: "書有自己的位置，圍繞書頁的每一天也值得被記錄。", aboutAuthor: "認識 Esther",
  },
};

/** Short media-type labels for accessible Instagram/YouTube post previews. */
export const journalMediaLabels: Record<SiteLocale, { youtube: string; video: string; image: string; carousel: string }> = {
  en: { youtube: "YouTube video", video: "Instagram Reel", image: "Instagram photo", carousel: "Instagram carousel" },
  ko: { youtube: "유튜브 영상", video: "인스타그램 릴스", image: "인스타그램 사진", carousel: "인스타그램 카드뉴스" },
  de: { youtube: "YouTube-Video", video: "Instagram-Reel", image: "Instagram-Foto", carousel: "Instagram-Bilderkarussell" },
  es: { youtube: "Vídeo de YouTube", video: "Reel de Instagram", image: "Foto de Instagram", carousel: "Carrusel de Instagram" },
  fr: { youtube: "Vidéo YouTube", video: "Reel Instagram", image: "Photo Instagram", carousel: "Carrousel Instagram" },
  it: { youtube: "Video YouTube", video: "Reel Instagram", image: "Foto Instagram", carousel: "Carosello Instagram" },
  ja: { youtube: "YouTube動画", video: "Instagramリール", image: "Instagram写真", carousel: "Instagramカルーセル" },
  "pt-br": { youtube: "Vídeo do YouTube", video: "Reel do Instagram", image: "Foto do Instagram", carousel: "Carrossel do Instagram" },
  "zh-cn": { youtube: "YouTube 视频", video: "Instagram Reels", image: "Instagram 照片", carousel: "Instagram 轮播图" },
  "zh-tw": { youtube: "YouTube 影片", video: "Instagram Reels", image: "Instagram 照片", carousel: "Instagram 輪播貼文" },
};
