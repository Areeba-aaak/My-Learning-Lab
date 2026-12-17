import {Circle, Layout, Node, Rect, SVG, Txt, makeScene2D} from '@motion-canvas/2d';
import {Reference, all, createRef, useThread, waitFor} from '@motion-canvas/core';

// ---------------------------------------------------------------
// Grade 8 | Topic 8-4-5 | Building Interactive Web Components
// Timings come from src/audio/grade8/g8-4-5.srt
// ---------------------------------------------------------------

// Caption lines: [start seconds, text]
const CUES: [number, string][] = [
  [0.1, 'Hello, young programmers!'],
  [2.875, 'Welcome back to My Learning Lab.'],
  [5.737, 'I am Robo, your learning buddy!'],
  [8.912, "Today's lesson is: Building Interactive Web Components."],
  [13.862, 'By the end of this lesson, you will be able to explain what a web component is, combine HTML, CSS and JavaScript, and describe how a user action changes a page.'],
  [26.737, "Let's begin!"],
  [28.512, 'An interactive web component is a part of a webpage that responds to what the user does.'],
  [35.0, 'You see them every day.'],
  [37.375, 'Buttons, menus, forms, calculators and image galleries are all examples.'],
  [44.45, 'Every component has two sides.'],
  [47.562, 'A visible part, which the user sees.'],
  [51.125, 'And behaviour, which happens when the user acts.'],
  [55.337, 'We build components using all three technologies.'],
  [59.625, 'HTML creates the elements.'],
  [62.95, 'CSS controls how they look.'],
  [66.037, 'JavaScript controls what happens.'],
  [69.275, "Let's build a simple counter."],
  [71.962, 'First, HTML.'],
  [74.625, 'We need a number, starting at zero, and a button.'],
  [79.112, 'Second, CSS.'],
  [81.712, 'We make the number big, and the button colourful.'],
  [85.55, 'Third, JavaScript.'],
  [88.0, 'When the user clicks the button, we add one to the number, and update the page.'],
  [94.025, 'The user clicks once, and the counter shows 1.'],
  [98.25, 'They click again, and it shows 2.'],
  [101.462, 'Do you see the pattern?'],
  [103.575, 'The user acts.'],
  [105.7, 'JavaScript responds.'],
  [108.237, 'The page changes.'],
  [110.437, 'Here is a school example.'],
  [113.012, 'A lesson page has a Complete button.'],
  [116.275, 'When a student clicks it, JavaScript changes the status from In Progress to Completed.'],
  [122.725, "Let's do a quick check!"],
  [125.012, 'What does an interactive component do?'],
  [128.112, "That's right, it responds to user actions!"],
  [132.125, 'Which technology controls the behaviour?'],
  [135.5, 'Excellent, JavaScript!'],
  [138.25, 'In our counter, what happens when the button is clicked?'],
  [142.437, 'Yes, the number increases!'],
  [145.45, "Now it's your turn!"],
  [147.537, 'Plan a counter.'],
  [149.5, 'Which HTML elements does it need?'],
  [152.862, 'Which style would you add?'],
  [155.137, 'What should happen on a click?'],
  [157.562, 'Fantastic work, young programmers!'],
  [161.137, "Keep practising, and I'll see you in the next lesson."],
  [165.312, 'Bye!'],
];
const END_TIME = 167.8;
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

// Cards: break text into lines and shrink it so every word stays inside its box.
function charWidth(ch: string, size: number) {
  if (ch === ' ') return 0.3 * size;
  if (ch === ch.toUpperCase() && ch !== ch.toLowerCase()) return 0.74 * size;
  if (ch >= '0' && ch <= '9') return 0.64 * size;
  return 0.62 * size;
}
function textWidth(text: string, size: number) {
  let total = 0;
  for (const ch of text) total += charWidth(ch, size);
  return total;
}
function fitText(label: string, maxWidth: number, size: number) {
  const lines: string[] = [];
  for (const paragraph of label.split('\n')) {
    let current = '';
    for (const word of paragraph.split(' ')) {
      const attempt = current === '' ? word : current + ' ' + word;
      if (current !== '' && textWidth(attempt, size) > maxWidth) {
        lines.push(current);
        current = word;
      } else {
        current = attempt;
      }
    }
    lines.push(current);
  }
  return lines.join('\n');
}
function fitCard(label: string, w: number, h: number, size: number) {
  let s = size;
  for (;;) {
    const text = fitText(label, w - 70, s);
    const rows = text.split('\n').length;
    if (rows * s * 1.3 <= h - 30 || s <= 22) return {text, size: s};
    s -= 2;
  }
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
    const fit = fitCard(label, w, h, size);
    return (
      <Rect ref={ref} x={x} y={y} width={w} height={h} radius={28} fill={color} opacity={0} scale={0.85}>
        <Txt text={fit.text} fontSize={fit.size} fontWeight={800} fontFamily={font}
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
  yield* heading('Welcome to My Learning Lab!', 'Building Interactive Web Components');
  yield* at(T(3));
  yield* hop();
  yield* at(T(5) - 0.35);
  yield* all(robot().opacity(0, 0.3), title().opacity(0, 0.3), subtitle().opacity(0, 0.3));
  title().position([0, -390]);
  subtitle().position([0, -315]);

  // ========== GOALS ==========
  yield* at(T(5));
  yield* heading('What You Will Learn', 'By the end of this lesson');
  const goals = row(["Explain what a web\ncomponent is", "Combine HTML, CSS\nand JavaScript", "Describe how a user\naction changes a page"],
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

  // ========== COMPONENT ==========
  yield* at(T(7));
  yield* heading('Interactive Web Component', 'A part of a page that responds to the user');
  const cp = row(['COMPONENT\nresponds to what\nthe user does'], [orange], 800, 0, -40, 280, 56);
  yield* pop(cp.refs[0]);
  yield* sayAt(T(8), 'You see them every day');
  yield* at(T(9) - 0.35);
  yield* drop(cp.group);

  yield* at(T(9));
  yield* heading('Examples', 'Components you know');
  const exs = row(['Buttons', 'Menus', 'Forms', 'Calculators', 'Image\ngalleries'], [blue, orange, green, red, navy], 300, 360, -40, 220, 44);
  yield* popAt(T(9) + 0.3, exs.refs[0]);
  yield* popAt(T(9) + 1.4, exs.refs[1]);
  yield* popAt(T(9) + 2.4, exs.refs[2]);
  yield* popAt(T(9) + 3.6, exs.refs[3]);
  yield* popAt(T(9) + 5.0, exs.refs[4]);
  yield* at(T(10) - 0.35);
  yield* drop(exs.group);

  yield* at(T(10));
  yield* heading('Two Sides', 'Every component has both');
  const sides = row(['VISIBLE PART\nwhat the user sees', 'BEHAVIOUR\nwhat happens when\nthe user acts'], [blue, green], 650, 750, -40, 280, 50);
  yield* popAt(T(11), sides.refs[0]);
  yield* popAt(T(12), sides.refs[1]);
  yield* at(T(13) - 0.35);
  yield* drop(sides.group);

  yield* at(T(13));
  yield* heading('Three Technologies', 'We use all of them');
  const th = row(['HTML\ncreates the\nelements', 'CSS\ncontrols how\nthey look', 'JavaScript\ncontrols what\nhappens'], [orange, blue, green], 450, 520, -40, 300, 50);
  yield* popAt(T(14), th.refs[0]);
  yield* popAt(T(15), th.refs[1]);
  yield* popAt(T(16), th.refs[2]);
  yield* at(T(17) - 0.35);
  yield* drop(th.group);

  // ========== COUNTER ==========
  yield* at(T(17));
  yield* heading('A Simple Counter', 'Built with HTML, CSS and JavaScript');
  const ctr = row(['0', 'Click Me'], [navy, orange], 400, 600, -40, 220, 90);
  yield* sayAt(T(18), 'HTML: a number and a button');
  yield* popAt(T(19), ctr.refs[0]);
  yield* pop(ctr.refs[1]);
  yield* sayAt(T(20), 'CSS: make it look good');
  yield* at(T(21));
  yield* all(ctr.refs[0]().fill(yellow, 0.3), ctr.refs[1]().fill(green, 0.3), ctr.refs[0]().scale(1.1, 0.3));
  ctr.refs[0]().childAs<Txt>(0)!.fill(navy);
  yield* sayAt(T(22), 'JavaScript: respond to the click');
  yield* sayAt(T(23), 'Click  →  add 1  →  update the page');
  yield* at(T(24));
  ctr.refs[0]().childAs<Txt>(0)!.text('1');
  yield* all(ctr.refs[1]().scale(0.92, 0.15), ctr.refs[0]().scale(1.25, 0.15));
  yield* all(ctr.refs[1]().scale(1, 0.15), ctr.refs[0]().scale(1.1, 0.15));
  yield* at(T(25));
  ctr.refs[0]().childAs<Txt>(0)!.text('2');
  yield* all(ctr.refs[1]().scale(0.92, 0.15), ctr.refs[0]().scale(1.25, 0.15));
  yield* all(ctr.refs[1]().scale(1, 0.15), ctr.refs[0]().scale(1.1, 0.15));
  yield* at(T(26) - 0.35);
  yield* drop(ctr.group);

  yield* at(T(26));
  yield* heading('Do You See the Pattern?', 'Every interactive component');
  const pt = row(['The user\nacts', 'JavaScript\nresponds', 'The page\nchanges'], [blue, orange, green], 450, 520, -40, 260, 52);
  yield* popAt(T(27), pt.refs[0]);
  yield* popAt(T(28), pt.refs[1]);
  yield* popAt(T(29), pt.refs[2]);
  yield* at(T(30) - 0.35);
  yield* drop(pt.group);

  // ========== SCHOOL ==========
  yield* at(T(30));
  yield* heading('A School Example', 'A lesson page');
  const ls = row(['Complete\nbutton', 'Status:\nIn Progress', 'Status:\nCompleted'], [orange, blue, green], 450, 520, -40, 260, 48);
  yield* popAt(T(31), ls.refs[0]);
  yield* popAt(T(32) + 3.2, ls.refs[1]);
  yield* popAt(T(32) + 5.2, ls.refs[2]);
  yield* at(T(33) - 0.35);
  yield* drop(ls.group);

  // ========== QUICK CHECK ==========
  yield* at(T(33));
  yield* heading('Quick Check!', 'Let’s see what you remember');
  const quiz: [number, string, string][] = [[34, "What does an interactive component do?", "It responds to user actions"], [36, "Which technology controls the behaviour?", "JavaScript"], [38, "What happens when the counter button is clicked?", "The number increases"]];
  for (const [n, question, reply] of quiz) {
    const q = row([question], [blue], 1500, 0, -100, 160, 50);
    const r = row([reply], [green], 1100, 0, 100, 160, 56);
    yield* popAt(T(n), q.refs[0]);
    yield* popAt(T(n + 1), r.refs[0]);
    yield* at(T(n + 2) - 0.3);
    yield* drop(q.group, r.group);
  }

  // ========== YOUR TURN ==========
  yield* at(T(40));
  yield* heading('Now It’s Your Turn!', "Plan a counter");
  const tn = row(["Which HTML\nelements?", "Which style\nwould you add?", "What happens\non a click?"], [blue, orange, green], 450, 520, -40, 260, 48);
  yield* popAt(T(42), tn.refs[0]);
  yield* popAt(T(43), tn.refs[1]);
  yield* popAt(T(44), tn.refs[2]);
  yield* at(T(45) - 0.35);
  yield* drop(tn.group);

  // ========== GOODBYE ==========
  yield* at(T(45));
  title().position([230, -120]);
  subtitle().position([230, -30]);
  yield* all(robot().opacity(1, 0.5), heading('Fantastic Work!', "You can build interactive components"));
  yield* at(T(46));
  yield* hop();
  yield* at(T(47));
  yield* hop();
  yield* at(END_TIME - 0.6);
  yield* all(robot().opacity(0, 0.5), title().opacity(0, 0.5), subtitle().opacity(0, 0.5));
  yield* at(END_TIME);
});
