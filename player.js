"use strict";

// Each frame is [image, row, column, ms]. Images 6 and 7 use double-size cells.
const files = ["spritesheet.png", "assets/helmet.png", "assets/landing.png", "assets/falling.png", "assets/extras.png", "assets/blink.png", "assets/companion.webp", "assets/closeup.webp"];
const row = (index, delays, source = 0) => delays.map((ms, col) => [source, index, col, ms]);
const still = (source, ms) => [source, 0, source === 0 ? 6 : 0, ms];
const reentry = row(6, [200, 160, 160, 160, 160, 160]);
const stride = [110, 90, 90, 90, 120, 90, 90, 90];
const actions = {
  idle: ["打盹偷瞄", "歪着头，睁一只眼偷瞄", row(0, [580, 180, 240, 360, 320, 460])],
  rice: ["吃白饭", "一大口，脸颊就鼓起来了", row(7, [260, 150, 130, 340, 350, 210])],
  atmosphere: ["单兵突入大气层", "戴好钢盆，翻滚两圈", [
    still(0, 400), still(1, 200), ...reentry, ...reentry, still(2, 200), still(0, 400)
  ]],
  firecracker: ["鞭炮炸盆", "等一等，盆呢？", [
    [0, 5, 0, 720], [0, 5, 1, 1080], [0, 5, 2, 1440], [0, 5, 3, 270],
    still(5, 270), [0, 5, 4, 860], [0, 5, 5, 840], still(5, 180),
    still(0, 550), still(3, 180), [0, 5, 6, 180], [0, 5, 7, 630]
  ]],
  spin: ["转圈圈甩尾巴", "尾巴绕一圈，落地眨个眼", row(4, [210, 120, 150, 120, 430])],
  greeting: ["哦鲸鲸……", "挥挥手，冒个泡", row(3, [200, 200, 360, 480])],
  left: ["向左跑", "小短腿往左冲", row(2, stride)],
  right: ["向右跑", "小短腿往右冲", row(1, stride)],
  review: ["抓到自己的尾巴", "是谁在挠我的脸？", row(8, [320, 220, 300, 190, 460, 420])],
  look: ["四处看", "顺时针看遍 16 个方向", [...row(9, Array(8).fill(150)), ...row(10, Array(8).fill(150))]],
  spill: ["白饭戴头上", "饭呢？怎么少了一盆", row(0, [450, 230, 230, 460, 430, 500], 4)],
  button: ["别按红钮", "戴好钢盆，准备拍下", row(1, [410, 310, 320, 170, 500, 500], 4)],
  pat: ["摸摸头", "再摸一下，好不好？", row(0, [260, 190, 350, 350, 370, 420], 6)],
  share: ["分你一口", "这只小鲸鱼是给你的", row(1, [360, 270, 410, 590, 540, 530], 6)],
  hide: ["盆里躲猫猫", "猜猜她藏在哪儿？", row(2, [400, 290, 290, 790, 430, 650], 6)],
  night: ["抱鲸晚安", "抱紧小鲸鱼，打个哈欠", row(3, [620, 520, 490, 850, 980, 600], 6)]
};
const posters = {idle: 4, rice: 3, atmosphere: 2, firecracker: 3, spin: 4, greeting: 2,
  left: 4, right: 0, review: 4, look: 2, spill: 4, button: 4, pat: 2, share: 4, hide: 4, night: 4};
const closeups = new Map([[0,0], [7,1], [8,2], [4,3], [3,4], [9,5], [10,6]]);
const downloads = {}; // The single-file build embeds GIFs here.
// For a file:// folder some browsers navigate instead of honoring download.
// Open the original in a new tab. The standalone build has embedded downloads.
const openFile = location.protocol === "file:" && !downloads.idle;
const $ = selector => document.querySelector(selector);
const stage = $("#stage");
const actor = $("#character");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const images = files.map(file => {
  const image = new Image();
  image.src = file;
  return image;
});

function draw(canvas, [source, r, c], large = false) {
  // Companion mode uses the same native drawings before reduction to pet size.
  if (large && source === 0 && closeups.has(r)) {
    source = 7;
    r = closeups.get(r);
  }
  const factor = source >= 6 ? 2 : 1;
  const w = 192 * factor, h = 208 * factor;
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingQuality = "high";
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(images[source], c*w, r*h, w, h, 0, 0, canvas.width, canvas.height);
}

let cinema = false;
let key = "idle";
let frame = 0;
let speed = 1;
let playing = !motion.matches;
let gaze = null;
let returningGift = false;
let timer;
let idleRounds = 0;
let lastSpontaneous = "";
const freeTime = ["rice", "review", "spin", "greeting"];
const frames = () => actions[key][2];
const companionActive = () => !motion.matches || $("#auto").checked;
const bonus = name => [4, 6].includes(actions[name][2][0][0]);
const expectations = {share: "接过饭团", hide: "戳戳尾巴", night: "轻轻叫醒她"};

function expecting() {
  if (cinema || !playing || returningGift) return false;
  return (frame === 3 && key in expectations) || (key === "night" && frame === 4);
}

function setPlayIcon(button, suffix) {
  const word = (playing ? "暂停" : "播放") + suffix;
  button.title = word;
  button.setAttribute("aria-label", word);
  button.querySelector("use").setAttribute("href", playing ? "#pause-icon" : "#play-icon");
}

function updateHint() {
  const waiting = expecting();
  let hint = actions[key][1];
  if (key === "idle") hint = "点点头发，或者戳戳尾巴";
  if (key === "share" && returningGift) hint = "那就先替你保管啦";
  if (key === "share" && frame >= 4) hint = "你也有小鲸鱼啦！";
  if (key === "hide" && frame >= 4) hint = "被你发现了！";
  if (key === "night" && frame === 5) hint = "嗯？已经早上了吗？";
  if (!playing) hint = "已暂停，点她就能继续";
  $("#hint").hidden = waiting;
  if ($("#hint").textContent !== hint) $("#hint").textContent = hint;
  const button = $("#respond");
  if (!waiting && document.activeElement === button) actor.focus({preventScroll:true});
  button.hidden = !waiting;
  if (waiting && button.textContent !== expectations[key]) button.textContent = expectations[key];
  actor.setAttribute("aria-label", waiting ? expectations[key] : playing ? "摸摸头" : "继续陪伴");
}

function paint() {
  $("#caption").textContent = gaze === null ? actions[key][0] : "四处看";
  const pose = gaze === null ? frames()[frame] : actions.look[2][gaze];
  draw(actor.querySelector("canvas"), pose, !cinema);
  $("#punchline").hidden = key !== "button" || frame < 3 || frame > 4;
  stage.toggleAttribute("data-paused", !playing);
  if (cinema) {
    $("#count").textContent = (frame + 1) + " / " + frames().length;
    $("#scrub").value = frame + 1;
    setPlayIcon($("#play"), "");
    actor.setAttribute("aria-label", playing ? "暂停动画" : "播放动画");
  } else {
    setPlayIcon($("#rest"), "陪伴");
    updateHint();
  }
  return pose[3];
}

// The two modes share one timer. A selection, tap, tab switch or pause cancels it.
function schedule() {
  clearTimeout(timer);
  const ms = paint();
  if (!playing || document.hidden) return;
  if (cinema) {
    timer = setTimeout(() => {
      if (frame === frames().length - 1 && !$("#loop").checked && key !== "idle") {
        choose("idle", !motion.matches);
      } else {
        frame = (frame + 1) % frames().length;
        schedule();
      }
    }, ms / speed);
    return;
  }
  if (key === "night" && frame === 4 && motion.matches) return;
  let hold = ms;
  if (gaze !== null) hold = 1500;
  else if (key === "idle" && frame === 0) hold = 1900 + Math.random() * 1800;
  else if (key === "night" && expecting()) hold = 1580;
  else if (expecting()) hold = key === "share" ? 5500 : 4200;
  else if (returningGift) hold = 240;
  timer = setTimeout(advanceFriend, hold);
}

function advanceFriend() {
  if (gaze !== null) {
    gaze = null;
    frame = 0;
  } else if (key === "night" && frame === 4) {
    frame = 3;  // Quiet breathing until explicitly woken.
  } else if (key === "share" && (frame === 3 || returningGift)) {
    // Unclaimed rice goes back to its bowl.
    if (frame === 0) return choose("idle", companionActive());
    returningGift = true;
    frame--;
  } else if (frame === frames().length - 1) {
    if (key === "idle" && $("#auto").checked && ++idleRounds >= 4) {
      const candidates = freeTime.filter(name => name !== lastSpontaneous);
      lastSpontaneous = candidates[Math.floor(Math.random() * candidates.length)];
      return choose(lastSpontaneous);
    }
    return choose("idle", companionActive());
  } else {
    frame++;
  }
  schedule();
}

function respond() {
  if (!expecting()) return;
  frame = key === "night" ? 5 : 4;
  schedule();
}

function choose(name, start = true) {
  if (name !== "idle" || key !== "idle") idleRounds = 0;
  key = name;
  frame = 0;
  gaze = null;
  returningGift = false;
  playing = start;
  const title = actions[name][0];
  $("#source").textContent = cinema ? (bonus(name) ? "彩蛋" : "桌宠") : "";
  stage.dataset.scene = name;
  $("#scrub").max = frames().length;
  if (cinema) {
    const save = $("#saveGif");
    save.href = downloads[name] || "previews/" + name + ".gif";
    if (!openFile) save.download = "大肥鱼-" + title + ".gif";
  }
  document.querySelectorAll("[data-act]").forEach(button =>
    button.setAttribute("aria-pressed", String(button.dataset.act === name)));
  schedule();
}

function changeMode(toCinema) {
  if (cinema === toCinema) return;
  cinema = toCinema;
  $("main").dataset.mode = cinema ? "cinema" : "friend";
  $("#friend").setAttribute("aria-pressed", String(!cinema));
  $("#cinema").setAttribute("aria-pressed", String(cinema));
  for (const selector of ["#help", "#games", "#rest"]) $(selector).hidden = cinema;
  for (const selector of [".controls", "#library", "#saveGif"]) $(selector).hidden = !cinema;
  $("#note").textContent = cinema
    ? "点她可以暂停。关闭循环后，动作播完会回到待机。" + (openFile ? "打开 GIF 后右键或长按保存。" : "")
    : "移动鼠标或点一下海边，她会跟着看。去放映室可以保存动图。";
  choose(cinema ? key : "idle", cinema ? !motion.matches : companionActive());
}

// Clockwise sectors start directly above her eyes. A small dead zone prevents jitter.
function look(event) {
  if (cinema || key !== "idle" || !playing || document.hidden) return;
  if (event.type === "pointermove" && (motion.matches || event.pointerType === "touch")) return;
  const rect = actor.getBoundingClientRect();
  const x = event.clientX - (rect.left + rect.width / 2);
  const y = event.clientY - (rect.top + rect.height * 0.44);
  if (Math.hypot(x, y) < rect.width * 0.1) return stopLooking();
  idleRounds = 0;
  const angle = (Math.atan2(x, -y) * 8 / Math.PI + 16) % 16;
  const delta = Math.abs(angle - gaze);
  if (gaze !== null && Math.min(delta, 16-delta) < 0.65) {
    clearTimeout(timer);
    timer = setTimeout(advanceFriend, 1500);
    return;
  }
  gaze = Math.round(angle) % 16;
  schedule();
}

function stopLooking() {
  if (gaze === null) return;
  gaze = null;
  frame = 0;
  schedule();
}

function togglePlay() {
  playing = !playing;
  gaze = null;
  schedule();
}

function tap(event) {
  if (cinema || !playing) return togglePlay();
  if (expecting()) return respond();
  if (key in expectations && frame < 3 && !returningGift) {
    frame = 3;
    return schedule();
  }
  const rect = actor.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width;
  const y = (event.clientY - rect.top) / rect.height;
  if (event.detail && x > .61 && y > .5) choose("review");
  else choose("pat");
}

function step(index) {
  playing = false;
  frame = (index + frames().length) % frames().length;
  schedule();
}

function makeButton(name, card) {
  const [title, detail, poses] = actions[name];
  const button = document.createElement("button");
  button.dataset.act = name;
  button.title = detail;
  const canvas = document.createElement("canvas");
  canvas.width = card ? 288 : 96;
  canvas.height = card ? 312 : 104;
  canvas.setAttribute("aria-hidden", "true");
  draw(canvas, poses[posters[name]], card);
  button.append(canvas, title);
  if (!card && bonus(name)) {
    const tag = document.createElement("span");
    tag.className = "badge";
    tag.textContent = "彩蛋";
    button.append(tag);
  }
  return button;
}

function start() {
  for (const name of ["pat", "share", "hide", "night"]) $("#cards").append(makeButton(name, true));
  for (const name of Object.keys(actions)) $("nav").append(makeButton(name, false));
  if (openFile) {
    const link = $("#saveGif");
    link.target = "_blank";
    link.rel = "noopener";
    link.removeAttribute("download");
    link.querySelector("span").textContent = "打开 GIF";
    link.querySelector("use").setAttribute("href", "#open");
  }
  $("#total").textContent = Object.keys(actions).length;
  document.querySelectorAll("button").forEach(button => { button.disabled = false; });
  document.querySelectorAll("[data-act]").forEach(button => {
    button.onclick = () => {
      choose(button.dataset.act);
      const area = stage.getBoundingClientRect();
      if (area.top < 0 || area.bottom > innerHeight) stage.scrollIntoView({block: "nearest"});
    };
  });
  $("#friend").onclick = () => changeMode(false);
  $("#cinema").onclick = () => changeMode(true);
  actor.onclick = tap;
  $("#respond").onclick = respond;
  $("#play").onclick = $("#rest").onclick = togglePlay;
  $("#again").onclick = () => choose(key);
  $("#step").onclick = () => step(frame + 1);
  $("#previous").onclick = () => step(frame - 1);
  $("#scrub").oninput = e => step(Number(e.target.value) - 1);
  $("#speed").onclick = () => {
    speed = speed === 1 ? 0.5 : speed === 0.5 ? 0.25 : 1;
    $("#speed").textContent = speed + "×";
    schedule();
  };
  $("#auto").disabled = false;
  $("#auto").checked = !motion.matches;
  $("#auto").onchange = () => {
    idleRounds = 0;
    if ($("#auto").checked && !playing) togglePlay();
  };
  stage.addEventListener("pointermove", look);
  stage.addEventListener("click", event => {
    if (!event.target.closest("button, a, input, label")) look(event);
  });
  stage.addEventListener("pointerleave", stopLooking);
  window.addEventListener("blur", stopLooking);
  document.addEventListener("visibilitychange", () => {
    gaze = null;
    schedule();
  });
  motion.addEventListener("change", () => {
    if (motion.matches) {
      $("#auto").checked = false;
      if (playing) togglePlay();
    }
  });
  choose("idle", playing);
}

Promise.all(images.map(image => image.decode())).then(start).catch(() => {
  $("#caption").textContent = "载入失败";
  $("#hint").textContent = "请检查素材文件";
  $("#note").textContent = "请解压整个下载包并保留文件夹结构，用支持 WebP 的浏览器打开 index.html。";
});
