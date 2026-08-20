console.log("Hello, world!");

let arrayOfCards = [
    // Refractory
    {
        name: "Bullgryff Rider",
        faction: "Refractory",
        isFighter: true,
        power: 3,
        isHero: true,
        isTactic: false,
        src: "./img/refractory_fighter_hero_bullgryff-rider.jpg"
    },
    {
        name: "Dawnsteel Paladin",
        faction: "Refractory",
        isFighter: true,
        power: 3,
        isHero: true,
        isTactic: false,
        src: "./img/refractory_fighter_hero_dawnsteel-paladin.jpg"
    },
    {
        name: "Battlemaster",
        faction: "Refractory",
        isFighter: true,
        power: 2,
        isHero: true,
        isTactic: false,
        src: "./img/refractory_fighter_hero_battlemaster.jpg"
    },
    {
        name: "Bullgryff",
        faction: "Refractory",
        isFighter: true,
        power: 2,
        isHero: true,
        isTactic: false,
        src: "./img/refractory_fighter_hero_bullgryff.jpg"
    },
    {
        name: "Solaran Cavalry",
        faction: "Refractory",
        isFighter: true,
        power: 2,
        isHero: true,
        isTactic: false,
        src: "./img/refractory_fighter_hero_solaran-cavalry.jpg"
    },
    {
        name: "Sunseer",
        faction: "Refractory",
        isFighter: true,
        power: 2,
        isHero: true,
        isTactic: false,
        src: "./img/refractory_fighter_hero_sunseer.jpg"
    },
    {
        name: "Luminous Shieldsman",
        faction: "Refractory",
        isFighter: true,
        power: 1,
        isHero: true,
        isTactic: false,
        src: "./img/refractory_fighter_hero_luminous-shieldsman.jpg"
    },
    {
        name: "Kennel Master",
        faction: "Refractory",
        isFighter: true,
        power: 1,
        isHero: true,
        isTactic: false,
        src: "./img/refractory_fighter_hero_kennel-master.jpg"
    },
    {
        name: "Standardbearer",
        faction: "Refractory",
        isFighter: true,
        power: 1,
        isHero: true,
        isTactic: false,
        src: "./img/refractory_fighter_hero_standardbearer.jpg"
    },
    {
        name: "Dawnbringer Brute",
        faction: "Refractory",
        isFighter: true,
        power: 3,
        isHero: false,
        isTactic: false,
        src: "./img/refractory_fighter_basic_dawnbringer-brute-3.jpg"
    },
    {
        name: "Dawnbringer Brute",
        faction: "Refractory",
        isFighter: true,
        power: 2,
        isHero: false,
        isTactic: false,
        src: "./img/refractory_fighter_basic_dawnbringer-brute-2.jpg"
    },
    {
        name: "Dawnbringer Brute",
        faction: "Refractory",
        isFighter: true,
        power: 1,
        isHero: false,
        isTactic: false,
        src: "./img/refractory_fighter_basic_dawnbringer-brute-1.jpg"
    },
    {
        name: "Solaran Soldier",
        faction: "Refractory",
        isFighter: true,
        power: 3,
        isHero: false,
        isTactic: false,
        src: "./img/refractory_fighter_basic_solaran-soldier-3.jpg"
    },
    {
        name: "Solaran Soldier",
        faction: "Refractory",
        isFighter: true,
        power: 2,
        isHero: false,
        isTactic: false,
        src: "./img/refractory_fighter_basic_solaran-soldier-2.jpg"
    },
    {
        name: "Solaran Soldier",
        faction: "Refractory",
        isFighter: true,
        power: 1,
        isHero: false,
        isTactic: false,
        src: "./img/refractory_fighter_basic_solaran-soldier-1.jpg"
    },
    {
        name: "Dusklight Hunter",
        faction: "Refractory",
        isFighter: true,
        power: 3,
        isHero: false,
        isTactic: false,
        src: "./img/refractory_fighter_basic_dusklight-hunter-3.jpg"
    },
    {
        name: "Dusklight Hunter",
        faction: "Refractory",
        isFighter: true,
        power: 2,
        isHero: false,
        isTactic: false,
        src: "./img/refractory_fighter_basic_dusklight-hunter-2.jpg"
    },
    {
        name: "Dusklight Hunter",
        faction: "Refractory",
        isFighter: true,
        power: 1,
        isHero: false,
        isTactic: false,
        src: "./img/refractory_fighter_basic_dusklight-hunter-1.jpg"
    },
    {
        name: "Barrage",
        faction: "Refractory",
        isFighter: false,
        isHero: false,
        isTactic: true,
        src: "./img/refractory_tactic_barrage.jpg"
    },
    {
        name: "Bred for War",
        faction: "Refractory",
        isFighter: false,
        isHero: false,
        isTactic: true,
        src: "./img/refractory_tactic_bred-for-war.jpg"
    },
    {
        name: "Divine Protection",
        faction: "Refractory",
        isFighter: false,
        isHero: false,
        isTactic: true,
        src: "./img/refractory_tactic_divine-protection.jpg"
    },
    {
        name: "Forced March",
        faction: "Refractory",
        isFighter: false,
        isHero: false,
        isTactic: true,
        src: "./img/refractory_tactic_forced-march.jpg"
    },
    {
        name: "Formation Shift",
        faction: "Refractory",
        isFighter: false,
        isHero: false,
        isTactic: true,
        src: "./img/refractory_tactic_formation-shift.jpg"
    },
    {
        name: "Precision Drills",
        faction: "Refractory",
        isFighter: false,
        isHero: false,
        isTactic: true,
        src: "./img/refractory_tactic_precision-drills.jpg"
    },
    {
        name: "Rapid Deployment",
        faction: "Refractory",
        isFighter: false,
        isHero: false,
        isTactic: true,
        src: "./img/refractory_tactic_rapid-deployment.jpg"
    },
    {
        name: "Reposition",
        faction: "Refractory",
        isFighter: false,
        isHero: false,
        isTactic: true,
        src: "./img/refractory_tactic_reposition.jpg"
    },
    {
        name: "Tempo",
        faction: "Refractory",
        isFighter: false,
        isHero: false,
        isTactic: true,
        src: "./img/refractory_tactic_tempo.jpg"
    },
    {
        name: "Unleash Bird Hounds",
        faction: "Refractory",
        isFighter: false,
        isHero: false,
        isTactic: true,
        src: "./img/refractory_tactic_unleash-bird-hounds.jpg"
    },
    // Shardsworn
    {
        name: "Elven Valkyrie",
        faction: "Shardsworn",
        isFighter: true,
        power: 3,
        isHero: true,
        isTactic: false,
        src: "./img/shardsworn_fighter_hero_elven-valkyrie.jpg"
    },
    {
        name: "The Shard Dragon",
        faction: "Shardsworn",
        isFighter: true,
        power: 3,
        isHero: true,
        isTactic: false,
        src: "./img/shardsworn_fighter_hero_the-shard-dragon.jpg"
    },
    {
        name: "Greater Cockatrice",
        faction: "Shardsworn",
        isFighter: true,
        power: 2,
        isHero: true,
        isTactic: false,
        src: "./img/shardsworn_fighter_hero_greater-cockatrice.jpg"
    },
    {
        name: "Master of the Hunt",
        faction: "Shardsworn",
        isFighter: true,
        power: 2,
        isHero: true,
        isTactic: false,
        src: "./img/shardsworn_fighter_hero_master-of-the-hunt.jpg"
    },
    {
        name: "Ogre Shaman",
        faction: "Shardsworn",
        isFighter: true,
        power: 2,
        isHero: true,
        isTactic: false,
        src: "./img/shardsworn_fighter_hero_ogre-shaman.jpg"
    },
    {
        name: "Reckless Chimera",
        faction: "Shardsworn",
        isFighter: true,
        power: 2,
        isHero: true,
        isTactic: false,
        src: "./img/shardsworn_fighter_hero_reckless-chimera.jpg"
    },
    {
        name: "Demolition Experts",
        faction: "Shardsworn",
        isFighter: true,
        power: 1,
        isHero: true,
        isTactic: false,
        src: "./img/shardsworn_fighter_hero_demolition-experts.jpg"
    },
    {
        name: "Elven Druid",
        faction: "Shardsworn",
        isFighter: true,
        power: 1,
        isHero: true,
        isTactic: false,
        src: "./img/shardsworn_fighter_hero_elven-druid.jpg"
    },
    {
        name: "Elven Ranger",
        faction: "Shardsworn",
        isFighter: true,
        power: 1,
        isHero: true,
        isTactic: false,
        src: "./img/shardsworn_fighter_hero_elven-ranger.jpg"
    },
    {
        name: "Orc Berserker",
        faction: "Shardsworn",
        isFighter: true,
        power: 1,
        isHero: true,
        isTactic: false,
        src: "./img/shardsworn_fighter_hero_orc-berserker.jpg"
    },
    {
        name: "Ogre Brute",
        faction: "Shardsworn",
        isFighter: true,
        power: 3,
        isHero: false,
        isTactic: false,
        src: "./img/shardsworn_fighter_basic_ogre-brute-3.jpg"
    },
    {
        name: "Ogre Brute",
        faction: "Shardsworn",
        isFighter: true,
        power: 2,
        isHero: false,
        isTactic: false,
        src: "./img/shardsworn_fighter_basic_ogre-brute-2.jpg"
    },
    {
        name: "Ogre Brute",
        faction: "Shardsworn",
        isFighter: true,
        power: 1,
        isHero: false,
        isTactic: false,
        src: "./img/shardsworn_fighter_basic_ogre-brute-1.jpg"
    },
    {
        name: "Orc Soldier",
        faction: "Shardsworn",
        isFighter: true,
        power: 3,
        isHero: false,
        isTactic: false,
        src: "./img/shardsworn_fighter_basic_orc-soldier-3.jpg"
    },
    {
        name: "Orc Soldier",
        faction: "Shardsworn",
        isFighter: true,
        power: 2,
        isHero: false,
        isTactic: false,
        src: "./img/shardsworn_fighter_basic_orc-soldier-2.jpg"
    },
    {
        name: "Orc Soldier",
        faction: "Shardsworn",
        isFighter: true,
        power: 1,
        isHero: false,
        isTactic: false,
        src: "./img/shardsworn_fighter_basic_orc-soldier-1.jpg"
    },
    {
        name: "Goblin Hunter",
        faction: "Shardsworn",
        isFighter: true,
        power: 3,
        isHero: false,
        isTactic: false,
        src: "./img/shardsworn_fighter_basic_goblin-hunter-3.jpg"
    },
    {
        name: "Goblin Hunter",
        faction: "Shardsworn",
        isFighter: true,
        power: 2,
        isHero: false,
        isTactic: false,
        src: "./img/shardsworn_fighter_basic_goblin-hunter-2.jpg"
    },
    {
        name: "Goblin Hunter",
        faction: "Shardsworn",
        isFighter: true,
        power: 1,
        isHero: false,
        isTactic: false,
        src: "./img/shardsworn_fighter_basic_goblin-hunter-1.jpg"
    },
    {
        name: "Ambush",
        faction: "Shardsworn",
        isFighter: false,
        isHero: false,
        isTactic: true,
        src: "./img/shardsworn_tactic_ambush.jpg"
    },
    {
        name: "Arcan Blast",
        faction: "Shardsworn",
        isFighter: false,
        isHero: false,
        isTactic: true,
        src: "./img/shardsworn_tactic_arcane-blast.jpg"
    },
    {
        name: "Burnout",
        faction: "Shardsworn",
        isFighter: false,
        isHero: false,
        isTactic: true,
        src: "./img/shardsworn_tactic_burnout.jpg"
    },
    {
        name: "Cease Fire",
        faction: "Shardsworn",
        isFighter: false,
        isHero: false,
        isTactic: true,
        src: "./img/shardsworn_tactic_cease-fire.jpg"
    },
    {
        name: "Diversion",
        faction: "Shardsworn",
        isFighter: false,
        isHero: false,
        isTactic: true,
        src: "./img/shardsworn_tactic_diversion.jpg"
    },
    {
        name: "Shockwave",
        faction: "Shardsworn",
        isFighter: false,
        isHero: false,
        isTactic: true,
        src: "./img/shardsworn_tactic_shockwave.jpg"
    },
    {
        name: "Snare",
        faction: "Shardsworn",
        isFighter: false,
        isHero: false,
        isTactic: true,
        src: "./img/shardsworn_tactic_snare.jpg"
    },
    {
        name: "Toss",
        faction: "Shardsworn",
        isFighter: false,
        isHero: false,
        isTactic: true,
        src: "./img/shardsworn_tactic_toss.jpg"
    },
    {
        name: "Trailblaze",
        faction: "Shardsworn",
        isFighter: false,
        isHero: false,
        isTactic: true,
        src: "./img/shardsworn_tactic_trailblaze.jpg"
    },
    {
        name: "Unmarked Trails",
        faction: "Shardsworn",
        isFighter: false,
        isHero: false,
        isTactic: true,
        src: "./img/shardsworn_tactic_unmarked-trails.jpg"
    },
    // Gloaming
    {
        name: "Malevolent Precence",
        faction: "Gloaming",
        isFighter: true,
        power: 3,
        isHero: true,
        isTactic: false,
        src: "./img/gloaming_fighter_hero_malevolent-presence.jpg"
    },
    {
        name: "The Everking",
        faction: "Gloaming",
        isFighter: true,
        power: 3,
        isHero: true,
        isTactic: false,
        src: "./img/gloaming_fighter_hero_the-everking.jpg"
    },
    {
        name: "Craven Prince",
        faction: "Gloaming",
        isFighter: true,
        power: 2,
        isHero: true,
        isTactic: false,
        src: "./img/gloaming_fighter_hero_craven-prince.jpg"
    },
    {
        name: "Death Knight",
        faction: "Gloaming",
        isFighter: true,
        power: 2,
        isHero: true,
        isTactic: false,
        src: "./img/gloaming_fighter_hero_death-knight.jpg"
    },
    {
        name: "Dominating Wraith",
        faction: "Gloaming",
        isFighter: true,
        power: 2,
        isHero: true,
        isTactic: false,
        src: "./img/gloaming_fighter_hero_dominating-wraith.jpg"
    },
    {
        name: "Necromancer",
        faction: "Gloaming",
        isFighter: true,
        power: 2,
        isHero: true,
        isTactic: false,
        src: "./img/gloaming_fighter_hero_necromancer.jpg"
    },
    {
        name: "Echoing Specter",
        faction: "Gloaming",
        isFighter: true,
        power: 1,
        isHero: true,
        isTactic: false,
        src: "./img/gloaming_fighter_hero_echoing-specter.jpg"
    },
    {
        name: "Undead Horde",
        faction: "Gloaming",
        isFighter: true,
        power: 1,
        isHero: true,
        isTactic: false,
        src: "./img/gloaming_fighter_hero_undead-horde.jpg"
    },
    {
        name: "Undying Minion",
        faction: "Gloaming",
        isFighter: true,
        power: 1,
        isHero: true,
        isTactic: false,
        src: "./img/gloaming_fighter_hero_undying-minion.jpg"
    },
    {
        name: "Veiled Queen",
        faction: "Gloaming",
        isFighter: true,
        power: 1,
        isHero: true,
        isTactic: false,
        src: "./img/gloaming_fighter_hero_veiled-queen.jpg"
    },
    {
        name: "Amalgam Brute",
        faction: "Gloaming",
        isFighter: true,
        power: 3,
        isHero: false,
        isTactic: false,
        src: "./img/gloaming_fighter_basic_amalgam-brute-3.jpg"
    },
    {
        name: "Amalgam Brute",
        faction: "Gloaming",
        isFighter: true,
        power: 2,
        isHero: false,
        isTactic: false,
        src: "./img/gloaming_fighter_basic_amalgam-brute-2.jpg"
    },
    {
        name: "Amalgam Brute",
        faction: "Gloaming",
        isFighter: true,
        power: 1,
        isHero: false,
        isTactic: false,
        src: "./img/gloaming_fighter_basic_amalgam-brute-1.jpg"
    },
    {
        name: "Skeletal Soldier",
        faction: "Gloaming",
        isFighter: true,
        power: 3,
        isHero: false,
        isTactic: false,
        src: "./img/gloaming_fighter_basic_skeletal-soldier-3.jpg"
    },
    {
        name: "Skeletal Soldier",
        faction: "Gloaming",
        isFighter: true,
        power: 2,
        isHero: false,
        isTactic: false,
        src: "./img/gloaming_fighter_basic_skeletal-soldier-2.jpg"
    },
    {
        name: "Skeletal Soldier",
        faction: "Gloaming",
        isFighter: true,
        power: 1,
        isHero: false,
        isTactic: false,
        src: "./img/gloaming_fighter_basic_skeletal-soldier-1.jpg"
    },
    {
        name: "Spectral Hunter",
        faction: "Gloaming",
        isFighter: true,
        power: 3,
        isHero: false,
        isTactic: false,
        src: "./img/gloaming_fighter_basic_spectral-hunter-3.jpg"
    },
    {
        name: "Spectral Hunter",
        faction: "Gloaming",
        isFighter: true,
        power: 2,
        isHero: false,
        isTactic: false,
        src: "./img/gloaming_fighter_basic_spectral-hunter-2.jpg"
    },
    {
        name: "Spectral Hunter",
        faction: "Gloaming",
        isFighter: true,
        power: 1,
        isHero: false,
        isTactic: false,
        src: "./img/gloaming_fighter_basic_spectral-hunter-1.jpg"
    },
    {
        name: "Beyond the Grave",
        faction: "Gloaming",
        isFighter: false,
        isHero: false,
        isTactic: true,
        src: "./img/gloaming_tactic_beyond-the-grave.jpg"
    },
    {
        name: "Collateral",
        faction: "Gloaming",
        isFighter: false,
        isHero: false,
        isTactic: true,
        src: "./img/gloaming_tactic_collateral.jpg"
    },
    {
        name: "Confusion",
        faction: "Gloaming",
        isFighter: false,
        isHero: false,
        isTactic: true,
        src: "./img/gloaming_tactic_confusion.jpg"
    },
    {
        name: "Conversion",
        faction: "Gloaming",
        isFighter: false,
        isHero: false,
        isTactic: true,
        src: "./img/gloaming_tactic_conversion.jpg"
    },
    {
        name: "Fratricide",
        faction: "Gloaming",
        isFighter: false,
        isHero: false,
        isTactic: true,
        src: "./img/gloaming_tactic_fratricide.jpg"
    },
    {
        name: "Memento Mori",
        faction: "Gloaming",
        isFighter: false,
        isHero: false,
        isTactic: true,
        src: "./img/gloaming_tactic_memento-mori.jpg"
    },
    {
        name: "Mysterious Mists",
        faction: "Gloaming",
        isFighter: false,
        isHero: false,
        isTactic: true,
        src: "./img/gloaming_tactic_mysterious-mists.jpg"
    },
    {
        name: "Persuasion",
        faction: "Gloaming",
        isFighter: false,
        isHero: false,
        isTactic: true,
        src: "./img/gloaming_tactic_persuasion.jpg"
    },
    {
        name: "Soul Swap",
        faction: "Gloaming",
        isFighter: false,
        isHero: false,
        isTactic: true,
        src: "./img/gloaming_tactic_soul-swap.jpg"
    },
    {
        name: "Whiteout",
        faction: "Gloaming",
        isFighter: false,
        isHero: false,
        isTactic: true,
        src: "./img/gloaming_tactic_whiteout.jpg"
    },
    // Delguon
    {
        name: "Naz",
        faction: "Delguon",
        isFighter: true,
        power: 3,
        isHero: true,
        isTactic: false,
        src: "./img/delguon_fighter_hero_naz.jpg"
    },
    {
        name: "Nihl",
        faction: "Delguon",
        isFighter: true,
        power: 3,
        isHero: true,
        isTactic: false,
        src: "./img/delguon_fighter_hero_nihl.jpg"
    },
    {
        name: "Deeprock Delver",
        faction: "Delguon",
        isFighter: true,
        power: 2,
        isHero: true,
        isTactic: false,
        src: "./img/delguon_fighter_hero_deeprock-delver.jpg"
    },
    {
        name: "Flou",
        faction: "Delguon",
        isFighter: true,
        power: 2,
        isHero: true,
        isTactic: false,
        src: "./img/delguon_fighter_hero_flou.jpg"
    },
    {
        name: "Forgefather",
        faction: "Delguon",
        isFighter: true,
        power: 2,
        isHero: true,
        isTactic: false,
        src: "./img/delguon_fighter_hero_forgefather.jpg"
    },
    {
        name: "Krikk",
        faction: "Delguon",
        isFighter: true,
        power: 2,
        isHero: true,
        isTactic: false,
        src: "./img/delguon_fighter_hero_krikk.jpg"
    },
    {
        name: "Faithful Servant",
        faction: "Delguon",
        isFighter: true,
        power: 1,
        isHero: true,
        isTactic: false,
        src: "./img/delguon_fighter_hero_faithful-servant.jpg"
    },
    {
        name: "Stoneseeker",
        faction: "Delguon",
        isFighter: true,
        power: 1,
        isHero: true,
        isTactic: false,
        src: "./img/delguon_fighter_hero_stoneseeker.jpg"
    },
    {
        name: "Underchurch Devout",
        faction: "Delguon",
        isFighter: true,
        power: 1,
        isHero: true,
        isTactic: false,
        src: "./img/delguon_fighter_hero_underchurch-devout.jpg"
    },
    {
        name: "Underchurch Reverend",
        faction: "Delguon",
        isFighter: true,
        power: 1,
        isHero: true,
        isTactic: false,
        src: "./img/delguon_fighter_hero_underchurch-reverend.jpg"
    },
    {
        name: "Crusher Brute",
        faction: "Delguon",
        isFighter: true,
        power: 3,
        isHero: false,
        isTactic: false,
        src: "./img/delguon_fighter_basic_crusher-brute-3.jpg"
    },
    {
        name: "Crusher Brute",
        faction: "Delguon",
        isFighter: true,
        power: 2,
        isHero: false,
        isTactic: false,
        src: "./img/delguon_fighter_basic_crusher-brute-2.jpg"
    },
    {
        name: "Crusher Brute",
        faction: "Delguon",
        isFighter: true,
        power: 1,
        isHero: false,
        isTactic: false,
        src: "./img/delguon_fighter_basic_crusher-brute-1.jpg"
    },
    {
        name: "Deeprock Soldier",
        faction: "Delguon",
        isFighter: true,
        power: 3,
        isHero: false,
        isTactic: false,
        src: "./img/delguon_fighter_basic_deeprock-soldier-3.jpg"
    },
    {
        name: "Deeprock Soldier",
        faction: "Delguon",
        isFighter: true,
        power: 2,
        isHero: false,
        isTactic: false,
        src: "./img/delguon_fighter_basic_deeprock-soldier-2.jpg"
    },
    {
        name: "Deeprock Soldier",
        faction: "Delguon",
        isFighter: true,
        power: 1,
        isHero: false,
        isTactic: false,
        src: "./img/delguon_fighter_basic_deeprock-soldier-1.jpg"
    },
    {
        name: "Echo Hunter",
        faction: "Delguon",
        isFighter: true,
        power: 3,
        isHero: false,
        isTactic: false,
        src: "./img/delguon_fighter_basic_echo-hunter-3.jpg"
    },
    {
        name: "Echo Hunter",
        faction: "Delguon",
        isFighter: true,
        power: 2,
        isHero: false,
        isTactic: false,
        src: "./img/delguon_fighter_basic_echo-hunter-2.jpg"
    },
    {
        name: "Echo Hunter",
        faction: "Delguon",
        isFighter: true,
        power: 1,
        isHero: false,
        isTactic: false,
        src: "./img/delguon_fighter_basic_echo-hunter-1.jpg"
    },
    {
        name: "Day of Ascension",
        faction: "Delguon",
        isFighter: false,
        isHero: false,
        isTactic: true,
        src: "./img/delguon_tactic_day-of-ascension.jpg"
    },
    {
        name: "Earthquake",
        faction: "Delguon",
        isFighter: false,
        isHero: false,
        isTactic: true,
        src: "./img/delguon_tactic_earthquake.jpg"
    },
    {
        name: "Faith Rewarded",
        faction: "Delguon",
        isFighter: false,
        isHero: false,
        isTactic: true,
        src: "./img/delguon_tactic_faith-rewarded.jpg"
    },
    {
        name: "Immolation",
        faction: "Delguon",
        isFighter: false,
        isHero: false,
        isTactic: true,
        src: "./img/delguon_tactic_immolation.jpg"
    },
    {
        name: "Protect the Forge",
        faction: "Delguon",
        isFighter: false,
        isHero: false,
        isTactic: true,
        src: "./img/delguon_tactic_protect-the-forge.jpg"
    },
    {
        name: "Recruitment Drive",
        faction: "Delguon",
        isFighter: false,
        isHero: false,
        isTactic: true,
        src: "./img/delguon_tactic_recruitment-drive.jpg"
    },
    {
        name: "Retreat to Tunnels",
        faction: "Delguon",
        isFighter: false,
        isHero: false,
        isTactic: true,
        src: "./img/delguon_tactic_retreat-to-tunnels.jpg"
    },
    {
        name: "Secret Tunnel",
        faction: "Delguon",
        isFighter: false,
        isHero: false,
        isTactic: true,
        src: "./img/delguon_tactic_secret-tunnel.jpg"
    },
    {
        name: "Summoning Rites",
        faction: "Delguon",
        isFighter: false,
        isHero: false,
        isTactic: true,
        src: "./img/delguon_tactic_summoning-rites.jpg"
    },
    {
        name: "Ultimate Sacrifice",
        faction: "Delguon",
        isFighter: false,
        isHero: false,
        isTactic: true,
        src: "./img/delguon_tactic_ultimate-sacrifice.jpg"
    },
];

// const wall = document.getElementById("art-wall");
// const ROW_HEIGHT = 175; // match CSS
// let NUM_ROWS = Math.ceil(window.innerHeight / ROW_HEIGHT);
// console.log(window.innerHeight / 3);
// NUM_ROWS = 4;

// function randomCard() {
//     return arrayOfCards[Math.floor(Math.random() * arrayOfCards.length)];
// }

// function createRow(index) {
//     const row = document.createElement("div");
//     row.className = "art-row";

//     // Fill row with enough images to overflow horizontally
//     const numImages = Math.ceil(window.innerWidth / 120) + 5;

//     for (let i = 0; i < numImages; i++) {
//         const img = document.createElement("img");
//         img.src = randomCard().src;
//         row.appendChild(img);
//     }

//     // Alternate direction
//     const direction = index % 2 === 0 ? "scroll-left" : "scroll-right";

//     // Random speed between 12s and 25s
//     let speed = 12 + Math.random() * 13;
//     speed = 25;

//     row.style.animation = `${direction} ${speed}s linear infinite`;

//     return row;
// }

// function buildWall() {
//     wall.innerHTML = "";
//     for (let i = 0; i < NUM_ROWS; i++) {
//         wall.appendChild(createRow(i));
//     }
// }

// buildWall();
// window.addEventListener("resize", buildWall);

const bodyStyles = getComputedStyle(document.body);
const padTop = parseFloat(bodyStyles.paddingTop);
const padBottom = parseFloat(bodyStyles.paddingBottom);

let rowOne = document.querySelector(".card-row-1");
let rowTwo = document.querySelector(".card-row-2");
let rowThree = document.querySelector(".card-row-3");
let rowFour = document.querySelector(".card-row-4");

console.log(window.innerHeight);
let rowHeight = (window.innerHeight - padTop - padBottom) / 4;
console.log(rowHeight);

rowOne.style.height = rowHeight;
rowTwo.style.height = rowHeight;
rowThree.style.height = rowHeight;
rowFour.style.height = rowHeight;

setInterval(() => {
    addCard(rowOne, "left-to-right");
    addCard(rowTwo, "right-to-left");
    addCard(rowThree, "left-to-right");
    addCard(rowFour, "right-to-left");
}, 2000);

function addCard(row, directionClass) {
    let img = document.createElement("img");
    img.src = randomCard().src;
    function randomCard() {
        return arrayOfCards[Math.floor(Math.random() * arrayOfCards.length)];
    }
    img.classList.add(directionClass);
    row.appendChild(img);

    setTimeout(() => {
        img.remove();
    }, 15000);
}