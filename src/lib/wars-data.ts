export interface WarTimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface WarFigure {
  name: string;
  role: string;
  description: string;
}

export interface WarData {
  slug: string;
  name: string;
  subtitle: string;
  dateRange: string;
  eraName: string;
  eraAccent: string;
  coverQuery: string;
  overview: string;
  keyFacts: {
    dates: string;
    location: string;
    parties: string;
    casualties: string;
  };
  timeline: WarTimelineEvent[];
  notableFigures: WarFigure[];
  legacy: string;
  relatedWars: string[];
}

const wars: WarData[] = [
  // ============ ANCIENT WORLD ============
  {
    slug: 'greco-persian-wars',
    name: 'Greco-Persian Wars',
    subtitle: 'The clash that saved Western civilization from Persian domination',
    dateRange: '499–449 BCE',
    eraName: 'Ancient World',
    eraAccent: '#1a3a5c',
    coverQuery: 'ancient greece battle dark',
    overview: 'The Greco-Persian Wars were a series of conflicts between the Persian Empire and the Greek city-states that lasted nearly half a century. Beginning with the Ionian Revolt and culminating in the battles of Marathon, Thermopylae, and Salamis, these wars saw the vastly outnumbered Greek forces defy the odds. The Greek victory preserved their emerging democratic and cultural identity, shaping the trajectory of Western civilization.',
    keyFacts: {
      dates: '499–449 BCE',
      location: 'Greece, Ionia, Aegean Sea, Cyprus',
      parties: 'Greek city-states (Athens, Sparta, others) vs. Achaemenid Persian Empire',
      casualties: 'Estimated 300,000+ total',
    },
    timeline: [
      { year: '499 BCE', title: 'Ionian Revolt', description: 'Greek cities in Ionia rebel against Persian rule, with Athens sending ships to support them.' },
      { year: '490 BCE', title: 'Battle of Marathon', description: 'Athenian forces defeat a larger Persian army in a stunning victory, running 26 miles to announce the result.' },
      { year: '480 BCE', title: 'Battle of Thermopylae', description: 'King Leonidas and 300 Spartans hold the pass for three days against Xerxes\' massive army, sacrificing themselves to delay the Persian advance.' },
      { year: '480 BCE', title: 'Battle of Salamis', description: 'The Greek navy, led by Themistocles, annihilates the Persian fleet in the narrow straits of Salamis.' },
      { year: '479 BCE', title: 'Battle of Plataea', description: 'Greek hoplites destroy the remaining Persian army on land, ending the invasion.' },
      { year: '449 BCE', title: 'Peace of Callias', description: 'The war formally ends with Persia recognizing Greek autonomy in Ionia.' },
    ],
    notableFigures: [
      { name: 'Themistocles', role: 'Athenian General & Politician', description: 'Architect of the Greek naval strategy who convinced Athens to build a fleet and lured the Persians into the trap at Salamis.' },
      { name: 'Leonidas I', role: 'King of Sparta', description: 'Led the heroic last stand at Thermopylae, becoming a symbol of courage against overwhelming odds.' },
      { name: 'Xerxes I', role: 'King of Persia', description: 'The Persian monarch who launched the massive invasion of Greece, crossing the Hellespont with a legendary army.' },
    ],
    legacy: 'The Greco-Persian Wars preserved Greek independence and allowed Athens to enter its Golden Age, producing the foundations of democracy, philosophy, theater, and science that would later shape Rome and the Western world.',
    relatedWars: ['peloponnesian-war', 'alexanders-conquests'],
  },
  {
    slug: 'peloponnesian-war',
    name: 'Peloponnesian War',
    subtitle: 'The self-destructive civil war that tore ancient Greece apart',
    dateRange: '431–404 BCE',
    eraName: 'Ancient World',
    eraAccent: '#1a3a5c',
    coverQuery: 'athens sparta ancient ruins',
    overview: 'The Peloponnesian War was a devastating internal conflict between Athens and its empire (the Delian League) and Sparta and its allies (the Peloponnesian League). Lasting 27 years with a brief truce, it engulfed the entire Greek world. The war ended with Sparta\'s victory, but left Greece exhausted and vulnerable, paving the way for Macedonian conquest.',
    keyFacts: {
      dates: '431–404 BCE',
      location: 'Mainland Greece, Asia Minor, Sicily',
      parties: 'Delian League (led by Athens) vs. Peloponnesian League (led by Sparta)',
      casualties: 'Estimated 250,000+ military and civilian deaths',
    },
    timeline: [
      { year: '431 BCE', title: 'War Begins', description: 'Sparta invades Attica, and Pericles delivers his famous Funeral Oration as Athens adopts a defensive strategy.' },
      { year: '430 BCE', title: 'Plague of Athens', description: 'A devastating plague kills a third of Athens\' population, including Pericles, crippling the city.' },
      { year: '425 BCE', title: 'Battle of Pylos', description: 'Athens achieves a major victory, capturing 300 Spartan hoplites.' },
      { year: '415 BCE', title: 'Sicilian Expedition', description: 'Athens launches a catastrophic invasion of Syracuse; the entire expeditionary force is destroyed.' },
      { year: '405 BCE', title: 'Battle of Aegospotami', description: 'The Spartan fleet, under Lysander, destroys the Athenian navy.' },
      { year: '404 BCE', title: 'Athens Surrenders', description: 'After months of siege, Athens capitulates. The Long Walls are torn down, and the Athenian empire is dismantled.' },
    ],
    notableFigures: [
      { name: 'Pericles', role: 'Athenian Statesman', description: 'Led Athens during its Golden Age and the war\'s first years; his strategy of avoiding land battles proved sound but fell apart after his death from plague.' },
      { name: 'Alcibiades', role: 'Athenian General & Turncoat', description: 'A brilliant but mercurial leader who defected between Athens, Sparta, and Persia multiple times.' },
      { name: 'Lysander', role: 'Spartan Admiral', description: 'The Spartan commander who built a navy that rivaled Athens and delivered the final blow at Aegospotami.' },
    ],
    legacy: 'The Peloponnesian War weakened all Greek city-states beyond recovery. It ended Athens\' Golden Age and allowed Philip II of Macedon to conquer a fractured Greece just decades later. Thucydides\' history of the war remains a foundational text on power and politics.',
    relatedWars: ['greco-persian-wars', 'alexanders-conquests'],
  },
  {
    slug: 'alexanders-conquests',
    name: "Alexander's Conquests",
    subtitle: 'The epic campaign that created history\'s greatest empire in just 13 years',
    dateRange: '336–323 BCE',
    eraName: 'Ancient World',
    eraAccent: '#1a3a5c',
    coverQuery: 'alexander great conquest ancient',
    overview: "Alexander III of Macedon, tutored by Aristotle, inherited the throne at age 20 and launched one of history's most ambitious military campaigns. In just over a decade, he conquered the Persian Empire, invaded Egypt, and marched to India, never losing a single battle. His empire stretched from Greece to the Indus River, spreading Hellenistic culture across three continents.",
    keyFacts: {
      dates: '336–323 BCE',
      location: 'Greece, Anatolia, Persia, Egypt, Central Asia, India',
      parties: 'Kingdom of Macedon vs. Achaemenid Empire, Indian Kingdoms',
      casualties: 'Estimated 200,000+ military deaths',
    },
    timeline: [
      { year: '336 BCE', title: 'Alexander Becomes King', description: 'At age 20, Alexander ascends the throne after Philip II\'s assassination, swiftly consolidating power.' },
      { year: '334 BCE', title: 'Battle of Granicus', description: 'Alexander wins his first major battle against the Persians in Anatolia.' },
      { year: '333 BCE', title: 'Battle of Issus', description: 'Alexander defeats Darius III\'s much larger army in a narrow coastal plain.' },
      { year: '332 BCE', title: 'Siege of Tyre', description: 'Alexander builds a mole to capture the island city of Tyre after a seven-month siege.' },
      { year: '331 BCE', title: 'Battle of Gaugamela', description: 'The decisive battle: Alexander crushes Darius III\'s massive army and becomes master of Persia.' },
      { year: '327 BCE', title: 'Invasion of India', description: 'Alexander crosses the Hindu Kush and defeats King Porus at the Battle of the Hydaspes.' },
      { year: '323 BCE', title: 'Death in Babylon', description: 'Alexander dies in Babylon at age 32. His empire quickly fractures among his generals, the Diadochi.' },
    ],
    notableFigures: [
      { name: 'Alexander the Great', role: 'King of Macedon & Conqueror', description: 'Undefeated in battle, he created the largest empire the world had seen and became a legend across cultures.' },
      { name: 'Darius III', role: 'King of Persia', description: 'The last Achaemenid ruler who faced Alexander, fleeing battle twice before being betrayed and killed by his own men.' },
      { name: 'Hephaestion', role: 'General & Companion', description: 'Alexander\'s closest friend and second-in-command, whose death deeply affected the conqueror.' },
    ],
    legacy: "Alexander's conquests ushered in the Hellenistic Age, blending Greek, Persian, Egyptian, and Indian cultures. The cities he founded became centers of learning and trade. His campaigns opened the Silk Road and spread Greek language and thought across the known world, influencing the Roman Empire and beyond.",
    relatedWars: ['greco-persian-wars', 'punic-wars'],
  },
  {
    slug: 'punic-wars',
    name: 'Punic Wars',
    subtitle: 'The epic struggle between Rome and Carthage that decided the fate of the Mediterranean',
    dateRange: '264–146 BCE',
    eraName: 'Ancient World',
    eraAccent: '#1a3a5c',
    coverQuery: 'rome ruins ancient dark',
    overview: 'The three Punic Wars between Rome and Carthage spanned 118 years and determined who would dominate the Mediterranean. The wars featured Hannibal\'s legendary crossing of the Alps, Rome\'s darkest defeats at Cannae and Trebia, and culminiated in the complete destruction of Carthage. Rome emerged as the unchallenged superpower of the ancient world.',
    keyFacts: {
      dates: '264–146 BCE',
      location: 'Mediterranean, Italy, Sicily, North Africa, Iberia',
      parties: 'Roman Republic vs. Carthaginian Empire',
      casualties: 'Estimated 1.5 million+ deaths',
    },
    timeline: [
      { year: '264 BCE', title: 'First Punic War Begins', description: 'Rome intervenes in Sicily, sparking war with Carthage over control of the island.' },
      { year: '260 BCE', title: 'Battle of Mylae', description: 'Rome builds a fleet and defeats Carthage at sea using the corvus boarding bridge.' },
      { year: '241 BCE', title: 'Carthage Surrenders', description: 'Sicily becomes Rome\'s first province. Carthage pays massive reparations.' },
      { year: '218 BCE', title: 'Hannibal Crosses the Alps', description: 'The Carthaginian general leads 40,000 men and war elephants through the Alps into Italy.' },
      { year: '216 BCE', title: 'Battle of Cannae', description: 'Hannibal destroys a Roman army of 80,000 in history\'s most famous double-envelopment maneuver.' },
      { year: '202 BCE', title: 'Battle of Zama', description: 'Scipio Africanus defeats Hannibal in North Africa, ending the Second Punic War.' },
      { year: '146 BCE', title: 'Destruction of Carthage', description: 'After a three-year siege, Carthage is razed, its people enslaved, and the city plowed with salt.' },
    ],
    notableFigures: [
      { name: 'Hannibal Barca', role: 'Carthaginian General', description: 'One of history\'s greatest military commanders, he terrorized Italy for 15 years but ultimately could not defeat Rome\'s resilience.' },
      { name: 'Scipio Africanus', role: 'Roman General', description: 'The man who beat Hannibal at his own game, taking the war to Africa and winning the decisive victory at Zama.' },
      { name: 'Cato the Elder', role: 'Roman Senator', description: 'Famous for ending every speech with "Carthage must be destroyed," he relentlessly pushed for the final war.' },
    ],
    legacy: 'Rome\'s victory in the Punic Wars eliminated its only rival and made it the dominant Mediterranean power. The influx of wealth and slaves transformed Roman society, contributing to the social tensions that would eventually bring down the Republic. Carthage was rebuilt as a Roman city and became a center of early Christianity.',
    relatedWars: ['alexanders-conquests', 'fall-of-constantinople'],
  },

  // ============ MEDIEVAL ============
  {
    slug: 'the-crusades',
    name: 'The Crusades',
    subtitle: 'Two centuries of holy war that defined the medieval world',
    dateRange: '1096–1291',
    eraName: 'Medieval',
    eraAccent: '#1a3c2a',
    coverQuery: 'crusades knights castle dark',
    overview: 'The Crusades were a series of religious wars sanctioned by the Latin Church, aimed at reclaiming the Holy Land from Muslim rule. Beginning with Pope Urban II\'s call at Clermont in 1095, the Crusades involved kings, knights, and peasants from across Europe in a mix of piety, greed, and adventure. Over two centuries, nine major crusades were fought with mixed results, leaving a complex legacy of cultural exchange and lasting tensions.',
    keyFacts: {
      dates: '1096–1291',
      location: 'Holy Land, Anatolia, Egypt, Constantinople',
      parties: 'European Christian Kingdoms vs. Muslim Sultanates (Seljuk, Ayyubid, Mamluk)',
      casualties: 'Estimated 1–3 million deaths',
    },
    timeline: [
      { year: '1095', title: 'Council of Clermont', description: 'Pope Urban II calls for a holy war to liberate Jerusalem from Muslim rule.' },
      { year: '1099', title: 'Siege of Jerusalem', description: 'Crusaders capture Jerusalem after a month-long siege, massacring many inhabitants.' },
      { year: '1147', title: 'Second Crusade', description: 'Led by Louis VII of France and Conrad III of Germany; ends in disastrous failure in Syria.' },
      { year: '1187', title: 'Fall of Jerusalem', description: 'Saladin recaptures Jerusalem after the Battle of Hattin, showing notable mercy to civilians.' },
      { year: '1191', title: 'Third Crusade', description: 'Richard the Lionheart fights Saladin; ends with a truce allowing Christian pilgrims access to Jerusalem.' },
      { year: '1204', title: 'Sack of Constantinople', description: 'The Fourth Crusade disastrously turns on the Byzantine capital, weakening Christendom.' },
      { year: '1291', title: 'Fall of Acre', description: 'The last Crusader stronghold falls to the Mamluks, ending the Crusader presence in the Holy Land.' },
    ],
    notableFigures: [
      { name: 'Saladin', role: 'Sultan of Egypt and Syria', description: 'A Kurdish Muslim leader who united the Islamic world and recaptured Jerusalem, renowned for his chivalry and wisdom.' },
      { name: 'Richard the Lionheart', role: 'King of England', description: 'A famed warrior-king who led the Third Crusade and became a legend of medieval knighthood.' },
      { name: 'Pope Urban II', role: 'Pope', description: 'His speech at Clermont launched the First Crusade and the era of crusading.' },
    ],
    legacy: 'The Crusades opened trade routes between East and West, introduced Europe to lost classical knowledge preserved in Islamic libraries, and strengthened the power of the Papacy. They also left a legacy of mistrust between the Christian and Islamic worlds that echoes to this day.',
    relatedWars: ['hundred-years-war', 'fall-of-constantinople'],
  },
  {
    slug: 'mongol-conquests',
    name: 'Mongol Conquests',
    subtitle: 'The largest contiguous land empire in history, forged by the horsemen of the steppe',
    dateRange: '1206–1368',
    eraName: 'Medieval',
    eraAccent: '#1a3c2a',
    coverQuery: 'mongolia steppe warrior dark',
    overview: 'The Mongol Empire, founded by Genghis Khan in 1206, became the largest contiguous land empire in history, stretching from the Pacific Ocean to Eastern Europe. Through superior horsemanship, innovative siege tactics, and brutal psychological warfare, the Mongols conquered China, Persia, Russia, and much of the Middle East. At its peak, the empire covered 24 million square kilometers and ruled over 100 million people.',
    keyFacts: {
      dates: '1206–1368 (Empire peak: 1279)',
      location: 'Mongolia, China, Central Asia, Persia, Russia, Eastern Europe',
      parties: 'Mongol Empire vs. Khwarezm, Song China, Abbasid Caliphate, Kievan Rus, various states',
      casualties: 'Estimated 30–60 million deaths (one of the deadliest conquests in history)',
    },
    timeline: [
      { year: '1206', title: 'Genghis Khan Unites Mongolia', description: 'Temujin is proclaimed Genghis Khan ("Universal Ruler") at the Kurultai, uniting the Mongol tribes.' },
      { year: '1219', title: 'Invasion of Khwarezm', description: 'The Mongols devastate the Persian Empire, destroying centuries-old cities in retaliation for an insult.' },
      { year: '1237', title: 'Invasion of Rus\'', description: 'Batu Khan\'s Golden Horde sweeps through Russian principalities, burning Kiev and Moscow.' },
      { year: '1241', title: 'Battle of Mohi', description: 'Mongols annihilate the Hungarian army; all of Eastern Europe lies open before them.' },
      { year: '1258', title: 'Siege of Baghdad', description: 'Hulagu Khan sacks Baghdad, ending the Abbasid Caliphate and destroying the House of Wisdom.' },
      { year: '1279', title: 'Yuan Dynasty Established', description: 'Kublai Khan completes the conquest of China, establishing the Yuan Dynasty.' },
      { year: '1368', title: 'Mongol Empire Fragments', description: 'The Yuan Dynasty falls to the Ming; the Mongol Empire has fractured into separate khanates.' },
    ],
    notableFigures: [
      { name: 'Genghis Khan', role: 'Founder & Great Khan', description: 'Born Temujin, he united warring tribes and created the largest land empire through military genius and ruthless efficiency.' },
      { name: 'Kublai Khan', role: 'Khagan of the Mongol Empire', description: 'Grandson of Genghis, he completed the conquest of China and established the Yuan Dynasty, ruling from Beijing.' },
      { name: 'Subutai', role: 'Mongol General', description: 'Considered one of history\'s greatest generals, he led campaigns across Asia and Europe, winning over 60 battles.' },
    ],
    legacy: 'The Mongol Empire created the Pax Mongolica, which reopened the Silk Road and facilitated unprecedented cultural and economic exchange between East and West. Gunpowder, paper money, and the compass spread to Europe through Mongol-ruled territories. The empire also reshaped the genetic and demographic landscape of Eurasia.',
    relatedWars: ['the-crusades', 'hundred-years-war'],
  },
  {
    slug: 'hundred-years-war',
    name: "Hundred Years' War",
    subtitle: 'The epic 116-year struggle that forged England and France as nations',
    dateRange: '1337–1453',
    eraName: 'Medieval',
    eraAccent: '#1a3c2a',
    coverQuery: 'medieval castle france dark',
    overview: "The Hundred Years' War was a series of conflicts between England and France over succession to the French throne, fought on French soil for 116 years. The war saw the rise of the English longbow at Crécy and Agincourt, the emergence of Joan of Arc as a national heroine, and the development of new military technologies including gunpowder artillery. By the end, England was expelled from continental Europe.",
    keyFacts: {
      dates: '1337–1453',
      location: 'France, English Channel, Low Countries',
      parties: 'Kingdom of England vs. Kingdom of France',
      casualties: 'Estimated 2–3 million deaths',
    },
    timeline: [
      { year: '1337', title: 'War Declared', description: 'Edward III of England claims the French throne after the death of Charles IV, rejecting Philip VI\'s coronation.' },
      { year: '1346', title: 'Battle of Crécy', description: 'The English longbow devastates the French cavalry in one of the war\'s first major battles.' },
      { year: '1356', title: 'Battle of Poitiers', description: 'The Black Prince captures the French king John II, leading to a period of English dominance.' },
      { year: '1415', title: 'Battle of Agincourt', description: 'Henry V\'s outnumbered English army destroys the French nobility in muddy fields, a legendary victory.' },
      { year: '1429', title: 'Joan of Arc & Orléans', description: 'A teenage peasant girl leads the French to victory at Orléans, breaking the English siege and turning the tide.' },
      { year: '1431', title: 'Joan of Arc Executed', description: 'Captured by Burgundians and sold to the English, Joan is burned at the stake in Rouen at age 19.' },
      { year: '1453', title: 'Battle of Castillon', description: 'French artillery destroys the English army. Calais is the only English possession left in France.' },
    ],
    notableFigures: [
      { name: 'Joan of Arc', role: 'French Peasant Girl & Military Leader', description: 'Inspired by divine visions, she led the French army to victory at Orléans and was later canonized as a saint.' },
      { name: 'Henry V', role: 'King of England', description: 'The warrior-king who achieved the stunning victory at Agincourt and was named heir to the French throne.' },
      { name: 'Edward the Black Prince', role: 'English Prince & General', description: 'The eldest son of Edward III, he won major victories at Crécy and Poitiers and was renowned as a chivalric knight.' },
    ],
    legacy: 'The war solidified French national identity and centralized royal power. In England, the loss of French territories turned the nation toward naval expansion and, ultimately, overseas colonization. The bubonic plague and economic devastation during the war transformed both countries\' social structures.',
    relatedWars: ['the-crusades', 'thirty-years-war'],
  },
  {
    slug: 'fall-of-constantinople',
    name: 'Fall of Constantinople',
    subtitle: 'The 53-day siege that ended the Roman Empire and reshaped the world',
    dateRange: '1453',
    eraName: 'Medieval',
    eraAccent: '#1a3c2a',
    coverQuery: 'istanbul bosphorus dark dramatic',
    overview: "The Fall of Constantinople in 1453 marked the end of the Byzantine Empire, the final remnant of the Roman Empire after 1,500 years of existence. Sultan Mehmed II of the Ottoman Empire besieged the city with 80,000 troops and massive cannons, breaching the ancient Theodosian Walls. The conquest made Constantinople the Ottoman capital and shifted the balance of power in Europe and the Middle East.",
    keyFacts: {
      dates: 'April 6 – May 29, 1453',
      location: 'Constantinople (modern Istanbul, Turkey)',
      parties: 'Ottoman Empire vs. Byzantine Empire',
      casualties: 'Estimated 30,000–50,000 defenders and civilians killed',
    },
    timeline: [
      { year: 'April 2, 1453', title: 'Siege Begins', description: 'Mehmed II\'s army arrives before Constantinople\'s land walls; the Byzantine defenders number only 7,000.' },
      { year: 'April 12', title: 'Naval Blockade', description: 'The Ottoman fleet blockades the Golden Horn, preventing supplies from reaching the city.' },
      { year: 'April 22', title: 'Ships Over Land', description: 'Mehmed transports 70 ships overland on greased logs to bypass the Byzantine chain across the Golden Horn.' },
      { year: 'May 22', title: 'Solar Eclipse', description: 'A partial lunar eclipse and unusual weather are seen as omens of the city\'s doom.' },
      { year: 'May 29', title: 'Final Assault', description: 'The Ottomans breach the walls through the Kerkoporta gate. Emperor Constantine XI dies fighting.' },
      { year: 'May 29', title: 'City Falls', description: 'Mehmed enters the city, inaugurating an era of religious tolerance while converting Hagia Sophia into a mosque.' },
    ],
    notableFigures: [
      { name: 'Mehmed the Conqueror', role: 'Sultan of the Ottoman Empire', description: 'The 21-year-old sultan who planned and executed the siege with ruthless brilliance, later turning Constantinople into a cosmopolitan capital.' },
      { name: 'Constantine XI Palaiologos', role: 'Last Byzantine Emperor', description: 'The final Roman emperor, who died fighting at the walls — his body never identified.' },
      { name: 'Giovanni Giustiniani', role: 'Genoese Commander', description: 'Led the defense of the land walls; his fatal wound during the final assault caused the defense to collapse.' },
    ],
    legacy: 'The Fall of Constantinople is often cited as marking the end of the Middle Ages. Greek scholars fleeing the city brought classical texts to Italy, fueling the Renaissance. The conquest closed the Silk Road to Europeans, pushing them to seek sea routes and launching the Age of Discovery. Constantinople became the epicenter of the Ottoman Empire for four centuries.',
    relatedWars: ['the-crusades', 'thirty-years-war'],
  },

  // ============ EARLY MODERN ============
  {
    slug: 'thirty-years-war',
    name: "Thirty Years' War",
    subtitle: 'Europe\'s deadliest religious war that redrew the map of the continent',
    dateRange: '1618–1648',
    eraName: 'Early Modern',
    eraAccent: '#7a4010',
    coverQuery: 'europe battle 17th century',
    overview: 'The Thirty Years\' War was one of the most destructive conflicts in European history, beginning as a religious war between Catholic and Protestant states within the Holy Roman Empire and escalating into a continent-wide political struggle. France, Sweden, Spain, and the Habsburgs all intervened. The war killed 8 million people through combat, famine, and disease, and fundamentally reshaped European politics.',
    keyFacts: {
      dates: '1618–1648',
      location: 'Central Europe (primarily Holy Roman Empire)',
      parties: 'Catholic League (Habsburgs, Spain) vs. Protestant Union (Sweden, Denmark, France, Dutch Republic)',
      casualties: 'Estimated 8 million deaths (including 3–4 million from famine and disease)',
    },
    timeline: [
      { year: '1618', title: 'Defenestration of Prague', description: 'Protestant nobles throw Habsburg officials out a window, sparking the Bohemian Revolt.' },
      { year: '1620', title: 'Battle of White Mountain', description: 'Imperial forces crush the Bohemian rebels, ending Czech independence for 300 years.' },
      { year: '1630', title: 'Swedish Intervention', description: 'Gustavus Adolphus enters the war, bringing revolutionary military tactics.' },
      { year: '1631', title: 'Battle of Breitenfeld', description: 'Gustavus Adolphus\'s Swedish army defeats the Imperial forces, a turning point in military history.' },
      { year: '1643', title: 'French Intervention', description: 'France officially enters the war against the Habsburgs, shifting it from religious to political conflict.' },
      { year: '1648', title: 'Peace of Westphalia', description: 'A series of treaties end the war, establishing the principle of state sovereignty and ending religious wars in Europe.' },
    ],
    notableFigures: [
      { name: 'Gustavus Adolphus', role: 'King of Sweden', description: 'The "Lion of the North," he revolutionized warfare with combined-arms tactics and was killed at the Battle of Lützen.' },
      { name: 'Cardinal Richelieu', role: 'Chief Minister of France', description: 'The Catholic cardinal who allied with Protestants to weaken the Habsburgs, practicing realpolitik over religion.' },
      { name: 'Albrecht von Wallenstein', role: 'Imperial General', description: 'A brilliant mercenary commander who raised his own army for the Emperor before being assassinated.' },
    ],
    legacy: 'The Peace of Westphalia established the modern system of sovereign states and non-interference in domestic affairs. The war devastated Germany, reducing its population by 30% and setting back its economy for generations. It also marked the end of religious wars in Europe and the rise of the nation-state.',
    relatedWars: ['seven-years-war', 'napoleonic-wars'],
  },
  {
    slug: 'english-civil-war',
    name: 'English Civil War',
    subtitle: 'The war that beheaded a king and planted the seeds of modern democracy',
    dateRange: '1642–1651',
    eraName: 'Early Modern',
    eraAccent: '#7a4010',
    coverQuery: 'english countryside fog dark',
    overview: 'The English Civil War was a series of armed conflicts between the Royalists (Cavaliers), who supported King Charles I, and the Parliamentarians (Roundheads), led by Oliver Cromwell. Rooted in disputes over royal vs. parliamentary power, religious freedom, and taxation, the war culminated in the unprecedented trial and execution of a king and the establishment of a short-lived republic.',
    keyFacts: {
      dates: '1642–1651',
      location: 'England, Scotland, Ireland',
      parties: 'Royalists (Cavaliers) vs. Parliamentarians (Roundheads)',
      casualties: 'Estimated 200,000 military and civilian deaths',
    },
    timeline: [
      { year: '1642', title: 'War Begins', description: 'Charles I raises his standard in Nottingham, calling loyal subjects to arms against Parliament.' },
      { year: '1645', title: 'Battle of Naseby', description: 'The New Model Army, under Fairfax and Cromwell, destroys the main Royalist army.' },
      { year: '1649', title: 'Execution of Charles I', description: 'Charles I is beheaded outside Whitehall Palace, the first English monarch executed by his own people.' },
      { year: '1651', title: 'Battle of Worcester', description: 'Cromwell\'s forces defeat Charles II\'s army; he flees to France, ending the war.' },
      { year: '1653', title: 'Cromwell as Lord Protector', description: 'Oliver Cromwell becomes Lord Protector, ruling England as a military dictatorship.' },
      { year: '1660', title: 'Restoration', description: 'Charles II is invited back from exile. The monarchy is restored, but royal power is permanently limited.' },
    ],
    notableFigures: [
      { name: 'Oliver Cromwell', role: 'Lord Protector of England', description: 'The Puritan military commander who led Parliament\'s armies and ruled England as a republic after defeating the monarchy.' },
      { name: 'Charles I', role: 'King of England, Scotland, and Ireland', description: 'His belief in the divine right of kings led him into conflict with Parliament and ultimately to the executioner\'s block.' },
      { name: 'Thomas Fairfax', role: 'Parliamentary Commander-in-Chief', description: 'The skilled general who led the New Model Army to victory before retiring rather than endorsing Cromwell\'s power grab.' },
    ],
    legacy: 'The English Civil War established the supremacy of Parliament over the monarchy and laid the groundwork for constitutional monarchy, habeas corpus, and the Bill of Rights (1689). It also inspired Enlightenment thinkers and American revolutionaries who saw Parliament\'s victory as a triumph of liberty.',
    relatedWars: ['thirty-years-war', 'american-revolution'],
  },
  {
    slug: 'seven-years-war',
    name: "Seven Years' War",
    subtitle: 'The first true global war that made Britain the world\'s dominant power',
    dateRange: '1756–1763',
    eraName: 'Early Modern',
    eraAccent: '#7a4010',
    coverQuery: '18th century ships battle sea',
    overview: 'The Seven Years\' War was the first truly global conflict, fought across Europe, North America, Africa, India, and the oceans. Often called the French and Indian War in America, it pitted Great Britain and Prussia against France, Austria, Spain, and Russia. The war established Britain as the dominant colonial power, paved the way for the British Empire, and sowed the seeds of the American Revolution.',
    keyFacts: {
      dates: '1756–1763',
      location: 'Europe, North America, India, West Africa, Philippines',
      parties: 'Great Britain, Prussia, Portugal vs. France, Spain, Austria, Russia',
      casualties: 'Estimated 900,000–1.5 million military deaths',
    },
    timeline: [
      { year: '1754', title: 'North American Skirmishes', description: 'George Washington\'s troops clash with the French at Jumonville Glen, sparking the conflict.' },
      { year: '1756', title: 'War Formally Declared', description: 'Britain declares war on France. The "Diplomatic Revolution" aligns Britain with Prussia.' },
      { year: '1757', title: 'Battle of Plassey', description: 'Robert Clive\'s East India Company defeats the Nawab of Bengal, establishing British control in India.' },
      { year: '1759', title: 'Year of Miracles', description: 'Britain wins at Quebec (capturing Canada), Minden, and Quiberon Bay. Prussia survives near-defeat.' },
      { year: '1762', title: 'Russia Withdraws', description: 'After Empress Elizabeth\'s death, pro-Prussian Peter III pulls Russia from the war, saving Frederick the Great.' },
      { year: '1763', title: 'Treaty of Paris', description: 'France cedes Canada and Louisiana to Britain and Spain. Britain becomes the world\'s foremost colonial power.' },
    ],
    notableFigures: [
      { name: 'Frederick the Great', role: 'King of Prussia', description: 'The brilliant military leader who defied Europe\'s greatest powers and saved Prussia against overwhelming odds.' },
      { name: 'William Pitt the Elder', role: 'British Prime Minister', description: 'The architect of British victory who poured resources into the naval and colonial war while subsidizing Prussia.' },
      { name: 'James Wolfe', role: 'British General', description: 'Captured Quebec in a daring night assault on the Plains of Abraham, dying in the moment of victory.' },
    ],
    legacy: 'Britain emerged as the world\'s leading colonial and naval power, dominating North America and India. The war\'s enormous cost led Britain to impose new taxes on its American colonies, generating resentment that exploded in the American Revolution a decade later. Prussia solidified its status as a great power.',
    relatedWars: ['thirty-years-war', 'napoleonic-wars'],
  },
  {
    slug: 'napoleonic-wars',
    name: 'Napoleonic Wars',
    subtitle: 'The emperor who conquered Europe — and the coalition that finally stopped him',
    dateRange: '1803–1815',
    eraName: 'Early Modern',
    eraAccent: '#7a4010',
    coverQuery: 'napoleon battlefield europe fog',
    overview: 'The Napoleonic Wars were a series of conflicts in which Napoleon Bonaparte\'s French Empire fought shifting coalitions of European powers. From Austerlitz to Waterloo, Napoleon dominated Europe through military genius and political ambition, spreading revolutionary French ideas across the continent. The wars reshaped Europe\'s borders, ended the Holy Roman Empire, and established new rules of warfare.',
    keyFacts: {
      dates: '1803–1815',
      location: 'Europe, Russia, Egypt, Atlantic Ocean',
      parties: 'French Empire vs. Britain, Austria, Russia, Prussia, Sweden, Portugal, Spain',
      casualties: 'Estimated 3.5–6 million military and civilian deaths',
    },
    timeline: [
      { year: '1803', title: 'War Resumes', description: 'Britain declares war on France after the brief Peace of Amiens. Napoleon prepares to invade England.' },
      { year: '1805', title: 'Battle of Trafalgar', description: 'Nelson destroys the French-Spanish fleet, securing British naval supremacy for a century.' },
      { year: '1805', title: 'Battle of Austerlitz', description: 'Napoleon\'s masterpiece: he defeats the combined Russian and Austrian armies in a stunning envelopment.' },
      { year: '1812', title: 'Invasion of Russia', description: 'Napoleon invades with 600,000 men. Only 100,000 survive the brutal Russian winter retreat.' },
      { year: '1813', title: 'Battle of Leipzig', description: 'The "Battle of Nations": Napoleon is decisively defeated by a coalition of Prussia, Austria, Russia, and Sweden.' },
      { year: '1815', title: 'Waterloo', description: 'Wellington and Blücher defeat Napoleon in Belgium, ending his "Hundred Days" return. Napoleon is exiled to St. Helena.' },
    ],
    notableFigures: [
      { name: 'Napoleon Bonaparte', role: 'Emperor of the French', description: 'One of history\'s greatest military commanders, he conquered most of Europe before his final defeat at Waterloo.' },
      { name: 'Arthur Wellesley, Duke of Wellington', role: 'British General & Prime Minister', description: 'The "Iron Duke" who built a multinational army and defeated Napoleon at Waterloo.' },
      { name: 'Mikhail Kutuzov', role: 'Russian Field Marshal', description: 'The wily Russian commander who abandoned Moscow but preserved his army, ultimately destroying Napoleon\'s Grande Armée.' },
    ],
    legacy: 'The Napoleonic Wars redrew the map of Europe at the Congress of Vienna (1815), establishing a balance of power that lasted nearly a century. Nationalism spread across the continent, the Holy Roman Empire was replaced by the German Confederation, and the Napoleonic Code influenced legal systems worldwide.',
    relatedWars: ['seven-years-war', 'american-civil-war'],
  },

  // ============ MODERN ERA ============
  {
    slug: 'american-civil-war',
    name: 'American Civil War',
    subtitle: 'The bloodiest war in American history that ended slavery and preserved the Union',
    dateRange: '1861–1865',
    eraName: 'Modern Era',
    eraAccent: '#7a2a15',
    coverQuery: 'civil war battlefield smoke',
    overview: 'The American Civil War was fought between the United States (the Union) and eleven Southern states that seceded to form the Confederate States of America. The central issue was slavery, compounded by economic and political differences between North and South. The war became the deadliest in American history, killing 620,000 soldiers. Union victory ended slavery, preserved the Union, and transformed the United States into a unified, industrialized nation.',
    keyFacts: {
      dates: 'April 12, 1861 – May 9, 1865',
      location: 'Eastern and Southern United States',
      parties: 'United States (Union) vs. Confederate States of America',
      casualties: '620,000 military deaths (estimated), 50,000+ civilian deaths',
    },
    timeline: [
      { year: '1860', title: 'Lincoln Elected', description: 'Abraham Lincoln\'s election on an anti-slavery platform prompts South Carolina to secede.' },
      { year: 'April 1861', title: 'Fort Sumter', description: 'Confederate forces fire on the federal fort in Charleston harbor, starting the war.' },
      { year: 'July 1863', title: 'Battle of Gettysburg', description: 'The turning point: Lee\'s invasion of the North is defeated after three days of the war\'s bloodiest fighting.' },
      { year: 'January 1863', title: 'Emancipation Proclamation', description: 'Lincoln declares slaves in rebel states free, transforming the war into a fight for human freedom.' },
      { year: 'September 1864', title: 'Sherman\'s March to Sea', description: 'Union General Sherman cuts a 400-mile swath of destruction through Georgia, breaking Confederate morale.' },
      { year: 'April 1865', title: 'Lee Surrenders at Appomattox', description: 'Lee surrenders to Grant in a modest farmhouse, effectively ending the war.' },
    ],
    notableFigures: [
      { name: 'Abraham Lincoln', role: '16th President of the United States', description: 'Guided the Union through war, issued the Emancipation Proclamation, and was assassinated days after the war ended.' },
      { name: 'Ulysses S. Grant', role: 'Union General-in-Chief', description: 'The relentless commander whose aggressive strategy finally defeated the Confederacy; later became president.' },
      { name: 'Robert E. Lee', role: 'Confederate General', description: 'The brilliant commander of the Army of Northern Virginia, revered even in defeat for his tactical skill.' },
    ],
    legacy: 'The Civil War ended slavery in the United States through the 13th Amendment and established federal supremacy over states\' rights. It accelerated American industrialization and set the stage for Reconstruction. However, the failure to fully secure civil rights for freed slaves left a legacy of racial inequality that continues to shape American society.',
    relatedWars: ['napoleonic-wars', 'world-war-i'],
  },
  {
    slug: 'franco-prussian-war',
    name: 'Franco-Prussian War',
    subtitle: 'The war that created a united Germany and toppled a French empire',
    dateRange: '1870–1871',
    eraName: 'Modern Era',
    eraAccent: '#7a2a15',
    coverQuery: 'paris 1870 historical dark',
    overview: 'The Franco-Prussian War was a decisive conflict between the Second French Empire of Napoleon III and the North German Confederation led by Prussia. Bismarck\'s diplomatic maneuvering provoked France into declaring war, but Prussia\'s superior military organization and leadership quickly overwhelmed the French. The war resulted in the fall of the French Empire, the unification of Germany, and the creation of a bitter Franco-German rivalry that would shape 20th-century Europe.',
    keyFacts: {
      dates: 'July 19, 1870 – May 10, 1871',
      location: 'France and the German states',
      parties: 'Prussia-led North German Confederation vs. Second French Empire',
      casualties: '180,000+ French deaths, 50,000+ German deaths',
    },
    timeline: [
      { year: 'July 1870', title: 'Ems Telegram', description: 'Bismarck\'s edited telegram provokes France into declaring war on Prussia.' },
      { year: 'September 1, 1870', title: 'Battle of Sedan', description: 'The Prussian army encircles and captures Emperor Napoleon III himself.' },
      { year: 'September 1870', title: 'Siege of Paris Begins', description: 'German forces besiege Paris; the city holds out for four months through extreme hardship.' },
      { year: 'January 1871', title: 'Paris Surrenders', description: 'Facing starvation, Paris capitulates. France agrees to armistice and harsh peace terms.' },
      { year: 'January 18, 1871', title: 'German Empire Proclaimed', description: 'In the Hall of Mirrors at Versailles, William I is crowned German Emperor.' },
      { year: 'March 1871', title: 'Paris Commune', description: 'Parisian radicals revolt and establish a brief socialist government before being crushed by the French army.' },
    ],
    notableFigures: [
      { name: 'Otto von Bismarck', role: 'Chancellor of Prussia', description: 'The "Iron Chancellor" who masterfully provoked France into a war that unified Germany under Prussian leadership.' },
      { name: 'Helmuth von Moltke the Elder', role: 'Prussian Chief of Staff', description: 'The military genius who modernized the Prussian army and planned the swift destruction of French forces.' },
      { name: 'Napoleon III', role: 'Emperor of the French', description: 'Nephew of Napoleon I, his rash declaration of war led to his capture and the collapse of the Second Empire.' },
    ],
    legacy: 'Germany\'s unification shifted the European balance of power, creating a dominant industrial and military power in Central Europe. The loss of Alsace-Lorraine to Germany fueled French revanchism and was a direct cause of World War I. The siege tactics and total mobilization of the Franco-Prussian War prefigured the world wars of the next century.',
    relatedWars: ['napoleonic-wars', 'world-war-i'],
  },
  {
    slug: 'russo-japanese-war',
    name: 'Russo-Japanese War',
    subtitle: 'The first victory of an Asian power over a European empire in the modern era',
    dateRange: '1904–1905',
    eraName: 'Modern Era',
    eraAccent: '#7a2a15',
    coverQuery: 'japan sea battle historic',
    overview: 'The Russo-Japanese War was fought between the Russian Empire and the Empire of Japan over rival territorial ambitions in Manchuria and Korea. In a stunning upset, Japan\'s modernized military consistently defeated Russian forces on land and at sea, culminating in the destruction of the Russian Baltic Fleet at the Battle of Tsushima. The war marked the first time an Asian power had defeated a European great power in the modern era.',
    keyFacts: {
      dates: 'February 8, 1904 – September 5, 1905',
      location: 'Manchuria, Korea, Yellow Sea, Sea of Japan',
      parties: 'Empire of Japan vs. Russian Empire',
      casualties: '75,000+ Japanese deaths, 85,000+ Russian deaths',
    },
    timeline: [
      { year: 'February 1904', title: 'Surprise Attack', description: 'Japan launches a surprise naval attack on the Russian fleet at Port Arthur.' },
      { year: 'May 1904', title: 'Siege of Port Arthur', description: 'Japanese forces besiege the Russian-held port; it falls after 148 days.' },
      { year: 'February 1905', title: 'Battle of Mukden', description: 'The largest battle of the war: 600,000 men fight for three weeks. Japan wins, but at heavy cost.' },
      { year: 'May 1905', title: 'Battle of Tsushima', description: 'Admiral Togo annihilates the Russian Baltic Fleet, which had sailed 18,000 miles to reach Japan.' },
      { year: 'September 1905', title: 'Treaty of Portsmouth', description: 'President Theodore Roosevelt mediates peace. Japan gains dominance in Korea and southern Manchuria.' },
    ],
    notableFigures: [
      { name: 'Admiral Togo Heihachiro', role: 'Commander of Japanese Combined Fleet', description: 'The "Nelson of the East" who destroyed the Russian fleet at Tsushima in one of history\'s decisive naval battles.' },
      { name: 'General Nogi Maresuke', role: 'Japanese Imperial Army Commander', description: 'Led the costly siege of Port Arthur and became a national icon of Bushido loyalty.' },
      { name: 'Tsar Nicholas II', role: 'Emperor of Russia', description: 'His incompetent war management and the resulting unrest led directly to the 1905 Russian Revolution.' },
    ],
    legacy: 'Japan\'s victory established it as a major world power and emboldened its imperial ambitions. Russia\'s defeat triggered the 1905 Revolution, forcing political reforms and revealing the Tsarist regime\'s weakness. The war also marked the debut of modern trench warfare, foreshadowing World War I.',
    relatedWars: ['world-war-i', 'world-war-ii'],
  },

  // ============ WORLD WARS ============
  {
    slug: 'world-war-i',
    name: 'World War I',
    subtitle: 'The Great War that destroyed empires and reshaped the 20th century',
    dateRange: '1914–1918',
    eraName: 'World Wars',
    eraAccent: '#7a2a45',
    coverQuery: 'trench warfare mud dark',
    overview: 'World War I, then called the Great War, was the deadliest conflict the world had ever seen. Triggered by the assassination of Archduke Franz Ferdinand, the war pitted the Allies (Britain, France, Russia) against the Central Powers (Germany, Austria-Hungary, Ottoman Empire). Trench warfare on the Western Front caused millions of casualties for minimal territorial gains. The war brought down four empires, introduced modern weapons of mass destruction, and set the stage for an even deadlier conflict two decades later.',
    keyFacts: {
      dates: 'July 28, 1914 – November 11, 1918',
      location: 'Europe, Middle East, Africa, East Asia, Atlantic',
      parties: 'Allied Powers (France, Britain, Russia, Italy, US) vs. Central Powers (Germany, Austria-Hungary, Ottoman Empire, Bulgaria)',
      casualties: '16 million military deaths, 7 million civilian deaths',
    },
    timeline: [
      { year: 'June 28, 1914', title: 'Assassination in Sarajevo', description: 'Gavrilo Princip kills Archduke Franz Ferdinand, triggering a chain reaction of alliance obligations.' },
      { year: 'August 1914', title: 'War Breaks Out', description: 'Germany invades Belgium (Schlieffen Plan). Britain declares war. The "lights go out all over Europe."' },
      { year: 'September 1914', title: 'First Battle of the Marne', description: 'French and British forces halt the German advance; the war becomes a stalemate of trenches from Switzerland to the Channel.' },
      { year: '1916', title: 'Battle of the Somme', description: '1 million casualties, 60,000 British dead on the first day alone. A symbol of futile slaughter.' },
      { year: 'April 1917', title: 'US Enters the War', description: 'Germany\'s unrestricted submarine warfare and the Zimmerman Telegram bring America into the war.' },
      { year: 'November 11, 1918', title: 'Armistice', description: 'Germany signs an armistice in a railway car at Compiègne. Fighting ends at the 11th hour of the 11th day of the 11th month.' },
    ],
    notableFigures: [
      { name: 'Kaizer Wilhelm II', role: 'German Emperor', description: 'His aggressive diplomacy and militarism isolated Germany and set the stage for war.' },
      { name: 'Ferdinand Foch', role: 'Supreme Allied Commander', description: 'The French general who coordinated the Allied offensives that finally broke Germany in 1918.' },
      { name: 'Woodrow Wilson', role: 'President of the United States', description: 'He entered the war to "make the world safe for democracy" and proposed the League of Nations.' },
    ],
    legacy: 'World War I caused the collapse of the German, Austro-Hungarian, Ottoman, and Russian empires. The punitive Treaty of Versailles left Germany humiliated and economically crippled, fueling the rise of Nazism. The war also advanced women\'s suffrage, introduced mechanized warfare, and redrew the map of the Middle East with boundaries that still cause conflict.',
    relatedWars: ['world-war-ii', 'russian-civil-war'],
  },
  {
    slug: 'world-war-ii',
    name: 'World War II',
    subtitle: 'The deadliest war in human history — a global struggle for freedom against tyranny',
    dateRange: '1939–1945',
    eraName: 'World Wars',
    eraAccent: '#7a2a45',
    coverQuery: 'world war soldier dark cinematic',
    overview: 'World War II was the most widespread and deadliest conflict in history, involving 30 countries and all the world\'s great powers. Nazi Germany, under Adolf Hitler, conquered most of Europe before being defeated by the Allies (Britain, the Soviet Union, the United States). The war featured the Holocaust, the atomic bomb, and total war on an unprecedented scale. It ended with Allied victory and the emergence of the US and USSR as superpowers.',
    keyFacts: {
      dates: 'September 1, 1939 – September 2, 1945',
      location: 'Europe, Pacific, Atlantic, North Africa, East Asia, Mediterranean',
      parties: 'Allies (US, UK, USSR, China, France) vs. Axis (Germany, Italy, Japan)',
      casualties: '22–25 million military deaths, 45–55 million civilian deaths (including 6 million Jews in the Holocaust)',
    },
    timeline: [
      { year: '1939', title: 'Germany Invades Poland', description: 'Blitzkrieg tactics overwhelm Poland. Britain and France declare war on Germany.' },
      { year: 'June 1941', title: 'Operation Barbarossa', description: 'Germany invades the Soviet Union in the largest military operation in history.' },
      { year: 'December 1941', title: 'Pearl Harbor', description: 'Japan\'s surprise attack on the US Pacific Fleet brings America into the war.' },
      { year: 'June 1944', title: 'D-Day — Normandy Invasion', description: 'The largest amphibious invasion in history begins the liberation of Western Europe.' },
      { year: 'May 1945', title: 'Germany Surrenders', description: 'Hitler commits suicide in his Berlin bunker. Germany surrenders unconditionally.' },
      { year: 'August 1945', title: 'Atomic Bombs & Japan Surrenders', description: 'Hiroshima and Nagasaki are destroyed by atomic bombs. Japan surrenders on August 15.' },
    ],
    notableFigures: [
      { name: 'Franklin D. Roosevelt', role: 'President of the United States', description: 'Led America through the Depression and most of the war, a central architect of the Allied victory.' },
      { name: 'Winston Churchill', role: 'Prime Minister of the United Kingdom', description: 'His defiant leadership and oratory inspired Britain to stand alone against Nazi Germany in 1940.' },
      { name: 'Joseph Stalin', role: 'Soviet Dictator', description: 'Despite brutal purges, he mobilized the Soviet war machine to crush the German army at Stalingrad and Berlin.' },
    ],
    legacy: 'World War II reshaped the global order. The United Nations was founded to prevent future wars. The Cold War began as the US and USSR divided Europe. Decolonization accelerated as European empires weakened. The war accelerated civil rights movements, technological innovation (computers, radar, jets), and the nuclear age.',
    relatedWars: ['world-war-i', 'korean-war'],
  },
  {
    slug: 'spanish-civil-war',
    name: 'Spanish Civil War',
    subtitle: 'The brutal dress rehearsal for World War II',
    dateRange: '1936–1939',
    eraName: 'World Wars',
    eraAccent: '#7a2a45',
    coverQuery: 'spain ruins 1930s dark',
    overview: 'The Spanish Civil War was fought between the Republican loyalists (the elected government) and the Nationalists, a fascist-aligned rebel faction led by General Francisco Franco. The war became a proxy conflict: Nazi Germany and Fascist Italy supported Franco, while the Soviet Union and International Brigades of volunteers backed the Republicans. The Nationalist victory installed Franco\'s dictatorship, which lasted until 1975.',
    keyFacts: {
      dates: 'July 17, 1936 – April 1, 1939',
      location: 'Spain, Spanish Morocco, Mediterranean',
      parties: 'Nationalists (Franco, Falange) vs. Republicans (Popular Front, International Brigades)',
      casualties: '200,000–500,000 military deaths, 200,000+ civilian deaths',
    },
    timeline: [
      { year: 'July 1936', title: 'Military Coup', description: 'Franco launches a coup from Spanish Morocco; the coup fails to take Madrid, leading to civil war.' },
      { year: 'August 1936', title: 'Foreign Intervention', description: 'Hitler sends the Condor Legion and Mussolini sends troops to support Franco.' },
      { year: 'April 1937', title: 'Bombing of Guernica', description: 'The German Condor Legion bombs the Basque town of Guernica, killing hundreds of civilians.' },
      { year: 'July 1938', title: 'Battle of the Ebro', description: 'The longest and bloodiest battle of the war; the Republican army is broken.' },
      { year: 'January 1939', title: 'Barcelona Falls', description: 'Nationalist forces capture Barcelona, triggering a mass exodus of refugees to France.' },
      { year: 'April 1939', title: 'Nationalist Victory', description: 'Madrid surrenders. Franco declares victory and establishes a dictatorship lasting 36 years.' },
    ],
    notableFigures: [
      { name: 'Francisco Franco', role: 'Nationalist General & Dictator', description: 'The fascist-aligned commander who became Spain\'s dictator after defeating the Republican government.' },
      { name: 'George Orwell', role: 'International Brigades Volunteer', description: 'Fought for the Republicans; his experiences inspired "Homage to Catalonia" and his anti-totalitarian writings.' },
      { name: 'Dolores Ibárruri (La Pasionaria)', role: 'Republican Leader & Orator', description: 'The fiery communist orator whose rallying cry "¡No pasarán!" (They shall not pass) became the Republican slogan.' },
    ],
    legacy: 'The Spanish Civil War served as a brutal testing ground for the weapons and tactics of World War II, including aerial bombing of civilian populations. It deepened the divide between fascism and democracy. Franco\'s long dictatorship isolated Spain from post-war Europe, though the country later transitioned to democracy after his death.',
    relatedWars: ['world-war-ii', 'russian-civil-war'],
  },

  // ============ COLD WAR ============
  {
    slug: 'korean-war',
    name: 'Korean War',
    subtitle: 'The forgotten war that divided a peninsula and defined the Cold War',
    dateRange: '1950–1953',
    eraName: 'Cold War Era',
    eraAccent: '#3a2a6a',
    coverQuery: 'korea mountains soldier dark',
    overview: 'The Korean War began when North Korea invaded South Korea in June 1950. The UN, led by the United States, intervened to defend the South, while China and the Soviet Union backed the North. The war seesawed dramatically: from the Pusan Perimeter to Inchon, then to the Yalu River before Chinese intervention pushed UN forces back. It ended in 1953 with an armistice but no peace treaty, leaving the Korean Peninsula divided along the DMZ to this day.',
    keyFacts: {
      dates: 'June 25, 1950 – July 27, 1953',
      location: 'Korean Peninsula, Yellow Sea, Sea of Japan',
      parties: 'UN forces (primarily US) and South Korea vs. North Korea, China, Soviet Union',
      casualties: '1.2 million UN/ROK deaths, 1.5 million Communist deaths, 2.5 million+ civilian deaths',
    },
    timeline: [
      { year: 'June 1950', title: 'North Korea Invades', description: 'North Korean forces storm across the 38th parallel, capturing Seoul in three days.' },
      { year: 'September 1950', title: 'Inchon Landing', description: 'General MacArthur\'s brilliant amphibious assault cuts North Korean supply lines and turns the tide.' },
      { year: 'October 1950', title: 'China Enters the War', description: 'Chinese forces cross the Yalu River in massive numbers, pushing UN forces back.' },
      { year: 'April 1951', title: 'Truman Fires MacArthur', description: 'President Truman dismisses MacArthur for insubordination over expanding the war to China.' },
      { year: 'July 1953', title: 'Armistice Signed', description: 'After two years of stalemate and trench warfare, both sides sign an armistice at Panmunjom.' },
    ],
    notableFigures: [
      { name: 'Douglas MacArthur', role: 'UN Forces Commander', description: 'The legendary general who orchestrated the Inchon landing before being fired for insubordination.' },
      { name: 'Syngman Rhee', role: 'President of South Korea', description: 'The anti-communist leader of South Korea who refused to sign the armistice.' },
      { name: 'Mao Zedong', role: 'Chairman of China', description: 'Despite a ravaged economy, he sent massive forces into Korea to prevent a US ally on China\'s border.' },
    ],
    legacy: 'The Korean War set the pattern for the Cold War: limited proxy warfare, nuclear brinkmanship, and containment. It cemented the division of Korea, with the North becoming an isolated Stalinist state. The war also militarized the US-Japan alliance and spurred American rearmament. The DMZ remains the most heavily fortified border in the world.',
    relatedWars: ['vietnam-war', 'world-war-ii'],
  },
  {
    slug: 'vietnam-war',
    name: 'Vietnam War',
    subtitle: 'The war that divided America and changed the rules of modern warfare',
    dateRange: '1955–1975',
    eraName: 'Cold War Era',
    eraAccent: '#3a2a6a',
    coverQuery: 'vietnam jungle dark cinematic',
    overview: 'The Vietnam War was a long, costly conflict between the communist government of North Vietnam and South Vietnam, backed by the United States. The US became deeply involved to contain communism, but faced a determined guerrilla insurgency (Viet Cong) and a hostile environment. Despite overwhelming American firepower, North Vietnam\'s Tet Offensive turned US public opinion against the war. Saigon fell in 1975, and the US withdrew in defeat.',
    keyFacts: {
      dates: 'November 1, 1955 – April 30, 1975',
      location: 'Vietnam, Laos, Cambodia, South China Sea',
      parties: 'North Vietnam (Viet Cong) vs. South Vietnam and United States',
      casualties: '58,000 US deaths, 200,000+ South Vietnamese deaths, 1.1 million North Vietnamese/Viet Cong deaths, 2 million+ civilians',
    },
    timeline: [
      { year: '1954', title: 'Geneva Accords', description: 'Vietnam is temporarily divided at the 17th parallel; elections to unify the country are never held.' },
      { year: 'August 1964', title: 'Gulf of Tonkin Resolution', description: 'A reported attack on US destroyers leads Congress to authorize military intervention.' },
      { year: 'January 1968', title: 'Tet Offensive', description: 'A massive surprise attack across South Vietnam turns into a military defeat for the Viet Cong but a psychological victory.' },
      { year: 'March 1968', title: 'My Lai Massacre', description: 'US troops kill hundreds of unarmed civilians in a village, fueling anti-war sentiment.' },
      { year: '1973', title: 'Paris Peace Accords', description: 'US forces withdraw, leaving the South Vietnamese to fight alone.' },
      { year: 'April 1975', title: 'Fall of Saigon', description: 'North Vietnamese tanks roll into Saigon. The last Americans evacuate by helicopter from the embassy roof.' },
    ],
    notableFigures: [
      { name: 'Vo Nguyen Giap', role: 'North Vietnamese General', description: 'The brilliant strategist who defeated France at Dien Bien Phu and the US through protracted guerrilla warfare.' },
      { name: 'Lyndon B. Johnson', role: 'President of the United States', description: 'Escalated the war dramatically only to see it destroy his presidency and his Great Society programs.' },
      { name: 'Ho Chi Minh', role: 'Founder & Leader of North Vietnam', description: 'The communist revolutionary who dedicated his life to Vietnamese independence and unification.' },
    ],
    legacy: 'The Vietnam War was a catastrophic failure of US foreign policy, causing a "credibility gap" between government and citizens. The War Powers Act (1973) limited presidential authority to commit forces. The war devastated Vietnam through bombing and Agent Orange, and the "Vietnam Syndrome" discouraged US military intervention for decades.',
    relatedWars: ['korean-war', 'soviet-afghan-war'],
  },
  {
    slug: 'arab-israeli-wars',
    name: 'Arab-Israeli Wars',
    subtitle: 'The unresolved conflict that has defined the modern Middle East',
    dateRange: '1948–1973',
    eraName: 'Cold War Era',
    eraAccent: '#3a2a6a',
    coverQuery: 'desert war middle east',
    overview: 'The Arab-Israeli Wars encompass a series of major conflicts between Israel and its Arab neighbors. The 1948 war established Israeli independence but created the Palestinian refugee crisis. The 1967 Six-Day War was a stunning Israeli victory that captured the West Bank, Gaza, Sinai, and Golan Heights. The 1973 Yom Kippur War saw Egypt and Syria launch a surprise attack, leading to a negotiated peace process and the first Arab recognition of Israel.',
    keyFacts: {
      dates: '1948, 1956, 1967, 1973 (major wars)',
      location: 'Israel, Palestine, Sinai, Golan Heights, West Bank',
      parties: 'Israel vs. Egypt, Jordan, Syria, Lebanon, Iraq, and Palestinian forces',
      casualties: '70,000+ military deaths, 20,000+ civilian deaths across all wars',
    },
    timeline: [
      { year: '1948', title: 'War of Independence', description: 'Israel declares independence; five Arab armies invade. Israel survives and expands its territory.' },
      { year: '1956', title: 'Suez Crisis', description: 'Israel, Britain, and France invade Egypt after Nasser nationalizes the Suez Canal.' },
      { year: 'June 1967', title: 'Six-Day War', description: 'Israel launches preemptive strikes, capturing the Sinai, Gaza, West Bank, East Jerusalem, and Golan Heights.' },
      { year: 'October 1973', title: 'Yom Kippur War', description: 'Egypt and Syria launch a surprise attack on the holiest day of the Jewish calendar. Israel repels both.' },
      { year: '1979', title: 'Camp David Accords', description: 'Egypt and Israel sign a peace treaty, the first between Israel and an Arab state.' },
    ],
    notableFigures: [
      { name: 'David Ben-Gurion', role: 'Israel\'s First Prime Minister', description: 'The founding father who declared Israel\'s independence and led the young state through its formative wars.' },
      { name: 'Gamal Abdel Nasser', role: 'President of Egypt', description: 'The charismatic pan-Arab leader who nationalized the Suez Canal and became the voice of Arab nationalism.' },
      { name: 'Moshe Dayan', role: 'Israeli Defense Minister & General', description: 'The iconic eye-patched general who led Israel\'s victory in the Six-Day War.' },
    ],
    legacy: 'The Arab-Israeli conflict remains one of the world\'s most intractable disputes. The 1967 occupation of Palestinian territories created an ongoing crisis. The Yom Kippur War led to the 1973 oil embargo and reshaped global energy politics. The peace process has seen limited progress, with cycles of violence continuing to the present day.',
    relatedWars: ['vietnam-war', 'soviet-afghan-war'],
  },
  {
    slug: 'soviet-afghan-war',
    name: 'Soviet-Afghan War',
    subtitle: 'The Soviet Union\'s Vietnam — a decade-long quagmire that hastened its collapse',
    dateRange: '1979–1989',
    eraName: 'Cold War Era',
    eraAccent: '#3a2a6a',
    coverQuery: 'afghanistan mountains soldier dark',
    overview: 'The Soviet-Afghan War began when the USSR invaded Afghanistan to prop up a communist government facing a growing Islamist insurgency. The mujahideen rebels, backed by the US, Pakistan, and Saudi Arabia, fought a guerrilla war against Soviet forces. The conflict bled the Soviet military and economy for a decade and became a key factor in the USSR\'s disintegration. It also gave rise to the global jihadist movement.',
    keyFacts: {
      dates: 'December 24, 1979 – February 15, 1989',
      location: 'Afghanistan',
      parties: 'Soviet Union, Afghan communist government vs. Mujahideen (US/ Saudi/Pakistan-backed)',
      casualties: '15,000 Soviet deaths, 90,000+ mujahideen deaths, 1–2 million Afghan civilian deaths',
    },
    timeline: [
      { year: 'December 1979', title: 'Soviet Invasion', description: 'Soviet forces fly into Kabul, assassinate President Amin, and install a puppet leader.' },
      { year: '1980', title: 'Mujahideen Resistance', description: 'Afghan resistance fighters begin a guerrilla war, supplied by the US via Pakistan\'s ISI.' },
      { year: '1984', title: 'Stinger Missiles Arrive', description: 'US supplies shoulder-fired Stinger missiles, devastating Soviet air superiority.' },
      { year: '1986', title: 'Gorbachev Seeks Exit', description: 'Realizing the war is unwinnable, Gorbachev calls it a "bleeding wound" and plans withdrawal.' },
      { year: '1988', title: 'Geneva Accords', description: 'Afghanistan, Pakistan, the USSR, and the US sign agreements for Soviet withdrawal.' },
      { year: 'February 1989', title: 'Soviet Withdrawal Completed', description: 'The last Soviet troops cross the Friendship Bridge, ending a decade of occupation.' },
    ],
    notableFigures: [
      { name: 'Ahmad Shah Massoud', role: 'Mujahideen Commander', description: 'The "Lion of Panjshir," a brilliant guerrilla leader who repeatedly defeated Soviet offensives.' },
      { name: 'Mikhail Gorbachev', role: 'Soviet Leader', description: 'His decision to withdraw from Afghanistan was driven by the war\'s staggering cost to the Soviet economy.' },
      { name: 'Abdul Qadir', role: 'Afghan General & Pilot', description: 'Defected to the mujahideen with fighter jets, bombing Soviet positions.' },
    ],
    legacy: 'The Soviet-Afghan War is often called the USSR\'s Vietnam. The war demoralized the Soviet military, bankrupted the state, and fueled anti-communist nationalism in Soviet Central Asia. US-backed mujahideen eventually gave rise to the Taliban and Al-Qaeda. The war also left Afghanistan devastated, with millions of landmines and a shattered economy.',
    relatedWars: ['vietnam-war', 'arab-israeli-wars'],
  },
];

export function getWars(): WarData[] {
  return wars;
}

export function getWarBySlug(slug: string): WarData | undefined {
  return wars.find(w => w.slug === slug);
}

export function getEraAccents(): Record<string, string> {
  const accents: Record<string, string> = {};
  for (const w of wars) {
    accents[w.eraName] = w.eraAccent;
  }
  return accents;
}
