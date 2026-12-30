import { FOOTER_LINK_GROUPS } from '../../data/summaryData.js';

export default function Footer() {
  return (
    <footer
      aria-label="Quick Links"
      className="bg-light-surface-container-lowest border-t border-light-outline-variant mt-auto"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-card-pad">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-grid-gap">
          {FOOTER_LINK_GROUPS.map((group) => (
            <div key={group.heading} className="flex flex-col gap-gutter-sm">
              <h3 className="font-label text-label-md text-light-on-surface">
                {group.heading}
              </h3>
              <ul className="flex flex-col gap-gutter-xs">
                {group.items.map((item) => (
                  <li key={item.label}>
                    <span
                      aria-disabled="true"
                      className="inline-flex items-center gap-gutter-xs font-body text-body-md text-light-on-surface-variant/60 cursor-not-allowed select-none"
                    >
                      <span>{item.label}</span>
                      {item.hasArrow && (
                        <span
                          className="material-symbols-outlined text-label-md"
                          aria-hidden="true"
                        >
                          arrow_outward
                        </span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
