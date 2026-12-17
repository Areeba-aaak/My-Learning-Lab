import {Circle, Layout, Node, Rect, SVG, Txt, makeScene2D} from '@motion-canvas/2d';
import {Reference, all, createRef, useThread, waitFor} from '@motion-canvas/core';

// ---------------------------------------------------------------
// Grade 8 | Topic 8-2-1 | Making Decisions with if
// Timings come from src/audio/grade8/g8-2-1.srt
// ---------------------------------------------------------------

// Caption lines: [start seconds, text]
const CUES: [number, string][] = [
  [0.1, 'Hello, young programmers!'],
  [2.875, 'Welcome back to My Learning Lab.'],
  [5.737, 'I am Robo, your learning buddy!'],
  [8.912, "Today's lesson is: Making Decisions with if."],
  [12.987, 'By the end of this lesson, you will be able to explain how an if statement works, find conditions in a program, and write a simple if statement.'],
  [23.012, "Let's begin!"],
  [24.787, 'We make decisions every day.'],
  [27.562, 'If it is raining, we take an umbrella.'],
  [30.975, 'Programs also need to make decisions.'],
  [34.487, 'For this, we use an if statement.'],
  [37.787, 'An if statement runs instructions only when a condition is true.'],
  [42.7, 'A condition is a question with two possible answers: true or false.'],
  [48.4, "Let's look at some code."],
  [50.75, 'First, we create a variable called age, and we store 18 in it.'],
  [56.525, 'Then we write the word if.'],
  [59.012, 'Inside round brackets, we write the condition: age is greater than or equal to 18.'],
  [66.125, 'Inside curly brackets, we write the instruction: show the message, you are eligible.'],
  [72.962, 'The computer checks the condition.'],
  [75.775, 'Is 18 greater than or equal to 18?'],
  [79.612, 'Yes, it is true!'],
  [82.05, 'So the message appears on the console.'],
  [85.262, "Now let's change the age to 12."],
  [88.487, 'Is 12 greater than or equal to 18?'],
  [92.237, 'No, it is false.'],
  [94.675, 'So the computer skips the instructions inside the curly brackets.'],
  [99.75, 'No message appears.'],
  [102.062, 'Remember: the condition goes inside round brackets, and the instructions go inside curly brackets.'],
  [109.962, 'Here is a school example.'],
  [112.537, "If a student's marks are at least 50, the program shows: you have passed."],
  [118.637, "Let's do a quick check!"],
  [120.925, 'When does the code inside an if statement run?'],
  [124.437, "That's right, when the condition is true!"],
  [127.875, 'Where do we write the condition?'],
  [130.35, 'Excellent, inside round brackets!'],
  [133.95, 'What happens if the condition is false?'],
  [137.162, 'Yes, the code is skipped!'],
  [139.925, "Now it's your turn!"],
  [142.012, 'Write an if statement that checks if the temperature is greater than 30.'],
  [147.062, 'If it is, show: It is hot today.'],
  [150.6, 'Fantastic work, young programmers!'],
  [154.175, 'You can now make your programs take decisions.'],
  [157.975, "Keep practising, and I'll see you in the next lesson."],
  [162.15, 'Bye!'],
];
const END_TIME = 164.5;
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
  yield* heading('Welcome to My Learning Lab!', 'Making Decisions with if');
  yield* at(T(3));
  yield* hop();
  yield* at(T(5) - 0.35);
  yield* all(robot().opacity(0, 0.3), title().opacity(0, 0.3), subtitle().opacity(0, 0.3));
  title().position([0, -390]);
  subtitle().position([0, -315]);

  // ========== GOALS ==========
  yield* at(T(5));
  yield* heading('What You Will Learn', 'By the end of this lesson');
  const goals = row(['Explain how if\nworks', 'Find conditions\nin a program', 'Write a simple\nif statement'],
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

  // ========== DECISIONS ==========
  yield* at(T(7));
  yield* heading('Making Decisions', 'We do it every day');
  const rain = row(['Is it raining?', 'Take an\numbrella'], [blue, orange], 600, 750, -40, 240, 56);
  yield* popAt(T(8), rain.refs[0]);
  yield* popAt(T(8) + 1.6, rain.refs[1]);
  yield* sayAt(T(9), 'Programs also make decisions');
  yield* at(T(10) - 0.35);
  yield* drop(rain.group);

  yield* at(T(10));
  yield* heading('The if Statement', 'Run code only when a condition is true');
  const word = row(['if'], [navy], 500, 0, -50, 250, 140);
  yield* pop(word.refs[0]);
  yield* sayAt(T(11), 'Condition is true  →  the code runs');
  yield* at(T(12) - 0.35);
  yield* drop(word.group);

  yield* at(T(12));
  yield* heading('What Is a Condition?', 'A question with two answers');
  const tf = row(['true', 'false'], [green, red], 550, 700, -40, 250, 90);
  yield* popAt(T(12) + 3.6, tf.refs[0]);
  yield* popAt(T(12) + 4.5, tf.refs[1]);
  yield* at(T(13) - 0.35);
  yield* drop(tf.group);

  // ========== CODE ==========
  yield* at(T(13));
  yield* heading('Let’s Look at Code', 'Is this person eligible?');
  const panel = createRef<Node>();
  const lines = [createRef<Txt>(), createRef<Txt>(), createRef<Txt>(), createRef<Txt>()];
  const indent = [-600, -600, -520, -600];
  view.add(
    <Node ref={panel}>
      <Rect y={-105} width={1400} height={330} radius={28} fill={navy} />
      {lines.map((line, i) => (
        <Txt ref={line} x={indent[i]} y={-210 + i * 70} offset={[-1, 0]} text=""
          fontFamily={mono} fontSize={50} fontWeight={800} fill={yellow} />
      ))}
    </Node>,
  );
  yield* at(T(14));
  lines[0]().text('let age = 18;');
  yield* at(T(15));
  lines[1]().text('if');
  yield* at(T(16));
  lines[1]().text('if (age >= 18) {');
  lines[3]().text('}');
  yield* lines[1]().fill(green, 0.3);
  yield* say('The condition goes inside ( )');
  yield* at(T(17));
  lines[1]().fill(yellow);
  lines[2]().text('console.log("You are eligible.");');
  yield* lines[2]().fill(green, 0.3);
  yield* say('The instruction goes inside { }');
  yield* at(T(18));
  lines[2]().fill(yellow);
  yield* all(lines[1]().fill(green, 0.3), say('The computer checks the condition'));
  yield* sayAt(T(19), 'Is 18 >= 18 ?');
  yield* sayAt(T(20), 'Yes, true!');
  yield* at(T(21));
  yield* detail().opacity(0, 0.2);
  const out = row(['CONSOLE:  You are eligible.'], [blue], 1400, 0, 135, 120, 48);
  yield* all(pop(out.refs[0]), lines[2]().fill(green, 0.3));
  yield* at(T(22));
  yield* out.group().opacity(0, 0.3);
  out.group().remove();
  lines[1]().fill(yellow);
  lines[2]().fill(yellow);
  lines[0]().text('let age = 12;');
  yield* lines[0]().fill(red, 0.3);
  yield* at(T(23));
  lines[0]().fill(yellow);
  yield* all(lines[1]().fill(red, 0.3), say('Is 12 >= 18 ?'));
  yield* sayAt(T(24), 'No, false!');
  yield* at(T(25));
  yield* all(lines[2]().opacity(0.25, 0.4), say('The code inside { } is skipped'));
  yield* at(T(26));
  yield* say('No message appears');
  yield* at(T(27) - 0.35);
  yield* drop(panel);

  // ========== REMEMBER ==========
  yield* at(T(27));
  yield* heading('Remember', 'Two kinds of brackets');
  const br = row(['( )\nthe condition', '{ }\nthe instructions'], [orange, green], 650, 800, -40, 280, 60);
  yield* popAt(T(27) + 1.0, br.refs[0]);
  yield* popAt(T(27) + 4.6, br.refs[1]);
  yield* at(T(28) - 0.35);
  yield* drop(br.group);

  // ========== SCHOOL ==========
  yield* at(T(28));
  yield* heading('A School Example', 'Checking marks');
  const school = row(['if (marks >= 50) {'], [navy], 1200, 0, -130, 150, 56);
  const passed = row(['You have passed!'], [green], 800, 0, 90, 160, 60);
  const schoolText = school.refs[0]().childAs<Txt>(0)!;
  schoolText.fontFamily(mono);
  schoolText.fill(yellow);
  yield* popAt(T(29), school.refs[0]);
  yield* popAt(T(29) + 3.8, passed.refs[0]);
  yield* at(T(30) - 0.35);
  yield* drop(school.group, passed.group);

  // ========== QUICK CHECK ==========
  yield* at(T(30));
  yield* heading('Quick Check!', 'Let’s see what you remember');
  const quiz: [number, string, string][] = [
    [31, 'When does the code inside an if run?', 'When the condition is true'],
    [33, 'Where do we write the condition?', 'Inside round brackets ( )'],
    [35, 'What if the condition is false?', 'The code is skipped'],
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
  yield* at(T(37));
  yield* heading('Now It’s Your Turn!', 'Write an if statement');
  const turn = row(['temperature > 30 ?', 'Show:\nIt is hot today'], [blue, orange], 650, 800, -40, 260, 52);
  yield* popAt(T(38) + 2.0, turn.refs[0]);
  yield* popAt(T(39), turn.refs[1]);
  yield* endAt(T(40), turn.group);

  // ========== GOODBYE ==========
  yield* at(T(40));
  title().position([230, -120]);
  subtitle().position([230, -30]);
  yield* all(robot().opacity(1, 0.5), heading('Fantastic Work!', 'Your programs can take decisions'));
  yield* at(T(41));
  yield* hop();
  yield* at(T(43));
  yield* hop();
  yield* at(END_TIME - 0.6);
  yield* all(robot().opacity(0, 0.5), title().opacity(0, 0.5), subtitle().opacity(0, 0.5));
  yield* at(END_TIME);
});
