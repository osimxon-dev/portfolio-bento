import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { projects } from "../../data/portfolio";
import { AIFocusCard } from "./AIFocusCard";
import { GitHubCard } from "./GitHubCard";
import { LocationCard } from "./LocationCard";
import { ProfileCard } from "./ProfileCard";
import { ProjectCard } from "./ProjectCard";
import { ServicesCard } from "./ServicesCard";
import { SocialCard } from "./SocialCard";
import { TechStackCard } from "./TechStackCard";

const gridVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04 } },
};

/**
 * Layout (20 cells — fills a 4-col and a 2-col grid with no holes):
 *
 *  lg:  [ Profile  ][  Tech  ]      md:  [ Profile ]
 *       [ Profile  ][GH][Loc ]           [ Profile ]
 *       [ Careerly ][Sm][AI  ]           [  Tech   ]
 *       [ Careerly ][Sm][What]           [GH ][Loc ]
 *       [ Donat    ][Social  ]           [Careerly ] x2
 *                                        [Sm ][AI  ]
 *                                        [Sm ][What]
 *                                        [ Donat   ]
 *                                        [ Social  ]
 */
export function BentoGrid() {
  const byId = (id: string) => projects.find((p) => p.id === id);
  const careerly = byId("careerly");
  const smena = byId("smena");
  const donat = byId("donat-store");

  return (
    <motion.div
      variants={gridVariants}
      initial="hidden"
      animate="show"
      className="grid grid-flow-row-dense grid-cols-1 gap-5 md:grid-cols-2 md:auto-rows-[minmax(13.5rem,auto)] lg:grid-cols-4"
    >
      <ProfileCard className="md:col-span-2 md:row-span-2" />
      <TechStackCard className="md:col-span-2" />
      <GitHubCard />
      <LocationCard />
      {careerly && <ProjectCard project={careerly} className="md:col-span-2 md:row-span-2" />}
      {smena && <ProjectCard project={smena} className="md:row-span-2" />}
      <AIFocusCard />
      <ServicesCard />
      {donat && <ProjectCard project={donat} className="md:col-span-2" />}
      <SocialCard className="md:col-span-2" />
    </motion.div>
  );
}
