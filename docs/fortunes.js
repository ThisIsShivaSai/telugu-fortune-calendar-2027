// All fortune wording, as [Telugu, English] pairs. Edit freely.
const F = {
  rasi: [['మేషం','Mesha (Aries)'],['వృషభం','Vrishabha (Taurus)'],['మిథునం','Mithuna (Gemini)'],['కర్కాటకం','Karkataka (Cancer)'],['సింహం','Simha (Leo)'],['కన్య','Kanya (Virgo)'],['తుల','Tula (Libra)'],['వృశ్చికం','Vrischika (Scorpio)'],['ధనుస్సు','Dhanussu (Sagittarius)'],['మకరం','Makara (Capricorn)'],['కుంభం','Kumbha (Aquarius)'],['మీనం','Meena (Pisces)']],
  nak: [['అశ్విని','Aswini'],['భరణి','Bharani'],['కృత్తిక','Krittika'],['రోహిణి','Rohini'],['మృగశిర','Mrigasira'],['ఆర్ద్ర','Ardra'],['పునర్వసు','Punarvasu'],['పుష్యమి','Pushyami'],['ఆశ్లేష','Aslesha'],['మఖ','Makha'],['పుబ్బ','Pubba'],['ఉత్తర','Uttara'],['హస్త','Hasta'],['చిత్త','Chitta'],['స్వాతి','Swati'],['విశాఖ','Visakha'],['అనూరాధ','Anuradha'],['జ్యేష్ఠ','Jyeshtha'],['మూల','Moola'],['పూర్వాషాఢ','Purvashadha'],['ఉత్తరాషాఢ','Uttarashadha'],['శ్రవణం','Sravanam'],['ధనిష్ఠ','Dhanishta'],['శతభిషం','Satabhisham'],['పూర్వాభాద్ర','Purvabhadra'],['ఉత్తరాభాద్ర','Uttarabhadra'],['రేవతి','Revati']],
  tithi: [['పాడ్యమి','Padyami'],['విదియ','Vidiya'],['తదియ','Tadiya'],['చవితి','Chavithi'],['పంచమి','Panchami'],['షష్ఠి','Shashti'],['సప్తమి','Saptami'],['అష్టమి','Ashtami'],['నవమి','Navami'],['దశమి','Dasami'],['ఏకాదశి','Ekadasi'],['ద్వాదశి','Dwadasi'],['త్రయోదశి','Trayodasi'],['చతుర్దశి','Chaturdasi'],['పౌర్ణమి','Pournami'],['అమావాస్య','Amavasya']],
  masam: [['చైత్రం','Chaitram'],['వైశాఖం','Vaisakham'],['జ్యేష్ఠం','Jyeshtham'],['ఆషాఢం','Ashadham'],['శ్రావణం','Sravanam'],['భాద్రపదం','Bhadrapadam'],['ఆశ్వయుజం','Aswayujam'],['కార్తీకం','Kartikam'],['మార్గశిరం','Margasiram'],['పుష్యం','Pushyam'],['మాఘం','Magham'],['ఫాల్గుణం','Phalgunam']],
  month: [['జనవరి','January'],['ఫిబ్రవరి','February'],['మార్చి','March'],['ఏప్రిల్','April'],['మే','May'],['జూన్','June'],['జూలై','July'],['ఆగస్టు','August'],['సెప్టెంబర్','September'],['అక్టోబర్','October'],['నవంబర్','November'],['డిసెంబర్','December']],
  day: [['ఆది','Sun'],['సోమ','Mon'],['మంగళ','Tue'],['బుధ','Wed'],['గురు','Thu'],['శుక్ర','Fri'],['శని','Sat']],
  // by rasi: lucky number, weekday, colour
  luck: [[9,2,'ఎరుపు','Red','#d3202a'],[6,5,'తెలుపు','White','#fff'],[5,3,'ఆకుపచ్చ','Green','#1d8a45'],[2,1,'తెలుపు','White','#fff'],[1,0,'నారింజ','Orange','#f27a12'],[5,3,'ఆకుపచ్చ','Green','#1d8a45'],[6,5,'తెలుపు','White','#fff'],[9,2,'ఎరుపు','Red','#d3202a'],[3,4,'పసుపు','Yellow','#ffc21a'],[8,6,'నీలం','Blue','#1f3f9b'],[8,6,'నీలం','Blue','#1f3f9b'],[3,4,'పసుపు','Yellow','#ffc21a']],
  level: [['చాలా మంచి రోజు','Excellent day'],['మంచి రోజు','Good day'],['మిశ్రమం','Mixed day'],['జాగ్రత్త','Go carefully']],
  // Moon's place counted from the birth rasi
  moon: [
    ['ఉత్సాహంగా గడిచే రోజు. మాటకు విలువ పెరుగుతుంది.','A cheerful day, and words carry weight.'],
    ['ఖర్చులు కొంచెం పెరగవచ్చు. నెమ్మదిగా, మర్యాదగా మాట్లాడండి.','Spending can creep up. Keep your words gentle.'],
    ['ధైర్యం పెరుగుతుంది. ఆగిపోయిన పనిని మళ్లీ మొదలుపెట్టండి.','Courage rises. Pick up the task you had put aside.'],
    ['ఇంటి విషయాల్లో ఓపిక అవసరం. కాస్త విశ్రాంతి తీసుకోండి.','Home matters need patience. Take some rest.'],
    ['మనసులో ఆలోచనలు ఎక్కువగా ఉంటాయి. పెద్ద నిర్ణయం తీసుకునే ముందు మరోసారి ఆలోచించండి.','Your mind is busy. Check once more before a big decision.'],
    ['అడ్డంకులు తొలగిపోతాయి. పోటీల్లో పైచేయి సాధిస్తారు.','Obstacles clear, and you do well in competition.'],
    ['బంధాలు బలపడతాయి. కలిసి చేసే పనులు కలిసొస్తాయి.','Relationships grow stronger. Work done together pays off.'],
    ['చంద్రాష్టమం ఉంది. కొత్త పనులు వాయిదా వేసుకుని, ప్రశాంతంగా ఉండండి.','This is Chandrashtamam. Leave new starts for another day and stay calm.'],
    ['పెద్దల సలహా ఉపయోగపడుతుంది. ఫలితాలు కొంచెం ఆలస్యం కావచ్చు.',"An elder's advice helps. Results may take a little longer."],
    ['పనిలో గుర్తింపు వస్తుంది. ముఖ్యమైన పనులకు అనుకూలం.','Work gets noticed. Good for important tasks.'],
    ['లాభాలు, శుభవార్తలు అందే అవకాశం ఉంది.','A day that favours gains and good news.'],
    ['ఖర్చులు, అలసట ఎక్కువగా ఉండవచ్చు. త్వరగా నిద్రపోండి.','Expenses and tiredness can rise. Sleep early.']],
  tara: [
    ['జన్మతార','Janma tara','జన్మ నక్షత్రం వచ్చిన రోజు. పూజకు, దానధర్మాలకు మంచిది.','Your birth star day: good for prayer and giving.'],
    ['సంపత్తార','Sampat tara','డబ్బుకు సంబంధించిన పనులకు అనుకూలం.','Favours money matters.'],
    ['విపత్తార','Vipat tara','తొందరపడకండి, సాహసాలు చేయకండి.','Avoid haste and risk.'],
    ['క్షేమతార','Kshema tara','ప్రయాణాలకు, ఇంటి పనులకు మంచిది.','Good for travel and home.'],
    ['ప్రత్యక్తార','Pratyak tara','వాదనలకు దూరంగా ఉండండి.','Stay out of arguments.'],
    ['సాధనతార','Sadhana tara','చదువుకు, కొత్త పనులు మొదలుపెట్టడానికి మంచిది.','Good for study and starting new work.'],
    ['నైధనతార','Naidhana tara','ముఖ్యమైన పనులు మరో రోజుకు వాయిదా వేసుకోండి.','Keep important work for another day.'],
    ['మిత్రతార','Mitra tara','స్నేహితులను, బంధువులను కలవడానికి మంచిది.','Good for meeting friends and family.'],
    ['పరమమిత్రతార','Parama mitra tara','అడిగితే సహాయం అందుతుంది.','Ask for help and you will find it.']],
  // Sun's place counted from the birth rasi: the month's theme
  sun: [
    ['మీపై మీరు దృష్టి పెట్టే సమయం. పనిని, విశ్రాంతిని సమంగా ఉంచండి.','Time to focus on yourself. Balance work and rest.'],
    ['డబ్బు, మాట: ఈ రెండిటినీ జాగ్రత్తగా వాడండి.','Money and words: use both with care.'],
    ['ధైర్యంగా ముందడుగు వేసే నెల. మీ ప్రయత్నానికి ఫలితం ఉంటుంది.','A month for bold steps. Effort brings results.'],
    ['ఇల్లు, కుటుంబం మీ సమయం కోరుతాయి. ఓపికతో ఉండండి.','Home and family ask for your time. Be patient.'],
    ['పిల్లలు, చదువు, కొత్త ఆలోచనలు ముందుకు వస్తాయి. తొందరపడకండి.','Children, study and new ideas come forward. Do not rush.'],
    ['అడ్డంకులను దాటే నెల. పాత సమస్య ఒకటి తీరవచ్చు.','A month to get past obstacles. An old problem may be settled.'],
    ['భాగస్వామ్యాల నెల. అవతలి వారి మాట కూడా వినండి.','A month of partnerships. Hear the other side too.'],
    ['నెమ్మదిగా సాగే సమయం. ఆరోగ్యంపై శ్రద్ధ పెట్టండి.','A slower stretch. Pay attention to your health.'],
    ['పెద్దలు, ప్రయాణాలు, భక్తి ముఖ్యమవుతాయి. ఫలితాల కోసం వేచి ఉండండి.','Elders, journeys and devotion matter. Wait for results.'],
    ['ఉద్యోగంలో, వ్యాపారంలో వెలుగులోకి వచ్చే నెల.','A month to shine in your job or business.'],
    ['లాభాల నెల. చేసిన కష్టానికి ప్రతిఫలం అందుతుంది.','A month of gains. Hard work is rewarded.'],
    ['ఖర్చులను అదుపులో ఉంచండి. పాత పనులు పూర్తి చేయండి.','Hold expenses in check and finish old work.']],
  area: [['ఉద్యోగం, వ్యాపారం','Work and business'],['డబ్బు','Money'],['ప్రేమ, కుటుంబం','Love and family'],['ఆరోగ్యం','Health'],['చదువు','Study']],
  areaLevel: [['జాగ్రత్త','Careful'],['సాధారణం','Steady'],['అనుకూలం','Favourable']],
  // [area][level][variant]
  areaText: [
    [[['పై అధికారులతో ఓపికగా వ్యవహరించండి.','Be patient with seniors.'],['పనిభారం పెరగవచ్చు. ఒక్కో పనినీ పూర్తి చేస్తూ వెళ్లండి.','Workload may grow. Finish one thing at a time.']],[['పనులు మామూలుగా సాగుతాయి.','Work moves at its normal pace.'],['కొత్త బాధ్యతలు తీసుకునే ముందు బాగా ఆలోచించండి.','Think before taking on a new duty.']],[['మీ పనికి మంచి గుర్తింపు వస్తుంది.','Your work gets recognised.'],['కొత్త అవకాశాల కోసం ప్రయత్నించడానికి మంచి సమయం.','A good time to ask for a new opportunity.']]],
    [[['అప్పులు, పెద్ద కొనుగోళ్లు తగ్గించుకోండి.','Go easy on loans and big purchases.'],['ఖర్చులను ఎప్పటికప్పుడు రాసి పెట్టుకోండి.','Keep a written account of expenses.']],[['ఆదాయానికి తగ్గట్టే ఖర్చులు ఉంటాయి.','Income and spending stay level.'],['కొద్ది కొద్దిగా పొదుపు మొదలుపెట్టండి.','Start a small saving.']],[['రావలసిన డబ్బు చేతికి అందే అవకాశం ఉంది.','Money owed to you may arrive.'],['ఆదాయం పెరిగే అవకాశం ఉంది.','Income shows signs of improving.']]],
    [[['చిన్న విషయాలకు పట్టింపులకు పోకండి.','Let small quarrels go.'],['అపార్థాలు రాకుండా మనసు విప్పి మాట్లాడుకోండి.','Talk directly to avoid misunderstandings.']],[['కుటుంబంతో సమయం గడపండి.','Give your family time.'],['అందరూ కలిసి చిన్న ప్రయాణం చేస్తే సంతోషంగా ఉంటుంది.','A short trip brings everyone closer.']],[['ఇంట్లో సంతోషంగా ఉంటుంది. శుభకార్యాల ప్రస్తావన రావచ్చు.','Joy at home and talk of celebrations.'],['బంధాలు మరింత బలపడతాయి.','Relationships grow closer.']]],
    [[['సరిపడా నిద్రపోండి, నీళ్లు బాగా తాగండి.','Do not skip sleep and water.'],['వాహనం నెమ్మదిగా నడపండి. అలసటగా ఉంటే విశ్రాంతి తీసుకోండి.','Drive slowly and take tiredness seriously.']],[['రోజూ కొంతసేపు నడవడం మంచిది.','A short daily walk helps.'],['వేళకు భోజనం చేయండి.','Eat your meals on time.']],[['ఆరోగ్యం బాగుంటుంది, ఉత్సాహంగా ఉంటారు.','Energy and spirits are good.'],['వ్యాయామం మొదలుపెట్టడానికి మంచి నెల.','A good month to begin new exercise.']]],
    [[['చదువుపై దృష్టి తగ్గవచ్చు. ఫోన్ పక్కన పెట్టి చదవండి.','Focus may slip. Put the phone away.'],['పాత పాఠాలను మళ్లీ ఒకసారి చదవండి.','Revise earlier lessons.']],[['రోజూ చదివితే మంచి ఫలితం ఉంటుంది.','Daily study brings results.'],['సందేహాలు ఉంటే ఉపాధ్యాయులను అడగండి.','Take help from teachers.']],[['పరీక్షలకు, కొత్త కోర్సులకు అనుకూలమైన సమయం.','Favours exams and new courses.'],['చదివింది బాగా గుర్తుంటుంది.','What you learn stays with you.']]]],
  jup: [
    ['బాధ్యతలు పెరుగుతాయి. ఓపికగా చేస్తే మంచి ఫలితం ఉంటుంది.','More responsibility. Patience builds a good base.'],['డబ్బు, కుటుంబ విషయాల్లో అనుకూలంగా ఉంటుంది.','Supports money and family matters.'],['ఎక్కువ కష్టపడాల్సి రావచ్చు. పట్టుదల వదలకండి.','Needs extra effort. Stay with it.'],['ఇల్లు, వాహనం విషయంలో బాగా ఆలోచించి నిర్ణయం తీసుకోండి.','Think through home and vehicle decisions.'],['చదువుకు, పిల్లలకు, కొత్త అవకాశాలకు చాలా మంచిది.','Very good for study, children and new openings.'],['ఆరోగ్యం, అప్పుల విషయంలో జాగ్రత్తగా ఉండండి.','Be disciplined with health and debts.'],['పెళ్లికి, భాగస్వామ్య వ్యాపారాలకు అనుకూలం.','Supports marriage and partnerships.'],['అనుకోని ఖర్చులు రావచ్చు. కొంత డబ్బు పొదుపు చేసి పెట్టుకోండి.','Expenses may come. Keep savings at hand.'],['అదృష్టం కలిసొస్తుంది. పెద్దల ఆశీస్సులు ఉంటాయి.',"Luck and elders' blessings are with you."],['ఉద్యోగం మారే ముందు బాగా ఆలోచించండి.','Think carefully before changing jobs.'],['లాభాలకు, కోరికలు నెరవేరడానికి అనుకూలమైన సమయం.','A time of gains and wishes fulfilled.'],['శుభకార్యాలకు, ప్రయాణాలకు ఖర్చు చేస్తారు.','You spend on celebrations and travel.']],
  sat: [
    ['ఏలినాటి శని రెండో దశ. నిదానంగా, నిజాయితీగా ముందుకు సాగండి.','Middle phase of Elinati Sani. Go slowly and honestly.'],['ఏలినాటి శని చివరి దశ. డబ్బు, మాటల విషయంలో జాగ్రత్తగా ఉండండి.','Last phase of Elinati Sani. Careful with money and words.'],['కష్టానికి తగ్గ ఫలితం దక్కే మంచి కాలం.','A good period when hard work pays.'],['అర్ధాష్టమ శని. ఇంటి విషయాలపై శ్రద్ధ పెట్టండి, తగినంత విశ్రాంతి తీసుకోండి.','Ardhashtama Sani. Look after home and rest.'],['ఏ నిర్ణయమైనా నిదానంగా తీసుకోండి.','Take decisions slowly.'],['పోటీల్లో గెలుపు, పాత సమస్యలకు పరిష్కారం దొరికే కాలం.','Success over rivals and old problems.'],['భాగస్వాములతో అన్ని విషయాలూ స్పష్టంగా మాట్లాడుకోండి.','Keep partnerships clear.'],['అష్టమ శని. తొందరపడకండి, సాహసాలు చేయకండి.','Ashtama Sani. Avoid both haste and risk.'],['పెద్దల మాట వినండి. ఫలితాలు ఆలస్యంగా వస్తాయి.','Listen to elders. Results come late.'],['పని ఎక్కువగా ఉంటుంది. గుర్తింపు నెమ్మదిగా వస్తుంది.','Much work, slow recognition.'],['నిలకడగా లాభాలు వచ్చే మంచి కాలం.','A good period of steady gains.'],['ఏలినాటి శని మొదటి దశ. ఖర్చులు తగ్గించుకోండి, వేళకు నిద్రపోండి.','First phase of Elinati Sani. Watch expenses and sleep.']],
  rahu: [
    ['నలుగురిలో గుర్తింపు కోరుకుంటారు. కుటుంబానికి, స్నేహితులకు సమయం ఇవ్వండి.','You want recognition. Make time for family and friends.'],['మాటల్లో, డబ్బు వ్యవహారాల్లో స్పష్టంగా ఉండండి.','Be clear with words and money.'],['ధైర్యం, పరిచయాలు పెరుగుతాయి.','Courage and contacts grow.'],['ఇల్లు మారాలనే ఆలోచన రావచ్చు. తొందరపడకండి.','You may think of moving home. No hurry.'],['కొత్త ఆలోచనలు ఎక్కువగా వస్తాయి. జూదానికి, బెట్టింగ్‌కు దూరంగా ఉండండి.','Many new ideas. Stay away from gambling and betting.'],['పోటీని తట్టుకుని గెలిచే శక్తి ఉంటుంది.','You have the strength to beat competition.'],['బంధాల్లో నమ్మకం చాలా ముఖ్యం.','Trust matters most in relationships.'],['ఏ పత్రమైనా పూర్తిగా చదివాకే సంతకం చేయండి.','Read papers before you sign.'],['దూర ప్రయాణాలపై, కొత్త విషయాలపై ఆసక్తి పెరుగుతుంది.','Interest in long journeys and new subjects grows.'],['పనిలో పెద్ద లక్ష్యాలు పెట్టుకుంటారు. కుటుంబాన్ని మర్చిపోకండి.','Big goals at work. Do not forget home.'],['పరిచయాల వల్ల లాభం కలుగుతుంది.','Gains through your network.'],['విదేశీ వ్యవహారాలు, ఖర్చులు పెరగవచ్చు.','Foreign matters and expenses increase.']],
  // Lahiri sign changes in 2027: [month, day, sign]
  move: { sun: [[1,1,8],[1,14,9],[2,13,10],[3,15,11],[4,14,0],[5,15,1],[6,15,2],[7,17,3],[8,17,4],[9,17,5],[10,18,6],[11,17,7],[12,16,8]],
    mer: [[1,1,8],[1,10,9],[1,28,10],[2,24,9],[3,12,10],[4,5,11],[4,22,0],[5,6,1],[5,23,2],[7,30,3],[8,14,4],[8,31,5],[9,21,6],[10,21,5],[11,5,6],[11,26,7],[12,15,8]],
    ven: [[1,1,7],[1,29,8],[2,24,9],[3,21,10],[4,15,11],[5,10,0],[6,4,1],[6,28,2],[7,23,3],[8,16,4],[9,9,5],[10,3,6],[10,27,7],[11,21,8],[12,15,9]],
    mar: [[1,1,4],[3,10,3],[4,26,4],[7,5,5],[8,24,6],[10,8,7],[11,18,8],[12,27,9]], jup: [[1,1,4],[1,25,3],[6,26,4],[11,26,5]], sat: [[1,1,11],[6,3,0],[10,20,11]] }
};
// Lagnam (rising sign) wording
F.lagna = [
  ['ఏ పనినైనా ముందుండి మొదలుపెడతారు. కొంచెం ఓపిక తోడైతే ఇంకా రాణిస్తారు.','You like to start things first. A little patience takes you further.'],
  ['నిలకడైన, నమ్మదగిన స్వభావం. మార్పులకు అలవాటు పడటానికి కొంచెం సమయం పడుతుంది.','Steady and dependable. You accept change slowly.'],
  ['బాగా మాట్లాడతారు, కొత్త విషయాలు తెలుసుకోవాలనే ఆసక్తి ఎక్కువ. ఒక పని పూర్తి చేశాకే మరొకటి మొదలుపెట్టండి.','Talkative and curious. Finish one thing before starting the next.'],
  ['కుటుంబం అంటే ఎంతో ప్రేమ. చిన్న చిన్న మాటలను మనసులో పెట్టుకోకండి.','Loving and caring toward family. Do not hold on to small remarks.'],
  ['ఆత్మవిశ్వాసం, నాయకత్వం మీ బలాలు. ఇతరులను కూడా మెచ్చుకోండి.','Confidence and leadership are your strengths. Praise others too.'],
  ['ప్రతి పనినీ శ్రద్ధగా, చక్కగా చేస్తారు. చిన్న తప్పులకు మిమ్మల్ని మీరు నిందించుకోకండి.','You work with care and neatness. Do not be too hard on yourself.'],
  ['న్యాయంగా ఉంటారు, అందరినీ కలుపుకుని పోతారు. నిర్ణయాలను వాయిదా వేయకండి.','Fair and good at bringing people together. Do not put off decisions.'],
  ['పట్టుదల, లోతుగా ఆలోచించే గుణం మీ బలాలు. కోపాన్ని అదుపులో పెట్టుకోండి.','Determination and deep thinking are your strengths. Keep anger in check.'],
  ['ఆశావాదంతో ఉంటారు, నేర్చుకోవాలనే తపన ఎక్కువ. మాట ఇచ్చే ముందు ఆలోచించండి.','Hopeful and eager to learn. Think before you promise.'],
  ['క్రమశిక్షణ, బాధ్యత మీ బలాలు. విశ్రాంతికి కూడా సమయం కేటాయించండి.','Discipline and responsibility are your strengths. Make time for rest too.'],
  ['కొత్తగా ఆలోచిస్తారు, నలుగురికీ సహాయం చేస్తారు. మనసులోని మాటను దాచుకోకండి.','You think afresh and help others. Do not hide your feelings.'],
  ['దయ, ఊహాశక్తి ఎక్కువ. అనుకున్నవి ఆచరణలో పెట్టండి.','Kind and imaginative. Keep an eye on practical steps too.']];
F.bhava = [['ఆరోగ్యం, వ్యక్తిత్వం','health and self'],['డబ్బు, కుటుంబం','money and family'],['ధైర్యం, తోబుట్టువులు','courage and siblings'],['ఇల్లు, తల్లి, వాహనం','home, mother and vehicles'],['చదువు, పిల్లలు','study and children'],['పోటీలు, అప్పులు, ఆరోగ్య అలవాట్లు','competition, debts and health habits'],['పెళ్లి, భాగస్వామ్యం','marriage and partnership'],['మార్పులు, అనుకోని విషయాలు','changes and sudden matters'],['అదృష్టం, తండ్రి, దూర ప్రయాణాలు','luck, father and long journeys'],['ఉద్యోగం, పేరు','career and reputation'],['లాభాలు, స్నేహితులు','gains and friends'],['ఖర్చులు, విదేశీ వ్యవహారాలు','expenses and foreign matters']];
F.stem = 'మేష వృషభ మిథున కర్కాటక సింహ కన్యా తులా వృశ్చిక ధనూ మకర కుంభ మీన'.split(' ');
if (typeof module !== 'undefined') module.exports = F;
