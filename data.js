/* Lingua 9 — contenu. Colonnes :
   fr|en|es|pt|ru|ru_rom|uk|uk_rom|ar|ar_rom|zh|pinyin|ja|romaji */
const UNITS = [
{id:"hello",icon:"👋",title:{fr:"Salutations",en:"Greetings",ar:"التحيات"},rows:`
Bonjour|Hello|Hola|Olá|Здравствуйте|zdravstvuyte|Добрий день|dobryi den|مرحبا|marhaban|你好|nǐ hǎo|こんにちは|konnichiwa
Salut|Hi|¿Qué tal?|Oi|Привет|privet|Привіт|pryvit|أهلا|ahlan|嗨|hāi|やあ|yā
Bonjour (le matin)|Good morning|Buenos días|Bom dia|Доброе утро|dobroye utro|Доброго ранку|dobroho ranku|صباح الخير|sabah al-khayr|早上好|zǎoshang hǎo|おはようございます|ohayō gozaimasu
Bonsoir|Good evening|Buenas tardes|Boa noite|Добрый вечер|dobryy vecher|Добрий вечір|dobryi vechir|مساء الخير|masa' al-khayr|晚上好|wǎnshang hǎo|こんばんは|konbanwa
Au revoir|Goodbye|Adiós|Adeus|До свидания|do svidaniya|До побачення|do pobachennia|مع السلامة|ma'a as-salama|再见|zàijiàn|さようなら|sayōnara
À bientôt|See you soon|Hasta pronto|Até logo|До скорого|do skorogo|До зустрічі|do zustrichi|إلى اللقاء|ila al-liqa'|回头见|huítóu jiàn|またね|mata ne
Comment ça va ?|How are you?|¿Cómo estás?|Como vai?|Как дела?|kak dela?|Як справи?|yak spravy?|كيف حالك؟|kayfa haluk?|你好吗？|nǐ hǎo ma?|お元気ですか|o-genki desu ka
Ça va bien|I'm fine|Estoy bien|Estou bem|Хорошо|khorosho|Добре|dobre|أنا بخير|ana bikhayr|我很好|wǒ hěn hǎo|元気です|genki desu`},
{id:"polite",icon:"🤝",title:{fr:"Politesse",en:"Politeness",ar:"الأدب"},rows:`
Merci|Thank you|Gracias|Obrigado|Спасибо|spasibo|Дякую|diakuyu|شكرا|shukran|谢谢|xièxie|ありがとう|arigatō
S'il vous plaît|Please|Por favor|Por favor|Пожалуйста|pozhaluysta|Будь ласка|bud laska|من فضلك|min fadlik|请|qǐng|お願いします|onegaishimasu
De rien|You're welcome|De nada|De nada|Не за что|ne za chto|Нема за що|nema za shcho|عفوا|'afwan|不客气|bú kèqi|どういたしまして|dō itashimashite
Excusez-moi|Excuse me|Perdón|Com licença|Извините|izvinite|Вибачте|vybachte|عذرا|'udhran|打扰一下|dǎrǎo yíxià|すみません|sumimasen
Désolé|Sorry|Lo siento|Desculpe|Простите|prostite|Перепрошую|pereproshuyu|أنا آسف|ana asif|对不起|duìbuqǐ|ごめんなさい|gomen nasai
Oui|Yes|Sí|Sim|Да|da|Так|tak|نعم|na'am|是|shì|はい|hai
Non|No|No|Não|Нет|net|Ні|ni|لا|la|不是|bú shì|いいえ|iie
Enchanté|Nice to meet you|Mucho gusto|Muito prazer|Очень приятно|ochen priyatno|Дуже приємно|duzhe pryiemno|تشرفنا|tasharrafna|很高兴认识你|hěn gāoxìng rènshi nǐ|はじめまして|hajimemashite`},
{id:"num",icon:"🔢",title:{fr:"Nombres",en:"Numbers",ar:"الأعداد"},rows:`
Un|One|Uno|Um|Один|odin|Один|odyn|واحد|wahid|一|yī|一|ichi
Deux|Two|Dos|Dois|Два|dva|Два|dva|اثنان|ithnan|二|èr|二|ni
Trois|Three|Tres|Três|Три|tri|Три|try|ثلاثة|thalatha|三|sān|三|san
Quatre|Four|Cuatro|Quatro|Четыре|chetyre|Чотири|chotyry|أربعة|arba'a|四|sì|四|yon
Cinq|Five|Cinco|Cinco|Пять|pyat|П'ять|piat|خمسة|khamsa|五|wǔ|五|go
Six|Six|Seis|Seis|Шесть|shest|Шість|shist|ستة|sitta|六|liù|六|roku
Sept|Seven|Siete|Sete|Семь|sem|Сім|sim|سبعة|sab'a|七|qī|七|nana
Huit|Eight|Ocho|Oito|Восемь|vosem|Вісім|visim|ثمانية|thamaniya|八|bā|八|hachi
Neuf|Nine|Nueve|Nove|Девять|devyat|Дев'ять|deviat|تسعة|tis'a|九|jiǔ|九|kyū
Dix|Ten|Diez|Dez|Десять|desyat|Десять|desiat|عشرة|'ashara|十|shí|十|jū`},
{id:"family",icon:"👨‍👩‍👧",title:{fr:"Famille",en:"Family",ar:"العائلة"},rows:`
La famille|Family|La familia|A família|Семья|semya|Сім'я|simia|العائلة|al-'a'ila|家人|jiārén|家族|kazoku
La mère|Mother|La madre|A mãe|Мать|mat|Мати|maty|الأم|al-umm|妈妈|māma|母|haha
Le père|Father|El padre|O pai|Отец|otets|Батько|batko|الأب|al-ab|爸爸|bàba|父|chichi
Le frère|Brother|El hermano|O irmão|Брат|brat|Брат|brat|الأخ|al-akh|兄弟|xiōngdì|兄弟|kyōdai
La sœur|Sister|La hermana|A irmã|Сестра|sestra|Сестра|sestra|الأخت|al-ukht|姐妹|jiěmèi|姉妹|shimai
Le fils|Son|El hijo|O filho|Сын|syn|Син|syn|الابن|al-ibn|儿子|érzi|息子|musuko
La fille|Daughter|La hija|A filha|Дочь|doch|Дочка|dochka|الابنة|al-ibna|女儿|nǚ'ér|娘|musume
L'ami|Friend|El amigo|O amigo|Друг|drug|Друг|druh|الصديق|as-sadiq|朋友|péngyou|友達|tomodachi`},
{id:"food",icon:"🍞",title:{fr:"Nourriture",en:"Food",ar:"الطعام"},rows:`
L'eau|Water|El agua|A água|Вода|voda|Вода|voda|الماء|al-ma'|水|shuǐ|水|mizu
Le pain|Bread|El pan|O pão|Хлеб|khleb|Хліб|khlib|الخبز|al-khubz|面包|miànbāo|パン|pan
La pomme|Apple|La manzana|A maçã|Яблоко|yabloko|Яблуко|yabluko|التفاحة|at-tuffaha|苹果|píngguǒ|りんご|ringo
Le lait|Milk|La leche|O leite|Молоко|moloko|Молоко|moloko|الحليب|al-halib|牛奶|niúnǎi|牛乳|gyūnyū
Le café|Coffee|El café|O café|Кофе|kofe|Кава|kava|القهوة|al-qahwa|咖啡|kāfēi|コーヒー|kōhī
Le thé|Tea|El té|O chá|Чай|chay|Чай|chai|الشاي|ash-shay|茶|chá|お茶|ocha
Le riz|Rice|El arroz|O arroz|Рис|ris|Рис|rys|الأرز|al-aruzz|米饭|mǐfàn|ご飯|gohan
Le poisson|Fish|El pescado|O peixe|Рыба|ryba|Риба|ryba|السمك|as-samak|鱼|yú|魚|sakana`},
{id:"color",icon:"🎨",title:{fr:"Couleurs",en:"Colours",ar:"الألوان"},rows:`
Rouge|Red|Rojo|Vermelho|Красный|krasnyy|Червоний|chervonyi|أحمر|ahmar|红色|hóngsè|赤|aka
Bleu|Blue|Azul|Azul|Синий|siniy|Синій|synii|أزرق|azraq|蓝色|lánsè|青|ao
Vert|Green|Verde|Verde|Зелёный|zelyonyy|Зелений|zelenyi|أخضر|akhdar|绿色|lǜsè|緑|midori
Jaune|Yellow|Amarillo|Amarelo|Жёлтый|zhyoltyy|Жовтий|zhovtyi|أصفر|asfar|黄色|huángsè|黄色|kiiro
Noir|Black|Negro|Preto|Чёрный|chyornyy|Чорний|chornyi|أسود|aswad|黑色|hēisè|黒|kuro
Blanc|White|Blanco|Branco|Белый|belyy|Білий|bilyi|أبيض|abyad|白色|báisè|白|shiro`},
{id:"time",icon:"🕒",title:{fr:"Le temps",en:"Time",ar:"الوقت"},rows:`
Aujourd'hui|Today|Hoy|Hoje|Сегодня|segodnya|Сьогодні|sohodni|اليوم|al-yawm|今天|jīntiān|今日|kyō
Demain|Tomorrow|Mañana|Amanhã|Завтра|zavtra|Завтра|zavtra|غدا|ghadan|明天|míngtiān|明日|ashita
Hier|Yesterday|Ayer|Ontem|Вчера|vchera|Вчора|vchora|أمس|ams|昨天|zuótiān|昨日|kinō
Maintenant|Now|Ahora|Agora|Сейчас|seychas|Зараз|zaraz|الآن|al-an|现在|xiànzài|今|ima
La semaine|Week|La semana|A semana|Неделя|nedelya|Тиждень|tyzhden|الأسبوع|al-usbu'|星期|xīngqī|週|shū
Le mois|Month|El mes|O mês|Месяц|mesyats|Місяць|misiats|الشهر|ash-shahr|月份|yuèfèn|月|tsuki
L'année|Year|El año|O ano|Год|god|Рік|rik|السنة|as-sana|年|nián|年|toshi`},
{id:"travel",icon:"✈️",title:{fr:"Voyage",en:"Travel",ar:"السفر"},rows:`
La gare|Train station|La estación|A estação|Вокзал|vokzal|Вокзал|vokzal|محطة القطار|mahattat al-qitar|火车站|huǒchēzhàn|駅|eki
L'aéroport|Airport|El aeropuerto|O aeroporto|Аэропорт|aeroport|Аеропорт|aeroport|المطار|al-matar|机场|jīchǎng|空港|kūkō
L'hôtel|Hotel|El hotel|O hotel|Гостиница|gostinitsa|Готель|hotel|الفندق|al-funduq|酒店|jiǔdiàn|ホテル|hoteru
Le billet|Ticket|El billete|O bilhete|Билет|bilet|Квиток|kvytok|التذكرة|at-tadhkira|票|piào|切符|kippu
La rue|Street|La calle|A rua|Улица|ulitsa|Вулиця|vulytsia|الشارع|ash-shari'|街道|jiēdào|通り|tōri
À gauche|Left|A la izquierda|À esquerda|Налево|nalevo|Ліворуч|livoruch|يسارا|yasaran|左边|zuǒbiān|左|hidari
À droite|Right|A la derecha|À direita|Направо|napravo|Праворуч|pravoruch|يمينا|yaminan|右边|yòubiān|右|migi
La maison|House|La casa|A casa|Дом|dom|Дім|dim|البيت|al-bayt|房子|fángzi|家|ie`},
{id:"verbs",icon:"⚡",title:{fr:"Verbes essentiels",en:"Key verbs",ar:"أفعال أساسية"},rows:`
Manger|To eat|Comer|Comer|Есть|yest|Їсти|yisty|يأكل|ya'kul|吃|chī|食べる|taberu
Boire|To drink|Beber|Beber|Пить|pit|Пити|pyty|يشرب|yashrab|喝|hē|飲む|nomu
Aller|To go|Ir|Ir|Идти|idti|Іти|ity|يذهب|yadhhab|去|qù|行く|iku
Voir|To see|Ver|Ver|Видеть|videt|Бачити|bachyty|يرى|yara|看见|kànjiàn|見る|miru
Parler|To speak|Hablar|Falar|Говорить|govorit|Говорити|hovoryty|يتكلم|yatakallam|说|shuō|話す|hanasu
Lire|To read|Leer|Ler|Читать|chitat|Читати|chytaty|يقرأ|yaqra'|读|dú|読む|yomu
Écrire|To write|Escribir|Escrever|Писать|pisat|Писати|pysaty|يكتب|yaktub|写|xiě|書く|kaku
Apprendre|To learn|Aprender|Aprender|Учиться|uchitsya|Вчитися|vchytysia|يتعلم|yata'allam|学习|xuéxí|学ぶ|manabu
Dormir|To sleep|Dormir|Dormir|Спать|spat|Спати|spaty|ينام|yanam|睡觉|shuìjiào|寝る|neru`},
{id:"phrases",icon:"💬",title:{fr:"Phrases utiles",en:"Useful phrases",ar:"جمل مفيدة"},rows:`
Je ne comprends pas|I don't understand|No entiendo|Não entendo|Я не понимаю|ya ne ponimayu|Я не розумію|ya ne rozumiyu|لا أفهم|la afham|我不明白|wǒ bù míngbai|わかりません|wakarimasen
Parlez-vous anglais ?|Do you speak English?|¿Habla inglés?|Você fala inglês?|Вы говорите по-английски?|vy govorite po-angliyski?|Ви говорите англійською?|vy hovoryte anhliiskoyu?|هل تتكلم الإنجليزية؟|hal tatakallam al-injliziyya?|你会说英语吗？|nǐ huì shuō yīngyǔ ma?|英語を話せますか|eigo o hanasemasu ka
Je m'appelle…|My name is…|Me llamo…|Meu nome é…|Меня зовут…|menya zovut…|Мене звати…|mene zvaty…|اسمي…|ismi…|我叫…|wǒ jiào…|私の名前は…です|watashi no namae wa… desu
Où sont les toilettes ?|Where is the toilet?|¿Dónde está el baño?|Onde fica o banheiro?|Где туалет?|gde tualet?|Де туалет?|de tualet?|أين الحمام؟|ayna al-hammam?|洗手间在哪里？|xǐshǒujiān zài nǎlǐ?|トイレはどこですか|toire wa doko desu ka
Combien ça coûte ?|How much is it?|¿Cuánto cuesta?|Quanto custa?|Сколько это стоит?|skolko eto stoit?|Скільки це коштує?|skilky tse koshtuye?|بكم هذا؟|bikam hadha?|多少钱？|duōshao qián?|いくらですか|ikura desu ka
J'ai besoin d'aide|I need help|Necesito ayuda|Preciso de ajuda|Мне нужна помощь|mne nuzhna pomoshch|Мені потрібна допомога|meni potribna dopomoha|أحتاج إلى مساعدة|ahtaju ila musa'ada|我需要帮助|wǒ xūyào bāngzhù|助けが必要です|tasuke ga hitsuyō desu
J'apprends le français|I am learning French|Estoy aprendiendo francés|Estou aprendendo francês|Я учу французский|ya uchu frantsuzskiy|Я вчу французьку|ya vchu frantsuzku|أنا أتعلم الفرنسية|ana ata'allam al-faransiyya|我在学法语|wǒ zài xué fǎyǔ|フランス語を勉強しています|furansugo o benkyō shite imasu`}
];

const LANGS = {
 fr:{name:"Français",voice:"fr-FR",glyph:"Fr",c:"#3b5bdb"},
 en:{name:"English",voice:"en-GB",glyph:"En",c:"#c2255c"},
 es:{name:"Español",voice:"es-ES",glyph:"Ñ",c:"#e8590c"},
 pt:{name:"Português",voice:"pt-BR",glyph:"Ã",c:"#2b8a3e"},
 ru:{name:"Русский",voice:"ru-RU",glyph:"Я",c:"#5f3dc4"},
 uk:{name:"Українська",voice:"uk-UA",glyph:"Ї",c:"#1971c2"},
 ar:{name:"العربية",voice:"ar-SA",glyph:"ع",c:"#087f5b",rtl:true},
 zh:{name:"中文",voice:"zh-CN",glyph:"中",c:"#c92a2a"},
 ja:{name:"日本語",voice:"ja-JP",glyph:"あ",c:"#9c36b5"}
};

/* Alphabets : "signe son" séparés par des virgules */
const ALPHA = {
 fr:[["Sons et accents","é é fermé,è è ouvert,ê è long,ç s,à a,ù ou,oi « oua »,ou « ou »,eau « o »,ch « ch »,gn « gn »,an nasale,on nasale,in nasale"]],
 en:[["Sounds","th θ / ð,sh « ch »,ch « tch »,ee long i,oo long ou,igh « aï »,ow « aou »,ph f,kn n,wh w"]],
 es:[["Sonidos","ñ gn,ll y,j r raclé,h muet,rr r roulé,ch « tch »,qu k,gue gué,z θ (Espagne) / s,v proche de b"]],
 pt:[["Sons","ã a nasal,õ o nasal,ç s,lh « ly »,nh « gn »,ch « ch »,j « j »,r initial raclé,-o final ≈ « ou »,-e final ≈ « i » (Brésil)"]],
 ru:[["Кириллица","А a,Б b,В v,Г g,Д d,Е ye,Ё yo,Ж j,З z,И i,Й y,К k,Л l,М m,Н n,О o,П p,Р r roulé,С s,Т t,У ou,Ф f,Х kh,Ц ts,Ч tch,Ш ch,Щ chtch,Ъ signe dur,Ы i dur,Ь signe mou,Э è,Ю you,Я ya"]],
 uk:[["Абетка","А a,Б b,В v,Г h,Ґ g,Д d,Е è,Є yè,Ж j,З z,И i dur,І i,Ї yi,Й y,К k,Л l,М m,Н n,О o,П p,Р r roulé,С s,Т t,У ou,Ф f,Х kh,Ц ts,Ч tch,Ш ch,Щ chtch,Ь signe mou,Ю you,Я ya"]],
 ar:[["الحروف الهجائية","ا alif,ب ba,ت ta,ث tha,ج jim,ح ḥa,خ kha,د dal,ذ dhal,ر ra,ز zay,س sin,ش shin,ص ṣad,ض ḍad,ط ṭa,ظ ẓa,ع ʿayn,غ ghayn,ف fa,ق qaf,ك kaf,ل lam,م mim,ن nun,ه ha,و waw,ي ya"]],
 zh:[["Les 4 tons (声调)","mā haut et plat,má montant,mǎ bas puis remonte,mà descendant,ma neutre"],["Pinyin difficile","q « tch » doux,x « ch » doux,j « dj » doux,zh « dj » rétroflexe,c « ts »,z « dz »,r proche de « j »,ü « u » français"]],
 ja:[["ひらがな Hiragana","あ a,い i,う u,え e,お o,か ka,き ki,く ku,け ke,こ ko,さ sa,し shi,す su,せ se,そ so,た ta,ち chi,つ tsu,て te,と to,な na,に ni,ぬ nu,ね ne,の no,は ha,ひ hi,ふ fu,へ he,ほ ho,ま ma,み mi,む mu,め me,も mo,や ya,ゆ yu,よ yo,ら ra,り ri,る ru,れ re,ろ ro,わ wa,を o,ん n"],["カタカナ Katakana","ア a,イ i,ウ u,エ e,オ o,カ ka,キ ki,ク ku,ケ ke,コ ko,サ sa,シ shi,ス su,セ se,ソ so,タ ta,チ chi,ツ tsu,テ te,ト to,ナ na,ニ ni,ヌ nu,ネ ne,ノ no,ハ ha,ヒ hi,フ fu,ヘ he,ホ ho,マ ma,ミ mi,ム mu,メ me,モ mo,ヤ ya,ユ yu,ヨ yo,ラ ra,リ ri,ル ru,レ re,ロ ro,ワ wa,ヲ o,ン n"]]
};

const TIPS = {
 fr:{fr:["Chaque nom est masculin ou féminin : apprends-le avec son article.","Les consonnes finales sont souvent muettes."],en:["Every noun is masculine or feminine: learn it with its article.","Final consonants are often silent."],ar:["كل اسم مذكر أو مؤنث: احفظه مع أداة التعريف.","الحروف الساكنة في آخر الكلمة غالبا لا تنطق."]},
 en:{fr:["L'ordre est strict : sujet, verbe, complément.","À la 3e personne du présent, ajoute -s : she reads."],en:["Word order is strict: subject, verb, object.","Add -s for the third person: she reads."],ar:["ترتيب الجملة ثابت: فاعل ثم فعل ثم مفعول.","أضف s للفعل مع المفرد الغائب: she reads."]},
 es:{fr:["Le pronom sujet est souvent omis : « hablo » = je parle.","Deux verbes « être » : ser (identité) et estar (état, lieu)."],en:["Subject pronouns are often dropped: “hablo” = I speak.","Two verbs for “to be”: ser (identity), estar (state, place)."],ar:["غالبا يحذف الضمير: hablo تعني أنا أتكلم.","فعلان للكينونة: ser للهوية و estar للحالة والمكان."]},
 pt:{fr:["Un homme dit « obrigado », une femme « obrigada ».","Les voyelles nasales (ã, õ) changent le sens."],en:["Men say “obrigado”, women “obrigada”.","Nasal vowels (ã, õ) change meaning."],ar:["يقول الرجل obrigado وتقول المرأة obrigada.","الحركات الأنفية ã و õ تغير المعنى."]},
 ru:{fr:["Pas d'article, et pas de verbe « être » au présent.","6 cas : la fin du mot change selon son rôle."],en:["No articles, and no “to be” in the present.","6 cases: word endings change with their role."],ar:["لا توجد أداة تعريف ولا فعل كينونة في المضارع.","ست حالات إعرابية تغير نهاية الكلمة."]},
 uk:{fr:["Г se prononce « h » ; Ґ se prononce « g ».","7 cas, dont le vocatif pour appeler quelqu'un."],en:["Г sounds like “h”; Ґ like “g”.","7 cases, including the vocative for addressing people."],ar:["الحرف Г ينطق هاء و Ґ ينطق مثل g.","سبع حالات إعرابية منها حالة النداء."]},
 ar:{fr:["On écrit de droite à gauche et les lettres s'attachent.","La plupart des mots viennent d'une racine de 3 lettres : ك ت ب = écrire."],en:["Written right to left, with joined letters.","Most words come from a 3-letter root: ك ت ب = write."],ar:["تكتب من اليمين إلى اليسار بحروف متصلة.","أغلب الكلمات من جذر ثلاثي: ك ت ب للكتابة."]},
 zh:{fr:["Le ton change le sens : mā (mère) et mǎ (cheval).","Les verbes ne se conjuguent pas."],en:["Tone changes meaning: mā (mother), mǎ (horse).","Verbs never conjugate."],ar:["النغمة تغير المعنى: mā الأم و mǎ الحصان.","الأفعال لا تتصرف."]},
 ja:{fr:["Le verbe se place à la fin de la phrase.","Trois écritures : hiragana, katakana, kanji."],en:["The verb comes at the end of the sentence.","Three scripts: hiragana, katakana, kanji."],ar:["يأتي الفعل في آخر الجملة.","ثلاثة أنظمة كتابة: هيراغانا وكاتاكانا وكانجي."]}
};

/* Mot prononcé quand on touche un son */
const ALPHA_EX={"fr": ["été", "mère", "fête", "garçon", "là", "où", "roi", "loup", "bateau", "chat", "montagne", "grand", "bon", "vin"], "en": ["think", "shop", "chair", "see", "moon", "night", "now", "phone", "knife", "when"], "es": ["niño", "calle", "jamón", "hola", "perro", "chico", "queso", "guerra", "zapato", "vino"], "pt": ["manhã", "põe", "praça", "filho", "vinho", "chuva", "janela", "rio", "livro", "noite"], "zh": ["", "", "", "", "", "七", "西", "鸡", "中", "菜", "字", "人", "女"]};
