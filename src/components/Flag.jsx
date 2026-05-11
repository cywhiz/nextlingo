import React from 'react';
import ReactCountryFlag from 'react-country-flag';

const Flag = ({ countryCode, size = 64 }) => {
  return (
    <ReactCountryFlag
      countryCode={countryCode}
      svg
      className="flag-icon"
      style={{
        width: size,
        height: size,
        borderRadius: '8px',
        boxShadow: '0 2px 6px rgba(0, 0, 0, 0.12)',
      }}
    />
  );
};

export default Flag;
