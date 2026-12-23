export default function Library() {
  return <><p className="eyebrow">Your music</p><h1>Library</h1><div className="library-grid">{['Saved playlists','Albums','Artists','Podcasts'].map(item =>
    <article className="library-card" key={item}><h3>{item}</h3><p>View collection</p></article>)}</div></>
}
