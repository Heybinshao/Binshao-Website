import { CollapsibleList } from "@/components/collapsible-list"
import {
  Panel,
  PanelHeader,
  PanelTitle,
  PanelTitleSup,
} from "@/features/portfolio/components/panel"
import { PanelTitleCopy } from "@/features/portfolio/components/panel-title-copy"
import { PROJECTS } from "@/features/portfolio/data/projects"

import { HandwrittenArrow, HandwrittenNote } from "../handwritten-note"
import { ProjectItem } from "./project-item"

const ID = "projects"

export function Projects() {
  return (
    <Panel id={ID} className="relative">
      <HandwrittenNote
        className="top-6 left-full ml-4 hidden w-24 flex-col items-start xl:flex"
        aria-hidden
      >
        <span className="ml-2 rotate-6">开源折腾</span>
        <HandwrittenArrow className="size-7 -translate-x-1 rotate-6" />
      </HandwrittenNote>
      <PanelHeader>
        <PanelTitle>
          <a href={`#${ID}`}>Projects</a>
          <PanelTitleSup>({PROJECTS.length})</PanelTitleSup>
          <PanelTitleCopy id={ID} />
        </PanelTitle>
      </PanelHeader>

      <CollapsibleList
        items={PROJECTS}
        max={4}
        renderItem={(item) => <ProjectItem project={item} />}
      />
    </Panel>
  )
}
