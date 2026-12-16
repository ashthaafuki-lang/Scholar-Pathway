
function UniversitiesSection({
  universities,
  al,
  uniSearch,
  setUniSearch,
  uniFilter,
  setUniFilter,
}) {
  const list = universities.filter((u) => {
    const search = uniSearch.trim().toLowerCase();

    const matchesFilter =
      uniFilter === 'All' || u.type === uniFilter;

    const matchesSearch =
      u.name.toLowerCase().includes(search) ||
      u.place.toLowerCase().includes(search);

    return matchesFilter && matchesSearch;
  });

  return (
    <>
      <h2 className="db-title">Universities and institutes</h2>

      {/* University Search Bar */}
      <div className="db-search">
        <span>🔍</span>

        <input
          type="text"
          placeholder="Search university name or location..."
          value={uniSearch}
          onChange={(e) => setUniSearch(e.target.value)}
        />

        {uniSearch && (
          <button
            type="button"
            onClick={() => setUniSearch('')}
            className="db-search-clear"
          >
            Clear
          </button>
        )}
      </div>

      {/* Government / Private Filters */}
      <div className="db-tabs">
        {['All', 'Government', 'Private'].map((f) => (
          <button
            key={f}
            className={uniFilter === f ? 'on' : ''}
            onClick={() => setUniFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {/* University Cards */}
      {list.length > 0 ? (
        <div className="db-grid3">
          {list.map((u) => (
            <div className="db-card" key={u.name}>
              <span className="db-tag">{u.type}</span>

              <h3>{u.name}</h3>

              <p>📍 {u.place}</p>

              <p>{u.faculties.join(', ')}</p>

              {al.stream && u.fits.length > 0 && (
                <p className="db-fit">
                  ✓ Fits your {al.stream} stream: {u.fits.join(', ')}
                </p>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="db-empty">
          No universities found. Try another search.
        </div>
      )}

      <p className="db-small">
        Sample listing. Check each institution’s official website for current programmes.
      </p>
    </>
  );
}

export default UniversitiesSection;