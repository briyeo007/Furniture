import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import Icon from "../components/Icon/Icon";
import PageIntro from "../components/PageIntro/PageIntro";
import ProductCard from "../components/ProductCard/ProductCard";
import { COLLECTIONS } from "../data/collections";
import { CATEGORIES, PRODUCTS, SORTS, filterProducts } from "../data/products";
import { SITE } from "../data/site";
import "./Furniture.scss";

const pick = (value, allowed) => (allowed.includes(value) ? value : "");

// Keeps its own text so typing in the middle of a word never moves the caret,
// and follows the URL when that changes from outside (back, clear filters).
function SearchField({ value, onSearch }) {
  const [text, setText] = useState(value);
  const [seen, setSeen] = useState(value);
  if (value !== seen) {
    setSeen(value);
    setText(value);
  }
  const change = (next) => {
    setText(next);
    onSearch(next);
  };
  return (
    <label className="shelf__search">
      <span className="blind">Search furniture</span>
      <Icon name="search" size={20} />
      <input type="search" value={text} placeholder="Search oak, sofa, brass…" onChange={(e) => change(e.target.value)} />
    </label>
  );
}

// Filters live in the URL, so back, refresh and shared links all restore them.
export default function Furniture() {
  const [params, setParams] = useSearchParams();
  const q = params.get("q") ?? "";
  const category = pick(params.get("category"), CATEGORIES);
  const style = pick(params.get("style"), COLLECTIONS.map((c) => c.slug));
  const sort = pick(params.get("sort"), SORTS.map((s) => s.id));
  const results = filterProducts({ q, category, style, sort });
  const isFiltered = Boolean(q || category || style);

  const update = (key, value, replace = false) => {
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        if (value) next.set(key, value);
        else next.delete(key);
        return next;
      },
      { replace, preventScrollReset: true, flushSync: true },
    );
  };

  const reset = () => setParams(sort ? { sort } : {}, { preventScrollReset: true });

  return (
    <>
      <PageIntro title="Furniture">
        Twenty-four original designs, drawn for this project. {SITE.sampleNotice}
      </PageIntro>

      <section className="shelf wrap section--last" aria-label="Furniture list">
        <form className="shelf__bar" role="search" onSubmit={(e) => e.preventDefault()}>
          <SearchField value={q} onSearch={(text) => update("q", text, true)} />
          <label className="shelf__select">
            <span>Style</span>
            <select value={style} onChange={(e) => update("style", e.target.value)}>
              <option value="">All styles</option>
              {COLLECTIONS.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
            </select>
          </label>
          <label className="shelf__select">
            <span>Sort</span>
            <select value={sort || "featured"} onChange={(e) => update("sort", e.target.value === "featured" ? "" : e.target.value)}>
              {SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
            </select>
          </label>
        </form>

        <div className="tabs" role="group" aria-label="Category">
          {["", ...CATEGORIES].map((c) => (
            <button key={c || "all"} type="button" aria-pressed={category === c} onClick={() => update("category", c)}>
              {c || "All"} <span>{c ? PRODUCTS.filter((p) => p.category === c).length : PRODUCTS.length}</span>
            </button>
          ))}
        </div>

        <div className="shelf__status">
          <p role="status">{results.length} {results.length === 1 ? "piece" : "pieces"}</p>
          {isFiltered && <button type="button" className="link" onClick={reset}>Clear filters</button>}
        </div>

        {results.length > 0 ? (
          <div className="pgrid">
            {results.map((p, i) => <ProductCard key={p.slug} product={p} eager={i < 4} as="h2" />)}
          </div>
        ) : (
          <div className="shelf__empty on-dark">
            <h2 className="h2">Nothing matches that yet</h2>
            <p>Try a material such as walnut, or clear the filters to see all 24 pieces.</p>
            <button type="button" className="btn" onClick={reset}>Clear filters</button>
          </div>
        )}
      </section>
    </>
  );
}
