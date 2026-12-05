// మీ సొంత పాటలు - మీకు హక్కు ఉన్న ఫైల్స్ మాత్రమే ఇక్కడ పెట్టండి
const catalog = [
  {
    id: 'bahubali-1',
    title: 'Saahore Baahubali',
    artist: 'Bahubali',
    album: 'Baahubali 2',
    duration: 240,
    file: 'PASTE_YOUR_OWN_FLAC_LINK_HERE',
    sampleRate: 44100,
    bitDepth: 16
  }
];

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const headers = {
      'Access-Control-Allow-Origin': '*',
      'Content-Type': 'application/json'
    };

    if (url.pathname === '/manifest.json' || url.pathname === '/') {
      return new Response(JSON.stringify({
        id: 'com.prasannaraj.myaddon',
        name: 'PrasannaRaj Addon',
        version: '1.0.0',
        resources: ['search', 'stream']
      }), { headers });
    }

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
      return new Response(JSON.stringify({ tracks: found, results: found, data: found }), { headers });
    }

    if (url.pathname.startsWith('/stream/')) {
      const id = url.pathname.split('/')[2];
      const track = catalog.find(t => t.id === id);
      if (!track) {
        return new Response(JSON.stringify({ error: 'Not found' }), { status: 404, headers });
      }
      return new Response(JSON.stringify({
        url: track.file,
        format: 'flac',
        codec: 'flac',
        container: 'flac',
        sampleRate: track.sampleRate,
        bitDepth: track.bitDepth,
        quality: 'Lossless',
        encrypted: false
      }), { headers });
    }

    return new Response(JSON.stringify({ error: 'Not found' }), { status: 404, headers });
  }
}
