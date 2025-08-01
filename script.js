function getWeekKey(date = new Date()) {
  const firstJan = new Date(date.getFullYear(), 0, 1);
  const weekNum = Math.floor(((date - firstJan) / (1000 * 60 * 60 * 24) + firstJan.getDay() + 1) / 7);
  return `${date.getFullYear()}-W${weekNum}`;
}

// Load used pairs to avoid repetition
const usedPairs = JSON.parse(localStorage.getItem("usedWeeklyPairs") || "[]");
const currentWeek = getWeekKey();

let weeklyState = JSON.parse(localStorage.getItem("weeklyState") || "{}");

if (weeklyState.week !== currentWeek) {
  // Choose unique song/poem
  const availablePairs = [];

  for (let i = 0; i < songs.length; i++) {
    for (let j = 0; j < poems.length; j++) {
      const pairKey = `${i}-${j}`;
      if (!usedPairs.includes(pairKey)) {
        availablePairs.push({ songIndex: i, poemIndex: j, key: pairKey });
      }
    }
  }

  if (availablePairs.length === 0) {
    alert("No more unique combinations left!");
  } else {
    const chosen = availablePairs[Math.floor(Math.random() * availablePairs.length)];
    weeklyState = {
      week: currentWeek,
      songIndex: chosen.songIndex,
      poemIndex: chosen.poemIndex
    };
    usedPairs.push(chosen.key);
    localStorage.setItem("usedWeeklyPairs", JSON.stringify(usedPairs));
    localStorage.setItem("weeklyState", JSON.stringify(weeklyState));
  }
}

const song = songs[weeklyState.songIndex];
const poem = poems[weeklyState.poemIndex];

document.getElementById("audio-source").src = song;
document.getElementById("audio").load();

document.getElementById("poem").innerText = poem;
