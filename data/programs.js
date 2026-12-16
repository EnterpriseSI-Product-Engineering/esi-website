import curricula from "./curricula.json";
import programsData from "./programs.json";
import { validateContent } from "../lib/validateContent.js";

validateContent("course", programsData, ["title", "summary", "audience"]);

// ponytail: thin loader maps JSON curriculumKey -> curricula.json so existing callers stay unchanged
export const programs = programsData.map(({ curriculumKey, ...rest }) => ({
  ...rest,
  curriculum: curricula[curriculumKey],
}));

export const getProgram = (slug) => programs.find((p) => p.slug === slug);
