import { useMemo, useState } from "react";
import { catalogItems } from "../catalog/registry";
import { categoryLabels, categoryOrder } from "../catalog/categories";
import type { CatalogCategory, CatalogItem, CatalogStatus } from "../catalog/types";
import { ErrorBoundary } from "../components/preview/ErrorBoundary";

const statusLabels: Record<CatalogStatus, string> = {
  ready: "Ready",
  "missing-demo": "Missing demo",
  "missing-dependency": "Missing dependency",
  "render-error": "Render error",
  "needs-review": "Needs review",
};

function getMetadataIssues(item: CatalogItem) {
  const issues: string[] = [];
  if (!item.category) issues.push("Missing category");
  if (!item.source.label) issues.push("Missing source");
  if (item.tags.length === 0) issues.push("Missing tags");
  if (item.status === "ready" && !item.Preview) issues.push("Ready item has no preview");
  if (!item.Preview) issues.push("No active preview");
  return issues;
}

function StatusPill({ status }: { status: CatalogStatus }) {
  return <span className={`status-pill status-${status}`}>{statusLabels[status]}</span>;
}

function ItemPreview({ item }: { item: CatalogItem }) {
  const Preview = item.Preview;

  if (!Preview) {
    return (
      <div className="empty-preview" data-preview-container="true">
        <strong>Preview not imported yet</strong>
        <span>
          This item is registered so future imports stay organized, but its implementation is
          not active in the catalog yet.
        </span>
      </div>
    );
  }

  return (
    <ErrorBoundary itemName={item.name}>
      <Preview />
    </ErrorBoundary>
  );
}

export function App() {
  const [selectedCategory, setSelectedCategory] = useState<CatalogCategory | "all">("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState("datalines");

  const filteredItems = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return catalogItems.filter((item) => {
      const matchesCategory =
        selectedCategory === "all" || item.category === selectedCategory;
      const haystack = [item.name, item.id, item.category, ...item.tags, ...item.useCases]
        .join(" ")
        .toLowerCase();
      const matchesQuery = !normalized || haystack.includes(normalized);
      return matchesCategory && matchesQuery;
    });
  }, [query, selectedCategory]);

  const selectedItem =
    filteredItems.find((item) => item.id === selectedId) ?? filteredItems[0] ?? catalogItems[0];

  const counts = useMemo(() => {
    return catalogItems.reduce(
      (acc, item) => {
        acc.total += 1;
        acc[item.status] += 1;
        return acc;
      },
      {
        total: 0,
        ready: 0,
        "missing-demo": 0,
        "missing-dependency": 0,
        "render-error": 0,
        "needs-review": 0,
      } as Record<CatalogStatus | "total", number>,
    );
  }, []);

  const metadataIssues = getMetadataIssues(selectedItem);

  return (
    <main className="catalog-app">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">B</span>
          <div>
            <h1>Background UI Pro</h1>
            <p>Expandable component catalog</p>
          </div>
        </div>

        <div className="health-summary" aria-label="Catalog health">
          <div>
            <strong>{counts.total}</strong>
            <span>Total</span>
          </div>
          <div>
            <strong>{counts.ready}</strong>
            <span>Ready</span>
          </div>
          <div>
            <strong>{counts["needs-review"] + counts["missing-demo"]}</strong>
            <span>Queued</span>
          </div>
        </div>

        <input
          className="search-input"
          type="search"
          placeholder="Search name, id, tag, use case"
          value={query}
          onChange={(event) => setQuery(event.currentTarget.value)}
        />

        <nav className="category-nav" aria-label="Catalog categories">
          <button
            className={selectedCategory === "all" ? "active" : ""}
            onClick={() => setSelectedCategory("all")}
          >
            <span>All</span>
            <em>{catalogItems.length}</em>
          </button>
          {categoryOrder.map((category) => {
            const count = catalogItems.filter((item) => item.category === category).length;
            if (count === 0) return null;

            return (
              <button
                key={category}
                className={selectedCategory === category ? "active" : ""}
                onClick={() => setSelectedCategory(category)}
              >
                <span>{categoryLabels[category]}</span>
                <em>{count}</em>
              </button>
            );
          })}
        </nav>
      </aside>

      <section className="catalog-list" aria-label="Catalog items">
        <div className="list-header">
          <span>{filteredItems.length} items</span>
          <span>{counts.ready} active previews</span>
        </div>
        <div className="item-list">
          {filteredItems.map((item) => (
            <button
              className={`item-row ${item.id === selectedItem.id ? "selected" : ""}`}
              key={item.id}
              onClick={() => setSelectedId(item.id)}
            >
              <span>
                <strong>{item.name}</strong>
                <small>{item.id}</small>
              </span>
              <StatusPill status={item.status} />
            </button>
          ))}
        </div>
      </section>

      <section className="detail-panel" aria-label="Selected component preview">
        <header className="detail-header">
          <div>
            <p>{categoryLabels[selectedItem.category]}</p>
            <h2>{selectedItem.name}</h2>
          </div>
          <StatusPill status={selectedItem.status} />
        </header>

        <ItemPreview item={selectedItem} />

        <section className="metadata-grid">
          <div>
            <h3>Agent Selection Notes</h3>
            <p>{selectedItem.useCases.join(", ")}</p>
          </div>
          <div>
            <h3>Source</h3>
            {selectedItem.source.url ? (
              <a href={selectedItem.source.url} target="_blank" rel="noreferrer">
                {selectedItem.source.label}
              </a>
            ) : (
              <p>{selectedItem.source.localPath ?? selectedItem.source.label}</p>
            )}
          </div>
          <div>
            <h3>Dependencies</h3>
            <p>{selectedItem.dependencies.length ? selectedItem.dependencies.join(", ") : "None listed"}</p>
          </div>
          <div>
            <h3>Tags</h3>
            <div className="tag-row">
              {selectedItem.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="health-panel">
          <h3>Health Checks</h3>
          <ul>
            {metadataIssues.map((issue) => (
              <li key={issue}>{issue}</li>
            ))}
            {metadataIssues.length === 0 && <li>Metadata and preview registration look valid.</li>}
          </ul>
          {selectedItem.notes && <p>{selectedItem.notes}</p>}
        </section>
      </section>
    </main>
  );
}
