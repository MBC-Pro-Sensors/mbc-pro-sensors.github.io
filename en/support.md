<!-- layout: site -->
<!-- title: Support: troubleshooting, downloads and repairs | MBC-Pro Sensors -->
<!-- description: No readings from your MBC sensor? Open the questions for your product or report a problem. Also: the MBC blocks extension for Pybricks, libraries, examples and 3D-printable enclosures. -->
<!-- AI 注意：HTML 不縮排、區塊中間不空行。擴充套件版本由 downloads 資料夾裡最新的 zip 決定（ui: ext-download）。 -->
<!-- 表單程式：_build/assets/support.js；信件欄位標籤（data-label）改了要同步內部規格檔 96_銷售經營\客服信件\信件格式規格_20261104.md -->
<section class="wrap ph">
<h1>Support</h1>
<p>Something broke, need a file, or want to ask someone? Start here</p>
</section>
<section class="wrap">
<!-- ui: entry -->
<nav class="ways" aria-label="Support topics"><a href="#fix"><!-- ico: wrench --><b>No readings, or something broke</b><small>Pick your product, or report a problem</small></a><a href="#download"><!-- ico: file --><b>Downloads</b><small>Extension, libraries, examples, enclosures</small></a><a href="#ask"><!-- ico: chat --><b>Ask a person</b><small>Email or LINE, reply within 3 business days</small></a></nav>
</section>
<section class="wrap block" id="fix">
<h2>No readings, or something broke</h2>
<p class="lead2">Pick your product to open its questions. The gamepad receivers open the connection steps</p>
<!-- ui: fix -->
</section>
<section class="wrap rep">
<details class="acc" id="repair">
<summary><span><h2 id="email-us-with-the-form">Still stuck? Report a problem</h2><span class="mute">The form lays out the email for you to review and send</span></span><!-- ico: chev --></summary>
<div class="rep-in">
<p>The form sends nothing to any server. The buttons open an email in your own mail app or Gmail, and nothing is sent until you review it and press Send. Fields marked <b class="req">*</b> are required</p>
<div class="sp-form" id="support-form">
<noscript><p class="sp-status sp-warn">This form needs JavaScript. You can also email contactmbcrobot (at) gmail.com directly.</p></noscript>
<div class="sp-grid">
<div class="sp-f"><label class="sp-l" for="sp-cat">Category <b>*</b></label>
<select id="sp-cat" data-k="cat" data-label="[Category] " required>
<option value="">Choose…</option>
<option value="Usage" data-mail="Usage">Using the product (odd readings, no response, calibration)</option>
<option value="Wiring" data-mail="Wiring">Wiring (which port, cables, power)</option>
<option value="Firmware" data-mail="Firmware">Firmware and flashing (updates, versions)</option>
<option value="Software" data-mail="Software">Controller software (SPIKE App, Pybricks, EV3, Arduino, MATRIX, mBlock, micro:bit…)</option>
<option value="Examples" data-mail="Examples">Example programs (won't run, unclear, request an example)</option>
<option value="Order" data-mail="Order">Ordering and shipping (quotes, orders, delivery, warranty, replacement)</option>
<option value="Teaching" data-mail="Teaching">Teaching and competitions (lessons, practice, strategy)</option>
<option value="Other" data-mail="Other">Other (ask anything)</option>
</select>
<p class="sp-need" id="sp-cat-need" hidden>Please choose a category</p></div>
<div class="sp-f"><label class="sp-l" for="sp-prod">Product <b>*</b></label>
<select id="sp-prod" data-k="prod" data-label="[Product] " required>
<option value="">Choose…</option>
<option value="Line8">Pathfinder 8-Way (Line8)</option>
<option value="Line16">Pathfinder 16-Way (Line16)</option>
<option value="TOF2">Ranger 2-Way (TOF2)</option>
<option value="TOF8">Ranger 8-Way (TOF8)</option>
<option value="UniCam">SharpShot Vision</option>
<option value="IMU">IMU 9-Axis Gyro</option>
<option value="EXP6">MBC EXP6 6-Port Motor Expander (for LEGO® SPIKE™)</option>
<option value="PS4">Controller PS4/PS5</option>
<option value="PS2">Controller 2.4G (PS2, Taiwan only)</option>
<option value="Multiple">Several products</option>
<option value="Pre-sale">Not bought yet (which one to choose)</option>
<option value="Other">Other / not sure</option>
</select>
<p class="sp-need" id="sp-prod-need" hidden>Please choose a product</p></div>
<label class="sp-f sp-tech"><span class="sp-l">Edition</span>
<select id="sp-ed" data-k="edition" data-label="[Edition] ">
<option value="">Choose…</option>
<option>SPIKE edition</option>
<option>EV3 edition</option>
<option>Universal I2C edition (Arduino, ESP32, MATRIX, mBot, micro:bit)</option>
<option>One edition for all (SharpShot Vision, EXP6)</option>
<option>Not sure</option>
</select></label>
<label class="sp-f sp-tech"><span class="sp-l">Controller</span>
<select id="sp-host" data-k="host" data-label="[Controller] ">
<option value="">Choose…</option>
<option>LEGO SPIKE Prime</option>
<option>LEGO Robot Inventor</option>
<option>LEGO MINDSTORMS EV3</option>
<option>Arduino (UNO, Nano, UNO R4…)</option>
<option>ESP32</option>
<option>MATRIX Mini R4</option>
<option>MakeBlock (mBot, mBot2…)</option>
<option>micro:bit</option>
<option>Other (add under More details)</option>
</select></label>
<label class="sp-f sp-tech"><span class="sp-l">Software</span>
<select id="sp-sw" data-k="sw" data-label="[Software] ">
<option value="">Choose…</option>
<option>SPIKE App (word blocks)</option>
<option>SPIKE App (Python)</option>
<option>Pybricks (Python)</option>
<option>Pybricks (blocks)</option>
<option>EV3-G / EV3 Lab</option>
<option>EV3 Classroom</option>
<option>EV3 MicroPython / ev3dev</option>
<option>clev3r</option>
<option>Arduino IDE</option>
<option>MATRIX software</option>
<option>mBlock</option>
<option>MakeCode (micro:bit)</option>
<option>MBC block websites / BlockCode</option>
<option>Other (add under More details)</option>
</select></label>
<label class="sp-f sp-tech"><span class="sp-l">Software version</span>
<input id="sp-swver" data-k="swver" data-label="[Software version] " type="text" maxlength="80" placeholder="e.g. Pybricks 4.1, SPIKE App 3.4"></label>
<div class="sp-f sp-tech"><label class="sp-l" for="sp-fw">Sensor firmware version</label>
<input id="sp-fw" data-k="fw" data-label="[Firmware version] " type="text" maxlength="80" placeholder="e.g. 1.0, or &quot;don't know&quot;">
<details class="sp-help"><summary>Where do I find the firmware version?</summary>
<ul>
<li><b>Pybricks</b> (with the MBC library): <code>print(sensor.firmware_version())</code>, e.g. <code>(1, 0)</code>.</li>
<li><b>Arduino / ESP32 and other I2C</b>: read register <code>F2</code>, 102 = 1.2. See the <a href="/en/i2c-protocol.md">Universal I2C protocol</a>.</li>
<li><b>SharpShot Vision</b>: the settings menu on the camera screen.</li>
<li>Can't find it? Write "don't know" and the <b>month you bought it</b>; we will check our shipping records.</li>
</ul></details></div>
<label class="sp-f sp-tech"><span class="sp-l">How often does it happen?</span>
<select id="sp-freq" data-k="freq" data-label="[How often] ">
<option value="">Choose…</option>
<option>Every time</option>
<option>Sometimes</option>
<option>Only once</option>
<option>Not a fault, a how-to question</option>
</select></label>
<div class="sp-f sp-wide"><label class="sp-l" for="sp-sum">One-line summary <b>*</b> (goes into the subject)</label>
<input id="sp-sum" data-k="summary" data-label="[Summary] " type="text" maxlength="60" required placeholder="e.g. No readings on SPIKE port A">
<p class="sp-need" id="sp-sum-need" hidden>Please sum up the problem in one line</p></div>
<div class="sp-f sp-wide"><label class="sp-l" for="sp-desc">What is the problem? <b>*</b></label>
<textarea id="sp-desc" data-k="desc" data-label="[Description]" rows="5" required></textarea>
<p class="sp-need" id="sp-desc-need" hidden>Please describe what happened</p></div>
<label class="sp-f sp-wide sp-tech"><span class="sp-l">What have you tried?</span>
<textarea id="sp-tried" data-k="tried" data-label="[Already tried]" rows="3" placeholder="e.g. another port, recalibrated, another cable, restarted the hub, followed the troubleshooting section"></textarea></label>
<label class="sp-f sp-tech"><span class="sp-l">What did you expect?</span>
<textarea id="sp-exp" data-k="expect" data-label="[Expected]" rows="3" placeholder="e.g. position should be 0 when the line is in the middle"></textarea></label>
<label class="sp-f sp-tech"><span class="sp-l">What actually happened?</span>
<textarea id="sp-act" data-k="actual" data-label="[Actual]" rows="3" placeholder="e.g. always -100 and the LED blinks red; paste the full error message here"></textarea></label>
<label class="sp-f sp-wide"><span class="sp-l">More details</span>
<textarea id="sp-extra" data-k="extra" data-label="[More details]" rows="3"></textarea></label>
<div class="sp-f sp-wide sp-media">
<label class="sp-check"><input id="sp-media" data-k="media" data-label="[Photos / video] " type="checkbox"> I will attach photos, screenshots or a video (highly recommended: one photo often shows the problem)</label>
<div class="sp-media-on">
<p class="sp-note">Please <b>attach</b>: an overall photo of the wiring plus a close-up of the plugs, the sensor LEDs, and a screenshot of the <b>whole window</b> with your program and the error message. Program files (.llsp3, .py, .ino, .ev3, .mblock…) can be attached too.<br>Videos over 25 MB won't send: upload to YouTube (set to Unlisted) or Google Drive and paste the link below.</p>
<label class="sp-l" for="sp-link">Video / cloud link</label>
<input id="sp-link" data-k="medialink" data-label="[Video link] " type="text" maxlength="300" placeholder="https://youtu.be/…">
</div></div>
<label class="sp-f"><span class="sp-l">Your name</span>
<input id="sp-name" data-k="name" data-label="[Name] " type="text" maxlength="40" autocomplete="name" placeholder="e.g. Coach Lee"></label>
<label class="sp-f"><span class="sp-l">School / organization</span>
<input id="sp-org" data-k="org" data-label="[Organization] " type="text" maxlength="60" autocomplete="organization" placeholder="e.g. Lincoln Middle School robotics club"></label>
<label class="sp-f"><span class="sp-l">Country / region</span>
<input id="sp-country" data-k="country" data-label="[Country] " type="text" maxlength="40" autocomplete="country-name" placeholder="e.g. Singapore"></label>
</div>
<div class="sp-btns">
<a class="ubtn" href="#" rel="nofollow" data-act="mailto">Open in my mail app</a>
<a class="ubtn ghost" href="#" rel="nofollow noopener noreferrer" target="_blank" data-act="gmail">Write in Gmail</a>
<button class="ubtn ghost" type="button" data-act="copy">Copy the email</button>
<button class="sp-reset" type="button" data-act="reset">Clear</button>
</div>
<p class="sp-status" role="status" aria-live="polite"></p>
<details class="sp-preview-box"><summary>Preview the email</summary>
<pre class="sp-preview"></pre>
</details>
<script type="application/json" id="support-data">{"lang":"en","tag":"[MBC Support]","yes":"Yes, attached","no":"No","empty":"(not filled in)","greet":"Hello MBC Support,","envLabel":"[Browser / OS] ","langLabel":"[Page language] ","verLabel":"[Form version] ","sep":"--------","attachNote":"(Attach photos, screenshots and program files to this email; add anything else below this line.)","to":"To: ","subj":"Subject: ","missing":"Still empty: ","sepList":", ","resetAsk":"Clear everything you filled in?","opened":"Opening your mail app. If nothing happens, use \"Write in Gmail\" or \"Copy the email\" instead.","long":"This is a long message and some mail apps cut it off. If it is incomplete, use \"Write in Gmail\" or \"Copy the email\" instead.","gmail":"Gmail opened in a new tab (you need to be signed in to Google). Remember to attach your photos before pressing Send.","copied":"Recipient, subject and message copied. Paste them into any mail app.","copyFail":"Your browser blocked copying: open \"Preview the email\" below and copy it by hand.","noTech":["Order"],"hints":{"_":{"desc":"What happened, and what were you doing? e.g. Sensor on SPIKE port A, ran example 1, the screen always shows 0.","extra":"Anything else we should know"},"Usage":{"desc":"What were you doing when it happened? What reading do you get, and what should it be? Which LED color, is it blinking?","extra":"Mat (WRO mat, home-made), lighting, sensor height above the floor, how it is mounted"},"Wiring":{"desc":"Which port and which cable? For Arduino, list where SDA / SCL / power go.","extra":"Cable length, adapters or extension cables, hub on battery or USB power"},"Firmware":{"desc":"Which firmware are you updating, and at which step does it fail? Paste the full error message.","extra":"Computer OS, flashing tool, USB cable, COM port"},"Software":{"desc":"Which software and version? What did you do, and what screen or error appeared? Paste your code.","extra":"Hub firmware version (e.g. Pybricks version, SPIKE hub firmware)"},"Examples":{"desc":"Which example (URL or file name)? How does it differ from the description, or what example would you like?","extra":"Example URL, lines you changed"},"Order":{"desc":"What would you like to buy and how many? Or describe the order / warranty / replacement issue.","extra":"Where you bought it (website, distributor name), purchase date, order number, delivery country and city"},"Teaching":{"desc":"Which competition and age group? What mission or lesson problem are you trying to solve?","extra":"Competition name and season, age group, competition date"},"Other":{"desc":"Ask anything. The more specific, the better.","extra":"Anything else we should know"}}}</script>
</div>
<script src="/assets/support.js" defer></script>
<h3>Before you send</h3>
<ul class="tips">
<li>Photos help most: the wiring, a close-up of the plugs, the sensor LEDs, and the whole window with your program and its error message</li>
<li>10 to 30 seconds of video is enough. Show the robot running and the sensor LEDs</li>
<li>Attach your program file, or paste the code into the email</li>
<li>Ask one question per email. You get a faster answer and nothing is missed</li>
</ul>
</div>
</details>
</section>
<section class="wrap block" id="download">
<h2>Downloads</h2>
<div class="ext" id="extension">
<div class="x">
<h3>MBC extension for Pybricks</h3>
<p>Program MBC sensors by dragging blocks in the block mode of Pybricks Code. Setup takes about 3 minutes, once per computer</p>
<!-- ui: ext-download --><a class="ubtn ghost" href="/en/pybricks-blocks.md">Installation steps</a>
<p class="small">For Chrome, free, not made by the Pybricks team</p>
</div>
<img src="/images/home/x-categories-en.webp" alt="Pybricks block mode with two extra categories, MBC Expander and MBC Sensor; the MBC Sensor blocks are open" width="1400" height="799">
</div>
<div class="dl">
<a href="/en/downloads.md#🧱-spike-ev3-pybricks-examples-zip"><!-- ico: file --><b>Pybricks libraries and examples</b><small>SPIKE and EV3, one package per product</small></a>
<a href="/en/downloads.md#📚-libraries-and-extensions-packed-downloads"><!-- ico: file --><b>Official SPIKE App library</b><small>For the EXP6, one each for SPIKE Prime and 51515</small></a>
<a href="/en/downloads.md#∿-arduino-examples-zip-56-sketches-each"><!-- ico: file --><b>Arduino examples</b><small>5 or 6 commented sketches per product</small></a>
<a href="/en/downloads.md#🤖-mblock-5-makeblock-mbot-etc"><!-- ico: file --><b>mBlock 5 extension</b><small>mBot, mBot Ranger and other boards</small></a>
<a href="/en/downloads.md#🟠-microbit-makecode-extension"><!-- ico: file --><b>micro:bit extension</b><small>Paste the link in MakeCode, nothing to download</small></a>
<a href="/en/downloads.md#🧩-3d-printable-enclosures-stl-step-drawings"><!-- ico: file --><b>3D-printable enclosures</b><small>STL, STEP and drawings</small></a>
<a href="/en/downloads.md#📄-catalog-and-manuals"><!-- ico: file --><b>Product catalog</b><small>2026 edition, PDF</small></a>
<a href="/en/downloads.md"><!-- ico: file --><b>All downloads</b><small>MATRIX, older releases and file versions</small></a>
</div>
<p class="after mute">For wiring and commands, see the <a class="link" href="/en/reference.md">command reference</a> and the <a class="link" href="/en/i2c-protocol.md">universal I2C protocol</a></p>
</section>
<section class="wrap block" id="faq">
<div class="bh"><h2>Common questions</h2><a class="link" href="/en/faq.md">All questions</a></div>
<details><summary>Do I need an adapter board or a driver?<!-- ico: chev --></summary><div class="dt"><p>No. The connectors and protocols match the hub ports, so the hub recognizes the sensor when you plug it in.</p></div></details>
<details><summary>Are the SPIKE and EV3 editions interchangeable?<!-- ico: chev --></summary><div class="dt"><p>No. The two editions have different connectors and protocols. Please confirm your hub model before you order.</p></div></details>
<details><summary>Can I read the sensors with the blocks in the official SPIKE App?<!-- ico: chev --></summary><div class="dt"><p>Yes. Plug a Pathfinder 8-Way or 16-Way into any port and read it with the standard blocks. The EXP6 needs Python mode in the official app.</p></div></details>
<details><summary>How do I calibrate the line sensors?<!-- ico: chev --></summary><div class="dt"><p>Hold the calibration button for 0.5 seconds. When the green LED lights up, sweep the sensor over the white surface and the black line within 5 seconds. The LED turns off when the calibration is saved, and it stays saved after power-off.</p></div></details>
<details><summary>Is the laser in the Ranger sensors eye-safe?<!-- ico: chev --></summary><div class="dt"><p>Yes. They use Class 1 laser parts that meet IEC 60825-1:2014 and are eye-safe in normal use.</p></div></details>
<details><summary>Can I use the sensors in competitions?<!-- ico: chev --></summary><div class="dt"><p>That is up to each organizer. Please ask them before you register.</p></div></details>
</section>
<section class="wrap block" id="ask">
<div class="go-box">
<div><h2>Ask a person</h2><p>Email us and an engineer replies within 3 business days</p>
<!-- ui: mail-row support -->
<p class="small mute">Company details and social media are on the <a class="link" href="/en/contact.md">contact page</a></p></div>
<div class="bt"><a class="ubtn lg" href="mailto:contactmbcrobot@gmail.com?subject=Technical%20support">Email us</a><a class="ubtn ghost lg" href="https://line.me/R/ti/p/@692vcvuk" target="_blank" rel="noopener">LINE @692vcvuk</a></div>
</div>
</section>
