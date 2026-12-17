import {Circle, Layout, Node, Rect, SVG, Txt, makeScene2D} from '@motion-canvas/2d';
import {Reference, all, createRef, useThread, waitFor} from '@motion-canvas/core';

// ---------------------------------------------------------------
// Grade 8 | Topic 8-2-5 | Introduction to Loops
// Timings come from src/audio/grade8/g8-2-5.srt
// ---------------------------------------------------------------

// Caption lines: [start seconds, text]
const CUES: [number, string][] = [
  [0.1, 'Hello, young programmers!'],
  [2.875, 'Welcome back to My Learning Lab.'],
  [5.737, 'I am Robo, your learning buddy!'],
  [8.912, "Today's lesson is: Introduction to Loops."],
  [12.85, 'By the end of this lesson, you will be able to explain why we use loops, find repeated instructions, and describe how loops save code.'],
  [22.787, "Let's begin!"],
  [24.562, 'Sometimes we do the same thing again and again.'],
  [28.375, 'For example, clapping your hands five times.'],
  [32.612, 'A loop is a programming structure that repeats a group of instructions.'],
  [37.637, 'Imagine we want to show the word Welcome five times.'],
  [41.875, 'Without a loop, we must write the same line five times.'],
  [46.587, 'With a loop, we write the instruction only once, and tell the computer to repeat it five times.'],
  [53.962, 'This makes programs shorter and easier to change.'],
  [58.037, 'A loop can repeat a fixed number of times.'],
  [61.712, 'It can also keep repeating while a condition is true.'],
  [65.875, 'A loop needs a way to stop.'],
  [68.525, 'If the condition never becomes false, the loop runs forever.'],
  [73.462, 'This is called an infinite loop.'],
  [76.212, 'Here is a school example.'],
  [78.787, 'A program can use a loop to show the name of every student in a class.'],
  [84.0, "Let's do a quick check!"],
  [86.287, 'What does a loop do?'],
  [88.275, "That's right, it repeats instructions!"],
  [91.787, 'Why are loops useful?'],
  [94.05, 'Excellent, they make programs shorter!'],
  [97.562, 'What do we call a loop that never stops?'],
  [100.825, 'Yes, an infinite loop!'],
  [103.462, "Now it's your turn!"],
  [105.55, 'Think about showing Welcome ten times.'],
  [108.962, 'Explain why a loop is better than writing ten lines.'],
  [113.3, 'Fantastic work, young programmers!'],
  [116.875, "Keep practising, and I'll see you in the next lesson."],
  [121.05, 'Bye!'],
];
const END_TIME = 123.6;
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
  yield* heading('Welcome to My Learning Lab!', 'Introduction to Loops');
  yield* at(T(3));
  yield* hop();
  yield* at(T(5) - 0.35);
  yield* all(robot().opacity(0, 0.3), title().opacity(0, 0.3), subtitle().opacity(0, 0.3));
  title().position([0, -390]);
  subtitle().position([0, -315]);

  // ========== GOALS ==========
  yield* at(T(5));
  yield* heading('What You Will Learn', 'By the end of this lesson');
  const goals = row(["Explain why we\nuse loops", "Find repeated\ninstructions", "See how loops\nsave code"],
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

  // ========== IDEA ==========
  yield* at(T(7));
  yield* heading('Again and Again', 'Repeating things');
  const claps = row(['Clap', 'Clap', 'Clap', 'Clap', 'Clap'], [blue, orange, green, red, navy], 300, 340, -40, 200, 60);
  for (let i = 0; i < 5; i++) yield* popAt(T(8) + 0.8 + i * 0.55, claps.refs[i]);
  yield* at(T(9) - 0.35);
  yield* drop(claps.group);

  yield* at(T(9));
  yield* heading('What Is a Loop?', 'It repeats instructions');
  const loop = row(['LOOP  ↻\nrepeats a group\nof instructions'], [orange], 900, 0, -40, 320, 60);
  yield* pop(loop.refs[0]);
  yield* at(T(10) - 0.35);
  yield* drop(loop.group);

  // ========== WITHOUT / WITH ==========
  yield* at(T(10));
  yield* heading('Show Welcome 5 Times', 'Without a loop');
  const c = codePanel(5);
  yield* at(T(11));
  for (let i = 0; i < 5; i++) {
    c.show(i, 'console.log("Welcome");');
    yield* waitFor(0.6);
  }
  yield* sayAt(T(11) + 3.2, 'The same line, 5 times!');
  yield* at(T(12));
  yield* detail().opacity(0, 0.2);
  subtitle().text('With a loop');
  for (let i = 0; i < 5; i++) c.show(i, '');
  c.show(1, 'for (let i = 1; i <= 5; i++) {');
  c.show(2, '    console.log("Welcome");');
  c.show(3, '}');
  yield* at(T(12) + 2.4);
  yield* c.light(green, 2);
  yield* sayAt(T(12) + 4.6, 'Repeat it 5 times');
  yield* sayAt(T(13), 'Shorter and easier to change');
  yield* at(T(14) - 0.35);
  yield* drop(c.group);

  // ========== TWO KINDS ==========
  yield* at(T(14));
  yield* heading('How Long Does It Repeat?', 'Two ways');
  const kinds = row(['A fixed number\nof times', 'While a condition\nis true'], [blue, green], 650, 800, -40, 260, 52);
  yield* pop(kinds.refs[0]);
  yield* popAt(T(15), kinds.refs[1]);
  yield* at(T(16) - 0.35);
  yield* drop(kinds.group);

  // ========== STOPPING ==========
  yield* at(T(16));
  yield* heading('A Loop Must Stop', 'Be careful');
  const stop = row(['STOP'], [red], 420, 0, -40, 260, 100);
  yield* pop(stop.refs[0]);
  yield* sayAt(T(17), 'Condition never false → runs forever');
  yield* at(T(18));
  stop.refs[0]().childAs<Txt>(0)!.text('∞');
  yield* all(say('Infinite loop'), stop.refs[0]().scale(1.15, 0.4));
  yield* at(T(19) - 0.35);
  yield* drop(stop.group);

  // ========== SCHOOL ==========
  yield* at(T(19));
  yield* heading('A School Example', 'Student names');
  const names = row(['Ali', 'Sara', 'Ahmed', 'Hina'], [blue, orange, green, red], 380, 440, -40, 220, 60);
  for (let i = 0; i < 4; i++) yield* popAt(T(20) + 1.2 + i * 0.8, names.refs[i]);
  yield* at(T(21) - 0.35);
  yield* drop(names.group);

  // ========== QUICK CHECK ==========
  yield* at(T(21));
  yield* heading('Quick Check!', 'Let’s see what you remember');
  const quiz: [number, string, string][] = [[22, "What does a loop do?", "It repeats instructions"], [24, "Why are loops useful?", "They make programs shorter"], [26, "What is a loop that never stops?", "An infinite loop"]];
  for (const [n, question, reply] of quiz) {
    const q = row([question], [blue], 1500, 0, -100, 160, 50);
    const r = row([reply], [green], 1100, 0, 100, 160, 56);
    yield* popAt(T(n), q.refs[0]);
    yield* popAt(T(n + 1), r.refs[0]);
    yield* at(T(n + 2) - 0.3);
    yield* drop(q.group, r.group);
  }

  // ========== YOUR TURN ==========
  yield* at(T(28));
  yield* heading('Now It’s Your Turn!', "Show Welcome ten times");
  const turn = row(["10 lines\nof code?", "or 1 loop?"], [blue, orange], 650, 800, -40, 260, 52);
  yield* popAt(T(28+1) + 0.5, turn.refs[0]);
  yield* popAt(T(28+1) + 3.5, turn.refs[1]);
  yield* endAt(T(31), turn.group);

  // ========== GOODBYE ==========
  yield* at(T(31));
  title().position([230, -120]);
  subtitle().position([230, -30]);
  yield* all(robot().opacity(1, 0.5), heading('Fantastic Work!', "You understand loops"));
  yield* at(T(32));
  yield* hop();
  yield* at(T(33));
  yield* hop();
  yield* at(END_TIME - 0.6);
  yield* all(robot().opacity(0, 0.5), title().opacity(0, 0.5), subtitle().opacity(0, 0.5));
  yield* at(END_TIME);
});
