import { describe, expect, it } from "vitest";

import { PROJECTS_CS, REGION_CS } from "@/data/portfolio.cs";
import { CAREER, filterProjects, PERSON, PROJECTS, UK_MICROSIM_TOWNS } from "@/data/portfolio";
import { placeWithinRegion } from "@/lib/utils";

describe("portfolio content", () => {
  it("lists all 11 UK microsimulation towns", () => {
    expect(UK_MICROSIM_TOWNS).toHaveLength(11);
  });

  it("filters projects by domain", () => {
    expect(filterProjects("mega-events").map((p) => p.slug)).toEqual(["commonwealth-games"]);
    expect(filterProjects()).toHaveLength(PROJECTS.length);
  });

  it("starts the career in 1999 at CityPlan Prague and is currently at SYSTRA Dublin", () => {
    expect(CAREER.at(-1)?.years).toBe("Jul 1999 – Jun 2004");
    expect(CAREER.at(-1)?.company).toBe("CityPlan");
    expect(CAREER[0]?.company).toBe("SYSTRA");
    expect(new Date().getFullYear() - PERSON.careerStartYear).toBeGreaterThanOrEqual(27);
  });

  it("never names the country twice in a project's place label (EN + CZ)", () => {
    for (const p of PROJECTS) {
      const en = placeWithinRegion(p.location, p.region);
      expect(en, p.slug).not.toContain(p.region);
      const regionCs = REGION_CS[p.region] ?? p.region;
      const cs = placeWithinRegion(PROJECTS_CS[p.slug]?.location ?? p.location, regionCs);
      expect(cs, p.slug).not.toContain(regionCs);
    }
    expect(placeWithinRegion("Brno, Česko", "Česko")).toBe("Brno");
    expect(placeWithinRegion("England & Isle of Man", "UK")).toBe("England & Isle of Man");
  });
});
