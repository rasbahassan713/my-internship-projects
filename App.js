import React, { useState } from "react";
import nfts from "./data";
import "./style.css";

function App() {
  const [search, setSearch] = useState("");
  const [artist, setArtist] = useState("all");
  const [sort, setSort] = useState("new");
  const [selected, setSelected] = useState(null);

  const artists = ["all", ...new Set(nfts.map((n) => n.artist))];

  const filteredNFTs = nfts
    .filter((n) => n.name.toLowerCase().includes(search.toLowerCase()))
    .filter((n) => (artist === "all" ? true : n.artist === artist))
    .sort((a, b) => {
      if (sort === "priceAsc") return a.price - b.price;
      if (sort === "priceDesc") return b.price - a.price;
      return 0;
    });

  return (
    <div className="app">
      <header>
        <h1>NFT Gallery</h1>
        <div className="controls">
          <input
            type="text"
            placeholder="Search NFT..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select value={artist} onChange={(e) => setArtist(e.target.value)}>
            {artists.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="new">Newest</option>
            <option value="priceAsc">Price: Low → High</option>
            <option value="priceDesc">Price: High → Low</option>
          </select>
        </div>
      </header>

      <main className="gallery">
        {filteredNFTs.map((nft) => (
          <div key={nft.id} className="card" onClick={() => setSelected(nft)}>
            <img src={nft.img} alt={nft.name} />
            <h3>{nft.name}</h3>
            <p>{nft.artist}</p>
            <p>{nft.price} ETH</p>
          </div>
        ))}
        {filteredNFTs.length === 0 && <p>No NFTs found</p>}
      </main>

      {selected && (
        <div className="popup" onClick={() => setSelected(null)}>
          <div className="popup-content" onClick={(e) => e.stopPropagation()}>
            <img src={selected.img} alt={selected.name} />
            <h2>{selected.name}</h2>
            <p><strong>Artist:</strong> {selected.artist}</p>
            <p><strong>Price:</strong> {selected.price} ETH</p>
            <p>{selected.description}</p>
            <button onClick={() => setSelected(null)}>Close</button>
          </div>
        </div>
      )}

      <footer>Made by Rasba Hassan</footer>
    </div>
  );
}

export default App;
