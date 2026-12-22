export {
  resolveConcreteColor,
  toSvgString,
  type StickerCategory,
  type StickerDef,
  type StickerLayer,
  type StickerMeta,
  type ToSvgStringOptions,
} from "./core";

import type { StickerDef } from "./core";
import { animalsStickers } from "./catalog/animals";
import { seaStickers } from "./catalog/sea";
import { natureStickers } from "./catalog/nature";
import { catsStickers } from "./catalog/cats";
import { dogsStickers } from "./catalog/dogs";
import { fruitsVegStickers } from "./catalog/fruits-veg";
import { foodStickers } from "./catalog/food";
import { schoolStickers } from "./catalog/school";
import { dailyLifeStickers } from "./catalog/daily-life";
import { musicStickers } from "./catalog/music";
import { gamesStickers } from "./catalog/games";
import { sportsStickers } from "./catalog/sports";
import { techStickers } from "./catalog/tech";
import { charactersStickers } from "./catalog/characters";
import { winterStickers } from "./catalog/winter";
import { loveSymbolsStickers } from "./catalog/love-symbols";
export { sleepyFoxDef, snailDef, butterflyDef, bearFaceDef, pandaFaceDef, koalaFaceDef, mouseFaceDef, tigerFaceDef, lionFaceDef, rabbitFaceDef, pigFaceDef, frogFaceDef, chickFaceDef, owlFaceDef, penguinFaceDef } from "./catalog/animals";
export { babySquidDef, conchShellDef, flapjackOctopusDef, seahorseDef, shrimpDef, starfishDef, seaTurtleDef, redOctopusDef, blueMinnowDef, redCrabDef, pearlClamDef, pinkJellyfishDef, dolphinDef, scallopShellDef, stripedFishDef, seaBubbleDef } from "./catalog/sea";
export { flowerRedDef, puffyCloudDef, flowerYellowDef, sunBurstDef, earthDef, mushroomDef, pottedCactusDef, monsteraLeafDef, crescentMoonDef, oceanWavesDef } from "./catalog/nature";
export { heartCatDef, daisyCatDef, huggingCatsDef, flowerCatDef, bowtieCatDef, stackedCatsDef, cheeringCatDef, heartHugDef, bananaCatDef, bananaCatSunglassesDef, flameCatDef, popcornCatDef, dumplingCatDef, juiceBoxCatDef, catHappyDef, catSadDef, catAngryDef, catSurprisedDef, catSleepyDef, catLoveDef, catCoolDef, catCryingDef, catLaughDef, catConfusedDef } from "./catalog/cats";
export { dogHappyDef, dogSadDef, dogAngryDef, dogSurprisedDef, dogSleepyDef, dogLoveDef, dogCoolDef, dogCryingDef, dogLaughDef, dogConfusedDef, dogWinkDef, dogShyDef } from "./catalog/dogs";
export { strawberryDef, appleDef, pearDef, orangeDef, lemonDef, bananaDef, cherriesDef, grapesDef, watermelonDef, pineappleDef, peachDef, carrotDef, tomatoDef, eggplantDef, pumpkinDef, broccoliDef, cornDef, bellPepperDef, avocadoDef, radishDef, onionDef } from "./catalog/fruits-veg";
export { pizzaDef, burgerDef, frenchFriesDef, sandwichDef, pastryDef, icedCoffeeDef, glazedDonutDef, ramenBowlDef, onigiriDef, friedEggDef, softServeConeDef } from "./catalog/food";
export { yellowPencilDef, blueCrayonDef, crayonBoxDef, highlighterDef, spiralNotebookDef, bookStackDef, openBookDef, schoolBackpackDef, schoolEraserDef, woodenRulerDef, craftScissorsDef, pencilSharpenerDef, tinyPaperclipDef } from "./catalog/school";
export { coffeeMugDef, umbrellaDef, houseKeyDef, wallClockDef, eyeglassesDef, toothbrushDef, giftBoxDef, balloonDef, candleDef, envelopeDef } from "./catalog/daily-life";
export { headphonesDef, cassetteDef, vinylRecordDef, electricGuitarDef, microphoneDef, musicNotesDef } from "./catalog/music";
export { gameCoinDef, gameCoinStackDef, gameMintGemDef, gameXpBadgeDef, gameRewardChestDef, gameCoralKeyDef, chessKnightDef, ludoDieDef, gamepadDef } from "./catalog/games";
export { badmintonDef, cricketBatDef, cricketBallDef, footballDef, cricketStumpsDef, tableTennisDef } from "./catalog/sports";
export { crtMonitorDef, mechanicalKeyboardDef, wiredMouseDef, floppyDiskDef, instantCameraDef, rocketDef, smartphoneDef, laptopDef, lightBulbDef, batteryDef, wifiSignalDef } from "./catalog/tech";
export { pinkDinoDef, pinkCrocGoldStarDef, friendlyGhostDef, tinyRobotDef, greenAlienDef, fuzzyMonsterDef, spaceExplorerDef } from "./catalog/characters";
export { snowmanDef, snowflakeDef, knittedMittenDef, hotCocoaDef, iceSkateDef, winterRobinDef, bobbleHatDef, woodenSledDef } from "./catalog/winter";
export { heartBurstDef, solidStarDef, sparkleFourDef, doubleHeartsDef, partyPopperDef, crownDef, starOutlineDef, trophyDef, speechBubbleDef, mapPinDef, lightningBoltDef, checkmarkDef, questionMarkDef, exclamationMarkDef, paperPlaneDef, sixStarDef, sparkleCrossDef, heartBigDef, rainbowDef, lollipopDef, magicWandDef } from "./catalog/love-symbols";
export { animalsStickers, seaStickers, natureStickers, catsStickers, dogsStickers, fruitsVegStickers, foodStickers, schoolStickers, dailyLifeStickers, musicStickers, gamesStickers, sportsStickers, techStickers, charactersStickers, winterStickers, loveSymbolsStickers };
export const stikoCatalog: readonly StickerDef[] = [
  ...animalsStickers,
  ...seaStickers,
  ...natureStickers,
  ...catsStickers,
  ...dogsStickers,
  ...fruitsVegStickers,
  ...foodStickers,
  ...schoolStickers,
  ...dailyLifeStickers,
  ...musicStickers,
  ...gamesStickers,
  ...sportsStickers,
  ...techStickers,
  ...charactersStickers,
  ...winterStickers,
  ...loveSymbolsStickers,
];

const stickerById = new Map<string, StickerDef>(
  stikoCatalog.map((item) => [item.id, item]),
);

export function findSticker(id: string): StickerDef | undefined {
  return stickerById.get(id);
}
