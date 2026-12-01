import { type Chapter, chaptersSchema } from "@/lib/schema";
import { chapter as dutchDeelwoorden2 } from "./dutch/deelwoorden2";
import { chapter as dutchWerkwoorden1 } from "./dutch/werkwoorden1";
import { chapter as english1 } from "./english/beginner1";
import { chapter as englishLesson1 } from "./english/lesson1";
import { chapter as englishLesson2 } from "./english/lesson2";
import { chapter as englishLesson3 } from "./english/lesson3";
import { chapter as frenchJours } from "./french/days";
import { chapter as frenchNombres } from "./french/numbers";
import { chapter as frenchVocabulaireA } from "./french/vocabulaireA";
import { chapter as frenchVocabulaireB } from "./french/vocabulaireB";
import { chapter as frenchVocabulaireC } from "./french/vocabulaireC";
import { chapter as frenchVocabulaireE } from "./french/vocabulaireE";
import { chapter as frenchVocabulaireF } from "./french/vocabulaireF";
import { chapter as frenchVocabulaireG } from "./french/vocabulaireG";
import { chapter as greekAlphabet } from "./greek/alphabet";
import { chapter as greek1 } from "./greek/beginner1";
import { chapter as greekBios1 } from "./greek/bios1";
import { chapter as greekClassical1 } from "./greek/classical1";
import { chapter as greekTransliteration } from "./greek/transliteration";
import { chapter as latin2 } from "./latin/minerva2";
import { chapter as latin2a } from "./latin/minerva2a";
import { chapter as latin2b } from "./latin/minerva2b";
import {
	level1 as topoLevel1,
	level2 as topoLevel2,
	level3 as topoLevel3,
	level4 as topoLevel4,
	level5 as topoLevel5,
} from "./topo";

// Curriculum grouping: chapters WITHOUT explicit `year`/`period` belong to
// year 1, period 1 (the original set). Afspraak: alle NIEUWE opdrachten
// horen bij de laatste periode (momenteel jaar 1, periode 2), tenzij anders
// vermeld — zet dat dus altijd expliciet (`year: 1, period: 2`) in het
// content-bestand; zie `src/content/curriculum.ts` voor de periodes.
const rawChapters = [
	dutchWerkwoorden1,
	dutchDeelwoorden2,
	latin2b,
	latin2a,
	latin2,
	frenchVocabulaireA,
	frenchVocabulaireB,
	frenchVocabulaireE,
	frenchVocabulaireF,
	frenchVocabulaireC,
	frenchVocabulaireG,
	frenchJours,
	frenchNombres,
	english1,
	englishLesson1,
	englishLesson2,
	englishLesson3,
	greekAlphabet,
	greekTransliteration,
	greekClassical1,
	greekBios1,
	greek1,
	topoLevel1,
	topoLevel2,
	topoLevel3,
	topoLevel4,
	topoLevel5,
] as const;

export const chapters: Chapter[] = chaptersSchema.parse(rawChapters);

export function getChapter(id: string): Chapter | undefined {
	return chapters.find((c) => c.id === id);
}

export function getChaptersByLanguage(lang: string): Chapter[] {
	return chapters.filter((c) => (c.language ?? "latin") === lang);
}

export const chaptersByLanguage = {
	latin: getChaptersByLanguage("latin"),
	french: getChaptersByLanguage("french"),
	english: getChaptersByLanguage("english"),
	greek: getChaptersByLanguage("greek"),
	dutch: getChaptersByLanguage("dutch"),
	topo: getChaptersByLanguage("topo"),
} as const;
