// User-supplied Drive links; only verified first-page cover images are included.
const HQS = [
  {
    "n": 1,
    "title": "Angela: Rainha de Hel #1",
    "link": "https://drive.google.com/file/d/1wRq99ek-4u9DaNOnCCGQ2Lan_G4uMeuh/view",
    "cover": "assets/hqs/01.jpg",
    "ratio": 0.6498371335504886
  },
  {
    "n": 2,
    "title": "Batman Absoluto #1",
    "link": "https://drive.google.com/file/d/1-yiVk_kv6pLEzU6dzjYS06FG2KvZFrzV/view",
    "cover": null,
    "ratio": null
  },
  {
    "n": 3,
    "title": "Demolidor: Mulher sem Medo #1",
    "link": "https://drive.google.com/file/d/1QM9mWVxmDPJdoJUWHd2oB321lUA92v9n/view",
    "cover": "assets/hqs/03.jpg",
    "ratio": 0.6498371335504886
  },
  {
    "n": 4,
    "title": "Surfista Prateado — Graphic Novel",
    "link": "https://drive.google.com/file/d/12NYHS61xjWakdg-jU-hVyuIXz3Bhqd_-/view",
    "cover": "assets/hqs/04.jpg",
    "ratio": 0.6384
  },
  {
    "n": 5,
    "title": "Soldado Invernal #1 (2019)",
    "link": "https://drive.google.com/file/d/1esqQ_YSrGcAAKBpZ_2SknN8Laue16gIq/view",
    "cover": null,
    "ratio": null
  },
  {
    "n": 6,
    "title": "Raposa Branca #2",
    "link": "https://drive.google.com/file/d/1mVFX15zLTSNX5Vx3ijquZIZRqpPSP6Zz/view",
    "cover": "assets/hqs/06.jpg",
    "ratio": 0.666110183639399
  },
  {
    "n": 7,
    "title": "Motoqueiro Fantasma Cósmico #1",
    "link": "https://drive.google.com/file/d/1ugKpVEKheDPi54ZnNsXHVYe7dgLxN8H0/view",
    "cover": "assets/hqs/07.jpg",
    "ratio": 0.6498371335504886
  },
  {
    "n": 8,
    "title": "Vote Loki #1",
    "link": "https://drive.google.com/file/d/1fJWRx_CY7VlbAUhAZNPn8sUwzvi3iwun/view",
    "cover": "assets/hqs/08.jpg",
    "ratio": 0.6498371335504886
  },
  {
    "n": 9,
    "title": "Spider-Man & Black Cat #2",
    "link": "https://drive.google.com/file/d/1GM5NOtcJWKIuBQI2jcFN4i1KkYUcp-Mx/view",
    "cover": "assets/hqs/09.jpg",
    "ratio": 0.642512077294686
  },
  {
    "n": 10,
    "title": "Feiticeira Escarlate #12",
    "link": "https://drive.google.com/file/d/1sN-an4ksjSdkPSgo7LCtgfQwYENG-TOW/view",
    "cover": "assets/hqs/10.jpg",
    "ratio": 0.6498371335504886
  },
  {
    "n": 11,
    "title": "Elektra #3",
    "link": "https://drive.google.com/file/d/1xVVlClwyS-JZh_GKi2YJa2hSZNNp0B9M/view",
    "cover": "assets/hqs/11.jpg",
    "ratio": 0.6498371335504886
  },
  {
    "n": 12,
    "title": "Cavaleiro da Lua #1",
    "link": "https://drive.google.com/file/d/1eNSG_jvZXQSmgQ8BoZyK6ZxdfPbWo-FY/view",
    "cover": "assets/hqs/12.jpg",
    "ratio": 0.6498371335504886
  },
  {
    "n": 13,
    "title": "Blade #5",
    "link": "https://drive.google.com/file/d/12YL72lBh8duqsqX4LPem8DPsgTEsRSIT/view",
    "cover": "assets/hqs/13.jpg",
    "ratio": 0.6394230769230769
  },
  {
    "n": 14,
    "title": "Superman Absoluto #2",
    "link": "https://drive.google.com/file/d/10N9h2l0CsRTPAUNcUsjWYabr0bYtYpXP/view",
    "cover": null,
    "ratio": null
  },
  {
    "n": 15,
    "title": "Flash Absoluto #6",
    "link": "https://drive.google.com/file/d/1BcxRrjF3x01Wt6FwK_nYAqA6QVWTwBcO/view",
    "cover": null,
    "ratio": null
  },
  {
    "n": 16,
    "title": "Caçador de Marte Absoluto #11",
    "link": "https://drive.google.com/file/d/1iaGo_bLHdzbYV0Iy4tFKFXNsp5SgEsAD/view",
    "cover": null,
    "ratio": null
  },
  {
    "n": 17,
    "title": "Mal Absoluto #1",
    "link": "https://drive.google.com/file/d/13eKKayX9nukNi664Jf81zHG85oAQwl9G/view",
    "cover": null,
    "ratio": null
  },
  {
    "n": 18,
    "title": "Mulher Gato Absoluta #1",
    "link": "https://drive.google.com/file/d/1SLfOZpk9MC-BCt278EHJrxL_Q1gUw62w/view",
    "cover": null,
    "ratio": null
  },
  {
    "n": 19,
    "title": "Batman de Dois Mundos #1",
    "link": "https://drive.google.com/file/d/13O6fFnr3JuoSjQ8NsGKtyYTDTKq2yXJH/view",
    "cover": null,
    "ratio": null
  }
];

HQS.forEach(h=>{if(h.cover)h.cover=roomAsset(h.cover)});
