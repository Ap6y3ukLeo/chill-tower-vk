export type Language = 'ru' | 'en';

export interface SkinTranslation {
  name: string;
  desc: string;
  accessory: string;
}

export interface PhaseTranslation {
  name: string;
  desc: string;
}

export interface AppTranslations {
  // Game Titles (п. 5.1.3 Единообразие)
  gameTitle: string;
  gameShortTitle: string;
  gameSubtitle: string;
  gameDescription: string;

  // Game Modes
  modeEndless: string;
  modeLevels: string;
  modeEndlessDesc: string;
  modeLevelsDesc: string;
  selectModeHeading: string;

  // Level Mode HUD & UI
  levelLabel: string;
  levelGoal: string;
  levelModeBadge: string;
  noCloudWarning: string;
  levelsSelectTitle: string;
  levelsSelectSubtitle: string;
  totalStarsLabel: string;
  levelClearedTitle: string;
  levelFailedTitle: string;
  starsEarned: string;
  nextLevelBtn: string;
  retryLevelBtn: string;
  tryAgainBtn: string;
  replayLevelBtn: string;
  levelSelectBtn: string;
  levelsListBtn: string;
  mainMenuBtn: string;
  lockedBadge: string;
  completedBadge: string;
  playLevelBtn: string;
  allNotesBonus: string;
  star1Req: string;
  star2Req: string;
  star3Req: string;
  levelTargetReached: string;
  levelFailedReasonFall: string;
  levelFailedReasonSpikes: string;
  levelFailedReasonGlitch: string;

  // HUD & In-Game
  score: string;
  height: string;
  record: string;
  combo: string;
  notes: string;
  fallSaves: string;
  meters: string;
  perfect: string;
  good: string;
  shield: string;
  shieldLabel: string;
  magnet: string;
  magnetLabel: string;
  rocket: string;
  rocketLabel: string;
  slowMo: string;
  slowMoLabel: string;
  secondsSuffix: string;
  left: string;
  right: string;
  savesRemainingLabel: string;
  cozySaveCloud: string;
  newBiomeTitle: string;

  // Start Screen
  startHeading: string;
  startDesc: string;
  startBtn: string;
  startAscentBtn: string;
  startControlsHint: string;
  wrapScreenHint: string;
  notesHint: string;

  // Game Over Overlay
  gameOverTitle: string;
  gameOverHeading: string;
  reachedHeight: string;
  reachedHeightPrefix: string;
  finalScoreLabel: string;
  notesCollectedLabel: string;
  reviveBtn: string;
  wardrobeBtn: string;
  shopBtn: string;
  jumpAgainBtn: string;

  // Menu Modal
  menuTitle: string;
  menuSubtitle: string;
  pauseTitle: string;
  restartBtn: string;
  homeBtn: string;
  soundVolume: string;
  settingsShort: string;
  notesThisRunLabel: string;
  currentHeightLabel: string;
  resumeGame: string;
  worldLeaderboard: string;
  wardrobeAndSkins: string;
  fullscreenPc: string;
  volumeSettings: string;
  musicVolume: string;
  sfxVolume: string;
  musicOn: string;
  musicOff: string;
  controlsGuideTitle: string;
  controlsGuide1: string;
  controlsGuide2: string;
  controlsGuide3: string;
  controlsGuide4: string;

  // Shop / Wardrobe Modal
  shopTitle: string;
  balanceLabel: string;
  notesSuffix: string;
  watchAdBonus: string;
  catalogHeading: string;
  unlockedCount: string;
  equippedBadge: string;
  selectedBadge: string;
  selectBtn: string;
  buyForBtn: string;
  audioSettingsHeading: string;

  // Leaderboard Modal
  leaderboardTitle: string;
  leaderboardSubtitle: string;
  periodAll: string;
  periodWeekly: string;
  periodDaily: string;
  yourRecord: string;
  autoSyncBadge: string;
  loadingLeaderboard: string;
  noEntries: string;
  youBadge: string;
  topChampion: string;
  rankPrefix: string;

  // Biome / Sky Phases Array (4 distinct levels)
  biomes: PhaseTranslation[];

  // Skins Info
  skins: Record<string, SkinTranslation>;
}

export const translations: Record<Language, AppTranslations> = {
  ru: {
    // Game Titles (п. 5.1.3 Единообразие)
    gameTitle: 'Chill Tower: Lo-Fi Прыжки',
    gameShortTitle: 'Chill Tower',
    gameSubtitle: 'Уютный Lo-Fi вертикальный платформер',
    gameDescription: 'Поднимайтесь по виниловым пластинкам, книгам и пушистым подушкам под расслабляющий Lo-Fi саундтрек. Каждое приземление воспроизводит мелодию на калимбе!',

    // Game Modes
    modeEndless: 'Бесконечный',
    modeLevels: 'Уровни',
    modeEndlessDesc: 'Бесконечный подъем на рекорд со спасительным облачком',
    modeLevelsDesc: '12 уникальных уровней с испытаниями, звёздами и целью',
    selectModeHeading: 'Выберите режим игры:',

    // Level Mode HUD & UI
    levelLabel: 'Уровень',
    levelGoal: 'Цель:',
    levelModeBadge: 'Режим Уровней',
    noCloudWarning: 'Без спасительного облака!',
    levelsSelectTitle: 'Выбор Уровня',
    levelsSelectSubtitle: 'Пройдите все испытания и соберите все 36 звёзд!',
    totalStarsLabel: 'Собрано Звёзд:',
    levelClearedTitle: 'Уровень Пройден!',
    levelFailedTitle: 'Уровень Не Пройден',
    starsEarned: 'Заработано Звёзд',
    nextLevelBtn: 'Следующий Уровень ',
    retryLevelBtn: 'Повторить Попытку ↺',
    tryAgainBtn: 'Попробовать Снова',
    replayLevelBtn: 'Играть Заново',
    levelSelectBtn: 'Выбор Уровня',
    levelsListBtn: 'К Списку Уровней ',
    mainMenuBtn: 'Главное Меню ',
    lockedBadge: 'Закрыто',
    completedBadge: 'Пройдено',
    playLevelBtn: 'Играть',
    allNotesBonus: 'Идеально! Все ноты собраны! ',
    star1Req: ' 1 Звезда: Добраться до финиша',
    star2Req: ' 2 Звезды: Собрать большинство нот',
    star3Req: ' 3 Звезды: Идеальный сбор всех нот',
    levelTargetReached: 'Вы достигли золотой пластинки финиша!',
    levelFailedReasonFall: 'Падение! В режиме уровней спасительное облачко отключено.',
    levelFailedReasonSpikes: 'Шипы! Будьте аккуратнее при приземлении.',
    levelFailedReasonGlitch: 'Помехи сбили вас с ритма.',

    // HUD & In-Game
    score: 'Счёт',
    height: 'Высота',
    record: 'Рекорд',
    combo: 'КОМБО',
    notes: 'Ноты',
    fallSaves: 'Спасений:',
    meters: 'м',
    perfect: 'ИДЕАЛЬНО!',
    good: 'ОТЛИЧНО!',
    shield: 'ЩИТ',
    shieldLabel: 'Щит',
    magnet: 'МАГНИТ',
    magnetLabel: 'Магнит',
    rocket: 'РАКЕТА',
    rocketLabel: 'Портал',
    slowMo: 'ЗАМЕДЛЕНИЕ',
    slowMoLabel: 'Замедление',
    secondsSuffix: 'с',
    left: 'Влево',
    right: 'Вправо',
    savesRemainingLabel: 'Осталось спасений',
    cozySaveCloud: 'Уютный спасительный облак! ',
    newBiomeTitle: 'Новый Биом',

    // Start Screen
    startHeading: 'Chill Tower',
    startDesc: 'Поднимайтесь по виниловым пластинкам, книгам и пушистым подушкам под расслабляющий Lo-Fi саундтрек. Каждое приземление воспроизводит мелодию на калимбе!',
    startBtn: 'Начать Подъем (Пробел / Клик)',
    startAscentBtn: 'Начать Подъем (Пробел / Клик)',
    startControlsHint: '⬅  Стрелки / Свайп пальцем',
    wrapScreenHint: 'Перемещение сквозь стенки',
    notesHint: ' Ноты',

    // Game Over Overlay
    gameOverTitle: 'Уютный подъем завершен!',
    gameOverHeading: 'Уютный подъем завершен!',
    reachedHeight: 'Вы достигли высоты',
    reachedHeightPrefix: 'Вы достигли высоты',
    finalScoreLabel: 'Итоговые очки',
    notesCollectedLabel: 'Собрано нот',
    reviveBtn: 'Спастись!  (+2 жизни)',
    wardrobeBtn: 'Гардероб & Персонажи ',
    shopBtn: 'Гардероб & Персонажи ',
    jumpAgainBtn: 'Прыгнуть Снова',

    // Menu Modal
    menuTitle: 'Меню',
    menuSubtitle: 'Уютное меню & настройки',
    pauseTitle: 'ПАУЗА',
    restartBtn: 'ЗАНОВО',
    homeBtn: 'В МЕНЮ',
    soundVolume: 'Звуки SFX',
    settingsShort: 'Настройки',
    notesThisRunLabel: 'Ноты за забег',
    currentHeightLabel: 'Высота',
    resumeGame: 'Продолжить игру',
    worldLeaderboard: 'Мировой ТОП Лидеров',
    wardrobeAndSkins: 'Гардероб & Персонажи',
    fullscreenPc: 'Полноэкранный режим (ПК)',
    volumeSettings: 'Настройки Громкости',
    musicVolume: 'Громкость Музыки:',
    sfxVolume: 'Громкость Эффектов (SFX):',
    musicOn: 'Вкл',
    musicOff: 'Выкл',
    controlsGuideTitle: 'Управление',
    controlsGuide1: '• Стрелки ⬅  или A / D — Движение.',
    controlsGuide2: '• Сенсорный экран / свайп и экранные кнопки на мобильных.',
    controlsGuide3: '• Розовые подушки подбрасывают высоко вверх.',
    controlsGuide4: '• Собирайте  ноты для новых персонажей.',

    // Shop / Wardrobe Modal
    shopTitle: 'Уютная Гардеробная & Магазин',
    balanceLabel: 'Баланс:',
    notesSuffix: 'Нот',
    watchAdBonus: '+250  за рекламу',
    catalogHeading: 'Каталог Персонажей (12 Скинов)',
    unlockedCount: 'Разблокировано:',
    equippedBadge: 'Надет',
    selectedBadge: ' Выбран',
    selectBtn: 'Выбрать',
    buyForBtn: 'Купить за',
    audioSettingsHeading: 'Настройки Громкости Звука',

    // Leaderboard Modal
    leaderboardTitle: 'Мировой Топ Лидеров',
    leaderboardSubtitle: 'Лучшие игроки & рекорды',
    periodAll: 'Всё время',
    periodWeekly: 'За неделю',
    periodDaily: 'За сутки',
    yourRecord: 'Ваш Рекорд:',
    autoSyncBadge: 'Авто-синхронизация ',
    loadingLeaderboard: 'Загрузка таблицы лидеров...',
    noEntries: 'Пока нет результатов',
    youBadge: 'ВЫ',
    topChampion: 'Чемпион Темы',
    rankPrefix: 'Ранг #',

    // 4 Distinct Biomes mapped 1:1 to SKY_PHASES
    biomes: [
      { name: 'Уютная Комната', desc: 'Теплый ло-фай салон с гирляндами, винилом и лампой' },
      { name: 'Lo-Fi Сумерки', desc: 'Пыльный фиолетовый силуэт города, светящаяся луна и винил' },
      { name: 'Космическая Аврора', desc: 'Глубокий индиго, переливы северного сияния и созвездия' },
      { name: 'Звездный Космос', desc: 'Сказочные кольчатые планеты, космические туманности и галактики' },
    ],

    // Skins Info
    skins: {
      cat: {
        name: 'Котик в Свитере',
        desc: 'Уютный рыжий кот в вязаном свитере. Любит тёплый чай и винил.',
        accessory: 'Розовый свитер',
      },
      fox: {
        name: 'Рыжий Лисёнок',
        desc: 'Милый хитролисый лисенок в уютном шарфе и с маской кицунэ.',
        accessory: 'Шарфик & Маска',
      },
      panda: {
        name: 'Пандочка в Худи',
        desc: 'Сонная панда в мягком нежно-голубом оверсайз худи.',
        accessory: 'Оверсайз худи',
      },
      owl: {
        name: 'Ночная Совушка',
        desc: 'Мудрая совушка в шарфике, обожающая ночную музыку и винил.',
        accessory: 'Вязаный шарф',
      },
      spirit: {
        name: 'Дух Чая',
        desc: 'Парящий дух-призрак с кружкой горячего эрл грея.',
        accessory: 'Фарфоровая кружка',
      },
      chibi: {
        name: 'Чиби в Наушниках',
        desc: 'Аниме-чибик, погруженный в глубокие Lo-Fi хип-хоп волны.',
        accessory: 'Желтые наушники',
      },
      bunny: {
        name: 'Зайчик в Пижаме',
        desc: 'Пушистый заяц в ночной пижаме с рисунком полумесяца.',
        accessory: 'Звездная пижама',
      },
      penguin: {
        name: 'Пингвинчик в Шарфике',
        desc: 'Крошечный антарктический пингвин в красном шарфе.',
        accessory: 'Красный шарфик',
      },
      raccoon: {
        name: 'Уютный Енот',
        desc: 'Пушистый хитрый енот с любимой печенькой и чашечкой какао.',
        accessory: 'Какао & Печенька',
      },
      shiba: {
        name: 'Шиба-Ину в Свитерке',
        desc: 'Жёлтая радостная собачка сиба-ину в синем свитере.',
        accessory: 'Уютный синий свитер',
      },
      dragon: {
        name: 'Звёздный Дракончик',
        desc: 'Мифический маленький дракоша с космическими крыльями.',
        accessory: 'Звёздные крылышки',
      },
      capybara: {
        name: 'Капибара с Лимончиком',
        desc: 'Легендарная спокойная капибара с цитрусом на голове.',
        accessory: 'Лимончик & Дзен',
      },
    },
  },

  en: {
    // Game Titles (п. 5.1.3 Consistency)
    gameTitle: 'Chill Tower: Lo-Fi Jump',
    gameShortTitle: 'Chill Tower',
    gameSubtitle: 'Cozy Lo-Fi Vertical Jumper',
    gameDescription: 'Climb atop vinyl records, cozy books, and fluffy pillows to relaxing Lo-Fi beats. Every gentle landing plays a soothing kalimba melody!',

    // Game Modes
    modeEndless: 'Endless',
    modeLevels: 'Levels',
    modeEndlessDesc: 'Infinite climb for high scores with cozy rescue cloud',
    modeLevelsDesc: '12 handcrafted stages with star rating & finish goals',
    selectModeHeading: 'Select Game Mode:',

    // Level Mode HUD & UI
    levelLabel: 'Level',
    levelGoal: 'Goal:',
    levelModeBadge: 'Level Mode',
    noCloudWarning: 'No rescue cloud!',
    levelsSelectTitle: 'Level Select',
    levelsSelectSubtitle: 'Conquer every challenge and gather all 36 stars!',
    totalStarsLabel: 'Stars Collected:',
    levelClearedTitle: 'Level Cleared!',
    levelFailedTitle: 'Level Failed',
    starsEarned: 'Stars Earned',
    nextLevelBtn: 'Next Level ',
    retryLevelBtn: 'Try Again ↺',
    tryAgainBtn: 'Try Again',
    replayLevelBtn: 'Replay Level',
    levelSelectBtn: 'Level Select',
    levelsListBtn: 'Level Select ',
    mainMenuBtn: 'Main Menu ',
    lockedBadge: 'Locked',
    completedBadge: 'Cleared',
    playLevelBtn: 'Play',
    allNotesBonus: 'Flawless! All notes collected! ',
    star1Req: ' 1 Star: Reach the golden finish',
    star2Req: ' 2 Stars: Collect most notes',
    star3Req: ' 3 Stars: Perfect notes collection',
    levelTargetReached: 'You reached the golden finish vinyl!',
    levelFailedReasonFall: 'Fell down! The rescue cloud is disabled in Level Mode.',
    levelFailedReasonSpikes: 'Thorns! Land carefully on safe spots.',
    levelFailedReasonGlitch: 'Glitch disruption broke your rhythm.',

    // HUD & In-Game
    score: 'Score',
    height: 'Height',
    record: 'Best',
    combo: 'COMBO',
    notes: 'Notes',
    fallSaves: 'Saves:',
    meters: 'm',
    perfect: 'PERFECT!',
    good: 'GREAT!',
    shield: 'SHIELD',
    shieldLabel: 'Shield',
    magnet: 'MAGNET',
    magnetLabel: 'Magnet',
    rocket: 'ROCKET',
    rocketLabel: 'Rocket',
    slowMo: 'SLOW-MO',
    slowMoLabel: 'Slow-Mo',
    secondsSuffix: 's',
    left: 'Left',
    right: 'Right',
    savesRemainingLabel: 'Saves left',
    cozySaveCloud: 'Cozy rescue cloud! ',
    newBiomeTitle: 'New Biome',

    // Start Screen
    startHeading: 'Chill Tower',
    startDesc: 'Climb atop vinyl records, cozy books, and fluffy pillows to relaxing Lo-Fi beats. Every gentle landing plays a soothing kalimba melody!',
    startBtn: 'Start Climb (Space / Click)',
    startAscentBtn: 'Start Climb (Space / Click)',
    startControlsHint: '⬅  Arrow Keys / Touch Swipe',
    wrapScreenHint: 'Screen Wraparound',
    notesHint: ' Notes',

    // Game Over Overlay
    gameOverTitle: 'Cozy Climb Complete!',
    gameOverHeading: 'Cozy Climb Complete!',
    reachedHeight: 'You reached an altitude of',
    reachedHeightPrefix: 'You reached an altitude of',
    finalScoreLabel: 'Final Score',
    notesCollectedLabel: 'Notes Collected',
    reviveBtn: 'Revive!  (+2 Lives)',
    wardrobeBtn: 'Wardrobe & Characters ',
    shopBtn: 'Wardrobe & Characters ',
    jumpAgainBtn: 'Jump Again',

    // Menu Modal
    menuTitle: 'Menu',
    menuSubtitle: 'Cozy Menu & Settings',
    pauseTitle: 'PAUSED',
    restartBtn: 'RESTART',
    homeBtn: 'MAIN MENU',
    soundVolume: 'SFX Sound',
    settingsShort: 'Settings',
    notesThisRunLabel: 'Run Notes',
    currentHeightLabel: 'Height',
    resumeGame: 'Resume Game',
    worldLeaderboard: 'Global Leaderboard',
    wardrobeAndSkins: 'Wardrobe & Characters',
    fullscreenPc: 'Fullscreen Mode (PC)',
    volumeSettings: 'Volume Settings',
    musicVolume: 'Music Volume:',
    sfxVolume: 'Effects (SFX) Volume:',
    musicOn: 'On',
    musicOff: 'Off',
    controlsGuideTitle: 'Controls',
    controlsGuide1: '• Arrow Keys ⬅  or A / D — Move sideways.',
    controlsGuide2: '• Touch screen drag & on-screen buttons on mobile.',
    controlsGuide3: '• Pink fluffy pillows give high super jumps.',
    controlsGuide4: '• Collect  notes to unlock charming characters.',

    // Shop / Wardrobe Modal
    shopTitle: 'Cozy Wardrobe & Shop',
    balanceLabel: 'Balance:',
    notesSuffix: 'Notes',
    watchAdBonus: '+250  for Ad',
    catalogHeading: 'Character Catalog (12 Skins)',
    unlockedCount: 'Unlocked:',
    equippedBadge: 'Equipped',
    selectedBadge: ' Selected',
    selectBtn: 'Select',
    buyForBtn: 'Buy for',
    audioSettingsHeading: 'Audio Volume Settings',

    // Leaderboard Modal
    leaderboardTitle: 'Global Leaderboard',
    leaderboardSubtitle: 'Top players & high scores',
    periodAll: 'All Time',
    periodWeekly: 'Weekly',
    periodDaily: 'Daily',
    yourRecord: 'Your Record:',
    autoSyncBadge: 'Cloud Auto-Sync ',
    loadingLeaderboard: 'Loading leaderboard...',
    noEntries: 'No scores yet',
    youBadge: 'YOU',
    topChampion: 'Theme Champion',
    rankPrefix: 'Rank #',

    // 4 Distinct Biomes mapped 1:1 to SKY_PHASES
    biomes: [
      { name: 'Cozy Bedroom', desc: 'Warm Lo-Fi lounge with cozy window glow and spinning vinyl' },
      { name: 'Lo-Fi Twilight', desc: 'Dusty purple city silhouette, glowing moon, and vinyl' },
      { name: 'Cosmic Aurora', desc: 'Deep indigo skies, northern lights glow, and constellations' },
      { name: 'Starry Cosmos', desc: 'Dreamy ringed planets, celestial nebulae, and galaxies' },
    ],

    // Skins Info
    skins: {
      cat: {
        name: 'Cozy Knit Cat',
        desc: 'Charming ginger cat in a warm knitted sweater. Loves hot tea and vinyl.',
        accessory: 'Pink Sweater',
      },
      fox: {
        name: 'Cozy Fox',
        desc: 'Cute clever fox with a warm knitted scarf and a kitsune mask.',
        accessory: 'Scarf & Mask',
      },
      panda: {
        name: 'Hoodie Panda',
        desc: 'Sleepy panda wrapped in a soft pastel oversized hoodie.',
        accessory: 'Oversized Hoodie',
      },
      owl: {
        name: 'Night Owl',
        desc: 'Wise little owl in a warm scarf who loves late-night vinyl sessions.',
        accessory: 'Knitted Scarf',
      },
      spirit: {
        name: 'Tea Spirit',
        desc: 'Floating friendly ghost holding a steaming cup of hot Earl Grey.',
        accessory: 'Porcelain Mug',
      },
      chibi: {
        name: 'Lo-Fi Chibi',
        desc: 'Anime chibi boy immersed in deep Lo-Fi hip-hop melodic waves.',
        accessory: 'Yellow Headphones',
      },
      bunny: {
        name: 'Pajama Bunny',
        desc: 'Fluffy bunny wearing cozy pajamas with crescent moon patterns.',
        accessory: 'Starlight Pajamas',
      },
      penguin: {
        name: 'Scarf Penguin',
        desc: 'Tiny Antarctic penguin with an iconic warm red woolen scarf.',
        accessory: 'Red Woolen Scarf',
      },
      raccoon: {
        name: 'Cozy Raccoon',
        desc: 'Fluffy cheeky raccoon enjoying delicious cookies and warm cocoa.',
        accessory: 'Hot Cocoa & Cookie',
      },
      shiba: {
        name: 'Sweater Shiba',
        desc: 'Joyful golden Shiba Inu dog in a cozy blue winter sweater.',
        accessory: 'Blue Cozy Sweater',
      },
      dragon: {
        name: 'Stardust Dragon',
        desc: 'Mythical tiny dragon with sparkling cosmic stardust wings.',
        accessory: 'Stardust Wings',
      },
      capybara: {
        name: 'Yuzu Capybara',
        desc: 'Legendary serene capybara balancing a fresh yuzu citrus on its head.',
        accessory: 'Citrus & Zen',
      },
    },
  },
};
