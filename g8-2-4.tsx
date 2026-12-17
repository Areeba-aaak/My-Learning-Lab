import {Circle, Layout, Node, Rect, SVG, Txt, makeScene2D} from '@motion-canvas/2d';
import {Reference, all, createRef, useThread, waitFor} from '@motion-canvas/core';

// ---------------------------------------------------------------
// Grade 8 | Topic 8-2-4 | Logical and Comparison Operators
// Timings come from src/audio/grade8/g8-2-4.srt
// ---------------------------------------------------------------

// Caption lines: [start seconds, text]
const CUES: [number, string][] = [
  [0.1, 'Hello, young programmers!'],
  [2.875, 'Welcome back to My Learning Lab.'],
  [5.737, 'I am Robo, your learning buddy!'],
  [8.912, "Today's lesson is: Logical and Comparison Operators."],
  [13.912, 'By the end of this lesson, you will be able to use comparison operators, explain AND, OR and NOT, and combine conditions.'],
  [23.612, "Let's begin!"],
  [25.387, 'Comparison operators compare two values.'],
  [29.35, 'The answer is always true or false.'],
  [32.75, 'Three equals signs check if two values are equal.'],
  [37.1, 'An exclamation mark with two equals signs checks if two values are not equal.'],
  [43.312, 'We also have greater than, less than, greater than or equal to, and less than or equal to.'],
  [50.912, 'Logical operators help us work with more than one condition.'],
  [55.737, 'The AND operator is written with two ampersand signs.'],
  [60.162, 'It is true only when both conditions are true.'],
  [64.025, 'The OR operator is written with two straight lines.'],
  [68.2, 'It is true when at least one condition is true.'],
  [72.212, 'The NOT operator is written with an exclamation mark.'],
  [76.537, 'It turns true into false, and false into true.'],
  [80.937, "Let's look at some code."],
  [83.287, 'The age is 16, and the student has permission.'],
  [87.512, 'We check: is age at least 15, AND does the student have permission?'],
  [93.112, 'Both conditions are true, so the console shows: Access allowed.'],
  [98.537, 'If the student does not have permission, one condition is false.'],
  [103.45, 'So nothing is shown.'],
  [105.787, "Let's do a quick check!"],
  [108.075, 'Which operator needs both conditions to be true?'],
  [111.862, "That's right, AND!"],
  [114.175, 'Which operator needs at least one condition to be true?'],
  [118.475, 'Excellent, OR!'],
  [120.662, 'What is NOT true?'],
  [122.625, 'Yes, false!'],
  [124.812, "Now it's your turn!"],
  [126.9, 'Write a condition that checks if marks are at least 50, and attendance is at least 75.'],
  [133.962, 'Fantastic work, young programmers!'],
  [137.537, "Keep practising, and I'll see you in the next lesson."],
  [141.712, 'Bye!'],
];
const END_TIME = 144.0;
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
  yield* heading('Welcome to My Learning Lab!', 'Logical and Comparison Operators');
  yield* at(T(3));
  yield* hop();
  yield* at(T(5) - 0.35);
  yield* all(robot().opacity(0, 0.3), title().opacity(0, 0.3), subtitle().opacity(0, 0.3));
  title().position([0, -390]);
  subtitle().position([0, -315]);

  // ========== GOALS ==========
  yield* at(T(5));
  yield* heading('What You Will Learn', 'By the end of this lesson');
  const goals = row(["Use comparison\noperators", "Explain AND,\nOR and NOT", "Combine\nconditions"],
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

  // ========== COMPARISON ==========
  yield* at(T(7));
  yield* heading('Comparison Operators', 'They compare two values');
  const cm = row(['===\nequal', '!==\nnot equal', '>\ngreater', '<\nless', '>=  <=\nor equal'],
    [blue, orange, green, red, navy], 320, 350, -40, 260, 44);
  yield* sayAt(T(8), 'The answer is always true or false');
  yield* popAt(T(9), cm.refs[0]);
  yield* popAt(T(10), cm.refs[1]);
  yield* popAt(T(11) + 1.0, cm.refs[2]);
  yield* popAt(T(11) + 2.2, cm.refs[3]);
  yield* popAt(T(11) + 3.6, cm.refs[4]);
  yield* at(T(12) - 0.35);
  yield* drop(cm.group);

  // ========== LOGICAL ==========
  yield* at(T(12));
  yield* heading('Logical Operators', 'For more than one condition');
  const lg = row(['AND\n&&', 'OR\n||', 'NOT\n!'], [blue, orange, green], 500, 560, -50, 270, 70);
  yield* popAt(T(13), lg.refs[0]);
  yield* sayAt(T(14), 'AND: both conditions must be true');
  yield* at(T(15));
  yield* detail().opacity(0, 0.2);
  yield* pop(lg.refs[1]);
  yield* sayAt(T(16), 'OR: at least one must be true');
  yield* at(T(17));
  yield* detail().opacity(0, 0.2);
  yield* pop(lg.refs[2]);
  yield* sayAt(T(18), 'NOT: true ↔ false');
  yield* at(T(19) - 0.35);
  yield* drop(lg.group);

  // ========== CODE ==========
  yield* at(T(19));
  yield* heading('Let’s Look at Code', 'Is access allowed?');
  const c = codePanel(5);
  yield* at(T(20));
  c.show(0, 'let age = 16;');
  c.show(1, 'let hasPermission = true;');
  yield* at(T(21));
  c.show(2, 'if (age >= 15 && hasPermission) {');
  c.show(3, '    console.log("Access allowed");');
  c.show(4, '}');
  yield* c.light(green, 2);
  yield* at(T(22));
  const yes = output('CONSOLE:  Access allowed', blue);
  yield* all(pop(yes.refs[0]), c.light(green, 3));
  yield* at(T(23));
  yes.group().remove();
  c.show(1, 'let hasPermission = false;');
  yield* all(c.light(red, 1), say('One condition is false'));
  yield* at(T(24));
  yield* all(c.lines[3]().opacity(0.25, 0.3), say('Nothing is shown'));
  yield* at(T(25) - 0.35);
  yield* drop(c.group);

  // ========== QUICK CHECK ==========
  yield* at(T(25));
  yield* heading('Quick Check!', 'Let’s see what you remember');
  const quiz: [number, string, string][] = [[26, "Which operator needs both conditions true?", "AND  &&"], [28, "Which needs at least one condition true?", "OR  ||"], [30, "What is NOT true?", "false"]];
  for (const [n, question, reply] of quiz) {
    const q = row([question], [blue], 1500, 0, -100, 160, 50);
    const r = row([reply], [green], 1100, 0, 100, 160, 56);
    yield* popAt(T(n), q.refs[0]);
    yield* popAt(T(n + 1), r.refs[0]);
    yield* at(T(n + 2) - 0.3);
    yield* drop(q.group, r.group);
  }

  // ========== YOUR TURN ==========
  yield* at(T(32));
  yield* heading('Now It’s Your Turn!', "Write a condition");
  const turn = row(["marks >= 50", "attendance >= 75"], [blue, orange], 650, 800, -40, 260, 52);
  yield* popAt(T(32+1) + 0.5, turn.refs[0]);
  yield* popAt(T(32+1) + 3.5, turn.refs[1]);
  yield* endAt(T(34), turn.group);

  // ========== GOODBYE ==========
  yield* at(T(34));
  title().position([230, -120]);
  subtitle().position([230, -30]);
  yield* all(robot().opacity(1, 0.5), heading('Fantastic Work!', "You can combine conditions"));
  yield* at(T(35));
  yield* hop();
  yield* at(T(36));
  yield* hop();
  yield* at(END_TIME - 0.6);
  yield* all(robot().opacity(0, 0.5), title().opacity(0, 0.5), subtitle().opacity(0, 0.5));
  yield* at(END_TIME);
});
