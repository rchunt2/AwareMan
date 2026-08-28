import React from 'react'

const InventoryCallout: React.FC = () => (
  <aside className="mt-8 max-w-5xl rounded-2xl bg-exodus p-5 text-white shadow-2xl shadow-black/25 md:p-6" aria-labelledby="inventory-callout-title">
    <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/70">A practical place to begin</p>
        <h2 id="inventory-callout-title" className="mt-2 text-xl font-bold md:text-2xl">Where might attachment be clouding your discernment?</h2>
        <p className="mt-1 max-w-2xl text-sm text-white/85">Take the private inventory and leave with two concrete actions for this week.</p>
      </div>
      <a href="#inventory" className="shrink-0 rounded-full bg-white px-6 py-3 text-sm font-bold text-arsenal transition-transform hover:-translate-y-0.5">Take the Inventory</a>
    </div>
  </aside>
)

export default InventoryCallout
