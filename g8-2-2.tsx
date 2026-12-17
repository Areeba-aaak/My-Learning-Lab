import {Circle, Layout, Node, Rect, SVG, Txt, makeScene2D} from '@motion-canvas/2d';
import {Reference, all, createRef, useThread, waitFor} from '@motion-canvas/core';

// ---------------------------------------------------------------
// Grade 8 | Topic 8-2-2 | Using if-else Statements
// Timings come from src/audio/grade8/g8-2-2.srt
// ---------------------------------------------------------------

// Caption lines: [start seconds, text]
const CUES: [number, string][] = [
  [0.1, 'Hello, young programmers!'],
  [2.875, 'Welcome back to My Learning Lab.'],
  [5.737, 'I am Robo, your learning buddy!'],
  [8.912, "Today's lesson is: Using if-else Statements."],
  [13.05, 'By the end of this lesson, you will be able to explain what if-else does, find the two decision paths, and write an if-else statement.'],
  [22.4, "Let's begin!"],
  [24.175, 'In the last lesson, we learned that an if statement runs code when a condition is true.'],
  [30.6, 'But what if the condition is false?'],
  [33.5, 'We can give the program another path.'],
  [36.587, 'For this, we use if-else.'],
  [39.6, 'The if block runs when the condition is true.'],
  [43.287, 'The else block runs when the condition is false.'],
  [47.125, "Let's look at some code."],
  [49.475, 'We create a variable called marks, and we store 65 in it.'],
  [54.875, 'Then we check: are marks greater than or equal to 50?'],
  [59.65, 'If yes, we show the word Pass.'],
  [62.937, 'Otherwise, inside else, we show the word Fail.'],
  [67.475, 'The computer checks: is 65 greater than or equal to 50?'],
  [73.0, 'Yes, it is true!'],
  [75.437, 'So the console shows: Pass.'],
  [78.65, 'The else block is skipped.'],
  [81.175, "Now let's change the marks to 30."],
  [84.3, 'Is 30 greater than or equal to 50?'],
  [87.887, 'No, it is false.'],
  [90.325, 'So the if block is skipped, and the else block runs.'],
  [94.725, 'The console shows: Fail.'],
  [97.662, 'Remember: only one of the two blocks runs, never both.'],
  [102.587, 'Here is a real example.'],
  [105.112, "An online exam system can check a student's marks, and show Pass or Fail."],
  [111.35, "Let's do a quick check!"],
  [113.637, 'Which block runs when the condition is true?'],
  [117.025, "That's right, the if block!"],
  [119.775, 'Which block runs when the condition is false?'],
  [123.275, 'Excellent, the else block!'],
  [126.125, 'Can both blocks run at the same time?'],
  [129.4, 'No, only one!'],
  [131.625, "Now it's your turn!"],
  [133.712, 'Write an if-else statement that checks if a number is even or odd.'],
  [138.675, 'Hint: use the remainder sign.'],
  [141.7, 'Fantastic work, young programmers!'],
  [145.275, 'You can now write programs with two paths.'],
  [148.975, "Keep practising, and I'll see you in the next lesson."],
  [153.15, 'Bye!'],
];
const END_TIME = 155.5;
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
  yield* heading('Welcome to My Learning Lab!', 'Using if-else Statements');
  yield* at(T(3));
  yield* hop();
  yield* at(T(5) - 0.35);
  yield* all(robot().opacity(0, 0.3), title().opacity(0, 0.3), subtitle().opacity(0, 0.3));
  title().position([0, -390]);
  subtitle().position([0, -315]);

  // ========== GOALS ==========
  yield* at(T(5));
  yield* heading('What You Will Learn', 'By the end of this lesson');
  const goals = row(['Explain what\nif-else does', 'Find the two\ndecision paths', 'Write an if-else\nstatement'],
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

  // ========== TWO PATHS ==========
  yield* at(T(7));
  yield* heading('Using if-else', 'Two decision paths');
  const cond = row(['condition ?'], [navy], 600, 0, -160, 140, 60);
  yield* pop(cond.refs[0]);
  yield* sayAt(T(7) + 2.0, 'if: runs when the condition is true');
  yield* sayAt(T(8), 'What if the condition is false?');
  const paths = row(['TRUE\nif block runs', 'FALSE\nelse block runs'], [green, red], 600, 800, 60, 220, 52);
  yield* popAt(T(9), paths.refs[1]);
  yield* sayAt(T(10), 'We use if-else');
  yield* popAt(T(11), paths.refs[0]);
  yield* at(T(12));
  yield* paths.refs[1]().scale(1.1, 0.3);
  yield* paths.refs[1]().scale(1, 0.3);
  yield* at(T(13) - 0.35);
  yield* drop(cond.group, paths.group);

  // ========== CODE ==========
  yield* at(T(13));
  yield* heading('Let’s Look at Code', 'Pass or Fail?');
  detail().y(262);
  const panel = createRef<Node>();
  const lines = Array.from({length: 6}, () => createRef<Txt>());
  const indent = [-550, -550, -450, -550, -450, -550];
  view.add(
    <Node ref={panel}>
      <Rect y={-68} width={1300} height={370} radius={28} fill={navy} />
      {lines.map((line, i) => (
        <Txt ref={line} x={indent[i]} y={-218 + i * 60} offset={[-1, 0]} text=""
          fontFamily={mono} fontSize={46} fontWeight={800} fill={yellow} />
      ))}
    </Node>,
  );
  const show = (i: number, text: string) => lines[i]().text(text);
  // colour the chosen lines, all other lines go back to yellow
  function* light(color: string, ...ids: number[]) {
    yield* all(...lines.map((line, i) => line().fill(ids.includes(i) ? color : yellow, 0.25)));
  }
  yield* at(T(14));
  show(0, 'let marks = 65;');
  yield* at(T(15));
  show(1, 'if (marks >= 50) {');
  show(3, '} else {');
  show(5, '}');
  yield* at(T(16));
  show(2, 'console.log("Pass");');
  yield* light(green, 2);
  yield* at(T(17));
  show(4, 'console.log("Fail");');
  yield* light(green, 4);
  yield* at(T(18));
  yield* all(light(green, 1), say('Is 65 >= 50 ?'));
  yield* sayAt(T(19), 'Yes, true!');
  yield* at(T(20));
  yield* detail().opacity(0, 0.2);
  const pass = row(['CONSOLE:  Pass'], [blue], 900, 0, 168, 96, 48);
  yield* all(pop(pass.refs[0]), light(green, 2));
  yield* at(T(21));
  yield* all(lines[4]().opacity(0.25, 0.3), say('The else block is skipped'));
  yield* at(T(22));
  pass.group().remove();
  lines[4]().opacity(1);
  show(0, 'let marks = 30;');
  yield* all(light(red, 0), detail().opacity(0, 0.2));
  yield* at(T(23));
  yield* all(light(red, 1), say('Is 30 >= 50 ?'));
  yield* sayAt(T(24), 'No, false!');
  yield* at(T(25));
  yield* all(lines[2]().opacity(0.25, 0.3), light(green, 4), say('if block skipped, else block runs'));
  yield* at(T(26));
  yield* detail().opacity(0, 0.2);
  const fail = row(['CONSOLE:  Fail'], [red], 900, 0, 168, 96, 48);
  yield* pop(fail.refs[0]);
  yield* sayAt(T(27), 'Only ONE block runs, never both');
  yield* at(T(28) - 0.35);
  yield* drop(panel, fail.group);
  detail().y(255);

  // ========== REAL EXAMPLE ==========
  yield* at(T(28));
  yield* heading('A Real Example', 'An online exam system');
  const exam = row(['Student marks'], [navy], 700, 0, -140, 150, 56);
  const results = row(['Pass', 'Fail'], [green, red], 500, 700, 80, 200, 80);
  yield* popAt(T(29) + 0.5, exam.refs[0]);
  yield* popAt(T(29) + 4.0, results.refs[0]);
  yield* popAt(T(29) + 4.8, results.refs[1]);
  yield* at(T(30) - 0.35);
  yield* drop(exam.group, results.group);

  // ========== QUICK CHECK ==========
  yield* at(T(30));
  yield* heading('Quick Check!', 'Let’s see what you remember');
  const quiz: [number, string, string][] = [
    [31, 'Which block runs when the condition is true?', 'The if block'],
    [33, 'Which block runs when the condition is false?', 'The else block'],
    [35, 'Can both blocks run at the same time?', 'No, only one'],
  ];
  for (const [n, question, reply] of quiz) {
    const q = row([question], [blue], 1500, 0, -100, 160, 52);
    const r = row([reply], [green], 1100, 0, 100, 160, 56);
    yield* popAt(T(n), q.refs[0]);
    yield* popAt(T(n + 1), r.refs[0]);
    yield* at(T(n + 2) - 0.3);
    yield* drop(q.group, r.group);
  }

  // ========== YOUR TURN ==========
  yield* at(T(37));
  yield* heading('Now It’s Your Turn!', 'Even or odd?');
  const turn = row(['Is the number\neven or odd?', 'Hint:\nnumber % 2'], [blue, orange], 650, 800, -40, 260, 56);
  yield* popAt(T(38) + 0.5, turn.refs[0]);
  yield* popAt(T(39), turn.refs[1]);
  yield* endAt(T(40), turn.group);

  // ========== GOODBYE ==========
  yield* at(T(40));
  title().position([230, -120]);
  subtitle().position([230, -30]);
  yield* all(robot().opacity(1, 0.5), heading('Fantastic Work!', 'You can write two paths'));
  yield* at(T(41));
  yield* hop();
  yield* at(T(43));
  yield* hop();
  yield* at(END_TIME - 0.6);
  yield* all(robot().opacity(0, 0.5), title().opacity(0, 0.5), subtitle().opacity(0, 0.5));
  yield* at(END_TIME);
});
