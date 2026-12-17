import {Circle, Layout, Node, Rect, SVG, Txt, makeScene2D} from '@motion-canvas/2d';
import {Reference, all, createRef, useThread, waitFor} from '@motion-canvas/core';

// ---------------------------------------------------------------
// Grade 8 | Topic 8-4-3 | Changing Webpage Content
// Timings come from src/audio/grade8/g8-4-3.srt
// ---------------------------------------------------------------

// Caption lines: [start seconds, text]
const CUES: [number, string][] = [
  [0.1, 'Hello, young programmers!'],
  [2.875, 'Welcome back to My Learning Lab.'],
  [5.737, 'I am Robo, your learning buddy!'],
  [8.912, "Today's lesson is: Changing Webpage Content."],
  [13.25, 'By the end of this lesson, you will be able to explain how JavaScript changes a webpage, and use textContent to update text.'],
  [22.775, "Let's begin!"],
  [24.55, 'In the last lesson, we selected an element.'],
  [28.45, "Now, let's change it."],
  [30.925, 'JavaScript can change what a webpage shows, without us editing the HTML again.'],
  [37.487, 'For this, we use the property called textContent.'],
  [41.975, 'It reads or updates the text inside an element.'],
  [46.212, 'Look at this HTML.'],
  [48.762, 'A paragraph, with the id message, and the text Welcome.'],
  [53.762, 'First, we select the paragraph.'],
  [57.162, 'let item = document.getElementById("message");'],
  [62.375, 'Then we write: item.textContent = "Welcome to My Learning Lab";'],
  [70.375, 'When this line runs, the text on the page changes.'],
  [74.837, 'Before, the page showed Welcome.'],
  [78.012, 'Now, it shows Welcome to My Learning Lab!'],
  [81.825, 'The HTML file did not change.'],
  [85.375, 'JavaScript changed the page for the user.'],
  [88.937, 'This is very useful.'],
  [91.375, 'A learning website can change the message from Start Lesson to Lesson Completed, after a student finishes an activity.'],
  [99.85, 'Remember the two steps.'],
  [102.375, 'First, select the element.'],
  [105.275, 'Second, change its textContent.'],
  [108.812, "Let's do a quick check!"],
  [111.1, 'Which property changes the text inside an element?'],
  [115.187, "That's right, textContent!"],
  [118.237, 'What must we do before changing an element?'],
  [121.7, 'Excellent, select it!'],
  [124.262, 'Does JavaScript change the HTML file itself?'],
  [128.725, 'No, it changes what the page shows!'],
  [132.325, "Now it's your turn!"],
  [134.412, 'Create a paragraph with the id result.'],
  [137.925, 'Select it, and change its text to: Your lesson is complete.'],
  [143.112, 'Fantastic work, young programmers!'],
  [146.687, "Keep practising, and I'll see you in the next lesson."],
  [150.862, 'Bye!'],
];
const END_TIME = 153.3;
// start time of subtitle number n in the .srt file
const T = (n: number) => CUES[n - 1][0];

const cream = '#FFF5EB';
const orange = '#F45B0B';
const navy = '#17233F';
const yellow = '#FFD34E';
const blue = '#6B8FD6';
const green = '#48A878';
const red = '#E76F51';
const white = '#FFFDF9';
const mono = 'Consolas, monospace';

const roboSVG = `
<svg xmlns="http://www.w3.org/2000/svg"
     width="420" height="500" viewBox="0 0 420 500">
  <ellipse cx="210" cy="465" rx="125" ry="17"
           fill="#17233F" opacity="0.12"/>
  <path d="M210 68 L210 35" stroke="#17233F"
        stroke-width="13" stroke-linecap="round"/>
  <circle cx="210" cy="27" r="19" fill="#FFD34E"
          stroke="#17233F" stroke-width="7"/>
  <path d="M105 285 Q45 285 52 355" fill="none"
        stroke="#F6B7A5" stroke-width="32" stroke-linecap="round"/>
  <circle cx="52" cy="355" r="22" fill="#F6B7A5"/>
  <path d="M315 285 Q375 275 365 210" fill="none"
        stroke="#F6B7A5" stroke-width="32" stroke-linecap="round"/>
  <circle cx="365" cy="210" r="23" fill="#F6B7A5"/>
  <path d="M145 405 Q115 405 112 440 Q112 455 145 455
           L190 455 Q200 455 198 440 L190 410 Z"
        fill="#6B8FD6" stroke="#17233F" stroke-width="7"/>
  <path d="M230 410 L222 440 Q220 455 235 455
           L280 455 Q310 455 305 438 Q300 405 270 405 Z"
        fill="#6B8FD6" stroke="#17233F" stroke-width="7"/>
  <rect x="100" y="245" width="220" height="175"
        rx="68" fill="#F45B0B" stroke="#17233F" stroke-width="8"/>
  <path d="M125 285 Q130 260 160 260" fill="none"
        stroke="#FFAA78" stroke-width="12" stroke-linecap="round"/>
  <rect x="145" y="295" width="130" height="85"
        rx="27" fill="#FFFDF9" stroke="#17233F" stroke-width="6"/>
  <circle cx="210" cy="337" r="19" fill="#FFD34E"/>
  <path d="M200 337 L207 344 L222 326" fill="none"
        stroke="#17233F" stroke-width="5" stroke-linecap="round"
        stroke-linejoin="round"/>
  <rect x="65" y="75" width="290" height="225"
        rx="95" fill="#FFFDF9" stroke="#17233F" stroke-width="9"/>
  <circle cx="67" cy="185" r="18" fill="#F45B0B"/>
  <circle cx="353" cy="185" r="18" fill="#F45B0B"/>
  <ellipse cx="155" cy="178" rx="25" ry="34" fill="#17233F"/>
  <ellipse cx="265" cy="178" rx="25" ry="34" fill="#17233F"/>
  <circle cx="164" cy="165" r="9" fill="#FFFFFF"/>
  <circle cx="274" cy="165" r="9" fill="#FFFFFF"/>
  <ellipse cx="112" cy="220" rx="24" ry="13"
           fill="#F6B7A5" opacity="0.8"/>
  <ellipse cx="308" cy="220" rx="24" ry="13"
           fill="#F6B7A5" opacity="0.8"/>
  <path d="M175 220 Q210 255 245 220" fill="none"
        stroke="#17233F" stroke-width="8" stroke-linecap="round"/>
  <circle cx="105" cy="112" r="8" fill="#FFD34E"/>
  <circle cx="315" cy="112" r="8" fill="#FFD34E"/>
</svg>`;

function* at(time: number) {
  const now = useThread().time();
  if (time > now) yield* waitFor(time - now);
}

export default makeScene2D(function* (view) {
  view.fill(cream);
  view.add(
    <>
      <Circle x={-800} y={-390} size={190} fill={yellow} opacity={0.22} />
      <Circle x={800} y={300} size={240} fill={orange} opacity={0.12} />
      <Circle x={700} y={-390} size={100} fill={blue} opacity={0.14} />
    </>,
  );

  const title = createRef<Txt>();
  const subtitle = createRef<Txt>();
  const detail = createRef<Txt>();
  const robot = createRef<SVG>();
  const caption = createRef<Txt>();
  const captionBar = createRef<Rect>();

  view.add(
    <>
      <Txt ref={title} y={-390} text="" fontSize={70} fontWeight={800} fill={navy} opacity={0} />
      <Txt ref={subtitle} y={-315} text="" fontSize={38} fontWeight={600} fill={orange} opacity={0} />
      <Txt ref={detail} y={255} text="" fontSize={44} fontWeight={700} fill={navy} opacity={0} />
      <SVG ref={robot} svg={roboSVG} x={-420} y={-10} size={420} opacity={0} />
      <Rect ref={captionBar} y={440} width={1760} height={150} radius={30} fill={navy} opacity={0}>
        <Txt ref={caption} text="" fontSize={40} fontWeight={700} fill={white}
          textAlign="center" width={1660} textWrap={true} />
      </Rect>
    </>,
  );

  function* captions() {
    for (const [start, text] of CUES) {
      yield* at(start);
      caption().fontSize(text.length > 110 ? 34 : 40);
      caption().text(text);
      captionBar().opacity(0.92);
    }
    yield* at(END_TIME - 0.8);
    yield* captionBar().opacity(0, 0.4);
  }
  yield captions();

  // ---------- helpers ----------
  function* heading(main: string, sub: string) {
    title().text(main);
    subtitle().text(sub);
    yield* all(title().opacity(1, 0.3), subtitle().opacity(1, 0.3));
  }
  function* say(text: string) {
    if (detail().opacity() > 0.5) yield* detail().opacity(0, 0.15);
    detail().text(text);
    yield* detail().opacity(1, 0.3);
  }
  function* clear(group: Reference<Node>) {
    yield* all(
      group().opacity(0, 0.3),
      title().opacity(0, 0.3),
      subtitle().opacity(0, 0.3),
      detail().opacity(0, 0.3),
    );
    group().remove();
  }
  function card(ref: Reference<Rect>, x: number, y: number, w: number, h: number,
    color: string, label: string, size = 40, textColor = white, font = 'sans-serif') {
    return (
      <Rect ref={ref} x={x} y={y} width={w} height={h} radius={28} fill={color} opacity={0} scale={0.85}>
        <Txt text={label} fontSize={size} fontWeight={800} fontFamily={font}
          fill={textColor} textAlign="center" textWrap="pre" />
      </Rect>
    );
  }
  function* pop(ref: Reference<Rect>) {
    yield* all(ref().opacity(1, 0.4), ref().scale(1, 0.4));
  }
  // fade a section out just before the next sentence starts
  function* endAt(next: number, group: Reference<Node>) {
    yield* at(next - 0.35);
    yield* clear(group);
  }
  // show one card exactly when its sentence starts
  function* popAt(time: number, ref: Reference<Rect>) {
    yield* at(time);
    yield* pop(ref);
  }
  function* sayAt(time: number, text: string) {
    yield* at(time);
    yield* say(text);
  }
  // a row of cards that all have the same size
  function row(labels: string[], colors: string[], w: number, gap: number, y: number, h: number, size: number) {
    const refs = labels.map(() => createRef<Rect>());
    const group = createRef<Node>();
    view.add(
      <Node ref={group}>
        {labels.map((label, i) =>
          card(refs[i], (i - (labels.length - 1) / 2) * gap, y, w, h, colors[i], label, size))}
      </Node>,
    );
    return {group, refs};
  }

  // a code card with yellow monospace text
  function code(text: string, y: number, size = 52) {
    const box = row([text], [navy], 1500, 0, y, 150, size);
    const txt = box.refs[0]().childAs<Txt>(0)!;
    txt.fontFamily(mono);
    txt.fill(yellow);
    return box;
  }
  function* drop(...groups: Reference<Node>[]) {
    yield* all(...groups.map(g => g().opacity(0, 0.25)), detail().opacity(0, 0.25));
    groups.forEach(g => g().remove());
  }
  function* hop() {
    yield* robot().position.y(-45, 0.3);
    yield* robot().position.y(-10, 0.3);
  }

  // ========== INTRO ==========
  yield* at(T(1));
  yield* all(robot().opacity(1, 0.8), robot().position.x(-520, 1.0));
  yield* at(T(2));
  title().position([230, -120]);
  subtitle().position([230, -30]);
  yield* heading('Welcome to My Learning Lab!', 'Changing Webpage Content');
  yield* at(T(3));
  yield* hop();
  yield* at(T(5) - 0.35);
  yield* all(robot().opacity(0, 0.3), title().opacity(0, 0.3), subtitle().opacity(0, 0.3));
  title().position([0, -390]);
  subtitle().position([0, -315]);

  // ========== GOALS ==========
  yield* at(T(5));
  yield* heading('What You Will Learn', 'By the end of this lesson');
  const goals = row(["Explain how JS\nchanges a page", "Use textContent", "Update the\ntext"],
    [blue, orange, green], 500, 560, -30, 230, 44);
  yield* popAt(T(5) + 2.8, goals.refs[0]);
  yield* popAt(T(5) + 5.3, goals.refs[1]);
  yield* popAt(T(5) + 7.5, goals.refs[2]);
  yield* endAt(T(6), goals.group);
  yield* at(T(6));
  robot().x(0);
  yield* robot().opacity(1, 0.3);
  yield* hop();
  yield* at(T(7) - 0.3);
  yield* robot().opacity(0, 0.25);
  robot().x(-520);

  // a navy code box with yellow lines
  function codePanel(count: number, size = 46) {
    const group = createRef<Node>();
    const lines = Array.from({length: count}, () => createRef<Txt>());
    view.add(
      <Node ref={group}>
        <Rect y={-90} width={1400} height={350} radius={28} fill={navy} />
        {lines.map((line, i) => (
          <Txt ref={line} x={-620} y={-215 + i * 65} offset={[-1, 0]} text=""
            fontFamily={mono} fontSize={size} fontWeight={800} fill={yellow} />
        ))}
      </Node>,
    );
    const show = (i: number, text: string) => lines[i]().text(text);
    function* light(color: string, ...ids: number[]) {
      yield* all(...lines.map((line, i) => line().fill(ids.includes(i) ? color : yellow, 0.25)));
    }
    return {group, lines, show, light};
  }
  // wide output box under the code
  function output(text: string, color: string) {
    return row([text], [color], 1200, 0, 150, 96, 46);
  }

  // ========== LAST LESSON ==========
  yield* at(T(7));
  yield* heading('From Selecting to Changing', 'Two lessons together');
  const lm = row(['Select it\n(last lesson)', 'Change it\n(today)'], [blue, orange], 600, 750, -40, 260, 52);
  yield* popAt(T(7), lm.refs[0]);
  yield* popAt(T(8), lm.refs[1]);
  yield* sayAt(T(9), 'No need to edit the HTML again');
  yield* at(T(10) - 0.35);
  yield* drop(lm.group);

  yield* at(T(10));
  yield* heading('The textContent Property', 'Reads or updates the text inside an element');
  const tc = row(['textContent'], [navy], 800, 0, -50, 200, 80);
  tc.refs[0]().childAs<Txt>(0)!.fontFamily(mono);
  tc.refs[0]().childAs<Txt>(0)!.fill(yellow);
  yield* pop(tc.refs[0]);
  yield* at(T(12) - 0.35);
  yield* drop(tc.group);

  // ========== CODE ==========
  yield* at(T(12));
  yield* heading('Changing Text', 'Two steps');
  detail().y(262);
  const c = codePanel(4, 40);
  const page = row(['PAGE:   Welcome'], [blue], 1100, 0, 150, 96, 46);
  yield* at(T(13));
  c.show(0, '<p id="message">Welcome</p>');
  yield* all(c.light(green, 0), pop(page.refs[0]));
  yield* at(T(14));
  yield* all(c.light(yellow), say('Step 1: select the paragraph'));
  yield* at(T(15));
  c.show(2, 'let item = document.getElementById("message");');
  yield* c.light(green, 2);
  yield* at(T(16));
  c.show(3, 'item.textContent = "Welcome to My Learning Lab";');
  yield* all(c.light(green, 3), say('Step 2: change the text'));
  yield* at(T(18));
  yield* all(c.light(yellow), say('Before: Welcome'));
  yield* at(T(19));
  page.refs[0]().childAs<Txt>(0)!.text('PAGE:   Welcome to My Learning Lab!');
  yield* all(page.refs[0]().fill(green, 0.3), say('Now: Welcome to My Learning Lab!'));
  yield* sayAt(T(20), 'The HTML file did not change');
  yield* sayAt(T(21), 'JavaScript changed the page');
  yield* at(T(22) - 0.35);
  yield* drop(c.group, page.group);
  detail().y(255);

  // ========== USEFUL ==========
  yield* at(T(22));
  yield* heading('A Learning Website', 'After an activity');
  const lw = row(['Start Lesson', 'Lesson Completed'], [blue, green], 600, 750, -40, 220, 52);
  yield* popAt(T(23) + 0.8, lw.refs[0]);
  yield* popAt(T(23) + 5.5, lw.refs[1]);
  yield* at(T(24) - 0.35);
  yield* drop(lw.group);

  // ========== TWO STEPS ==========
  yield* at(T(24));
  yield* heading('Remember the Two Steps', 'Select first, then change');
  const st = row(['1. Select the\nelement', '2. Change its\ntextContent'], [orange, blue], 600, 750, -40, 260, 52);
  yield* popAt(T(25), st.refs[0]);
  yield* popAt(T(26), st.refs[1]);
  yield* at(T(27) - 0.35);
  yield* drop(st.group);

  // ========== QUICK CHECK ==========
  yield* at(T(27));
  yield* heading('Quick Check!', 'Let’s see what you remember');
  const quiz: [number, string, string][] = [[28, "Which property changes the text inside an element?", "textContent"], [30, "What must we do before changing an element?", "Select it"], [32, "Does JavaScript change the HTML file?", "No, only what the page shows"]];
  for (const [n, question, reply] of quiz) {
    const q = row([question], [blue], 1500, 0, -100, 160, 50);
    const r = row([reply], [green], 1100, 0, 100, 160, 56);
    yield* popAt(T(n), q.refs[0]);
    yield* popAt(T(n + 1), r.refs[0]);
    yield* at(T(n + 2) - 0.3);
    yield* drop(q.group, r.group);
  }

  // ========== YOUR TURN ==========
  yield* at(T(34));
  yield* heading('Now It’s Your Turn!', 'Update a paragraph');
  const tn = row(['Paragraph with\nid="result"', 'Select it, then\nchange the text'], [blue, orange], 600, 750, -40, 260, 50);
  yield* popAt(T(35), tn.refs[0]);
  yield* popAt(T(36), tn.refs[1]);
  yield* at(T(37) - 0.35);
  yield* drop(tn.group);

  // ========== GOODBYE ==========
  yield* at(T(37));
  title().position([230, -120]);
  subtitle().position([230, -30]);
  yield* all(robot().opacity(1, 0.5), heading('Fantastic Work!', "You can change webpage content"));
  yield* at(T(38));
  yield* hop();
  yield* at(T(39));
  yield* hop();
  yield* at(END_TIME - 0.6);
  yield* all(robot().opacity(0, 0.5), title().opacity(0, 0.5), subtitle().opacity(0, 0.5));
  yield* at(END_TIME);
});
