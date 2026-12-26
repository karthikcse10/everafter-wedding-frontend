import { FEATURE_LABELS, PACKAGES } from '../../data/siteData.js';
import './ComparisonTable.css';

const renderValue = (v) => {
  if (v === true) return <span className="yes" aria-label="Included">✓</span>;
  if (v === false) return <span className="no" aria-label="Not included">—</span>;
  return v;
};

export default function ComparisonTable({ selected = [], onInquire }) {
  const list = selected.length >= 2 ? PACKAGES.filter((p) => selected.includes(p.id)) : PACKAGES;
  const keys = Object.keys(FEATURE_LABELS);

  return (
    <div className="cmp-wrap">
      <table className="cmp">
        <thead>
          <tr>
            <th>Feature</th>
            {list.map((p) => (
              <th key={p.id} className={p.featured ? 'feat' : ''}>
                {p.name}
                {p.featured && <em>Popular</em>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {keys.map((k) => (
            <tr key={k}>
              <td>{FEATURE_LABELS[k]}</td>
              {list.map((p) => <td key={p.id} className={p.featured ? 'feat' : ''}>{renderValue(p.features[k])}</td>)}
            </tr>
          ))}
          <tr>
            <td />
            {list.map((p) => (
              <td key={p.id} className={p.featured ? 'feat' : ''}>
                <button className="btn btn-primary" onClick={() => onInquire(p.id)}>Choose {p.name}</button>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
