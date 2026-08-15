// ===========================================
// Girlfriend Translator — script.js
// ===========================================

// ---- Dictionary of word replacements ----
// key: lowercase word, value: array of possible replacements (for slight randomness)
const WORD_MAP = {
  "give": ["gib"],
  "so": ["sho", "shoo"],
  "you": ["u", "yuu"],
  "your": ["ur"],
  "you're": ["ur"],
  "youre": ["ur"],
  "very": ["vewy"],
  "really": ["weally"],
  "please": ["pwease"],
  "because": ["cuz", "bcuz"],
  "what": ["wut"],
  "yes": ["yesh"],
  "okay": ["okie"],
  "ok": ["okie"],
  "good": ["gud"],
  "little": ["lil"],
  "love": ["luv"],
  "like": ["wike"],
  "right": ["wight"],
  "sorry": ["sowwy"],
  "friend": ["fwiend"],
  "friends": ["fwiends"],
  "the": ["da", "teh"],
  "with": ["wif"],
  "this": ["dis"],
  "that": ["dat"],
  "there": ["dere"],
  "them": ["dem"],
  "their": ["deir"],
  "world": ["wowld"],
  "hello": ["hewwo"],
  "hi": ["hii"],
  "no": ["nooo"],
  "why": ["whyyy"],
  "how": ["howww"],
  "cute": ["cutee", "kawaii"],
  "some": ["sum"],
  "just": ["jus"],
  "kiss": ["kissu"],
  "kisses": ["kissus"],
  "stop": ["stawp"],
  "come": ["cume"],
  "night": ["nighty"],
  "miss": ["myss"],
  "before": ["b4"],
  "for": ["fo"],
  "and": ["n"],
  "my": ["mai"],
  "am": ["am"],
  "is": ["ish"],
  "want": ["wan"],
  "thank": ["thankies"],
  "thanks": ["thankies", "fanks"],
  "sweet": ["sweetie"],
  "baby": ["babyy", "bby"],
  "always": ["alwaysss"],
  "never": ["nevaa"],
  // --- Expanded entries ---
  "girl": ["gurl"],
  "boy": ["boi"],
  "excited": ["ekcited"],
  "happy": ["happie"],
  "sad": ["saddd"],
  "cry": ["cwy"],
  "crying": ["cwying"],
  "sleepy": ["sweepy"],
  "sleep": ["sweep"],
  "hungry": ["hungwy"],
  "hurt": ["huwt"],
  "hurts": ["huwts"],
  "scared": ["scawed"],
  "brother": ["bwother"],
  "sister": ["sistew"],
  "problem": ["pwoblem"],
  "pretty": ["pwetty"],
  "princess": ["pwincess"],
  "protect": ["pwotect"],
  "promise": ["pwomise"],
  "play": ["pway"],
  "playing": ["pwaying"],
  "pls": ["pwease"],
  "plz": ["pwease"],
  "true": ["twue"],
  "try": ["twy"],
  "trying": ["twying"],
  "train": ["twain"],
  "tired": ["tiwed"],
  "talk": ["tawk"],
  "talking": ["tawking"],
  "text": ["tekst"],
  "texting": ["teksting"],
  "smile": ["smol smile", "smiwe"],
  "small": ["smol"],
  "big": ["biggg"],
  "cool": ["coolio"],
  "awesome": ["awesomee"],
  "amazing": ["amazingg"],
  "wow": ["woww"],
  "omg": ["omgg"],
  "haha": ["hehe"],
  "lol": ["lolz"],
  "bored": ["bowed"],
  "warm": ["wawm"],
  "cold": ["coldd"],
  "cuddle": ["cuddwe"],
  "cuddles": ["cuddwes"],
  "hug": ["hugg"],
  "hugs": ["huggies"],
  "forever": ["fowevew"],
  "everything": ["evewything"],
  "everyone": ["evewyone"],
  "remember": ["wemembew"],
  "wonderful": ["wondewful"],
  "world's": ["wowld's"],
  "wrong": ["wong"],
  "write": ["wite"],
  "read": ["weed"],
  "run": ["wun"],
  "running": ["wunning"],
  "rest": ["west"],
  "ready": ["weady"],
  "real": ["weal"],
  "here": ["hewe"],
  // --- More expanded entries ---
  "morning": ["mowning"],
  "everyday": ["evewyday"],
  "every": ["evewy"],
  "birthday": ["birfday"],
  "school": ["schoowl"],
  "work": ["wowk"],
  "party": ["pawty"],
  "movie": ["mowie"],
  "movies": ["mowies"],
  "music": ["muzik"],
  "song": ["songg"],
  "dance": ["dancee"],
  "dancing": ["dancingg"],
  "food": ["foodie", "fud"],
  "eat": ["eet"],
  "eating": ["eeting"],
  "drink": ["dwink"],
  "water": ["wawa"],
  "candy": ["candi"],
  "cake": ["cakee"],
  "cookie": ["cookieee"],
  "coffee": ["coffeee"],
  "tea": ["teaa"],
  "phone": ["fonee"],
  "call": ["cawl"],
  "calling": ["cawling"],
  "message": ["mssg"],
  "messages": ["mssgs"],
  "picture": ["pikture"],
  "pictures": ["piktures"],
  "photo": ["fotoo"],
  "video": ["vidyo"],
  "game": ["gamee"],
  "games": ["gamess"],
  "gaming": ["gameing"],
  "internet": ["intewnet"],
  "wifi": ["wifii"],
  "computer": ["compuwuter"],
  "laptop": ["waptop"],
  "car": ["cawr"],
  "home": ["howme"],
  "house": ["howse"],
  "room": ["woom"],
  "bed": ["beddy"],
  "blanket": ["bwanket"],
  "pillow": ["piwwow"],
  "shower": ["showa"],
  "clothes": ["cwothes"],
  "shoes": ["shooz"],
  "dress": ["dwess"],
  "makeup": ["makeupp"],
  "hair": ["haiw"],
  "face": ["facee"],
  "eyes": ["eyess"],
  "heart": ["heawt"],
  "hand": ["handz"],
  "hands": ["handz"],
  "feet": ["feetsies"],
  "voice": ["voicee"],
  "story": ["stowy"],
  "stories": ["stowies"],
  "book": ["bookie"],
  "books": ["bookies"],
  "letter": ["wetter"],
  "letters": ["wetters"],
  "answer": ["answew"],
  "question": ["qwestion"],
  "questions": ["qwestions"],
  "idea": ["idea"],
  "thought": ["fought"],
  "thing": ["fing"],
  "things": ["fings"],
  "money": ["monies"],
  "time": ["timee"],
  "day": ["dayy"],
  "days": ["dayss"],
  "week": ["weekk"],
  "weekend": ["weekendd"],
  "month": ["monf"],
  "year": ["yeaw"],
  "today": ["todayy"],
  "tomorrow": ["tomowwow"],
  "yesterday": ["yestewday"],
  "later": ["watew"],
  "soon": ["sooon"],
  "now": ["noww"],
  "again": ["agen"],
  "together": ["togethew"],
  "alone": ["awone"],
  "away": ["awayy"],
  "close": ["cwose"],
  "far": ["faw"],
  "near": ["neaw"],
  "much": ["muchh"],
  "more": ["mowe"],
  "most": ["mowst"],
  "many": ["mani"],
  "well": ["weww"],
  "fine": ["finee"],
  "great": ["gweat"],
  "best": ["besties"],
  "worst": ["wowst"],
  "bad": ["baddd"],
  "beautiful": ["beautifuw"],
  "gorgeous": ["gowgeous"],
  "lovely": ["wovely"],
  "nice": ["nicee"],
  "fun": ["funn"],
  "funny": ["funnee"],
  "silly": ["siwwy"],
  "weird": ["weiwd"],
  "crazy": ["cwazy"],
  "annoying": ["annoyingg"],
  "mad": ["maddd"],
  "angry": ["angwy"],
  "jealous": ["jeawous"],
  "nervous": ["newvous"],
  "worried": ["wowwied"],
  "worry": ["wowwy"],
  "care": ["cawe"],
  "caring": ["cawing"],
  "trust": ["twust"],
  "believe": ["bewieve"],
  "understand": ["undewstand"],
  "listen": ["wisten"],
  "listening": ["wistening"],
  "watch": ["watchh"],
  "watching": ["watchingg"],
  "look": ["wook"],
  "looking": ["wooking"],
  "looks": ["wooks"],
  "see": ["seee"],
  "seeing": ["seeing"],
  "feel": ["feew"],
  "feeling": ["feewing"],
  "feels": ["feews"],
  "touch": ["touchh"],
  "hold": ["howd"],
  "holding": ["howding"],
  "walk": ["wawk"],
  "walking": ["wawking"],
  "drive": ["dwive"],
  "driving": ["dwiving"],
  "fly": ["fwy"],
  "flying": ["fwying"],
  "jump": ["jumpp"],
  "sing": ["singg"],
  "singing": ["singingg"],
  "draw": ["dwaw"],
  "drawing": ["dwawing"],
  "paint": ["paintt"],
  "cook": ["cookk"],
  "cooking": ["cookingg"],
  "bake": ["bakee"],
  "baking": ["bakingg"],
  "clean": ["cweann"],
  "cleaning": ["cweaning"],
  "wash": ["washh"],
  "buy": ["buyy"],
  "shopping": ["shoppingg"],
  "pay": ["payy"],
  "help": ["hewp"],
  "helping": ["hewping"],
  "save": ["savee"],
  "share": ["shawe"],
  "sharing": ["shawing"],
  "surprise": ["suwpwise"],
  "gift": ["giftt"],
  "present": ["pwesent"],
  "flower": ["fwowew"],
  "flowers": ["fwowews"],
  "star": ["stawr"],
  "stars": ["stawrs"],
  "moon": ["moonn"],
  "sun": ["sunn"],
  "sky": ["skyy"],
  "rain": ["waiin"],
  "snow": ["snoww"],
  "beach": ["beachh"],
  "ocean": ["oceann"],
  "animal": ["animaw"],
  "animals": ["animaws"],
  "dog": ["doggo"],
  "dogs": ["doggos"],
  "cat": ["kitteh"],
  "cats": ["kittehs"],
  "bunny": ["bunneh"],
  "bear": ["beaw"],
  // --- Extra expanded entries ---
  "about": ["bout"],
  "above": ["abuv"],
  "across": ["acwoss"],
  "actually": ["actuawwy"],
  "after": ["aftew"],
  "afraid": ["afwaid"],
  "almost": ["awmost"],
  "around": ["awound"],
  "ask": ["askie"],
  "asking": ["askingg"],
  "back": ["bacc"],
  "beautifully": ["beautifuwly"],
  "between": ["betweeny"],
  "both": ["bof"],
  "bring": ["bwing"],
  "bringing": ["bwinging"],
  "brought": ["bwought"],
  "build": ["buiwd"],
  "building": ["buiwding"],
  "busy": ["bussie"],
  "call": ["cawl"],
  "change": ["changie"],
  "changing": ["changingg"],
  "choose": ["chooz"],
  "chose": ["chosee"],
  "clean": ["cwean"],
  "coming": ["cuming"],
  "continue": ["continuie"],
  "correct": ["cowwect"],
  "could": ["couwd"],
  "couldn't": ["couwdnt"],
  "dance": ["dancie"],
  "decide": ["decidie"],
  "different": ["diffewent"],
  "does": ["doez"],
  "doesn't": ["doesnt"],
  "doing": ["dooin"],
  "don't": ["dont"],
  "down": ["downn"],
  "dream": ["dweam"],
  "dreaming": ["dweaming"],
  "early": ["eawly"],
  "easy": ["eazie"],
  "enough": ["enuff"],
  "even": ["eeven"],
  "ever": ["evew"],
  "exactly": ["exactwie"],
  "face": ["facc"],
  "favorite": ["favowite"],
  "find": ["fynd"],
  "finding": ["fynding"],
  "first": ["firs"],
  "follow": ["fowwow"],
  "following": ["fowwowing"],
  "found": ["fownd"],
  "from": ["fwom"],
  "funny": ["funnee"],
  "future": ["futuwe"],
  "get": ["getty"],
  "getting": ["gettin"],
  "give": ["gib"],
  "giving": ["gibbing"],
  "gone": ["gawn"],
  "gonna": ["gunna"],
  "got": ["gott"],
  "gotta": ["gottaa"],
  "guess": ["gwess"],
  "happen": ["happun"],
  "happened": ["happeneddd"],
  "happening": ["happenin"],
  "have": ["hav"],
  "having": ["havin"],
  "he": ["heh"],
  "hear": ["heaw"],
  "heard": ["heawd"],
  "help": ["hewp"],
  "high": ["hai"],
  "hope": ["hopee"],
  "hopefully": ["hopefuwwy"],
  "how": ["howw"],
  "important": ["impowtant"],
  "inside": ["insyde"],
  "instead": ["insted"],
  "interesting": ["intewesting"],
  "keep": ["kweep"],
  "keeping": ["kweeping"],
  "know": ["kno"],
  "knows": ["knoes"],
  "last": ["wast"],
  "laugh": ["waugh"],
  "laughing": ["waughing"],
  "learn": ["weawn"],
  "learning": ["weawning"],
  "leave": ["weave"],
  "leaving": ["weaving"],
  "let": ["wett"],
  "listen": ["wisten"],
  "little": ["wittle"],
  "live": ["wive"],
  "living": ["wiving"],
  "long": ["wongg"],
  "looked": ["wooked"],
  "lost": ["wost"],
  "lucky": ["wucky"],
  "made": ["maide"],
  "make": ["maik"],
  "making": ["maiking"],
  "maybe": ["maybee"],
  "mean": ["meen"],
  "meaning": ["meanin"],
  "meet": ["meety"],
  "meeting": ["meetingg"],
  "might": ["myght"],
  "mind": ["mynd"],
  "mine": ["mynie"],
  "move": ["moove"],
  "moving": ["mooving"],
  "need": ["neee"],
  "needed": ["neededd"],
  "nothing": ["nuffin"],
  "obviously": ["obviowwy"],
  "once": ["wunce"],
  "only": ["onwee"],
  "open": ["owpen"],
  "outside": ["outsyde"],
  "perfect": ["pewfect"],
  "probably": ["pwobably"],
  "promise": ["pwommyse"],
  "put": ["poot"],
  "quick": ["quicc"],
  "quickly": ["quickwie"],
  "quiet": ["quiety"],
  "quite": ["quitee"],
  "really": ["weawwy"],
  "reason": ["weason"],
  "remember": ["wemembah"],
  "return": ["wetewn"],
  "same": ["saem"],
  "say": ["sai"],
  "saying": ["sayin"],
  "said": ["sed"],
  "seem": ["seemie"],
  "seems": ["seemz"],
  "send": ["sendie"],
  "sending": ["sendin"],
  "should": ["shouwd"],
  "shouldn't": ["shouwdnt"],
  "show": ["showw"],
  "showing": ["showin"],
  "sit": ["sittie"],
  "sitting": ["sittin"],
  "sleep": ["sweepie"],
  "something": ["sumthin", "somethin"],
  "sometimes": ["sumtimes"],
  "start": ["stawt"],
  "starting": ["stawting"],
  "stay": ["stayyy"],
  "still": ["stiww"],
  "sure": ["shure"],
  "take": ["taik"],
  "taking": ["taikin"],
  "tell": ["teww"],
  "telling": ["tellin"],
  "think": ["fink"],
  "thinking": ["finkin"],
  "though": ["doe"],
  "through": ["frough"],
  "together": ["togethah"],
  "told": ["towd"],
  "too": ["tooo"],
  "try": ["twy"],
  "turn": ["tewn"],
  "under": ["undah"],
  "until": ["untiw"],
  "use": ["yuse"],
  "used": ["yused"],
  "usually": ["usuawwy"],
  "wait": ["waait"],
  "waiting": ["waitin"],
  "walk": ["wawkie"],
  "watch": ["wotch"],
  "way": ["wai"],
  "welcome": ["welcum"],
  "went": ["wents"],
  "were": ["wewe"],
  "weren't": ["werent"],
  "will": ["willy"],
  "without": ["wifout"],
  "won't": ["wont"],
  "would": ["wouwd"],
  "wouldn't": ["wouwdnt"],
  "yeah": ["yeaah", "yesss"],
  "yep": ["yeppie"],
  "yup": ["yupp"],
  "young": ["yung"],

  // --- Cute reactions ---
  "aww": ["awww", "awwwie"],
  "aw": ["awww"],
  "hehe": ["hehehe"],
  "hihi": ["hihiii"],
  "haha": ["hahaha", "hehe"],
  "hahaha": ["hehehe"],
  "oops": ["oopssie"],
  "oopsie": ["oopisie"],
  "yay": ["yayy", "yippie"],
  "yeah": ["yeaa", "yess"],
  "nah": ["nuh"],
  "nope": ["nopeee", "nupe"],
  "bruh": ["bwuh"],
  "bro": ["bwo"],
  "dude": ["dudee"],
  "girl": ["girlie", "gurl"],
  "bestie": ["bestieee"],
  "besties": ["besties"],
  "buddy": ["buddie"],
  "pal": ["pallie"],

  // --- Affectionate / wholesome ---
  "dear": ["deawie"],
  "darling": ["dawling"],
  "sweetheart": ["sweetie"],
  "sweetie": ["sweetiee"],
  "cutie": ["cutiee", "cutieee"],
  "cuties": ["cutiess"],
  "honey": ["hunny"],
  "honeybun": ["hunnybun"],
  "angel": ["angew"],
  "sunshine": ["sunshinie"],
  "precious": ["pwecious"],
  "adorable": ["adowable"],
  "adorably": ["adowabwy"],
  "loving": ["wuvving"],
  "loved": ["wuvved"],
  "lovely": ["wovely"],
  "happiness": ["happinezz"],
  "joy": ["joyyy"],

  // --- Places / everyday stuff ---
  "street": ["stweet"],
  "store": ["stowe"],
  "shop": ["shawp"],
  "park": ["pawwk"],
  "school": ["schoow"],
  "class": ["cwass"],
  "teacher": ["teachew"],
  "student": ["studunt"],
  "homework": ["howmework"],
  "test": ["testie"],
  "exam": ["egzam"],
  "office": ["offise"],
  "hospital": ["hospitaw"],
  "restaurant": ["westaurant"],
  "kitchen": ["kitchun"],
  "bathroom": ["bafroom"],
  "garden": ["gawden"],
  "library": ["libwary"],
  "mall": ["maww"],
  "shop": ["shawp"],

  // --- Objects ---
  "key": ["kie"],
  "keys": ["kies"],
  "bag": ["baggy"],
  "backpack": ["backpacc"],
  "chair": ["chaiw"],
  "table": ["tayble"],
  "desk": ["deskie"],
  "door": ["dwoor"],
  "window": ["windoh"],
  "wall": ["waw"],
  "floor": ["fwoor"],
  "light": ["wight"],
  "lamp": ["wamp"],
  "clock": ["cwock"],
  "watch": ["wotch"],
  "mirror": ["miwwor"],
  "camera": ["camewa"],
  "keyboard": ["keyboawd"],
  "mouse": ["mowse"],
  "screen": ["scween"],
  "charger": ["chawgew"],
  "headphones": ["headphownes"],
  "earphones": ["eawphones"],

  // --- Animals ---
  "puppy": ["puppie"],
  "puppies": ["puppiez"],
  "kitten": ["kitteh"],
  "kitty": ["kitteh"],
  "kitties": ["kittehs"],
  "bunny": ["bunbun"],
  "rabbit": ["wabbit"],
  "duck": ["ducc"],
  "duckling": ["duckie"],
  "bird": ["birb"],
  "birds": ["birbs"],
  "fish": ["feshie"],
  "frog": ["fwog"],
  "mouse": ["mousie"],
  "hamster": ["hammy"],
  "panda": ["pandaah"],
  "penguin": ["pengu"],
  "fox": ["fowx"],
  "wolf": ["wuff"],
  "lion": ["wion"],
  "tiger": ["tiggy"],
  "monkey": ["monkee"],
  "chicken": ["chickie"],

  // --- Nature ---
  "tree": ["twee"],
  "trees": ["twees"],
  "grass": ["gwass"],
  "leaf": ["weaf"],
  "leaves": ["weaves"],
  "plant": ["pwant"],
  "plants": ["pwants"],
  "garden": ["gawden"],
  "rose": ["wose"],
  "roses": ["woses"],
  "rainbow": ["wainbow"],
  "cloud": ["cwoud"],
  "clouds": ["cwouds"],
  "wind": ["wynd"],
  "storm": ["stawrm"],
  "fire": ["fiyah"],
  "waterfall": ["watewfaw"],
  "river": ["wivew"],
  "lake": ["wake"],
  "mountain": ["mountie"],

  // --- Food ---
  "apple": ["appwe"],
  "banana": ["bananuh"],
  "orange": ["owange"],
  "strawberry": ["stawbewwy"],
  "strawberries": ["stawbewwies"],
  "grape": ["gwape"],
  "grapes": ["gwapes"],
  "watermelon": ["watewmewon"],
  "melon": ["mewon"],
  "peach": ["peachie"],
  "chocolate": ["choccy"],
  "icecream": ["ice creamm"],
  "ice": ["icy"],
  "sugar": ["shugah"],
  "salt": ["sawt"],
  "pizza": ["pizzuh"],
  "burger": ["burgie"],
  "fries": ["fwiess"],
  "noodles": ["noodlez"],
  "rice": ["wice"],
  "soup": ["soop"],
  "sandwich": ["sandwicc"],
  "cheese": ["cheesie"],
  "milk": ["miwk"],
  "juice": ["juicy"],

  // --- Emotions ---
  "excited": ["excyted"],
  "exciting": ["excitingg"],
  "happy": ["happie"],
  "happier": ["happierie"],
  "sad": ["saddie"],
  "angry": ["angwy"],
  "upset": ["upsetti"],
  "confused": ["confuzzled"],
  "confusing": ["confuzzing"],
  "embarrassed": ["embawassed"],
  "embarrassing": ["embawassing"],
  "shy": ["shyyy"],
  "nervous": ["newvous"],
  "comfortable": ["comfy"],
  "uncomfortable": ["uncomfy"],
  "lonely": ["wonewy"],
  "loneliness": ["wonewiness"],
  "proud": ["pwoud"],
  "surprised": ["suwpwised"],
  "surprising": ["suwpwising"],
  "confident": ["confydent"],
  "calm": ["cawm"],
  "peaceful": ["peacefuw"],
  "excited": ["excyted"],
  "worried": ["wowwied"],

  // --- Time ---
  "minute": ["minutie"],
  "minutes": ["minuties"],
  "hour": ["howr"],
  "hours": ["howrs"],
  "second": ["secund"],
  "seconds": ["secunds"],
  "monday": ["mondayy"],
  "tuesday": ["tuesdai"],
  "wednesday": ["wednesdayy"],
  "thursday": ["thursdai"],
  "friday": ["fridai"],
  "saturday": ["saturdai"],
  "sunday": ["sundai"],
  "week": ["weekie"],
  "weeks": ["weeksie"],
  "month": ["monfie"],
  "months": ["monfs"],
  "tonight": ["tonighty"],
  "morning": ["mowning"],
  "afternoon": ["aftewnoon"],
  "evening": ["eveningg"],

  // --- Internet / texting ---
  "online": ["onwline"],
  "offline": ["offwine"],
  "username": ["usewname"],
  "account": ["accownt"],
  "profile": ["pwofile"],
  "website": ["websyte"],
  "link": ["winc"],
  "download": ["downwoad"],
  "upload": ["upwoad"],
  "follow": ["fowwow"],
  "followers": ["fowwowews"],
  "following": ["fowwowing"],
  "comment": ["commentie"],
  "comments": ["commenties"],
  "like": ["wike"],
  "likes": ["wikes"],
  "subscribe": ["subscwibe"],
  "subscribed": ["subscwibed"],
  "notification": ["notif"],
  "notifications": ["notifs"],
  "message": ["mssg"],
  "text": ["tecc"],
  "typing": ["typin"],
  "chat": ["chatt"],
  "discord": ["discowd"],
  "youtube": ["youtoob"],
  "video": ["viddy"],
  "stream": ["stweam"],
  "streaming": ["stweaming"],

  // --- Gaming ---
  "player": ["playah"],
  "players": ["playahs"],
  "level": ["wevel"],
  "levels": ["wevels"],
  "gameplay": ["gamepway"],
  "character": ["chawacter"],
  "characters": ["chawacters"],
  "enemy": ["enemie"],
  "enemies": ["enemiez"],
  "boss": ["bossie"],
  "monster": ["monstaw"],
  "quest": ["qwest"],
  "quests": ["qwests"],
  "mission": ["mishun"],
  "missions": ["mishuns"],
  "win": ["winn"],
  "winning": ["winnin"],
  "lose": ["woose"],
  "lost": ["wost"],
  "score": ["scowe"],
  "highscore": ["highscowe"],
  "button": ["buttonie"],
  "buttons": ["buttonies"],
  "keyboard": ["keyboawd"],
  "controller": ["contwowwew"],

  // --- Cute filler words ---
  "reallyyy": ["weawlyyy"],
  "literally": ["litewally"],
  "literallyyy": ["litewawwyyy"],
  "honestly": ["honestwie"],
  "seriously": ["sewiouswie"],
  "definitely": ["definitwie"],
  "probably": ["pwobably"],
  "maybe": ["maybee"],
  "actually": ["actuawwy"],
  "basically": ["basicawwy"],
  "totally": ["totawwy"],
  "absolutely": ["absowutewy"],
  "completely": ["compwetewy"],
  "especially": ["especiawwy"],
  "finally": ["finawwy"],
  "literally": ["litewally"],
  "normally": ["nowmawwy"],
  "quickly": ["quickwie"],
  "slowly": ["swowwy"],
  "easily": ["easiwy"],
  "probably": ["pwobabwy"],
  "definitely": ["definitwy"],
  "always": ["awwaysss"],
  "sometimes": ["sumtimes"],
  "never": ["nevaa"],
  "forever": ["fowevew"],
  "ever": ["evew"],
  "again": ["agen"],
  "already": ["awweady"],
  "almost": ["awmost"],
  "enough": ["enuff"],
  "especially": ["especiawwy"],
  // --- MASSIVE WORD EXPANSION ---

  // Common verbs
  "accept": ["accewp"],
  "achieve": ["achievee"],
  "add": ["addd"],
  "agree": ["agwee"],
  "allow": ["awwow"],
  "appear": ["appeaw"],
  "arrive": ["awrive"],
  "avoid": ["avoyd"],
  "become": ["becom"],
  "begin": ["beginn"],
  "belong": ["bewong"],
  "break": ["bweak"],
  "breathe": ["bweathe"],
  "breathe": ["bweaf"],
  "build": ["buiwd"],
  "burn": ["buwrn"],
  "buy": ["bui"],
  "carry": ["cawwy"],
  "catch": ["catchie"],
  "celebrate": ["cewebwate"],
  "check": ["checc"],
  "clean": ["cwean"],
  "climb": ["cwimb"],
  "collect": ["cowwect"],
  "compare": ["compawe"],
  "complete": ["compwete"],
  "consider": ["considew"],
  "create": ["cweate"],
  "cross": ["cwoss"],
  "cry": ["cwy"],
  "cut": ["cutt"],
  "decide": ["decidie"],
  "describe": ["descwibe"],
  "discover": ["discovew"],
  "discuss": ["discuzz"],
  "draw": ["dwaw"],
  "drop": ["dwop"],
  "earn": ["eawn"],
  "enter": ["entah"],
  "escape": ["escaype"],
  "exist": ["existie"],
  "expect": ["expectie"],
  "explain": ["explainie"],
  "fall": ["faww"],
  "feel": ["feew"],
  "fill": ["fiww"],
  "finish": ["finishe"],
  "fix": ["fixx"],
  "forget": ["fowget"],
  "forgive": ["fowgive"],
  "freeze": ["fweeze"],
  "get": ["getty"],
  "grab": ["gwab"],
  "grow": ["gwow"],
  "guess": ["gwess"],
  "happen": ["happun"],
  "hate": ["hatie"],
  "hide": ["hidey"],
  "imagine": ["imaginee"],
  "improve": ["impwove"],
  "include": ["incwude"],
  "invite": ["inviete"],
  "join": ["joyn"],
  "keep": ["kweep"],
  "kick": ["kicc"],
  "kill": ["kiww"],
  "knock": ["knocc"],
  "laugh": ["waugh"],
  "learn": ["weawn"],
  "leave": ["weave"],
  "lend": ["wend"],
  "lift": ["wift"],
  "lock": ["wocc"],
  "lose": ["woose"],
  "love": ["wuv"],
  "manage": ["managie"],
  "matter": ["mattah"],
  "measure": ["measuwe"],
  "mention": ["menschun"],
  "notice": ["noticie"],
  "offer": ["offah"],
  "order": ["owder"],
  "organize": ["owganize"],
  "own": ["owwn"],
  "pass": ["passie"],
  "pick": ["picc"],
  "plan": ["pwan"],
  "practice": ["pwactice"],
  "prepare": ["pwepare"],
  "print": ["pwint"],
  "protect": ["pwotect"],
  "prove": ["pwove"],
  "pull": ["puww"],
  "push": ["pushie"],
  "reach": ["weach"],
  "receive": ["weceive"],
  "recognize": ["wecognize"],
  "relax": ["wewax"],
  "remain": ["wemayn"],
  "remove": ["wemove"],
  "repeat": ["wepeat"],
  "replace": ["wepwace"],
  "reply": ["weply"],
  "return": ["wetewn"],
  "save": ["saive"],
  "search": ["seawch"],
  "seem": ["seemie"],
  "send": ["sendie"],
  "shake": ["shakey"],
  "share": ["shawe"],
  "shoot": ["shootie"],
  "shout": ["showt"],
  "show": ["showw"],
  "sign": ["sygn"],
  "solve": ["sowve"],
  "spend": ["spendie"],
  "stand": ["stawnd"],
  "start": ["stawt"],
  "steal": ["steawl"],
  "stick": ["sticc"],
  "study": ["studie"],
  "succeed": ["succeeed"],
  "suggest": ["suggewst"],
  "support": ["suppowt"],
  "survive": ["survieve"],
  "teach": ["teech"],
  "throw": ["frow"],
  "touch": ["touchie"],
  "travel": ["twavew"],
  "treat": ["tweat"],
  "turn": ["tewn"],
  "understand": ["undewstand"],
  "unlock": ["unwock"],
  "visit": ["visity"],
  "wake": ["waik"],
  "wear": ["weaw"],
  "win": ["winn"],
  "wish": ["wishie"],
  "wonder": ["wondah"],
  "worry": ["wowwy"],

  // More common nouns
  "address": ["addwess"],
  "airport": ["aiwpowt"],
  "animal": ["animaw"],
  "answer": ["answew"],
  "apartment": ["apawtment"],
  "area": ["awea"],
  "arm": ["awm"],
  "art": ["awt"],
  "attention": ["attenshun"],
  "background": ["backgwound"],
  "ball": ["baw"],
  "bath": ["baf"],
  "bedroom": ["bedwoom"],
  "beginning": ["beginnin"],
  "box": ["bocc"],
  "bridge": ["bwidge"],
  "building": ["buiwding"],
  "bus": ["bussie"],
  "camera": ["camewa"],
  "camp": ["campie"],
  "carpet": ["cawpet"],
  "center": ["centah"],
  "chance": ["chancee"],
  "city": ["citii"],
  "classroom": ["cwasswoom"],
  "clue": ["cwoo"],
  "code": ["cowie"],
  "color": ["cowow"],
  "corner": ["cowneh"],
  "country": ["countwy"],
  "cover": ["covah"],
  "crowd": ["cwowd"],
  "customer": ["customah"],
  "danger": ["dangah"],
  "date": ["datee"],
  "decision": ["decishun"],
  "direction": ["diwection"],
  "dream": ["dweam"],
  "example": ["exampwe"],
  "experience": ["expewience"],
  "family": ["famiwy"],
  "father": ["fafah"],
  "father": ["daddy"],
  "feeling": ["feewing"],
  "film": ["fiwm"],
  "finger": ["fingah"],
  "floor": ["fwoor"],
  "food": ["fud"],
  "form": ["fowm"],
  "friendship": ["fwiendship"],
  "future": ["futuwe"],
  "gift": ["gifty"],
  "group": ["gwoup"],
  "hair": ["haiw"],
  "head": ["headie"],
  "heart": ["heawt"],
  "history": ["histowy"],
  "idea": ["ideya"],
  "information": ["infowmation"],
  "internet": ["intewnet"],
  "job": ["jobbie"],
  "journey": ["jouwney"],
  "kind": ["kynd"],
  "language": ["wanguage"],
  "lesson": ["wesson"],
  "letter": ["wetter"],
  "life": ["wife"],
  "line": ["wine"],
  "list": ["wist"],
  "location": ["wocation"],
  "luck": ["wuck"],
  "machine": ["machinee"],
  "map": ["mappie"],
  "memory": ["memowy"],
  "message": ["mssg"],
  "mistake": ["mistakey"],
  "moment": ["mowment"],
  "name": ["naime"],
  "number": ["numbah"],
  "object": ["objec"],
  "opinion": ["opinyun"],
  "option": ["opshun"],
  "page": ["paige"],
  "paper": ["papah"],
  "parent": ["pawent"],
  "person": ["pewson"],
  "place": ["pwaice"],
  "point": ["poynt"],
  "power": ["powah"],
  "problem": ["pwoblem"],
  "reason": ["weason"],
  "relationship": ["welationship"],
  "result": ["wesult"],
  "school": ["schoow"],
  "secret": ["secwet"],
  "side": ["syde"],
  "signal": ["signaw"],
  "situation": ["situashun"],
  "sound": ["sownd"],
  "space": ["spacie"],
  "street": ["stweet"],
  "subject": ["subjec"],
  "team": ["teem"],
  "thought": ["fought"],
  "town": ["townie"],
  "traffic": ["twafic"],
  "train": ["twain"],
  "trip": ["twip"],
  "truth": ["twuth"],
  "video": ["vidyo"],
  "voice": ["voyce"],
  "weather": ["weafah"],
  "window": ["windoh"],
  "word": ["wowd"],
  "world": ["wowld"],
  "year": ["yeaw"],

  // Adjectives
  "able": ["abye"],
  "alive": ["awive"],
  "alone": ["awone"],
  "angry": ["angwy"],
  "available": ["avaiwable"],
  "aware": ["awawe"],
  "bad": ["baddie"],
  "basic": ["baasic"],
  "better": ["bettah"],
  "black": ["bwack"],
  "blue": ["bwoo"],
  "bright": ["bwight"],
  "broken": ["bwoken"],
  "brown": ["bwown"],
  "busy": ["bussie"],
  "careful": ["caweful"],
  "cheap": ["cheepie"],
  "clear": ["cweaw"],
  "clever": ["clevah"],
  "close": ["cwose"],
  "comfortable": ["comfie"],
  "confused": ["confuzzled"],
  "correct": ["cowwect"],
  "dangerous": ["dangewous"],
  "dark": ["dawk"],
  "dead": ["ded"],
  "different": ["diffewent"],
  "difficult": ["diffycult"],
  "easy": ["eazie"],
  "empty": ["emptie"],
  "famous": ["famouss"],
  "fast": ["fastie"],
  "favorite": ["favowite"],
  "free": ["fwee"],
  "fresh": ["fwesh"],
  "full": ["fuww"],
  "funny": ["funnee"],
  "gentle": ["jentle"],
  "giant": ["jaiant"],
  "golden": ["gowden"],
  "green": ["gween"],
  "hard": ["hawd"],
  "healthy": ["heawthy"],
  "heavy": ["heavie"],
  "high": ["hai"],
  "honest": ["honestie"],
  "hot": ["hottie"],
  "huge": ["huggie"],
  "important": ["impowtant"],
  "interesting": ["intewesting"],
  "kind": ["kynd"],
  "large": ["warge"],
  "late": ["waite"],
  "light": ["wight"],
  "loud": ["wowd"],
  "lucky": ["wucky"],
  "main": ["mayn"],
  "modern": ["modewn"],
  "natural": ["natuwaw"],
  "new": ["nyu"],
  "normal": ["nowmaw"],
  "old": ["owd"],
  "perfect": ["pewfect"],
  "pink": ["pinc"],
  "popular": ["popuwaw"],
  "possible": ["possibwe"],
  "powerful": ["powahful"],
  "quick": ["quicc"],
  "quiet": ["quiety"],
  "ready": ["weady"],
  "real": ["weal"],
  "red": ["wed"],
  "safe": ["saife"],
  "serious": ["sewious"],
  "short": ["showt"],
  "simple": ["simpwe"],
  "slow": ["swow"],
  "soft": ["sofft"],
  "special": ["speciaw"],
  "strong": ["stwong"],
  "stupid": ["stoopid"],
  "tall": ["taww"],
  "tiny": ["tinye"],
  "tough": ["tuffie"],
  "ugly": ["ugwie"],
  "unique": ["uniquie"],
  "warm": ["wawm"],
  "weak": ["weec"],
  "white": ["whyte"],
  "wild": ["wiwd"],
  "wise": ["wyse"],
  "wrong": ["wong"],

  // Adverbs / connectors
  "again": ["agen"],
  "also": ["awso"],
  "always": ["awways"],
  "anymore": ["anymoaw"],
  "anyway": ["anywai"],
  "apparently": ["appawewtly"],
  "around": ["awound"],
  "basically": ["basicawwy"],
  "carefully": ["cawefuwwy"],
  "certainly": ["cewtainwy"],
  "clearly": ["cweawwy"],
  "completely": ["compwetewy"],
  "definitely": ["definitwy"],
  "especially": ["especiawwy"],
  "exactly": ["exactwie"],
  "finally": ["finawwy"],
  "honestly": ["honestwie"],
  "hopefully": ["hopefuwwy"],
  "however": ["howevew"],
  "immediately": ["immediatwy"],
  "instead": ["insted"],
  "literally": ["litewally"],
  "maybe": ["maybee"],
  "mostly": ["mostwy"],
  "normally": ["nowmawwy"],
  "obviously": ["obviowwy"],
  "often": ["offun"],
  "probably": ["pwobably"],
  "quickly": ["quickwie"],
  "really": ["weawwy"],
  "seriously": ["sewiouswie"],
  "simply": ["simpwy"],
  "slowly": ["swowwy"],
  "sometimes": ["sumtimes"],
  "still": ["stiww"],
  "suddenly": ["suddenwy"],
  "surely": ["shurely"],
  "together": ["togethah"],
  "totally": ["totawwy"],
  "usually": ["usuawwy"],

  // Question words
  "who": ["hoo"],
  "whose": ["hoose"],
  "whom": ["whommy"],
  "which": ["wich"],
  "where": ["wew"],
  "whenever": ["whenevah"],
  "wherever": ["wewevah"],
  "whatever": ["watevah"],
  "whoever": ["hooveh"],
  "why": ["whyyy"],
  "how": ["howww"],
  "when": ["wen"],
  "what": ["wut"],

  // Pronouns
  "he": ["heh"],
  "him": ["himmie"],
  "his": ["hizz"],
  "she": ["shee"],
  "her": ["hurr"],
  "hers": ["hersie"],
  "they": ["dey"],
  "them": ["dem"],
  "their": ["deir"],
  "theirs": ["deirs"],
  "we": ["wee"],
  "us": ["ussie"],
  "our": ["owr"],
  "ours": ["ows"],
  "me": ["mee"],
  "mine": ["mynie"],
  "myself": ["myshelf"],
  "yourself": ["yuwself"],
  "ourselves": ["owrselves"],
  "themselves": ["demselves"],

  // Numbers
  "one": ["wun"],
  "two": ["twu"],
  "three": ["fwee"],
  "four": ["fow"],
  "five": ["fivie"],
  "six": ["sicc"],
  "seven": ["sevun"],
  "eight": ["eighty"],
  "nine": ["nyne"],
  "ten": ["tenn"],
  "hundred": ["hundwed"],
  "thousand": ["fousand"],
  "million": ["millyun"],

  // School
  "student": ["studunt"],
  "students": ["studunts"],
  "teacher": ["teachew"],
  "teachers": ["teachews"],
  "class": ["cwass"],
  "classes": ["cwasses"],
  "lesson": ["wesson"],
  "lessons": ["wessons"],
  "homework": ["howmework"],
  "assignment": ["assignmunt"],
  "assignments": ["assignmunts"],
  "project": ["pwject"],
  "projects": ["pwjects"],
  "exam": ["egzam"],
  "exams": ["egzams"],
  "test": ["testie"],
  "tests": ["testies"],
  "question": ["qwestion"],
  "questions": ["qwestions"],
  "answer": ["answew"],
  "answers": ["answews"],
  "book": ["bookie"],
  "books": ["bookies"],
  "notebook": ["notebookie"],
  "notes": ["noties"],
  "pen": ["penne"],
  "pencil": ["pensil"],
  "eraser": ["ewasew"],
  "ruler": ["wulew"],
  "uniform": ["unifowm"],
  "break": ["bweak"],
  "recess": ["wecess"],
  "principal": ["pwincipaw"],

  // Technology
  "technology": ["technowogy"],
  "device": ["devyce"],
  "computer": ["compuwter"],
  "laptop": ["waptop"],
  "tablet": ["tabwet"],
  "phone": ["fonee"],
  "screen": ["scween"],
  "keyboard": ["keyboawd"],
  "mouse": ["mowse"],
  "charger": ["chawgew"],
  "battery": ["battewy"],
  "internet": ["intewnet"],
  "website": ["websyte"],
  "browser": ["bwowser"],
  "application": ["appwication"],
  "app": ["appie"],
  "program": ["pwogram"],
  "programming": ["pwogramming"],
  "coding": ["codingg"],
  "developer": ["devewoper"],
  "software": ["softwawe"],
  "hardware": ["hawdware"],
  "file": ["fiwe"],
  "folder": ["fowder"],
  "download": ["downwoad"],
  "upload": ["upwoad"],
  "install": ["instaww"],
  "update": ["updaite"],
  "settings": ["settins"],
  "password": ["passwod"],
  "username": ["usewname"],

  // More cute slang
  "bro": ["bwo", "bwooo"],
  "bruh": ["bwuh"],
  "dude": ["dudee"],
  "man": ["mannn"],
  "girl": ["gurl", "girlie"],
  "boy": ["boii", "boi"],
  "best": ["bestie"],
  "bestfriend": ["bestie"],
  "bestfriend": ["bestiee"],
  "friend": ["fwiend"],
  "friends": ["fwiends"],
  "buddy": ["buddie"],
  "pal": ["pallie"],
  "guys": ["guyss"],
  "everyone": ["evewyone"],
  "someone": ["sumone"],
  "anyone": ["anywun"],
  "nobody": ["nobodie"],
  "somebody": ["sumbody"],
  "everybody": ["evewybody"],

  // Cute reactions
  "wow": ["woww", "woahhh"],
  "woah": ["woaaah"],
  "omg": ["omggg"],
  "oh": ["ohhh"],
  "ohh": ["ohhhh"],
  "aww": ["awww"],
  "oops": ["oopssie"],
  "oopsie": ["oopsiee"],
  "yay": ["yayy", "yippie"],
  "yippee": ["yippieee"],
  "hehe": ["hehehe"],
  "hmm": ["hmmm"],
  "huh": ["huhh"],
  "uh": ["uhhh"],
  "uhh": ["uhhhh"],
  "hmm": ["hmmmm"],
  "lol": ["lolll"],
  "lmao": ["lmaoo"],
  "haha": ["hehe"],
  "hahaha": ["hehehe"],
  "nope": ["nopee", "nupe"],
  "nah": ["nuh"],
  "yep": ["yeppie"],
  "yup": ["yuppie"],
  "yes": ["yesh"],
  "okay": ["okie", "oki"],

  // Extra cute endings
  "please": ["pwease", "pweasee", "pweaseee"],
  "thanks": ["thankies", "fankies"],
  "thank": ["thankies"],
  "sorry": ["sowwy", "sowwie"],
  "goodnight": ["nighty", "nighty night"],
  "goodbye": ["byebye", "bai bai"],
  "welcome": ["welcum", "welcomie"],
  "hello": ["hewwo", "hewwooo"],
  "hi": ["hii", "hiiii"],
  "hey": ["heyyy", "haii"],
  "bye": ["byee", "baii"],
  "good": ["gud", "gudd"],
  "great": ["gweat", "gweaat"],
  "awesome": ["awesomee", "awesomesauce"],
  "amazing": ["amazingg", "amaziing"],
  "perfect": ["pewfect", "pewfecttt"],
  "beautiful": ["beautifuw", "beautifuwl"],
  "cute": ["cutee", "cutie"],
  "pretty": ["pwetty", "pwettyy"],
  "adorable": ["adowable", "adowbs"],
  "funny": ["funnee", "funni"],
  "silly": ["siwwy", "silli"],
  "weird": ["weiwd", "weirdo"],
  "crazy": ["cwazy", "cwazyy"],

  // --- Extra sentence-friendly words ---
  "actually": ["actuawwy"],
  "basically": ["basicawwy"],
  "definitely": ["definitwy"],
  "probably": ["pwobably"],
  "literally": ["litewally"],
  "seriously": ["sewiouswie"],
  "honestly": ["honestwie"],
  "obviously": ["obviowwy"],
  "apparently": ["appawewtly"],
  "hopefully": ["hopefuwwy"],
  "certainly": ["cewtainwie"],
  "completely": ["compwetewy"],
  "absolutely": ["absowutewy"],
  "especially": ["especiawwy"],
  "normally": ["nowmawwy"],
  "definitely": ["definitwie"],
  "probably": ["pwobabwy"],
  "totally": ["totawwy"],
  "literally": ["litewally"],
  "finally": ["finawwy"],
  "currently": ["cuwwentwy"],
  "usually": ["usuawwy"],
  "recently": ["wecentwy"],
  "exactly": ["exactwie"],
  "almost": ["awmost"],
  "already": ["awweady"],
  "together": ["togethah"],
  "forever": ["fowevew"],
  "anywhere": ["anywewe"],
  "everywhere": ["evewywewe"],
  "somewhere": ["sumwewe"],
  "nowhere": ["nowewe"],
  "anyway": ["anywai"],
  "whatever": ["watevah"],
  "whenever": ["whenevah"],
  "wherever": ["wewevah"],
  "however": ["howevah"],
};

// UwU mode: additional replacement layer (r/l -> w, th -> d, etc.) applied on top when enabled
function applyUwuTransform(word) {
  let result = word;
  // r/l -> w (skip if already handled by dictionary, this is a light general pass)
  result = result.replace(/[rl]/g, (m) => (m === m.toUpperCase() ? "W" : "w"));
  return result;
}

// ---- Cute Mode: higher-priority word swaps (baby-talk / texting slang) ----
// These override the base WORD_MAP when Cute Mode is enabled, since they're
// punchier/cuter takes on the same words (e.g. "no" -> "nyo" instead of "nooo").
const CUTE_MODE_MAP = {
  "no": ["nyo", "nuu"],
  "give": ["gimme"],
  "want": ["wan wan", "wanna"],
  "kiss": ["muah", "kissy"],
  "hug": ["huggo"],
  "yes": ["yesy", "yuup"],
  "hello": ["hiiii"],
  "hi": ["hiiii"],
  "bye": ["byebye", "byee"],
  "good": ["gudd"],
  "morning": ["mowning~"],
  "night": ["nini", "nighty-night"],
  "friend": ["fwendo"],
  "stop": ["stahp"],
  "please": ["pweety pwease"],
  "love": ["wuv"],
  "my": ["mai mai"],
  "cat": ["meow-meow"],
  "dog": ["woof-woof"],
  "happy": ["happeh"],
  "sad": ["sappy sad"],
  "tired": ["sweepies"],
  "hungry": ["hangwy hehe"],
  "food": ["nomnom"],
  "eat": ["nom"],
  "cute": ["cutesy-wootsy"],
  "baby": ["babeh"],
  "sorry": ["sowwy sowwy"],
  "thanks": ["fank u"],
  "yeah": ["yuh-huh"],
  "okay": ["okie-dokie"]
};

// Words that should stretch their last vowel/letter for emphasis at higher cuteness
const STRETCHABLE = new Set(["so", "no", "why", "please", "pwease", "cute", "love", "luv", "hi", "yes", "yesh", "please", "big", "wow", "omg"]);

// Occasional cute suffix/emoji additions (used sparingly, tied to cuteness level)
const CUTE_SUFFIXES = {
  3: [" hehe", " ✨"],
  4: [" :3", " hehe", " uwu"],
  5: [" 🥺", " :3", " uwu", " ♡"]
};

const UWU_SUFFIXES = [" uwu", " owo", " >w<", " (◕‿◕)", " ~", " nya~", " x3", " OwO", " rawr~", " (˶ᵔ ᵕ ᵔ˶)"];
const UWU_FACES = ["(◕‿◕)", ">w<", "uwu", "owo", "^w^", "x3", "nya~"];
const UWU_REPLACEMENTS = {
  "hey": "hewwo",
  "yeah": "yea~",
  "cool": "cuwl",
  "wow": "woahh",
  "no": "nu",
  "not": "nawt"
};

const FLIRTY_PREFIXES = ["hey cutie, ", "well well, ", "heyy~ ", "mmm, ", "oh? ", "look who it is, "];
const FLIRTY_SUFFIXES = [" 😏", " babe", " cutie", " ;)", " hehe~", " you're trouble", " cheeky", " 😘", " stop being so cute", " I like that"];
const FLIRTY_REPLACEMENTS = {
  "hi": "well hey there",
  "hello": "well hey there",
  "you": "youuu",
  "yes": "mmm yes",
  "come": "come closer"
};

const SEDUCTIVE_SUFFIXES = [" mmh~", " darling...", " ;)", " you know you want to~", " careful now...", " don't tease me", " closer...", " 🔥"];
const SEDUCTIVE_REPLACEMENTS = {
  "hi": "well hello there",
  "hello": "well hello there",
  "yes": "mmh yes",
  "come": "comee~",
  "please": "pleaseee~",
  "you": "youuu~",
  "want": "cravee",
  "now": "right noww~",
  "stop": "don't stop"
};

// Word pairs where a SPECIFIC replacement of the first word already implies the
// second word, so the second word should be dropped (avoids "gimme me"). Keyed
// by the lowercase word, value is { impliedWord, onlyForReplacement } — the skip
// only triggers if the replacement that actually fired matches onlyForReplacement,
// so generic dictionary swaps like "give" -> "gib" don't accidentally eat "me".
const REDUNDANT_FOLLOWERS = {
  "give": { impliedWord: "me", onlyForReplacement: "gimme" },
  "come": { impliedWord: "here", onlyForReplacement: "comee~" }
};

// ---- Utility: seeded-ish randomness helper ----
function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function chance(probability) {
  return Math.random() < probability;
}

// ---- Capitalization helpers ----
function matchCase(original, replacement) {
  if (original === original.toUpperCase() && original !== original.toLowerCase()) {
    return replacement.toUpperCase();
  }
  if (original[0] === original[0].toUpperCase() && original[0] !== original[0].toLowerCase()) {
    return replacement.charAt(0).toUpperCase() + replacement.slice(1);
  }
  return replacement;
}

// ---- Stretch a word by repeating its last character ----
function stretchWord(word, intensity) {
  const lastChar = word.slice(-1);
  const extra = lastChar.repeat(intensity);
  return word + extra;
}

// ---- Core translation logic ----
// Replacement priority (highest wins): Seductive > Flirty > Cute Mode > UwU dictionary > base dictionary.
// Only one of these ever fires per word, so combining toggles never corrupts a single word —
// modes instead layer through stretching, the shared suffix pool, and the flirty prefix.
function translateText(input, options) {
  const { cutenessLevel, uwuMode, flirtyMode, seductiveMode, cuteMode } = options;

  if (!input) return "";

  const tokenRegex = /([A-Za-z']+)|([^A-Za-z']+)/g;
  const tokens = input.match(tokenRegex) || [];

  const outputTokens = [];
  let skipNextWordToken = false;

  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];

    if (!/^[A-Za-z']+$/.test(token)) {
      outputTokens.push(token);
      continue;
    }

    const lowerWord = token.toLowerCase();

    // If the previous word's replacement already implied this word (e.g. "give"
    // became "gimme", which already means "give me"), drop this redundant word
    // but keep it if it doesn't match what we expected (safety check).
    if (skipNextWordToken === lowerWord) {
      skipNextWordToken = false;
      continue;
    }
    skipNextWordToken = false;

    let replacement = null;
    let handledBySpecialMode = false;

    if (seductiveMode && SEDUCTIVE_REPLACEMENTS.hasOwnProperty(lowerWord)) {
      replacement = SEDUCTIVE_REPLACEMENTS[lowerWord];
      handledBySpecialMode = true;
    } else if (flirtyMode && FLIRTY_REPLACEMENTS.hasOwnProperty(lowerWord)) {
      replacement = FLIRTY_REPLACEMENTS[lowerWord];
      handledBySpecialMode = true;
    } else if (cuteMode && CUTE_MODE_MAP.hasOwnProperty(lowerWord)) {
      replacement = pick(CUTE_MODE_MAP[lowerWord]);
      handledBySpecialMode = true;
    } else if (uwuMode && UWU_REPLACEMENTS.hasOwnProperty(lowerWord)) {
      replacement = UWU_REPLACEMENTS[lowerWord];
      handledBySpecialMode = true;
    } else if (WORD_MAP.hasOwnProperty(lowerWord)) {
      const opts = WORD_MAP[lowerWord];
      replacement = pick(opts);
    }

    let finalWord = replacement !== null ? matchCase(token, replacement) : token;

    // UwU mode: light r/l -> w pass, but only on words untouched by any replacement,
    // so it never mangles a multi-word phrase like "well hello there" or a
    // special-mode word that already carries its own spelling (e.g. "gimme").
    if (uwuMode && replacement === null && lowerWord.length > 2 && /[rl]/i.test(finalWord)) {
      if (chance(0.6)) {
        finalWord = applyUwuTransform(finalWord);
      }
    }

    // Words already rewritten by a special mode (seductive/flirty/cute/uwu replacement)
    // carry their own emphasis already, so they skip the generic stretch pass —
    // this is what previously caused doubled-up stretching like "pleaseee~~~~".
    const stretchCheckWord = (replacement !== null ? replacement : lowerWord);

    if (!handledBySpecialMode && (STRETCHABLE.has(stretchCheckWord) || STRETCHABLE.has(lowerWord))) {
      let stretchProbability = 0;
      let intensity = 1;

      switch (cutenessLevel) {
        case 1:
          stretchProbability = 0;
          break;
        case 2:
          stretchProbability = 0.25;
          intensity = 1;
          break;
        case 3:
          stretchProbability = 0.45;
          intensity = 2;
          break;
        case 4:
          stretchProbability = 0.6;
          intensity = 2;
          break;
        case 5:
          stretchProbability = 0.75;
          intensity = 3;
          break;
      }

      if (stretchProbability > 0 && chance(stretchProbability)) {
        finalWord = stretchWord(finalWord, intensity);
      }
    }

    outputTokens.push(finalWord);

    // If this word had a replacement AND that specific replacement is known to
    // already imply the next word (e.g. "gimme" implies "me"), mark the following
    // word to be skipped. Generic dictionary swaps like "give" -> "gib" don't
    // qualify, so plain "give me" still keeps "me".
    if (replacement !== null && REDUNDANT_FOLLOWERS.hasOwnProperty(lowerWord)) {
      const rule = REDUNDANT_FOLLOWERS[lowerWord];
      if (replacement === rule.onlyForReplacement) {
        skipNextWordToken = rule.impliedWord;
        if (i + 2 < tokens.length && !/^[A-Za-z']+$/.test(tokens[i + 1]) && tokens[i + 2].toLowerCase() === skipNextWordToken) {
          i += 1; // consume the whitespace token between the two words too
        }
      }
    }
  }

  let result = outputTokens.join("");

  // Build one combined suffix pool from every active mode, instead of running
  // separate passes (which used to stack multiple suffixes onto the same
  // sentence and produce garbled output when several toggles were on at once).
  let combinedSuffixPool = [];
  if (cutenessLevel >= 3) {
    combinedSuffixPool = combinedSuffixPool.concat(CUTE_SUFFIXES[cutenessLevel] || []);
  }
  if (cuteMode) {
    combinedSuffixPool = combinedSuffixPool.concat([" hehe", " (˶ᵔ ᵕ ᵔ˶)", " yay"]);
  }
  if (uwuMode) {
    combinedSuffixPool = combinedSuffixPool.concat(UWU_SUFFIXES);
  }
  if (flirtyMode) {
    combinedSuffixPool = combinedSuffixPool.concat(FLIRTY_SUFFIXES);
  }
  if (seductiveMode) {
    combinedSuffixPool = combinedSuffixPool.concat(SEDUCTIVE_SUFFIXES);
  }

  if (combinedSuffixPool.length > 0) {
    // Slightly higher chance with more modes stacked, but capped so it never
    // spams every sentence, and only ONE suffix is ever added per sentence.
    const activeModeCount = (cutenessLevel >= 3 ? 1 : 0) + (cuteMode ? 1 : 0) + (uwuMode ? 1 : 0) + (flirtyMode ? 1 : 0) + (seductiveMode ? 1 : 0);
    const probability = Math.min(0.4, 0.15 + activeModeCount * 0.05);
    result = addOccasionalSuffixes(result, combinedSuffixPool, probability);
  }

  // Flirty prefix is applied at most once for the whole text, not per sentence.
  if (flirtyMode && chance(0.3)) {
    result = pick(FLIRTY_PREFIXES) + result;
  }

  return result;
}

// ---- Add occasional suffixes to some sentences, not all (max one per sentence) ----
function addOccasionalSuffixes(text, suffixPool, probability) {
  if (!suffixPool || suffixPool.length === 0) return text;

  const sentenceRegex = /([^.!?\n]+[.!?]*)/g;
  const parts = text.match(sentenceRegex);
  if (!parts) return text;

  const newParts = parts.map((sentence) => {
    if (sentence.trim().length === 0) return sentence;
    if (chance(probability)) {
      const suffix = pick(suffixPool);
      const trailingPunctMatch = sentence.match(/([.!?]*)\s*$/);
      if (trailingPunctMatch && trailingPunctMatch[1]) {
        const punct = trailingPunctMatch[1];
        const base = sentence.slice(0, sentence.length - punct.length);
        return base + suffix + punct;
      }
      return sentence + suffix;
    }
    return sentence;
  });

  return newParts.join("");
}

// ===========================================
// UI Wiring
// ===========================================

const inputTextEl = document.getElementById("inputText");
const outputTextEl = document.getElementById("outputText");
const charCountEl = document.getElementById("charCount");
const translateBtn = document.getElementById("translateBtn");
const clearBtn = document.getElementById("clearBtn");
const copyBtn = document.getElementById("copyBtn");
const copyStatusEl = document.getElementById("copyStatus");
const autoTranslateToggle = document.getElementById("autoTranslateToggle");
const cutenessSlider = document.getElementById("cutenessSlider");
const cutenessValueEl = document.getElementById("cutenessValue");
const randomizeBtn = document.getElementById("randomizeBtn");
const uwuToggle = document.getElementById("uwuToggle");
const flirtyToggle = document.getElementById("flirtyToggle");
const seductiveToggle = document.getElementById("seductiveToggle");
const cuteModeToggle = document.getElementById("cuteModeToggle");
const themeToggle = document.getElementById("themeToggle");
const settingsToggle = document.getElementById("settingsToggle");
const closeSettings = document.getElementById("closeSettings");
const settingsPanel = document.getElementById("settingsPanel");
const settingsOverlay = document.getElementById("settingsOverlay");

const STORAGE_KEY_CUTENESS = "gfTranslator_cutenessLevel";
const STORAGE_KEY_AUTO = "gfTranslator_autoTranslate";
const STORAGE_KEY_UWU = "gfTranslator_uwu";
const STORAGE_KEY_FLIRTY = "gfTranslator_flirty";
const STORAGE_KEY_SEDUCTIVE = "gfTranslator_seductive";
const STORAGE_KEY_CUTE_MODE = "gfTranslator_cuteMode";
const STORAGE_KEY_THEME = "gfTranslator_theme";

// ---- Load saved settings ----
function loadSettings() {
  const savedCuteness = localStorage.getItem(STORAGE_KEY_CUTENESS);
  if (savedCuteness) {
    cutenessSlider.value = savedCuteness;
    cutenessValueEl.textContent = savedCuteness;
  }

  if (localStorage.getItem(STORAGE_KEY_AUTO) === "true") {
    autoTranslateToggle.checked = true;
  }
  if (localStorage.getItem(STORAGE_KEY_UWU) === "true") {
    uwuToggle.checked = true;
  }
  if (localStorage.getItem(STORAGE_KEY_FLIRTY) === "true") {
    flirtyToggle.checked = true;
  }
  if (localStorage.getItem(STORAGE_KEY_SEDUCTIVE) === "true") {
    seductiveToggle.checked = true;
  }
  if (localStorage.getItem(STORAGE_KEY_CUTE_MODE) === "true") {
    cuteModeToggle.checked = true;
  }

  const savedTheme = localStorage.getItem(STORAGE_KEY_THEME);
  const theme = savedTheme || (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  applyTheme(theme);
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
  localStorage.setItem(STORAGE_KEY_THEME, theme);
}

function updateCharCount() {
  const len = inputTextEl.value.length;
  charCountEl.textContent = `${len} character${len === 1 ? "" : "s"}`;
}

function getOptions() {
  return {
    cutenessLevel: parseInt(cutenessSlider.value, 10),
    cuteMode: cuteModeToggle.checked,
    uwuMode: uwuToggle.checked,
    flirtyMode: flirtyToggle.checked,
    seductiveMode: seductiveToggle.checked
  };
}

function runTranslation() {
  const inputVal = inputTextEl.value;

  if (inputVal.trim().length === 0) {
    outputTextEl.innerHTML = '<span class="placeholder">your cute text will appear here~</span>';
    return;
  }

  const translated = translateText(inputVal, getOptions());
  outputTextEl.textContent = translated;
}

// ---- Settings panel open/close ----
function openSettings() {
  settingsPanel.classList.add("open");
  settingsOverlay.classList.add("visible");
  settingsPanel.setAttribute("aria-hidden", "false");
}

function closeSettingsPanel() {
  settingsPanel.classList.remove("open");
  settingsOverlay.classList.remove("visible");
  settingsPanel.setAttribute("aria-hidden", "true");
}

settingsToggle.addEventListener("click", openSettings);
closeSettings.addEventListener("click", closeSettingsPanel);
settingsOverlay.addEventListener("click", closeSettingsPanel);

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
});

// ---- Event listeners ----
inputTextEl.addEventListener("input", () => {
  updateCharCount();
  if (autoTranslateToggle.checked) {
    runTranslation();
  }
});

translateBtn.addEventListener("click", runTranslation);

clearBtn.addEventListener("click", () => {
  inputTextEl.value = "";
  updateCharCount();
  outputTextEl.innerHTML = '<span class="placeholder">your cute text will appear here~</span>';
  inputTextEl.focus();
});

copyBtn.addEventListener("click", async () => {
  const text = outputTextEl.textContent;
  if (!text || outputTextEl.querySelector(".placeholder")) {
    showCopyStatus("Nothing to copy yet!", false);
    return;
  }

  try {
    await navigator.clipboard.writeText(text);
    showCopyStatus("Copied! ♡", true);
  } catch (err) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
      showCopyStatus("Copied! ♡", true);
    } catch (fallbackErr) {
      showCopyStatus("Copy failed, try manually.", false);
    }
    document.body.removeChild(textarea);
  }
});

function showCopyStatus(message, success) {
  copyStatusEl.textContent = message;
  copyStatusEl.style.color = success ? "#6bb583" : "#e07a7a";
  copyStatusEl.classList.add("show");
  setTimeout(() => {
    copyStatusEl.classList.remove("show");
  }, 1800);
}

autoTranslateToggle.addEventListener("change", () => {
  localStorage.setItem(STORAGE_KEY_AUTO, autoTranslateToggle.checked);
  if (autoTranslateToggle.checked) runTranslation();
});

cutenessSlider.addEventListener("input", () => {
  cutenessValueEl.textContent = cutenessSlider.value;
  localStorage.setItem(STORAGE_KEY_CUTENESS, cutenessSlider.value);
  if (autoTranslateToggle.checked) runTranslation();
});

uwuToggle.addEventListener("change", () => {
  localStorage.setItem(STORAGE_KEY_UWU, uwuToggle.checked);
  if (autoTranslateToggle.checked) runTranslation();
});

flirtyToggle.addEventListener("change", () => {
  localStorage.setItem(STORAGE_KEY_FLIRTY, flirtyToggle.checked);
  if (autoTranslateToggle.checked) runTranslation();
});

seductiveToggle.addEventListener("change", () => {
  localStorage.setItem(STORAGE_KEY_SEDUCTIVE, seductiveToggle.checked);
  if (autoTranslateToggle.checked) runTranslation();
});

cuteModeToggle.addEventListener("change", () => {
  localStorage.setItem(STORAGE_KEY_CUTE_MODE, cuteModeToggle.checked);
  if (autoTranslateToggle.checked) runTranslation();
});

randomizeBtn.addEventListener("click", () => {
  let current = parseInt(cutenessSlider.value, 10);
  const nudge = pick([-1, 0, 0, 1]);
  let newLevel = Math.min(5, Math.max(1, current + nudge));

  cutenessSlider.value = newLevel;
  cutenessValueEl.textContent = newLevel;
  localStorage.setItem(STORAGE_KEY_CUTENESS, newLevel);

  runTranslation();
});

// ---- Init ----
loadSettings();
updateCharCount();
