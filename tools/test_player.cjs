// Optional UI tests. Requires playwright-core and the corresponding local browsers.
const { chromium, webkit } = require("playwright-core");
const { pathToFileURL } = require("node:url");
const { readFileSync, existsSync } = require("node:fs");
const { resolve } = require("node:path");
const assert = require("node:assert/strict");

const root = resolve(__dirname, "..");
const sequence = {idle: 6, rice: 6, atmosphere: 16, firecracker: 12, spin: 5, greeting: 4,
  left: 8, right: 8, review: 6, look: 16, spill: 6, button: 6, pat: 6, share: 6, hide: 6, night: 6,
  drum: 6, refill: 6, gulp: 6, tummy: 6, sneeze: 6, pearl: 6, crab: 6, surf: 6};

async function checkViewer(page, single) {
  for (const group of [1, 2, 0]) {
    await page.click(`#groups [data-group="${group}"]`);
    assert.equal(await page.locator("#cards button:visible").count(), 4);
  }
  await page.click("#cinema");
  assert.equal(await page.locator("nav").evaluate(el => el.scrollTop), 0);
  for (const [filter, count] of [["recent", 8], ["pet", 10], ["extra", 14], ["all", 24]]) {
    await page.click(`[data-filter="${filter}"]`);
    assert.equal(await page.locator("nav button:visible").count(), count);
    assert.equal(await page.locator("#total").textContent(), String(count));
  }
  async function firstPose(name) {
    await page.evaluate(id => {
      document.querySelector('nav [data-act="'+id+'"]').click();
      document.getElementById("play").click();
    }, name);
    return page.locator("#character canvas").screenshot();
  }
  assert.ok(!(await firstPose("gulp")).equals(await firstPose("rice")));
  if (single) {
    // Embedded files are same-origin. Check rendered alpha, not just the frame counter.
    const bad = await page.evaluate(() => {
      const canvas = document.createElement("canvas");
      canvas.width = 192;
      canvas.height = 208;
      const context = canvas.getContext("2d", {willReadFrequently:true});
      const errors = [];
      for (const name of motions.order) {
        clips[name].frames.forEach((pose, index) => {
          draw(canvas, pose, true);
          const data = context.getImageData(0, 0, 192, 208).data;
          let filled = 0;
          for (let i = 3; i < data.length; i += 4) filled += Number(data[i] > 127);
          if (filled < 800 || filled > 38000) errors.push([name, index, filled]);
        });
      }
      return errors;
    });
    assert.deepEqual(bad, []);
  }
  const report = await page.evaluate(() => {
    const el = id => document.getElementById(id);
    const data = {};
    for (const button of document.querySelectorAll("nav [data-act]")) {
      button.click();
      el("play").click();
      const name = button.dataset.act;
      const max = +el("scrub").max;
      for (let i = 1; i <= max; i++) {
        if (el("count").textContent !== i + " / " + max || +el("scrub").value !== i)
          throw Error(name + " failed at " + i);
        if (!el("punchline").hidden !== (name === "button" && [4,5].includes(i)))
          throw Error("red-button label leaked");
        el("step").click();
      }
      if (+el("scrub").value !== 1) throw Error("next frame did not wrap");
      el("previous").click();
      if (+el("scrub").value !== max) throw Error("previous frame did not wrap");
      el("scrub").value = 2;
      el("scrub").dispatchEvent(new Event("input"));
      if (!el("count").textContent.startsWith("2 /")) throw Error("seek");
      data[name] = max;
    }
    return data;
  });
  assert.deepEqual(report, sequence);
  for (const speed of ["0.5×", "0.25×", "1×"]) {
    await page.click("#speed");
    assert.equal(await page.locator("#speed").textContent(), speed);
  }
  for (const name of Object.keys(sequence)) {
    await page.click('nav [data-act="' + name + '"]');
    const link = page.locator("#saveGif");
    if (single) {
      // Keep individual clicks at a human pace during the download test.
      await page.waitForTimeout(280);
      const [file] = await Promise.all([page.waitForEvent("download"), link.click()]);
      assert.equal(file.suggestedFilename(), "大肥鱼-" + await page.locator("#caption").textContent() + ".gif");
      assert.ok(readFileSync(await file.path()).equals(readFileSync(resolve(root, "previews", name + ".gif"))));
    } else {
      assert.equal(await link.getAttribute("href"), "previews/" + name + ".gif");
      assert.equal(await link.getAttribute("target"), "_blank");
    }
  }
  await page.click('nav [data-act="night"]');
  if (!single) {
    const [popup] = await Promise.all([page.context().waitForEvent("page"), page.click("#saveGif")]);
    await popup.waitForLoadState();
    assert.match(popup.url(), /previews\/night\.gif$/);
    await popup.close();
    assert.equal(await page.locator("#caption").textContent(), "抱鲸晚安");
  }
}

async function layout(page) {
  for (const width of [1440, 1024, 768, 430, 375, 320]) {
    await page.setViewportSize({width, height: width < 390 ? 667 : 850});
    const errors = await page.evaluate(() => {
      const result = [];
      if (document.documentElement.scrollWidth > innerWidth) result.push("page");
      for (const el of document.querySelectorAll("button,a,aside,.transport")) {
        if (el.clientWidth && el.scrollWidth > el.clientWidth + 2) result.push(el.id || el.textContent);
      }
      const elements = ["#character", "#sceneTitle", "#saveGif", "#rest", ".controls", "#help"]
        .map(selector => document.querySelector(selector).getBoundingClientRect()).filter(r => r.width);
      const stage = document.getElementById("stage").getBoundingClientRect();
      if (elements.some(r => r.top < stage.top - 1 || r.left < stage.left - 1 ||
          r.bottom > stage.bottom + 1 || r.right > stage.right + 1)) result.push("clipped");
      return result;
    });
    assert.deepEqual(errors, [], "viewport " + width + " " + errors.join(", "));
  }
  await page.setViewportSize({width: 1180, height: 800});
}

async function interactions(page) {
  const run = ms => page.clock.runFor(ms);
  const click = selector => page.locator(selector).evaluate(button => button.click());
  const pick = name => click('#games [data-act="' + name + '"]');
  const scene = async name => assert.equal(await page.locator("#stage").getAttribute("data-scene"), name);
  const cue = async text => {
    assert.equal(await page.locator("#respond").isVisible(), Boolean(text));
    if (text) assert.equal(await page.locator("#respond").textContent(), text);
  };
  await click("#cinema");
  await click("#loop");
  await click("nav [data-act=rice]");
  // Simulate the host hiding a tab. Time spent in the background must not advance it.
  await page.evaluate(() => {
    Object.defineProperty(document, "hidden", {value:true, configurable:true});
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await run(10000);
  assert.equal(await page.locator("#count").textContent(), "1 / 6");
  await page.evaluate(() => {
    delete document.hidden;
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await run(300);
  assert.equal(await page.locator("#count").textContent(), "2 / 6");
  await click("nav [data-act=spin]");
  await run(1020);
  await scene("spin");
  await run(30);
  await scene("idle");
  await click("#friend");
  await click("#character");
  await scene("pat");
  await run(1990);
  await scene("idle");
  await page.locator("#character").evaluate(el => {
    const b = el.getBoundingClientRect();
    el.dispatchEvent(new MouseEvent("click", { detail: 1, clientX: b.left + b.width * .83, clientY: b.top + b.height * .68 }));
  });
  await scene("review");
  await run(2000);
  await scene("idle");
  // Pausing, a new card or changing modes must invalidate every pending transition.
  await pick("drum");
  await run(980);
  await cue("给她添饭");
  await click("#respond");
  await scene("refill");
  await run(2320);
  await scene("gulp");
  await run(1600);
  await scene("tummy");
  await run(2500);
  await scene("idle");
  await pick("refill");
  await run(1700);
  await cue("开吃！");
  await click("#character");
  await scene("gulp");
  await click("#character");
  await scene("tummy");
  await click("#previewSet");
  await scene("idle");
  await pick("drum");
  await run(5200);
  await scene("idle");
  await click("#previewSet");
  await scene("drum");
  await run(1840);
  await scene("refill");
  await click("#rest");
  await run(10000);
  await scene("refill");
  await click("#rest");
  await run(2320);
  await scene("gulp");
  await run(4100);
  await scene("idle");
  await click("#previewSet");
  await run(400);
  await click("[data-group='1']");
  await scene("idle");
  await pick("pearl");
  await run(1250);
  await cue("收下珍珠");
  await click("#respond");
  await run(1200);
  await scene("idle");
  await pick("crab");
  await run(960);
  await cue("一起比耶");
  await click("#character");
  await run(1010);
  await scene("idle");
  await click("#previewSet");
  for (const name of ["sneeze","crab","surf","pearl"]) {
    await scene(name);
    await click("#character");
  }
  await scene("idle");
  await click("[data-group='2']");
  await click("#previewSet");
  await run(11600);
  await scene("idle");
  await pick("share");
  await run(1100);
  await cue("接过饭团");
  await click("#respond");
  await cue("");
  await run(1160);
  await scene("idle");
  await pick("share");
  await run(6800);
  assert.match(await page.locator("#hint").textContent(), /保管/);
  await run(600);
  await scene("idle");
  await pick("hide");
  await run(1020);
  await cue("戳戳尾巴");
  await click("#character");
  await run(1150);
  await scene("idle");
  await pick("hide");
  await run(6500);
  await scene("idle");
  await pick("night");
  await run(12000);
  await cue("轻轻叫醒她");
  await click("#respond");
  await run(650);
  await scene("idle");
  for (const key of ["spin","pat","greeting","share","rice","hide","spin"]) await pick(key);
  await click("#rest");
  await run(9000);
  await scene("spin");
  await click("#rest");
  await run(1050);
  await scene("idle");
  // Probe all 16 sectors, including wrap and reset after a stationary pointer.
  const looked = await page.evaluate(() => {
    const actor = document.getElementById("character").getBoundingClientRect();
    const stage = document.getElementById("stage");
    const seen = [];
    for (let i = 0; i < 16; i++) {
      const a = i * Math.PI / 8;
      stage.dispatchEvent(new PointerEvent("pointermove", {
        clientX: actor.left + actor.width/2 + 115*Math.sin(a),
        clientY: actor.top + actor.height*.44 - 115*Math.cos(a), pointerType:"mouse"
      }));
      seen.push(gaze);
    }
    return seen;
  });
  assert.deepEqual(looked, Array.from({length:16}, (_,i) => i));
  await run(1550);
  assert.equal(await page.locator("#caption").textContent(), "打盹偷瞄");
  await click("#auto");
  await run(25000);
  await scene("idle");
  await click("#auto");
  const triggered = await page.evaluate(() => {
    window.acts = [];
    new MutationObserver(() => window.acts.push(document.getElementById("stage").dataset.scene))
      .observe(document.getElementById("stage"), {attributes:true, attributeFilter:["data-scene"]});
    return document.getElementById("auto").checked;
  });
  assert.equal(triggered, true);
  await run(24500);
  assert.ok((await page.evaluate(() => window.acts)).some(k => ["rice","greeting","spin","review","crab","gulp","surf","sneeze","drum","pearl"].includes(k)));
}

async function run(browser, engine, file) {
  const html = pathToFileURL(resolve(root, file)).href;
  const single = file !== "index.html";
  const page = await browser.newPage({acceptDownloads: true, reducedMotion: "no-preference"});
  const errors = [];
  page.setDefaultTimeout(6500);
  page.on("pageerror", e => errors.push(e.message));
  await page.route(/^https?:/, route => { errors.push(route.request().url()); return route.abort(); });
  try {
    await page.goto(html);
    await page.locator("nav button").first().waitFor({state:"attached"});
    await layout(page);
    await checkViewer(page, single);
    await layout(page);
    console.log(engine, file, "24 clips / 171 frames, GIF access and layouts OK");
    await page.clock.install({time: new Date("2026-01-01T08:00:00Z")});
    await page.clock.pauseAt(new Date("2026-01-01T08:00:03Z"));
    await page.reload();
    await page.locator("nav button").first().waitFor({state:"attached"});
    await interactions(page);
    await page.emulateMedia({reducedMotion: "reduce"});
    await page.clock.runFor(200);
    await page.reload();
    await page.locator("nav button").first().waitFor({state:"attached"});
    assert.equal(await page.isChecked("#auto"), false);
    assert.equal(await page.locator("#stage").getAttribute("data-paused"), "");
    await page.locator("#auto").evaluate(el => el.click());
    await page.clock.runFor(7100);
    assert.ok(!await page.locator("#stage").evaluate(el => el.hasAttribute("data-paused")));
    assert.deepEqual(errors, []);
    console.log(engine, file, "responses, timeouts, 16 directions, pause, idle play and reduced motion OK");
  } finally {
    await page.close();
  }
}

(async () => {
  const standalone = "dist/大肥鱼-1.3.html";
  if (!existsSync(resolve(root, standalone))) throw Error("先运行 python3 tools/build_player.py");
  for (const [name, engine] of Object.entries({chromium, webkit})) {
    const browser = await engine.launch({headless:true});
    try {
      for (const file of ["index.html", standalone]) await run(browser, name, file);
    } finally {
      await browser.close();
    }
  }
})().catch(e => {console.error(e);process.exitCode = 1;});
