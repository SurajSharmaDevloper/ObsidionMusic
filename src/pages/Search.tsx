export default function Search() {
  return <><p className="eyebrow">Discover</p><h1>Search</h1><div className="category-grid">
    {['Pop','Rock','Hip-Hop','Electronic','Jazz','Classical','Indie','R&B'].map((name,i) =>
      <article className={`category category-${i % 4}`} key={name}><strong>{name}</strong></article>)}
  </div></>
}
