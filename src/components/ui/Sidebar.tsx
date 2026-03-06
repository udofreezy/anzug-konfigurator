import React from 'react'
import { useConfigStore } from '../../store/useConfigStore'
import { SectionToggle } from './SectionToggle'
import { FabricSelector } from './FabricSelector'
import { ColorPicker } from './ColorPicker'
import { PatternSelector } from './PatternSelector'
import { StylePanel } from './StylePanel'
import { MeasurementPanel } from './MeasurementPanel'

export function Sidebar() {
  const activeSection = useConfigStore((s) => s.activeSection)
  const setActiveSection = useConfigStore((s) => s.setActiveSection)

  return (
    <aside className="w-[380px] h-full bg-surface-light border-r border-white/5 flex flex-col shrink-0">
      {/* Sidebar header */}
      <div className="px-5 py-4 border-b border-white/5">
        <h2 className="font-display text-base font-semibold text-white/90">
          Konfiguration
        </h2>
        <p className="text-[11px] text-white/30 mt-0.5">
          Stoff, Farbe, Schnitt und Maße anpassen
        </p>
      </div>

      {/* Sections */}
      <div className="flex-1 overflow-y-auto px-5">
        <SectionToggle
          title="Stoff"
          sectionId="stoff"
          activeSection={activeSection}
          onToggle={setActiveSection}
        >
          <FabricSelector />
        </SectionToggle>

        <SectionToggle
          title="Farbe"
          sectionId="farbe"
          activeSection={activeSection}
          onToggle={setActiveSection}
        >
          <ColorPicker />
        </SectionToggle>

        <SectionToggle
          title="Muster"
          sectionId="muster"
          activeSection={activeSection}
          onToggle={setActiveSection}
        >
          <PatternSelector />
        </SectionToggle>

        <SectionToggle
          title="Schnitt"
          sectionId="schnitt"
          activeSection={activeSection}
          onToggle={setActiveSection}
        >
          <StylePanel />
        </SectionToggle>

        <SectionToggle
          title="Maße"
          sectionId="masse"
          activeSection={activeSection}
          onToggle={setActiveSection}
        >
          <MeasurementPanel />
        </SectionToggle>
      </div>

      {/* Footer */}
      <div className="px-5 py-3 border-t border-white/5 text-center">
        <p className="text-[10px] text-white/20">
          360° drehen • Scroll zum Zoomen
        </p>
      </div>
    </aside>
  )
}
