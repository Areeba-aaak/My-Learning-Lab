import {Circle, Layout, Node, Rect, SVG, Txt, makeScene2D} from '@motion-canvas/2d';
import {Reference, all, createRef, useThread, waitFor} from '@motion-canvas/core';

// ---------------------------------------------------------------
// Grade 8 | Topic 8-4-4 | Handling User Events
// Timings come from src/audio/grade8/g8-4-4.srt
// ---------------------------------------------------------------

// Caption lines: [start seconds, text]
const CUES: [number, string][] = [
  [0.1, 'Hello, young programmers!'],
  [2.875, 'Welcome back to My Learning Lab.'],
  [5.737, 'I am Robo, your learning buddy!'],
  [8.912, "Today's lesson is: Handling User Events."],
  [13.0, 'By the end of this lesson, you will be able to explain what an event is, name common events, and use addEventListener() to respond to a click.'],
  [23.1, "Let's begin!"],
  [24.875, 'An event is something that happens on a webpage.'],
  [28.675, 'It is an action that the page can respond to.'],
  [32.325, 'Clicking a button is an event.'],
  [35.037, 'Typing on the keyboard is an event.'],
  [38.062, 'Moving the mouse is an event too.'],
  [41.012, 'JavaScript can listen for an event, and run code when it happens.'],
  [46.475, 'This makes a webpage interactive.'],
  [49.675, 'For this, we use a method called addEventListener().'],
  [54.175, 'Look at this HTML.'],
  [56.725, 'A button, with the id myButton, and the text Click Me.'],
  [61.525, 'First, we select the button.'],
  [64.562, 'let button = document.getElementById("myButton");'],
  [69.787, 'Next, we write button.addEventListener().'],
  [73.937, 'Inside the brackets, we give two things.'],
  [77.775, 'First, the name of the event, click, in quotation marks.'],
  [83.05, 'Second, a function to run.'],
  [86.05, 'Inside that function: console.log("Button clicked!");'],
  [93.187, 'Now, when the user clicks the button, the function runs, and the console shows: Button clicked!'],
  [100.812, 'If the user does not click, nothing happens.'],
  [104.812, 'The code simply waits and listens.'],
  [108.012, 'A school example.'],
  [110.15, 'A quiz page waits for a student to click the Submit button.'],
  [114.625, 'Then it checks the answer, and shows feedback.'],
  [118.587, "Let's do a quick check!"],
  [120.875, 'What do we call an action like a click?'],
  [123.912, "That's right, an event!"],
  [126.387, 'Which method listens for an event?'],
  [129.262, 'Excellent, addEventListener()!'],
  [132.362, 'What are the two things we give to addEventListener()?'],
  [135.987, 'Yes, the event name, and a function!'],
  [139.662, "Now it's your turn!"],
  [141.75, 'Create a button with the id myButton.'],
  [145.05, 'Write code that shows, You clicked the button, when it is clicked.'],
  [150.187, 'Fantastic work, young programmers!'],
  [153.762, "Keep practising, and I'll see you in the next lesson."],
  [157.937, 'Bye!'],
];
const END_TIME = 160.4;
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
  yield* heading('Welcome to My Learning Lab!', 'Handling User Events');
  yield* at(T(3));
  yield* hop();
  yield* at(T(5) - 0.35);
  yield* all(robot().opacity(0, 0.3), title().opacity(0, 0.3), subtitle().opacity(0, 0.3));
  title().position([0, -390]);
  subtitle().position([0, -315]);

  // ========== GOALS ==========
  yield* at(T(5));
  yield* heading('What You Will Learn', 'By the end of this lesson');
  const goals = row(["Explain what an\nevent is", "Name common\nevents", "Use addEventListener()\nto respond to a click"],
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

  // ========== EVENT ==========
  yield* at(T(7));
  yield* heading('What Is an Event?', 'Something that happens on a webpage');
  const ev = row(['EVENT\nan action the page\ncan respond to'], [orange], 800, 0, -40, 280, 56);
  yield* pop(ev.refs[0]);
  yield* sayAt(T(8), 'The page can respond to it');
  yield* at(T(9) - 0.35);
  yield* drop(ev.group);

  yield* at(T(9));
  yield* heading('Common Events', 'Things a user can do');
  const ce = row(['Click a\nbutton', 'Type on the\nkeyboard', 'Move the\nmouse'], [blue, orange, green], 450, 520, -40, 260, 52);
  yield* popAt(T(9), ce.refs[0]);
  yield* popAt(T(10), ce.refs[1]);
  yield* popAt(T(11), ce.refs[2]);
  yield* at(T(12) - 0.35);
  yield* drop(ce.group);

  yield* at(T(12));
  yield* heading('JavaScript Listens', 'It waits for an event');
  const ls = row(['EVENT\nhappens', 'CODE\nruns'], [blue, green], 500, 700, -40, 260, 58);
  yield* pop(ls.refs[0]);
  yield* popAt(T(12) + 3.6, ls.refs[1]);
  yield* sayAt(T(13), 'This makes a webpage interactive');
  yield* at(T(14) - 0.35);
  yield* drop(ls.group);

  yield* at(T(14));
  yield* heading('A Special Method', 'We use it to listen for events');
  const am = row(['addEventListener()'], [navy], 1100, 0, -40, 200, 70);
  am.refs[0]().childAs<Txt>(0)!.fontFamily(mono);
  am.refs[0]().childAs<Txt>(0)!.fill(yellow);
  yield* pop(am.refs[0]);
  yield* at(T(15) - 0.35);
  yield* drop(am.group);

  // ========== CODE ==========
  yield* at(T(15));
  yield* heading('Look at the Code', 'A button that listens for a click');
  detail().y(262);
  const c = codePanel(5, 38);
  yield* at(T(16));
  c.show(0, '<button id="myButton">Click Me</button>');
  yield* c.light(green, 0);
  yield* at(T(17));
  yield* all(c.light(yellow), say('Step 1: select the button'));
  yield* at(T(18));
  c.show(1, 'let button = document.getElementById("myButton");');
  yield* c.light(green, 1);
  yield* at(T(19));
  c.show(2, 'button.addEventListener("click", function() {');
  c.show(4, '});');
  yield* all(c.light(green, 2), say('Step 2: listen for an event'));
  yield* sayAt(T(20), 'Two things go inside the brackets');
  yield* sayAt(T(21), '1. The event name:  "click"');
  yield* sayAt(T(22), '2. A function to run');
  yield* at(T(23));
  c.show(3, '    console.log("Button clicked!");');
  yield* all(c.light(green, 3), detail().opacity(0, 0.2));
  yield* at(T(24));
  const out = row(['CONSOLE:   Button clicked!'], [blue], 1100, 0, 150, 96, 46);
  yield* all(pop(out.refs[0]), c.light(yellow), say('The user clicks, so the function runs'));
  yield* at(T(25));
  out.group().remove();
  yield* say('No click  =  nothing happens');
  yield* sayAt(T(26), 'The code waits and listens');
  yield* at(T(27) - 0.35);
  yield* drop(c.group);
  detail().y(255);

  // ========== SCHOOL ==========
  yield* at(T(27));
  yield* heading('A School Example', 'A quiz page');
  const sq = row(['Student clicks\nSubmit', 'Check the\nanswer', 'Show\nfeedback'], [blue, orange, green], 450, 520, -40, 260, 50);
  yield* popAt(T(28), sq.refs[0]);
  yield* popAt(T(29), sq.refs[1]);
  yield* popAt(T(29) + 2.0, sq.refs[2]);
  yield* at(T(30) - 0.35);
  yield* drop(sq.group);

  // ========== QUICK CHECK ==========
  yield* at(T(30));
  yield* heading('Quick Check!', 'Let’s see what you remember');
  const quiz: [number, string, string][] = [[31, "What do we call an action like a click?", "An event"], [33, "Which method listens for an event?", "addEventListener()"], [35, "What do we give to addEventListener()?", "The event name and a function"]];
  for (const [n, question, reply] of quiz) {
    const q = row([question], [blue], 1500, 0, -100, 160, 50);
    const r = row([reply], [green], 1100, 0, 100, 160, 56);
    yield* popAt(T(n), q.refs[0]);
    yield* popAt(T(n + 1), r.refs[0]);
    yield* at(T(n + 2) - 0.3);
    yield* drop(q.group, r.group);
  }

  // ========== YOUR TURN ==========
  yield* at(T(37));
  yield* heading('Now It’s Your Turn!', "Add a click event");
  const tn = row(["Button with\nid=\"myButton\"", "Show: You clicked\nthe button"], [blue, orange], 450, 520, -40, 260, 48);
  yield* popAt(T(38), tn.refs[0]);
  yield* popAt(T(39), tn.refs[1]);
  yield* at(T(40) - 0.35);
  yield* drop(tn.group);

  // ========== GOODBYE ==========
  yield* at(T(40));
  title().position([230, -120]);
  subtitle().position([230, -30]);
  yield* all(robot().opacity(1, 0.5), heading('Fantastic Work!', "You can handle user events"));
  yield* at(T(41));
  yield* hop();
  yield* at(T(42));
  yield* hop();
  yield* at(END_TIME - 0.6);
  yield* all(robot().opacity(0, 0.5), title().opacity(0, 0.5), subtitle().opacity(0, 0.5));
  yield* at(END_TIME);
});
