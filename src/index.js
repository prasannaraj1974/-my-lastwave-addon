// మీ సొంత పాటలు - మీకు హక్కు ఉన్న ఫైల్స్ మాత్రమే ఇక్కడ పెట్టండి
const catalog = [
  {
    id: '1',
    title: 'Example Song',
    artist: 'Example Artist',
    album: 'Example Album',
    duration: 215,
    file: 'https://cdn.example.com/audio/1.flac',
    sampleRate: 44100,
    bitDepth: 16
  },
  {
    id: '2',
    title: 'Example Song 2',
    artist: 'Example Artist',
    album: 'Example Album 2',
    duration: 190,
    file: 'https://cdn.example.com/audio/2.flac',
    sampleRate: 96000,
    bitDepth: 24
  }
];

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const headers = {
      'Access-Control-Allow-Origin': '*',
      'Content-Type': 'application/json'
    };

    // 1. MANIFEST - నేను Addon ని అని చెప్పడం
    if (url.pathname === '/manifest.json' || url.pathname === '/') {
      return new Response(JSON.stringify({
        id: 'com.prasannaraj.myaddon',
        name: 'PrasannaRaj Addon',
        version: '1.0.0',
        resources: ['search', 'stream']
      }), { headers });
    }

    // 2. SEARCH - పాట వెతకడం
    if (url.pathname === '/search') {
      const q = (url.searchParams.get('q') || '').toLowerCase();
      const found = catalog.filter(t =>
        (t.title + ' ' + t.artist).toLowerCase().includes(q)
      ).map(t => ({
        id: t.id,
        title: t.title,
        artist: t.artist,
        album: t.album,
        duration: t.duration,
        format: 'flac',
        audioQuality: t.bitDepth === 24 ? 'HI_RES_LOSSLESS' : 'LOSSLESS'
      }));
      return new Response(JSON.stringify({ tracks: found }), { headers });
    }

    // 3. STREAM - FLAC లింక్ ఇవ్వడం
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
        quality: track.bitDepth === 24 ? 'Hi-Res Lossless' : 'Lossless',
        encrypted: false
      }), { headers });
    }

    return new Response(JSON.stringify({ error: 'Not found' }), { status: 404, headers });
  }
}
