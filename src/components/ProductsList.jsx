import React from 'react';
import useFetch from '../hooks/useFetch';
import './ProductsList.css';

const ProductsList = ({ url }) => {
  const { data, loading, error, refetch } = useFetch(url);

  return (
    <section className="products">
      <div className="header">
        <h2>Colors Photos</h2>
        <button onClick={() => refetch()} className="btn-refresh" aria-label="Refresh">
          Refresh
        </button>
      </div>

      {loading && <p className="status">Loading...</p>}
      {error && (
        <p className="error">Error: {error.message ? error.message : String(error)}</p>
      )}

      {!loading && !error && Array.isArray(data) && (
        <div className="grid">
          {data.map((item) => (
            <div className="card" key={item.id ?? item.title}>
              <img src={item.image} alt={item.title ?? 'Product image'} />
              <h3 className="card-title">{item.title ?? 'Untitled'}</h3>
              <p className="price">${(Number(item.price) || 0).toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}</p>
            </div>
          ))}
        </div>
      )}

      {!loading && data && !Array.isArray(data) && (
        <pre className="raw">{typeof data === 'string' ? data : JSON.stringify(data, null, 2)}</pre>
      )}
    </section>
  );
};

export default ProductsList;
