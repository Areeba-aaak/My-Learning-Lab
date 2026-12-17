import {Circle, Layout, Node, Rect, SVG, Txt, makeScene2D} from '@motion-canvas/2d';
import {Reference, all, createRef, useThread, waitFor} from '@motion-canvas/core';

// ---------------------------------------------------------------
// Grade 8 | Topic 8-4-1 | HTML, CSS and JavaScript Together
// Timings come from src/audio/grade8/g8-4-1.srt
// ---------------------------------------------------------------

// Caption lines: [start seconds, text]
const CUES: [number, string][] = [
  [0.1, 'Hello, young programmers!'],
  [2.875, 'Welcome back to My Learning Lab.'],
  [5.737, 'I am Robo, your learning buddy!'],
  [8.912, "Today's lesson is: HTML, CSS and JavaScript Together."],
  [14.987, 'By the end of this lesson, you will be able to explain what HTML, CSS and JavaScript do, and how they work together.'],
  [24.662, "Let's begin!"],
  [26.437, 'Think about a house.'],
  [28.5, 'It has walls, paint, and lights that switch on and off.'],
  [33.55, 'A webpage is built in the same way, using three technologies.'],
  [38.75, 'First, HTML.'],
  [41.412, 'HTML stands for HyperText Markup Language.'],
  [46.025, 'It gives a webpage its structure and content.'],
  [49.862, 'It creates headings, paragraphs, images and buttons.'],
  [54.85, 'HTML is like the walls of the house.'],
  [58.45, 'Second, CSS.'],
  [61.05, 'CSS stands for Cascading Style Sheets.'],
  [65.212, 'It controls how things look.'],
  [67.875, 'It sets colours, fonts, spacing and layout.'],
  [72.337, 'CSS is like the paint.'],
  [75.1, 'Third, JavaScript.'],
  [77.55, 'It adds behaviour.'],
  [79.675, 'It can respond to clicks, change the content, and do calculations.'],
  [85.462, 'JavaScript is like the light switch.'],
  [88.5, "Let's see an example."],
  [90.85, 'A school website has a login page.'],
  [94.262, 'HTML creates the heading and the login form.'],
  [98.487, 'CSS makes the form look neat, with nice colours.'],
  [103.212, 'JavaScript checks what the user typed, when the login button is clicked.'],
  [108.687, 'Together, these three technologies make webpages that are well structured, attractive and interactive.'],
  [116.437, "Let's do a quick check!"],
  [118.725, 'Which technology gives a webpage its structure?'],
  [122.512, "That's right, HTML!"],
  [125.325, 'Which technology controls the colours and fonts?'],
  [129.25, 'Excellent, CSS!'],
  [131.925, 'Which technology responds when a button is clicked?'],
  [135.95, 'Yes, JavaScript!'],
  [138.437, "Now it's your turn!"],
  [140.525, 'Imagine a page with a heading, a button and a background colour.'],
  [145.6, 'Which technology makes each one?'],
  [148.55, 'Fantastic work, young programmers!'],
  [152.125, "Keep practising, and I'll see you in the next lesson."],
  [156.3, 'Bye!'],
];
const END_TIME = 158.8;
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
  yield* heading('Welcome to My Learning Lab!', 'HTML, CSS and JavaScript Together');
  yield* at(T(3));
  yield* hop();
  yield* at(T(5) - 0.35);
  yield* all(robot().opacity(0, 0.3), title().opacity(0, 0.3), subtitle().opacity(0, 0.3));
  title().position([0, -390]);
  subtitle().position([0, -315]);

  // ========== GOALS ==========
  yield* at(T(5));
  yield* heading('What You Will Learn', 'By the end of this lesson');
  const goals = row(["Explain what\nHTML does", "Explain what\nCSS does", "Explain how JS\nadds behaviour"],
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

  // ========== HOUSE ==========
  yield* at(T(7));
  yield* heading('Think About a House', 'A webpage is built in a similar way');
  const house = row(['Walls', 'Paint', 'Lights'], [blue, orange, green], 450, 520, -40, 240, 70);
  yield* popAt(T(8) + 0.3, house.refs[0]);
  yield* popAt(T(8) + 1.8, house.refs[1]);
  yield* popAt(T(8) + 3.4, house.refs[2]);
  yield* sayAt(T(9), 'A webpage uses three technologies');
  yield* at(T(10) - 0.35);
  yield* drop(house.group);

  // ========== HTML ==========
  yield* at(T(10));
  yield* heading("HTML", "HyperText Markup Language");
  const big10 = row(["HTML  =  Structure"], [navy], 700, 0, -170, 120, 56);
  yield* popAt(T(10) + 0.3, big10.refs[0]);
  const it10 = row(["Headings", "Paragraphs", "Images", "Buttons"], [blue, orange, green, red], 300, 340, 40, 150, 40);
  yield* popAt(T(13) + 0.6, it10.refs[0]);
  yield* popAt(T(13) + 1.6, it10.refs[1]);
  yield* popAt(T(13) + 2.6, it10.refs[2]);
  yield* popAt(T(13) + 3.6, it10.refs[3]);
  yield* sayAt(T(14), "HTML is like the walls");
  yield* at(T(15) - 0.35);
  yield* drop(big10.group, it10.group);

  // ========== CSS ==========
  yield* at(T(15));
  yield* heading("CSS", "Cascading Style Sheets");
  const big15 = row(["CSS  =  Appearance"], [navy], 700, 0, -170, 120, 56);
  yield* popAt(T(15) + 0.3, big15.refs[0]);
  const it15 = row(["Colours", "Fonts", "Spacing", "Layout"], [blue, orange, green, red], 300, 340, 40, 150, 40);
  yield* popAt(T(18) + 0.3, it15.refs[0]);
  yield* popAt(T(18) + 1.3, it15.refs[1]);
  yield* popAt(T(18) + 2.2, it15.refs[2]);
  yield* popAt(T(18) + 3.2, it15.refs[3]);
  yield* sayAt(T(19), "CSS is like the paint");
  yield* at(T(20) - 0.35);
  yield* drop(big15.group, it15.group);

  // ========== JAVASCRIPT ==========
  yield* at(T(20));
  yield* heading("JavaScript", "Adds behaviour");
  const big20 = row(["JavaScript  =  Behaviour"], [navy], 700, 0, -170, 120, 56);
  yield* popAt(T(20) + 0.3, big20.refs[0]);
  const it20 = row(["Respond to\nclicks", "Change the\ncontent", "Do\ncalculations"], [blue, orange, green, red], 380, 430, 40, 150, 40);
  yield* popAt(T(22) + 0.8, it20.refs[0]);
  yield* popAt(T(22) + 2.6, it20.refs[1]);
  yield* popAt(T(22) + 4.0, it20.refs[2]);
  yield* sayAt(T(23), "JavaScript is like the light switch");
  yield* at(T(24) - 0.35);
  yield* drop(big20.group, it20.group);

  // ========== LOGIN EXAMPLE ==========
  yield* at(T(24));
  yield* heading('Example: A Login Page', 'A school website');
  const login = row(['HTML\nheading and\nlogin form', 'CSS\nneat colours', 'JavaScript\nchecks what\nthe user typed'], [orange, blue, green], 480, 540, -40, 300, 46);
  yield* popAt(T(26), login.refs[0]);
  yield* popAt(T(27), login.refs[1]);
  yield* popAt(T(28), login.refs[2]);
  yield* sayAt(T(29), 'Structured + attractive + interactive');
  yield* at(T(30) - 0.35);
  yield* drop(login.group);

  // ========== QUICK CHECK ==========
  yield* at(T(30));
  yield* heading('Quick Check!', 'Let’s see what you remember');
  const quiz: [number, string, string][] = [[31, "Which technology gives structure?", "HTML"], [33, "Which controls colours and fonts?", "CSS"], [35, "Which responds to a button click?", "JavaScript"]];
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
  yield* heading('Now It’s Your Turn!', 'Which technology makes each one?');
  const tn = row(['Heading', 'Button', 'Background\ncolour'], [blue, orange, green], 450, 520, -40, 260, 52);
  yield* popAt(T(38) + 0.9, tn.refs[0]);
  yield* popAt(T(38) + 2.1, tn.refs[1]);
  yield* popAt(T(38) + 3.3, tn.refs[2]);
  yield* sayAt(T(39), 'HTML?  CSS?  JavaScript?');
  yield* at(T(40) - 0.35);
  yield* drop(tn.group);

  // ========== GOODBYE ==========
  yield* at(T(40));
  title().position([230, -120]);
  subtitle().position([230, -30]);
  yield* all(robot().opacity(1, 0.5), heading('Fantastic Work!', "You know the three web technologies"));
  yield* at(T(41));
  yield* hop();
  yield* at(T(42));
  yield* hop();
  yield* at(END_TIME - 0.6);
  yield* all(robot().opacity(0, 0.5), title().opacity(0, 0.5), subtitle().opacity(0, 0.5));
  yield* at(END_TIME);
});
