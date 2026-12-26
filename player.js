"use strict";

// A frame holds [source, row, column, milliseconds]. Source 0 is the pet atlas.
const files = ["spritesheet.png", "assets/helmet.png", "assets/landing.png", "assets/falling.png"];
const row = (index, delays) => delays.map((ms, col) => [0, index, col, ms]);
const still = (source, ms) => [source, 0, 0, ms];
const reentry = row(6, [200, 160, 160, 160, 160, 160]);
const stride = [120, 120, 120, 120, 120, 120, 120, 220];
const actions = [
  ["待机", "眨眨眼，轻轻摆尾", row(0, [280, 110, 110, 140, 140, 320])],
  ["吃白饭", "抱着不锈钢盆开饭", row(7, [230, 150, 130, 140, 230, 160])],
  ["单兵突入大气层", "戴上钢盆，翻滚两圈", [
    still(0, 400), still(1, 200), ...reentry, ...reentry, still(2, 200), still(0, 400)
  ]],
  ["鞭炮炸盆", "等一等，盆呢？", [
    [0, 5, 0, 720], [0, 5, 1, 1080], [0, 5, 2, 1440], [0, 5, 3, 270],
    [0, 0, 3, 270], [0, 5, 4, 860], [0, 5, 5, 840], [0, 0, 3, 180],
    still(0, 550), still(3, 180), [0, 5, 6, 180], [0, 5, 7, 630]
  ]],
  ["转圈圈甩尾巴", "起跳，转身，落地", row(4, [190, 140, 170, 140, 340])],
  ["哦鲸鲸……", "挥挥手，冒个泡", row(3, [200, 200, 360, 480])],
  ["向左跑", "小短腿出动", row(2, stride)],
  ["向右跑", "换个方向", row(1, stride)],
  ["检查成果", "让我看看", row(8, [150, 150, 150, 150, 150, 280])],
  ["四处看", "顺时针看遍 16 个方向", [...row(9, Array(8).fill(150)), ...row(10, Array(8).fill(150))]]
];

const $ = selector => document.querySelector(selector);
const ctx = $("canvas").getContext("2d");
const images = files.map(file => {
  const image = new Image();
  image.src = file;
  return image;
});
let selected = 0;
let frame = 0;
let speed = 1;
let playing = !matchMedia("(prefers-reduced-motion: reduce)").matches;
let timer;
const frames = () => actions[selected][2];

function paint() {
  const [source, r, c, ms] = frames()[frame];
  ctx.clearRect(0, 0, 192, 208);
  ctx.drawImage(images[source], c * 192, r * 208, 192, 208, 0, 0, 192, 208);
  $("#count").textContent = (frame + 1) + " / " + frames().length;
  $("#play").textContent = playing ? "暂停" : "播放";
  return ms;
}

function schedule() {
  clearTimeout(timer);
  const duration = paint();
  if (!playing || document.hidden) return;
  timer = setTimeout(() => {
    if (frame + 1 === frames().length && !$("#loop").checked && selected !== 0) {
      choose(0);
      return;
    }
    frame = (frame + 1) % frames().length;
    schedule();
  }, duration / speed);
}

function choose(index, start = true) {
  selected = index;
  frame = 0;
  playing = start;
  $("#caption").textContent = actions[index][0];
  $("figure").classList.toggle("flight", index === 2);
  document.querySelectorAll("nav button").forEach((button, i) =>
    button.setAttribute("aria-pressed", String(index === i)));
  schedule();
}

function start() {
  actions.forEach(([title, detail], i) => {
    const button = document.createElement("button");
    const label = document.createElement("b");
    const subtitle = document.createElement("small");
    label.textContent = title;
    subtitle.textContent = detail;
    button.append(label, subtitle);
    button.onclick = () => choose(i);
    $("nav").append(button);
  });
  document.querySelectorAll("button").forEach(button => { button.disabled = false; });
  $("#character").onclick = $("#play").onclick = () => { playing = !playing; schedule(); };
  $("#again").onclick = () => choose(selected);
  $("#step").onclick = () => {
    playing = false;
    frame = (frame + 1) % frames().length;
    schedule();
  };
  $("#speed").onclick = () => {
    speed = speed === 1 ? 0.5 : speed === 0.5 ? 0.25 : 1;
    $("#speed").textContent = speed + "×";
    schedule();
  };
  document.addEventListener("visibilitychange", schedule);
  choose(0, playing);
}

Promise.all(images.map(image => image.decode())).then(start).catch(() => {
  $("#caption").textContent = "素材载入失败";
  $("#note").textContent = "请解压整个下载包，保留文件夹结构，然后再打开 index.html。";
});
