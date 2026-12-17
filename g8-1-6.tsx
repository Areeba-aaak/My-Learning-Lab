import {Circle, Layout, Node, Rect, SVG, Txt, makeScene2D} from '@motion-canvas/2d';
import {Reference, all, createRef, useThread, waitFor} from '@motion-canvas/core';

// ---------------------------------------------------------------
// Grade 8 | Topic 8-1-6 | Solving Problems Using Algorithms
// Timings come from src/audio/grade8/g8-1-6.srt
// ---------------------------------------------------------------

// Caption lines: [start seconds, text]
const CUES: [number, string][] = [
  [0.1, 'Hello, young programmers!'],
  [2.875, 'Welcome back to My Learning Lab.'],
  [5.737, 'I am Robo, your learning buddy!'],
  [8.912, "Today's lesson is: Solving Problems Using Algorithms."],
  [13.875, 'By the end of this lesson, you will be able to explain what an algorithm is, find the steps to solve a problem, and write simple pseudocode.'],
  [23.687, "Let's begin!"],
  [25.462, 'An algorithm is a clear list of steps used to solve a problem, or to complete a task.'],
  [32.062, 'You use algorithms every day.'],
  [35.112, 'To make a cup of tea, you boil water, add the tea, add milk, and pour it into a cup.'],
  [42.362, 'The order of the steps is important.'],
  [45.412, 'Before writing a program, a programmer thinks about four things.'],
  [50.562, 'First, understand the problem.'],
  [53.587, 'Second, find the input.'],
  [56.375, 'What information do we need?'],
  [58.875, 'Third, decide the processing.'],
  [61.8, 'What should we do with that information?'],
  [64.725, 'Fourth, know the output.'],
  [67.35, 'What result do we expect?'],
  [69.837, 'We can write an algorithm in simple words, as a flowchart, or as pseudocode.'],
  [76.187, 'Pseudocode shows the logic of a program in simple steps.'],
  [81.037, 'It does not need the exact rules of a programming language.'],
  [85.537, "Let's write an algorithm to add two numbers."],
  [89.437, 'Step 1: Start.'],
  [91.937, 'Step 2: Input the first number.'],
  [95.4, 'Step 3: Input the second number.'],
  [98.962, 'Step 4: Add the two numbers.'],
  [102.237, 'Step 5: Display the sum.'],
  [105.4, 'Step 6: End.'],
  [107.9, "Now let's test it."],
  [110.087, 'If the first number is 5 and the second number is 7, the sum is 12.'],
  [116.15, 'A good plan makes programming easier, because we organise the solution before we write the code.'],
  [123.112, "Let's do a quick check!"],
  [125.4, 'What is an algorithm?'],
  [127.587, "That's right, a clear list of steps to solve a problem!"],
  [132.15, 'In our example, what do we do after we input both numbers?'],
  [136.975, 'Excellent, we add them!'],
  [139.687, 'What is the output?'],
  [141.675, 'Yes, the sum!'],
  [143.837, "Now it's your turn!"],
  [145.925, "Write pseudocode that takes a student's marks in two subjects, adds them, and displays the total."],
  [153.362, 'Fantastic work, young programmers!'],
  [156.937, 'You can now plan a solution using an algorithm.'],
  [161.075, "Keep practising, and I'll see you in the next lesson."],
  [165.25, 'Bye!'],
];
const END_TIME = 167.6;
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
  yield* heading('Welcome to My Learning Lab!', 'Solving Problems Using Algorithms');
  yield* at(T(3));
  yield* hop();
  yield* at(T(5) - 0.35);
  yield* all(robot().opacity(0, 0.3), title().opacity(0, 0.3), subtitle().opacity(0, 0.3));
  title().position([0, -390]);
  subtitle().position([0, -315]);

  // ========== GOALS ==========
  yield* at(T(5));
  yield* heading('What You Will Learn', 'By the end of this lesson');
  const goals = row(['Explain what an\nalgorithm is', 'Find the steps to\nsolve a problem', 'Write simple\npseudocode'],
    [blue, orange, green], 500, 560, -30, 230, 44);
  yield* popAt(T(5) + 2.8, goals.refs[0]);
  yield* popAt(T(5) + 5.0, goals.refs[1]);
  yield* popAt(T(5) + 7.4, goals.refs[2]);
  yield* endAt(T(6), goals.group);
  yield* at(T(6));
  robot().x(0);
  yield* robot().opacity(1, 0.3);
  yield* hop();
  yield* at(T(7) - 0.3);
  yield* robot().opacity(0, 0.25);
  robot().x(-520);

  // ========== WHAT IS AN ALGORITHM ==========
  yield* at(T(7));
  yield* heading('What Is an Algorithm?', 'Clear steps to solve a problem');
  const def = row(['ALGORITHM\n= a clear list of steps'], [orange], 1100, 0, -50, 260, 58);
  yield* pop(def.refs[0]);
  yield* sayAt(T(8), 'You use algorithms every day');
  yield* at(T(9) - 0.35);
  yield* drop(def.group);

  yield* at(T(9));
  yield* heading('Making a Cup of Tea', 'An everyday algorithm');
  const tea = row(['1.\nBoil water', '2.\nAdd tea', '3.\nAdd milk', '4.\nPour into\na cup'],
    [blue, orange, green, red], 400, 450, -40, 280, 50);
  yield* popAt(T(9) + 1.2, tea.refs[0]);
  yield* popAt(T(9) + 3.0, tea.refs[1]);
  yield* popAt(T(9) + 4.2, tea.refs[2]);
  yield* popAt(T(9) + 5.4, tea.refs[3]);
  yield* sayAt(T(10), 'The order of the steps is important');
  yield* at(T(11) - 0.35);
  yield* drop(tea.group);

  // ========== FOUR THINGS ==========
  yield* at(T(11));
  yield* heading('Before Writing a Program', 'Think about four things');
  const four = row(['1.\nUnderstand\nthe problem', '2.\nFind the\ninput', '3.\nDecide the\nprocessing', '4.\nKnow the\noutput'],
    [blue, orange, green, red], 400, 450, -40, 300, 50);
  yield* popAt(T(12), four.refs[0]);
  yield* popAt(T(13), four.refs[1]);
  yield* sayAt(T(14), 'What information do we need?');
  yield* at(T(15));
  yield* detail().opacity(0, 0.2);
  yield* pop(four.refs[2]);
  yield* sayAt(T(16), 'What should we do with it?');
  yield* at(T(17));
  yield* detail().opacity(0, 0.2);
  yield* pop(four.refs[3]);
  yield* sayAt(T(18), 'What result do we expect?');
  yield* at(T(19) - 0.35);
  yield* drop(four.group);

  // ========== WAYS TO WRITE ==========
  yield* at(T(19));
  yield* heading('How Can We Write It?', 'Three ways');
  const ways = row(['Simple\nwords', 'Flowchart', 'Pseudocode'], [blue, orange, green], 500, 560, -40, 250, 56);
  yield* popAt(T(19) + 1.4, ways.refs[0]);
  yield* popAt(T(19) + 3.0, ways.refs[1]);
  yield* popAt(T(19) + 4.7, ways.refs[2]);
  yield* at(T(20));
  yield* all(ways.refs[2]().scale(1.1, 0.3), ways.refs[0]().opacity(0.4, 0.3), ways.refs[1]().opacity(0.4, 0.3));
  yield* say('Pseudocode: program logic in simple steps');
  yield* sayAt(T(21), 'No exact programming rules needed');
  yield* at(T(22) - 0.35);
  yield* drop(ways.group);

  // ========== ADD TWO NUMBERS ==========
  yield* at(T(22));
  yield* heading('Add Two Numbers', 'Our algorithm');
  const labels = ['1.  Start', '2.  Input the first number', '3.  Input the second number',
    '4.  Add the two numbers', '5.  Display the sum', '6.  End'];
  const steps = labels.map(() => createRef<Rect>());
  const list = createRef<Node>();
  view.add(
    <Node ref={list}>
      {labels.map((label, i) =>
        card(steps[i], -350, -225 + i * 88, 850, 76, i === 0 || i === 5 ? orange : blue, label, 40))}
    </Node>,
  );
  for (let i = 0; i < 6; i++) yield* popAt(T(23 + i), steps[i]);
  yield* at(T(29));
  detail().x(550);
  yield* say('Now let’s test it');
  const n1 = row(['First: 5'], [navy], 420, 0, -180, 110, 48);
  const n2 = row(['Second: 7'], [navy], 420, 0, -40, 110, 48);
  const sum = row(['Sum: 12'], [green], 420, 0, 120, 140, 60);
  [n1, n2, sum].forEach(box => box.refs[0]().x(550));
  yield* popAt(T(30) + 1.2, n1.refs[0]);
  yield* popAt(T(30) + 3.0, n2.refs[0]);
  yield* popAt(T(30) + 4.5, sum.refs[0]);
  yield* at(T(31) - 0.35);
  yield* drop(list, n1.group, n2.group, sum.group);
  detail().x(0);

  // ========== GOOD PLAN ==========
  yield* at(T(31));
  yield* heading('Plan First', 'Then write the code');
  const plan = row(['1. PLAN\nthe solution', '2. WRITE\nthe code'], [orange, green], 600, 750, -40, 260, 54);
  yield* popAt(T(31) + 0.3, plan.refs[0]);
  yield* popAt(T(31) + 4.0, plan.refs[1]);
  yield* at(T(32) - 0.35);
  yield* drop(plan.group);

  // ========== QUICK CHECK ==========
  yield* at(T(32));
  yield* heading('Quick Check!', 'Let’s see what you remember');
  const quiz: [number, string, string][] = [
    [33, 'What is an algorithm?', 'A clear list of steps to solve a problem'],
    [35, 'What do we do after we input both numbers?', 'We add them'],
    [37, 'What is the output?', 'The sum'],
  ];
  for (const [n, question, reply] of quiz) {
    const q = row([question], [blue], 1500, 0, -100, 160, 52);
    const r = row([reply], [green], 1300, 0, 100, 160, 52);
    yield* popAt(T(n), q.refs[0]);
    yield* popAt(T(n + 1), r.refs[0]);
    yield* at(T(n + 2) - 0.3);
    yield* drop(q.group, r.group);
  }

  // ========== YOUR TURN ==========
  yield* at(T(39));
  yield* heading('Now It’s Your Turn!', 'Write pseudocode');
  const turn = row(['Input marks of\ntwo subjects', 'Add the\nmarks', 'Display the\ntotal'],
    [blue, orange, green], 500, 560, -30, 260, 48);
  yield* popAt(T(40) + 2.0, turn.refs[0]);
  yield* popAt(T(40) + 4.6, turn.refs[1]);
  yield* popAt(T(40) + 5.8, turn.refs[2]);
  yield* endAt(T(41), turn.group);

  // ========== GOODBYE ==========
  yield* at(T(41));
  title().position([230, -120]);
  subtitle().position([230, -30]);
  yield* all(robot().opacity(1, 0.5), heading('Fantastic Work!', 'You can plan with an algorithm'));
  yield* at(T(42));
  yield* hop();
  yield* at(T(44));
  yield* hop();
  yield* at(END_TIME - 0.6);
  yield* all(robot().opacity(0, 0.5), title().opacity(0, 0.5), subtitle().opacity(0, 0.5));
  yield* at(END_TIME);
});
