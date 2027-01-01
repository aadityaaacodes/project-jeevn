import { useState } from 'react';
import NutrientCard from './NutrientCard';
import type { NutrientEntry } from '../../types/nutrition';

interface NutrientGridSectionProps {
  id: string;
  title: string;
  items: NutrientEntry[];
}

export default function NutrientGridSection({
  id,
  title,
  items,
}: NutrientGridSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section id={id} aria-label={title} className="flex flex-col gap-gutter-md scroll-mt-24">
      <div className="flex items-center justify-between gap-gutter-sm">
        <h2 className="font-headline text-headline-md text-light-on-surface">
          {title}
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 grid-flow-dense gap-grid-gap items-stretch">
        {items.map((item, idx) => {
          const isExpanded = expandedId === item.id;
          const col = idx % 4;
          const expCol = col < 2 ? 1 : 3;
          const expRow = Math.floor(idx / 4) + 1;

          return (
            <NutrientCard
              key={item.id}
              nutrient={item}
              expanded={isExpanded}
              expCol={expCol}
              expRow={expRow}
              onToggle={() => setExpandedId(isExpanded ? null : item.id)}
              onClose={() => setExpandedId(null)}
            />
          );
        })}
      </div>
    </section>
  );
}
