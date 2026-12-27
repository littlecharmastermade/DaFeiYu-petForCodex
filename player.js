"use strict";

const { files, scales, clips, hd, groups, freeTime } = motions;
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
  // The neutral pose at [0, 0, 6] only exists on the original atlas.
  if (large && source === 0 && hd[r] && c < hd[r][2]) [source, r] = hd[r];
  const factor = scales[source];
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
let groupIndex = 0;
let reel = null;
const frames = () => clips[key].frames;
const companionActive = () => !motion.matches || $("#auto").checked;
const expectations = {
  share: [3, "接过饭团"], hide: [3, "戳戳尾巴"], night: [3, "轻轻叫醒她"],
  drum: [5, "给她添饭"], refill: [5, "开吃！"], pearl: [3, "收下珍珠"], crab: [3, "一起比耶"]
};

function expecting() {
  if (cinema || !playing || reel || returningGift) return false;
  return (frame === expectations[key]?.[0]) || (key === "night" && frame === 4);
}

function setPlayIcon(button, suffix) {
  const word = (playing ? "暂停" : "播放") + suffix;
  button.title = word;
  button.setAttribute("aria-label", word);
  button.querySelector("use").setAttribute("href", playing ? "#pause-icon" : "#play-icon");
}

function updateHint() {
  const waiting = expecting();
  let hint = clips[key].note;
  if (key === "idle") hint = "点点头发，或者戳戳尾巴";
  if (key === "share" && returningGift) hint = "那就先替你保管啦";
  if (key === "share" && frame >= 4) hint = "你也有小鲸鱼啦！";
  if (key === "hide" && frame >= 4) hint = "被你发现了！";
  if (key === "night" && frame === 5) hint = "嗯？已经早上了吗？";
  if (key === "crab" && frame >= 4) hint = "一、二、三，蟹蟹！";
  if (key === "pearl" && frame === 4) hint = "最亮的这一颗，送给你";
  if (key === "gulp" && frame === 2) hint = "人呢？";
  if (key === "tummy" && frame === 3) hint = "嗝。";
  if (key === "tummy" && frame === 5) hint = "下次还吃白饭！";
  if (key === "refill" && frame === 5) hint = "嗯，一小勺。";
  if (!playing) hint = "已暂停，点她就能继续";
  $("#hint").hidden = waiting;
  if ($("#hint").textContent !== hint) $("#hint").textContent = hint;
  const button = $("#respond");
  if (!waiting && document.activeElement === button) actor.focus({preventScroll:true});
  button.hidden = !waiting;
  if (waiting && button.textContent !== expectations[key][1]) button.textContent = expectations[key][1];
  actor.setAttribute("aria-label", !playing ? "继续陪伴" : reel ? "下一段" : waiting ? expectations[key][1] : "摸摸头");
}

function paint() {
  const reelButton = $("#previewSet");
  if (reelButton.getAttribute("aria-pressed") !== String(Boolean(reel))) {
    reelButton.textContent = reel ? "结束连播" : "连播";
    reelButton.setAttribute("aria-pressed", String(Boolean(reel)));
  }
  $("#source").textContent = cinema ? (clips[key].pet ? "桌宠" : "彩蛋")
    : reel ? reel.index + 1 + " / " + reel.items.length : "";
  $("#caption").textContent = gaze === null ? clips[key].title : "四处看";
  const pose = gaze === null ? frames()[frame] : clips.look.frames[gaze];
  draw(actor.querySelector("canvas"), pose, true);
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
  if (!reel && key === "night" && frame === 4 && motion.matches) return;
  let hold = ms;
  if (gaze !== null) hold = 1500;
  else if (key === "idle" && frame === 0) hold = 1900 + Math.random() * 1800;
  else if (key === "night" && expecting()) hold = 1580;
  else if (expecting()) hold = key === "share" ? 5500 : 4200;
  else if (returningGift) hold = 240;
  timer = setTimeout(advanceFriend, hold);
}

function advanceFriend() {
  if (reel) {
    if (frame === frames().length - 1) return nextPart();
    frame++;
  } else if (gaze !== null) {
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

// A reel plays the original clips once, without holding for each response.
// Directly choosing a card always cancels the reel, including queued clips.
function startReel(items) {
  choose(items[0], true, {items, index: 0});
}

function nextPart() {
  const index = reel.index + 1;
  if (index === reel.items.length) return choose("idle", companionActive());
  choose(reel.items[index], true, {items: reel.items, index});
}

function respond() {
  if (!expecting()) return;
  if (key === "drum") return startReel(["refill", "gulp", "tummy"]);
  if (key === "refill") return startReel(["gulp", "tummy"]);
  frame = key === "night" ? 5 : 4;
  schedule();
}

function choose(name, start = true, sequence = null) {
  reel = sequence;
  if (name !== "idle" || key !== "idle") idleRounds = 0;
  key = name;
  frame = 0;
  gaze = null;
  returningGift = false;
  playing = start;
  const title = clips[name].title;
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
  if (cinema) {
    filterLibrary("all");
    const selected = $("nav [aria-pressed=true]");
    const list = $("nav");
    const overflow = selected.getBoundingClientRect().bottom - list.getBoundingClientRect().bottom;
    if (overflow > 0) list.scrollTop = Math.ceil(overflow) + 2;
  }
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
  if (reel) return nextPart();
  if (expecting()) return respond();
  if (key in expectations && frame < expectations[key][0] && !returningGift) {
    frame = expectations[key][0];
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
  const {title, note, poster, frames: poses, pet} = clips[name];
  const button = document.createElement("button");
  button.dataset.act = name;
  button.title = note;
  const canvas = document.createElement("canvas");
  canvas.width = card ? 288 : 96;
  canvas.height = card ? 312 : 104;
  canvas.setAttribute("aria-hidden", "true");
  draw(canvas, poses[poster], true);
  button.append(canvas, title);
  if (!card && !pet) {
    const tag = document.createElement("span");
    tag.className = "badge";
    tag.textContent = "彩蛋";
    button.append(tag);
  }
  return button;
}

function showGroup(index) {
  const changed = groupIndex !== index;
  groupIndex = index;
  document.querySelectorAll("[data-group]").forEach(button =>
    button.setAttribute("aria-pressed", String(Number(button.dataset.group) === index)));
  document.querySelectorAll("#cards button").forEach(card =>
    card.hidden = !groups[index].items.includes(card.dataset.act));
  if (changed && reel) choose("idle", companionActive());
}

function filterLibrary(filter) {
  document.querySelectorAll("[data-filter]").forEach(button =>
    button.setAttribute("aria-pressed", String(button.dataset.filter === filter)));
  let total = 0;
  for (const button of document.querySelectorAll("nav [data-act]")) {
    const name = button.dataset.act;
    const matches = {all: true, pet: clips[name].pet, extra: !clips[name].pet,
      recent: groups[0].items.includes(name) || groups[1].items.includes(name)};
    button.hidden = !matches[filter];
    if (!button.hidden) total++;
  }
  $("#total").textContent = total;
  $("nav").scrollTop = 0;
}

function revealStage() {
  const area = stage.getBoundingClientRect();
  if (area.top < 0 || area.bottom > innerHeight) stage.scrollIntoView({block: "nearest"});
}

function start() {
  groups.forEach(({title, items}, index) => {
    const button = document.createElement("button");
    button.dataset.group = index;
    button.textContent = title;
    button.onclick = () => showGroup(index);
    $("#groups").append(button);
    for (const name of items) $("#cards").append(makeButton(name, true));
  });
  for (const name of motions.order) $("nav").append(makeButton(name, false));
  showGroup(0);
  document.querySelectorAll("[data-filter]").forEach(button =>
    button.onclick = () => filterLibrary(button.dataset.filter));
  $("#previewSet").onclick = () => {
    if (reel) choose("idle", companionActive());
    else startReel(groups[groupIndex].items);
    revealStage();
  };
  if (openFile) {
    const link = $("#saveGif");
    link.target = "_blank";
    link.rel = "noopener";
    link.removeAttribute("download");
    link.querySelector("span").textContent = "打开 GIF";
    link.querySelector("use").setAttribute("href", "#open");
  }
  $("#total").textContent = motions.order.length;
  document.querySelectorAll("button").forEach(button => { button.disabled = false; });
  document.querySelectorAll("[data-act]").forEach(button => {
    button.onclick = () => {
      choose(button.dataset.act);
      revealStage();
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
