import {Circle, Layout, Node, Rect, SVG, Txt, makeScene2D} from '@motion-canvas/2d';
import {Reference, all, createRef, useThread, waitFor} from '@motion-canvas/core';

// ---------------------------------------------------------------
// Grade 8 | Topic 8-2-3 | Using else if Statements
// Timings come from src/audio/grade8/g8-2-3.srt
// ---------------------------------------------------------------

// Caption lines: [start seconds, text]
const CUES: [number, string][] = [
  [0.1, 'Hello, young programmers!'],
  [2.875, 'Welcome back to My Learning Lab.'],
  [5.737, 'I am Robo, your learning buddy!'],
  [8.912, "Today's lesson is: Using else if Statements."],
  [13.037, 'By the end of this lesson, you will be able to explain when else if is useful, check multiple conditions, and understand the order in which they are checked.'],
  [23.675, "Let's begin!"],
  [25.45, 'With if-else, we had two paths.'],
  [28.8, 'But what if we need more than two?'],
  [31.55, 'For example, a school gives different grades: A, B, C, or needs improvement.'],
  [38.925, 'For this, we use else if.'],
  [41.937, 'First, the program checks the if condition.'],
  [45.762, 'If it is false, it checks the next else if condition.'],
  [50.225, 'If none of the conditions is true, the else block runs.'],
  [54.862, "Let's look at some code."],
  [57.212, 'We create a variable called marks, and we store 82 in it.'],
  [62.412, 'If marks are 80 or more, we show Grade A.'],
  [66.525, 'Else if marks are 70 or more, we show Grade B.'],
  [71.225, 'Else if marks are 50 or more, we show Grade C.'],
  [75.8, 'Else, we show Needs improvement.'],
  [79.025, "Now let's run it."],
  [81.087, 'Is 82 greater than or equal to 80?'],
  [84.825, 'Yes, it is true!'],
  [87.262, 'So the console shows: Grade A.'],
  [90.662, 'All the other blocks are skipped.'],
  [93.5, "Now let's change the marks to 60."],
  [96.75, 'Is 60 greater than or equal to 80?'],
  [100.312, 'No.'],
  [101.637, 'Is 60 greater than or equal to 70?'],
  [105.4, 'No.'],
  [106.725, 'Is 60 greater than or equal to 50?'],
  [110.375, 'Yes!'],
  [111.762, 'So the console shows: Grade C.'],
  [115.3, 'Remember: conditions are checked from top to bottom.'],
  [119.762, 'When one is true, its block runs, and the rest are skipped.'],
  [124.962, "Let's do a quick check!"],
  [127.25, 'When do we use else if?'],
  [129.6, "That's right, when there are more than two choices!"],
  [133.587, 'In which order are conditions checked?'],
  [136.675, 'Excellent, from top to bottom!'],
  [139.85, 'What grade do we get for 75 marks?'],
  [143.537, 'Yes, Grade B!'],
  [145.862, "Now it's your turn!"],
  [147.95, 'Write a program that shows Excellent for 90 or more, Good for 70 or more, Pass for 50 or more, and Fail otherwise.'],
  [157.712, 'Fantastic work, young programmers!'],
  [161.287, 'You can now make programs with many choices.'],
  [165.1, "Keep practising, and I'll see you in the next lesson."],
  [169.275, 'Bye!'],
];
const END_TIME = 171.8;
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
  yield* heading('Welcome to My Learning Lab!', 'Using else if Statements');
  yield* at(T(3));
  yield* hop();
  yield* at(T(5) - 0.35);
  yield* all(robot().opacity(0, 0.3), title().opacity(0, 0.3), subtitle().opacity(0, 0.3));
  title().position([0, -390]);
  subtitle().position([0, -315]);

  // ========== GOALS ==========
  yield* at(T(5));
  yield* heading('What You Will Learn', 'By the end of this lesson');
  const goals = row(['Know when else if\nis useful', 'Check multiple\nconditions', 'Understand the\norder'],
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

  // ========== MORE THAN TWO ==========
  yield* at(T(7));
  yield* heading('Two Paths Are Not Enough', 'What if we need more?');
  const two = row(['if\npath 1', 'else\npath 2'], [green, red], 500, 600, -40, 240, 56);
  yield* pop(two.refs[0]);
  yield* pop(two.refs[1]);
  yield* sayAt(T(8), 'What if we need more than two?');
  yield* at(T(9) - 0.35);
  yield* drop(two.group);

  yield* at(T(9));
  yield* heading('School Grades', 'Four choices');
  const grades = row(['Grade A', 'Grade B', 'Grade C', 'Needs\nimprovement'],
    [green, blue, orange, red], 400, 450, -40, 250, 52);
  yield* popAt(T(9) + 3.0, grades.refs[0]);
  yield* popAt(T(9) + 3.7, grades.refs[1]);
  yield* popAt(T(9) + 4.4, grades.refs[2]);
  yield* popAt(T(9) + 5.3, grades.refs[3]);
  yield* sayAt(T(10), 'For this, we use else if');
  yield* at(T(11) - 0.35);
  yield* drop(grades.group);

  // ========== HOW IT CHECKS ==========
  yield* at(T(11));
  yield* heading('How Does It Work?', 'One check after another');
  const flow = row(['1.\nCheck the\nif condition', '2.\nCheck the next\nelse if', '3.\nIf none is true,\nrun else'],
    [blue, orange, red], 500, 560, -40, 300, 46);
  yield* pop(flow.refs[0]);
  yield* popAt(T(12), flow.refs[1]);
  yield* popAt(T(13), flow.refs[2]);
  yield* at(T(14) - 0.35);
  yield* drop(flow.group);

  // ========== CODE ==========
  yield* at(T(14));
  yield* heading('Let’s Look at Code', 'Which grade?');
  detail().y(262);
  const panel = createRef<Node>();
  const lines = Array.from({length: 5}, () => createRef<Txt>());
  view.add(
    <Node ref={panel}>
      <Rect y={-90} width={1500} height={350} radius={28} fill={navy} />
      {lines.map((line, i) => (
        <Txt ref={line} x={-660} y={-220 + i * 65} offset={[-1, 0]} text=""
          fontFamily={mono} fontSize={40} fontWeight={800} fill={yellow} />
      ))}
    </Node>,
  );
  const show = (i: number, text: string) => lines[i]().text(text);
  // colour the chosen lines, all other lines go back to yellow
  function* light(color: string, ...ids: number[]) {
    yield* all(...lines.map((line, i) => line().fill(ids.includes(i) ? color : yellow, 0.25)));
  }
  // fade the chosen lines to show they are skipped
  function* fade(value: number, ...ids: number[]) {
    yield* all(...ids.map(i => lines[i]().opacity(value, 0.3)));
  }
  yield* at(T(15));
  show(0, 'let marks = 82;');
  const branches = [
    'if (marks >= 80) { console.log("Grade A"); }',
    'else if (marks >= 70) { console.log("Grade B"); }',
    'else if (marks >= 50) { console.log("Grade C"); }',
    'else { console.log("Needs improvement"); }',
  ];
  for (let i = 0; i < 4; i++) {
    yield* at(T(16 + i));
    show(i + 1, branches[i]);
    yield* light(green, i + 1);
  }
  yield* at(T(20));
  yield* all(light(yellow), say('Now let’s run it'));
  yield* at(T(21));
  yield* all(light(green, 1), say('Is 82 >= 80 ?'));
  yield* sayAt(T(22), 'Yes, true!');
  yield* at(T(23));
  yield* detail().opacity(0, 0.2);
  const outA = row(['CONSOLE:  Grade A'], [blue], 900, 0, 150, 96, 48);
  yield* pop(outA.refs[0]);
  yield* at(T(24));
  yield* all(fade(0.25, 2, 3, 4), say('All the other blocks are skipped'));
  yield* at(T(25));
  outA.group().remove();
  show(0, 'let marks = 60;');
  yield* all(fade(1, 2, 3, 4), light(red, 0), detail().opacity(0, 0.2));
  yield* at(T(26));
  yield* all(light(red, 1), say('Is 60 >= 80 ?'));
  yield* sayAt(T(27), 'No');
  yield* at(T(28));
  yield* all(fade(0.25, 1), light(red, 2), say('Is 60 >= 70 ?'));
  yield* sayAt(T(29), 'No');
  yield* at(T(30));
  yield* all(fade(0.25, 2), light(green, 3), say('Is 60 >= 50 ?'));
  yield* sayAt(T(31), 'Yes!');
  yield* at(T(32));
  yield* detail().opacity(0, 0.2);
  const outC = row(['CONSOLE:  Grade C'], [blue], 900, 0, 150, 96, 48);
  yield* all(pop(outC.refs[0]), fade(0.25, 4));
  yield* at(T(33));
  outC.group().remove();
  yield* all(fade(1, 1, 2, 3, 4), light(yellow), say('Checked from top to bottom ↓'));
  for (let i = 1; i <= 4; i++) {
    yield* light(green, i);
    yield* waitFor(0.45);
  }
  yield* sayAt(T(34), 'One is true: run it, skip the rest');
  yield* all(light(green, 1), fade(0.25, 2, 3, 4));
  yield* at(T(35) - 0.35);
  yield* drop(panel);
  detail().y(255);

  // ========== QUICK CHECK ==========
  yield* at(T(35));
  yield* heading('Quick Check!', 'Let’s see what you remember');
  const quiz: [number, string, string][] = [
    [36, 'When do we use else if?', 'When there are more than two choices'],
    [38, 'In which order are conditions checked?', 'From top to bottom'],
    [40, 'What grade do we get for 75 marks?', 'Grade B'],
  ];
  for (const [n, question, reply] of quiz) {
    const q = row([question], [blue], 1500, 0, -100, 160, 52);
    const r = row([reply], [green], 1300, 0, 100, 160, 56);
    yield* popAt(T(n), q.refs[0]);
    yield* popAt(T(n + 1), r.refs[0]);
    yield* at(T(n + 2) - 0.3);
    yield* drop(q.group, r.group);
  }

  // ========== YOUR TURN ==========
  yield* at(T(42));
  yield* heading('Now It’s Your Turn!', 'Write an else if program');
  const turn = row(['90 or more\nExcellent', '70 or more\nGood', '50 or more\nPass', 'Otherwise\nFail'],
    [green, blue, orange, red], 400, 450, -40, 250, 50);
  yield* popAt(T(43) + 1.8, turn.refs[0]);
  yield* popAt(T(43) + 4.0, turn.refs[1]);
  yield* popAt(T(43) + 5.8, turn.refs[2]);
  yield* popAt(T(43) + 7.8, turn.refs[3]);
  yield* endAt(T(44), turn.group);

  // ========== GOODBYE ==========
  yield* at(T(44));
  title().position([230, -120]);
  subtitle().position([230, -30]);
  yield* all(robot().opacity(1, 0.5), heading('Fantastic Work!', 'You can make many choices'));
  yield* at(T(45));
  yield* hop();
  yield* at(T(47));
  yield* hop();
  yield* at(END_TIME - 0.6);
  yield* all(robot().opacity(0, 0.5), title().opacity(0, 0.5), subtitle().opacity(0, 0.5));
  yield* at(END_TIME);
});
