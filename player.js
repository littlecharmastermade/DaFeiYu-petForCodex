"use strict";

// A frame holds [source, row, column, milliseconds]. Source 0 is the pet atlas.
const files = ["spritesheet.png", "assets/helmet.png", "assets/landing.png", "assets/falling.png", "assets/extras.png", "assets/blink.png"];
const row = (index, delays, source = 0) => delays.map((ms, col) => [source, index, col, ms]);
// Atlas column 6 holds the original neutral pose even when idle changes.
const still = (source, ms) => [source, 0, source === 0 ? 6 : 0, ms];
const reentry = row(6, [200, 160, 160, 160, 160, 160]);
const stride = [120, 120, 120, 120, 120, 120, 120, 220];
const actions = [
  ["打盹偷瞄", "待机时，睁一只眼看看", row(0, [580, 180, 240, 360, 320, 460])],
  ["吃白饭", "抱着不锈钢盆开饭", row(7, [230, 150, 130, 140, 230, 160])],
  ["单兵突入大气层", "戴上钢盆，翻滚两圈", [
    still(0, 400), still(1, 200), ...reentry, ...reentry, still(2, 200), still(0, 400)
  ]],
  ["鞭炮炸盆", "等一等，盆呢？", [
    [0, 5, 0, 720], [0, 5, 1, 1080], [0, 5, 2, 1440], [0, 5, 3, 270],
    still(5, 270), [0, 5, 4, 860], [0, 5, 5, 840], still(5, 180),
    still(0, 550), still(3, 180), [0, 5, 6, 180], [0, 5, 7, 630]
  ]],
  ["转圈圈甩尾巴", "起跳，转身，落地", row(4, [190, 140, 170, 140, 340])],
  ["哦鲸鲸……", "挥挥手，冒个泡", row(3, [200, 200, 360, 480])],
  ["向左跑", "小短腿出动", row(2, stride)],
  ["向右跑", "换个方向", row(1, stride)],
  ["抓到自己的尾巴", "检查成果，顺便抱一下", row(8, [320, 220, 300, 190, 460, 420])],
  ["四处看", "顺时针看遍 16 个方向", [...row(9, Array(8).fill(150)), ...row(10, Array(8).fill(150))]],
  ["白饭戴头上", "饭呢？怎么少了一盆", row(0, [450, 230, 230, 460, 430, 500], 4)],
  ["别按红钮", "戴好钢盆，准备拍下", row(1, [410, 310, 320, 170, 500, 500], 4)]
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
  // Purely a joke on the button frames. No network access or usage data.
  $("#punchline").hidden = !(source === 4 && r === 1 && c >= 3 && c <= 4);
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
  const [source, r] = frames()[0];
  const extra = source === 4;
  $("#source").textContent = extra ? "播放器彩蛋" : "桌宠动作";
  $("figure").classList.toggle("flight", index === 2);
  $("figure").classList.toggle("bonus", extra);
  $("figure").classList.toggle("red-button", extra && r === 1);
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
    if (actions[i][2][0][0] === 4) {
      const badge = document.createElement("span");
      badge.className = "badge";
      badge.textContent = "彩蛋";
      label.append(badge);
    }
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
