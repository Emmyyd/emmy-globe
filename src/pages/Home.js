import React, { useState, useEffect } from 'react';
import CountryCard from '../components/CountryCard';
import SearchFilter from '../components/SearchFilter';
import './Home.css';

function Home({ darkMode }) {
  const [countries, setCountries] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://countriesnow.space/api/v0.1/countries/info?returns=name,iso2,capital,currency,unicodeFlag,region,dialCode')
      .then(res => res.json())
      .then(json => {
        console.log('First country:', json.data[0]);
        const data = json.data.sort((a, b) =>
          a.name.localeCompare(b.name)
        );
        setCountries(data);
        setFiltered(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    let results = countries;
    if (search) {
      results = results.filter(c =>
        c.name.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (region) {
      results = results.filter(c => c.region === region);
    }
    setFiltered(results);
  }, [search, region, countries]);

  return (
    <main className={`home ${darkMode ? 'dark' : 'light'}`}>
      <SearchFilter
        darkMode={darkMode}
        search={search}
        setSearch={setSearch}
        region={region}
        setRegion={setRegion}
      />
      {loading ? (
        <div className="home__loading">Loading countries...</div>
      ) : (
        <div className="home__grid">
          {filtered.map(country => (
            <CountryCard
              key={country.iso2}
              country={country}
              darkMode={darkMode}
            />
          ))}
        </div>
      )}
    </main>
  );
}

export default Home;