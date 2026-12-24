// The same 40 real artworks, now arranged around the tiny handmade furniture.
const POSTERS = [
  {
    "key": "mcr",
    "wall": "left",
    "center": 144.35,
    "y": -90.33,
    "w": 34.7,
    "h": 48.56,
    "tilt": 1.54
  },
  {
    "key": "jeff-buckley",
    "wall": "left",
    "center": 145.8,
    "y": -41.65,
    "w": 24.65,
    "h": 34.8,
    "tilt": 0.64
  },
  {
    "key": "iku",
    "wall": "left",
    "center": 144.98,
    "y": -3.89,
    "w": 23.31,
    "h": 29.14,
    "tilt": -0.05
  },
  {
    "key": "supernatural",
    "wall": "left",
    "center": 98.02,
    "y": -89.73,
    "w": 22.22,
    "h": 31.57,
    "tilt": 0.49
  },
  {
    "key": "kill-bill",
    "wall": "left",
    "center": 98.42,
    "y": -44.57,
    "w": 30.95,
    "h": 43.71,
    "tilt": 1.94
  },
  {
    "key": "psikolera",
    "wall": "left",
    "center": 101.16,
    "y": -1.15,
    "w": 20.48,
    "h": 28.33,
    "tilt": 0.74
  },
  {
    "key": "pulp-fiction",
    "wall": "left",
    "center": 57.66,
    "y": -77.56,
    "w": 28.96,
    "h": 42.9,
    "tilt": 1.09
  },
  {
    "key": "catwoman",
    "wall": "left",
    "center": 56.63,
    "y": -33.45,
    "w": 20.25,
    "h": 30.76,
    "tilt": 1.67
  },
  {
    "key": "mask-album",
    "wall": "left",
    "center": 19.71,
    "y": -98.31,
    "w": 16.39,
    "h": 29.14,
    "tilt": -0.85
  },
  {
    "key": "ds-luqi",
    "wall": "left",
    "center": 21.63,
    "y": -61.04,
    "w": 17.4,
    "h": 34.8,
    "tilt": 1.88
  },
  {
    "key": "my-bloody-valentine",
    "wall": "left",
    "center": 20.64,
    "y": -24.03,
    "w": 17.3,
    "h": 26.71,
    "tilt": 0.87
  },
  {
    "key": "shin-godzilla",
    "wall": "left",
    "center": 19.95,
    "y": 9.54,
    "w": 15.48,
    "h": 27.52,
    "tilt": -0.8
  },
  {
    "key": "the-batman",
    "wall": "left",
    "center": -16.43,
    "y": -69.58,
    "w": 30.03,
    "h": 47.75,
    "tilt": 1.65
  },
  {
    "key": "fnaf",
    "wall": "left",
    "center": -17.07,
    "y": -22.22,
    "w": 28.93,
    "h": 35.61,
    "tilt": -0.36
  },
  {
    "key": "silent-hill-3",
    "wall": "left",
    "center": -60.51,
    "y": -91.05,
    "w": 26.94,
    "h": 38.04,
    "tilt": -2.0
  },
  {
    "key": "sally-face",
    "wall": "left",
    "center": -58.46,
    "y": -45.56,
    "w": 28.5,
    "h": 40.47,
    "tilt": 0.71
  },
  {
    "key": "fears-to-fathom",
    "wall": "left",
    "center": -57.98,
    "y": -3.5,
    "w": 19.45,
    "h": 29.14,
    "tilt": -0.3
  },
  {
    "key": "ordem-paranormal",
    "wall": "left",
    "center": -101.97,
    "y": -84.31,
    "w": 22.19,
    "h": 33.18,
    "tilt": -1.56
  },
  {
    "key": "natal-macabro",
    "wall": "left",
    "center": -99.67,
    "y": -40.64,
    "w": 28.01,
    "h": 39.66,
    "tilt": 0.15
  },
  {
    "key": "ordem-iniciacao",
    "wall": "left",
    "center": -99.56,
    "y": 1.0,
    "w": 18.87,
    "h": 29.14,
    "tilt": 1.59
  },
  {
    "key": "hannibal",
    "wall": "left",
    "center": -145.08,
    "y": -63.24,
    "w": 34.86,
    "h": 49.37,
    "tilt": 1.69
  },
  {
    "key": "dont-hug-me",
    "wall": "left",
    "center": -144.21,
    "y": -16.62,
    "w": 22.12,
    "h": 33.18,
    "tilt": -0.42
  },
  {
    "key": "rogue-gambit",
    "wall": "back",
    "center": -194.71,
    "y": -87.28,
    "w": 38.56,
    "h": 54.6,
    "tilt": 0.14
  },
  {
    "key": "winter-soldier",
    "wall": "back",
    "center": -195.25,
    "y": -33.6,
    "w": 25.51,
    "h": 39.13,
    "tilt": -0.85
  },
  {
    "key": "marvel-rivals",
    "wall": "back",
    "center": -197.52,
    "y": 10.25,
    "w": 28.55,
    "h": 35.49,
    "tilt": -0.55
  },
  {
    "key": "nana",
    "wall": "back",
    "center": -144.74,
    "y": -80.84,
    "w": 27.04,
    "h": 41.86,
    "tilt": -0.74
  },
  {
    "key": "evangelion",
    "wall": "back",
    "center": -143.42,
    "y": -29.02,
    "w": 35.77,
    "h": 48.23,
    "tilt": -1.25
  },
  {
    "key": "madoka-magica",
    "wall": "back",
    "center": -144.87,
    "y": 19.14,
    "w": 25.65,
    "h": 34.58,
    "tilt": -0.95
  },
  {
    "key": "death-note",
    "wall": "back",
    "center": -95.91,
    "y": -68.42,
    "w": 35.79,
    "h": 53.69,
    "tilt": 1.17
  },
  {
    "key": "ace-attorney",
    "wall": "back",
    "center": -95.96,
    "y": -13.18,
    "w": 32.51,
    "h": 45.5,
    "tilt": 0.75
  },
  {
    "key": "naruto-rock",
    "wall": "back",
    "center": -47.8,
    "y": -89.58,
    "w": 29.17,
    "h": 40.95,
    "tilt": 1.05
  },
  {
    "key": "naruto-5",
    "wall": "back",
    "center": -47.25,
    "y": -48.23,
    "w": 19.59,
    "h": 30.94,
    "tilt": 1.69
  },
  {
    "key": "naruto-12",
    "wall": "back",
    "center": -46.91,
    "y": -8.5,
    "w": 22.09,
    "h": 33.67,
    "tilt": 0.81
  },
  {
    "key": "mob-psycho",
    "wall": "back",
    "center": -48.57,
    "y": 30.26,
    "w": 19.16,
    "h": 29.12,
    "tilt": 1.55
  },
  {
    "key": "sonic-adventure-2",
    "wall": "back",
    "center": -1.9,
    "y": -80.38,
    "w": 35.39,
    "h": 46.41,
    "tilt": 1.25
  },
  {
    "key": "panty-stocking",
    "wall": "back",
    "center": -1.46,
    "y": -31.55,
    "w": 25.57,
    "h": 37.31,
    "tilt": 1.53
  },
  {
    "key": "smiling-friends",
    "wall": "back",
    "center": -2.39,
    "y": 9.76,
    "w": 22.45,
    "h": 33.67,
    "tilt": 1.11
  },
  {
    "key": "parasoul",
    "wall": "back",
    "center": 46.2,
    "y": -73.94,
    "w": 31.9,
    "h": 46.41,
    "tilt": -0.04
  },
  {
    "key": "adventure-time",
    "wall": "back",
    "center": 47.17,
    "y": -24.04,
    "w": 26.62,
    "h": 40.95,
    "tilt": -1.59
  },
  {
    "key": "ordem-graphic-novel",
    "wall": "back",
    "center": 47.11,
    "y": 19.83,
    "w": 23.05,
    "h": 34.58,
    "tilt": -0.42
  }
];
