// 2. SEARCH - LastWave కి అర్థమయ్యే విధంగా
if (url.pathname === '/search' || url.pathname === '/catalog') {
  const q = (url.searchParams.get('q') || url.searchParams.get('query') || url.searchParams.get('search') || '').toLowerCase();
  const found = catalog.filter(t =>
    (t.title + ' ' + t.artist).toLowerCase().includes(q)
  ).map(t => ({
    id: t.id,
    title: t.title,
    artist: t.artist,
    album: t.album,
    duration: t.duration,
    format: 'flac',
    audioQuality: 'LOSSLESS'
  }));
  // రెండు రకాలుగా పంపుతున్నాం - ఏది అడిగినా దొరకాలి
  return new Response(JSON.stringify({ tracks: found, results: found, data: found }), { headers });
}
