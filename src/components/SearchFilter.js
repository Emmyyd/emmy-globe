import React from 'react';
import './SearchFilter.css';

function SearchFilter({ darkMode, search, setSearch, region, setRegion }) {
  return (
    <div className={`searchfilter ${darkMode ? 'dark' : 'light'}`}>
      <div className="searchfilter__search">
        <span className="searchfilter__icon">🔍</span>
        <input
          type="text"
          placeholder="Search for a country..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className={`searchfilter__input ${darkMode ? 'dark' : 'light'}`}
        />
      </div>

      <select
        value={region}
        onChange={e => setRegion(e.target.value)}
        className={`searchfilter__select ${darkMode ? 'dark' : 'light'}`}
      >
        <option value="">Filter by Region</option>
        <option value="Africa">Africa</option>
        <option value="Americas">Americas</option>
        <option value="Asia">Asia</option>
        <option value="Europe">Europe</option>
        <option value="Oceania">Oceania</option>
      </select>
    </div>
  );
}

export default SearchFilter;