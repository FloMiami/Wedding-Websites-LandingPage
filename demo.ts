const main = document.querySelector("main")!;
main.className = "sample";
main.innerHTML = `
<div class="bar"><a href="/#collection">← Collection</a><small>Fictional demo</small><button id="music" aria-pressed="false">♫ Play music</button></div>
<div class="gate">
<div><small>You’re invited</small>
<button class="envelope" aria-label="Open invitation"><i></i><span>C & J</span></button>
<p>Tap the seal to open</p></div></div>
<div id="letter" hidden>
<img src="/portrait.webp" alt="Clara and James sharing a moment by the lake">
<article><small>Together with our families</small><h1 tabindex="-1">Clara & James</h1>
<p>We invite you to celebrate our marriage</p><h3>Saturday, June 15, 2030</h3><p>4:00 pm · Lake Como, Italy</p>
<div id="clock"></div>
<h2>Our story</h2><p>A missed ferry, two espressos and an hour on a little stone bench in Bellagio. We met by the lake in June and returned five summers later, this time with a ring. Now we’d love to share that view with you.</p>
<h2>Our gallery</h2>
<button id="gallery" aria-label="Show next photo"><img src="/lake.webp" alt="Newlyweds walking toward the lake"></button>
<p>Tap the photo to change it</p>
<h2>The celebration</h2><p>Villa di Seta · Bellagio, Italy<br>Ceremony at four, followed by dinner and dancing.</p>
<a class="outline" href="https://www.google.com/maps/dir/?api=1&destination=Bellagio%2CItaly" target="_blank" rel="noopener">Directions to Bellagio</a>
<p>Sample venue · clara@example.com</p>
<a href="/#collection">Return to collection</a></article></div>`;
const gate = document.querySelector<HTMLElement>(".gate")!;
document.querySelector(".envelope")!.addEventListener(
  "click",
  () => {
    gate.classList.add("opening");
    setTimeout(
      () => {
        gate.hidden = true;
        document.querySelector<HTMLElement>("#letter")!.hidden = false;
        document.querySelector("h1")!.focus({ preventScroll: true });
      },
      matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1100,
    );
  },
  { once: true },
);
function tick() {
  const s = Math.max(
    0,
    Math.floor((Date.parse("2030-06-15T16:00:00+02:00") - Date.now()) / 1000),
  );
  document.querySelector("#clock")!.textContent = s
    ? `${Math.floor(s / 86400)} days · ${Math.floor(s / 3600) % 24} h · ${Math.floor(s / 60) % 60} min · ${s % 60} s`
    : "Just married";
}
tick();
setInterval(tick, 1000);
const photo = document.querySelector<HTMLImageElement>("#gallery img")!;
document.querySelector("#gallery")!.addEventListener("click", () => {
  const portrait = photo.src.endsWith("portrait.webp");
  photo.src = portrait ? "/lake.webp" : "/portrait.webp";
  photo.alt = portrait
    ? "Newlyweds walking toward the lake"
    : "Clara and James sharing a moment by the lake";
});
let audio: AudioContext | undefined;
let timer: number;
const music = document.querySelector<HTMLButtonElement>("#music")!;
music.onclick = () => {
  if (audio) {
    clearInterval(timer);
    void audio.close();
    audio = undefined;
  } else {
    const ctx = (audio = new AudioContext());
    void ctx.resume();
    let index = 0;
    const melody = [
      261.63, 329.63, 392, 493.88, 440, 392, 329.63, 293.66, 220, 329.63, 440,
      523.25, 493.88, 392, 329.63, 293.66,
    ];
    function note() {
      const tone = ctx.createOscillator(),
        volume = ctx.createGain(),
        t = ctx.currentTime;
      tone.frequency.value = melody[index++ % melody.length];
      volume.gain
        .setValueAtTime(0, t)
        .linearRampToValueAtTime(0.06, t + 0.05)
        .exponentialRampToValueAtTime(0.0001, t + 2.5);
      tone.connect(volume).connect(ctx.destination);
      tone.start();
      tone.stop(t + 2.6);
    }
    note();
    timer = window.setInterval(note, 600);
  }
  music.textContent = audio ? "♫ Pause music" : "♫ Play music";
  music.setAttribute("aria-pressed", String(!!audio));
};
