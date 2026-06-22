import React from 'react';
import { useNavigate } from 'react-router-dom';
import './CountryCard.css';

function CountryCard({ country, darkMode }) {
  const navigate = useNavigate();

  if (!country || !country.name) return null;

  const handleClick = () => {
    navigate(`/country/${encodeURIComponent(country.name)}`);
  };

  return (
    <div
      className={`card ${darkMode ? 'dark' : 'light'}`}
      onClick={handleClick}
    >
      {country.iso2 && (
        <img
          className="card__flag"
          src={`https://flagcdn.com/w320/${country.iso2.toLowerCase()}.png`}
          alt={`Flag of ${country.name}`}
          onError={(e) => e.target.style.display = 'none'}
        />
      )}
      <div className="card__body">
        <h2 className="card__name">{country.name}</h2>
        <p className="card__info"><span>Capital:</span> {country.capital || 'N/A'}</p>
        <p className="card__info"><span>Region:</span> {country.region || 'N/A'}</p>
        <p className="card__info"><span>Currency:</span> {country.currency || 'N/A'}</p>
        <p className="card__info card__timezone">
          <span>📞 Dial Code:</span> {country.dialCode || 'N/A'}
        </p>
      </div>
    </div>
  );
}

export default CountryCard;