import {Circle, Layout, Node, Rect, SVG, Txt, makeScene2D} from '@motion-canvas/2d';
import {Reference, all, createRef, useThread, waitFor} from '@motion-canvas/core';

// ---------------------------------------------------------------
// Grade 8 | Topic 8-1-4 | Operators and Expressions
// Timings come from src/audio/grade8/g8-1-4.srt
// ---------------------------------------------------------------

// Caption lines: [start seconds, text]
const CUES: [number, string][] = [
  [0.1, 'Hello, young programmers!'],
  [2.875, 'Welcome back to My Learning Lab.'],
  [5.737, 'I am Robo, your learning buddy!'],
  [8.912, "Today's lesson is: Operators and Expressions."],
  [13.262, 'By the end of this lesson, you will be able to use arithmetic operators, compare values, and explain how expressions give results.'],
  [23.0, "Let's begin!"],
  [24.775, 'Operators are symbols that perform actions on values and variables.'],
  [30.3, 'An expression combines values, variables and operators to make a result.'],
  [36.387, 'For example, 10 plus 5 is an expression.'],
  [40.725, 'Its result is 15.'],
  [43.25, "First, let's meet the arithmetic operators."],
  [47.162, 'They do calculations.'],
  [49.65, 'The plus sign adds numbers.'],
  [52.525, 'The minus sign subtracts numbers.'],
  [55.787, 'The star sign multiplies numbers.'],
  [59.025, 'And the forward slash divides numbers.'],
  [62.462, "Let's write some code."],
  [64.687, 'We create a variable called total, and we store 10 plus 5 in it.'],
  [70.287, 'The computer calculates the expression, and total now holds 15.'],
  [75.837, 'Next, we have comparison operators.'],
  [79.65, 'They compare two values.'],
  [82.312, 'We can check if a value is greater than, or less than, another value.'],
  [87.95, 'We can also check if it is greater than or equal to, or less than or equal to.'],
  [94.262, 'And three equals signs check if two values are exactly equal.'],
  [99.512, 'A comparison always gives a boolean result: true or false.'],
  [104.787, 'For example, is total greater than or equal to 15?'],
  [109.75, 'Total is 15, so the answer is true!'],
  [113.712, 'There are also logical operators.'],
  [117.012, 'They work with conditions.'],
  [119.487, 'And, means both conditions must be true.'],
  [123.425, 'Or, means at least one condition must be true.'],
  [127.65, 'Not, turns true into false, and false into true.'],
  [132.462, "Now, let's go shopping!"],
  [135.125, 'A book costs 500 rupees, and a notebook costs 150 rupees.'],
  [141.85, 'We add the two prices.'],
  [144.387, 'The total is 650 rupees.'],
  [147.987, 'Then we ask: is the total greater than 600?'],
  [152.312, 'Yes!'],
  [153.7, 'The result is true.'],
  [155.9, "Let's do a quick check!"],
  [158.187, 'Which operator multiplies numbers?'],
  [161.35, "That's right, the star sign!"],
  [164.25, 'What does a comparison give us?'],
  [166.95, 'Excellent, true or false!'],
  [170.025, 'What is 20 minus 8?'],
  [172.525, 'Yes, 12!'],
  [174.637, "Now it's your turn!"],
  [176.725, 'Choose two prices, add them, and check if the total is greater than 1000.'],
  [183.087, 'Fantastic work, young programmers!'],
  [186.662, 'You now know how to use operators and expressions.'],
  [190.862, "Keep practising, and I'll see you in the next lesson."],
  [195.037, 'Bye!'],
];
const END_TIME = 197.3;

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

  // ========== 1. INTRO ==========
  yield* at(0.1);
  yield* all(robot().opacity(1, 0.8), robot().position.x(-520, 1.0));
  yield* at(2.875);
  title().position([230, -120]);
  subtitle().position([230, -30]);
  yield* heading('Welcome to My Learning Lab!', 'Operators and Expressions');
  yield* at(5.737);
  yield* robot().position.y(-45, 0.35);
  yield* robot().position.y(-10, 0.35);
  yield* at(12.9);
  yield* all(robot().opacity(0, 0.3), title().opacity(0, 0.3), subtitle().opacity(0, 0.3));
  title().position([0, -390]);
  subtitle().position([0, -315]);

  // ========== 2. GOALS ==========
  yield* at(13.262);
  yield* heading('What You Will Learn', 'By the end of this lesson');
  const goals = row(['Use arithmetic\noperators', 'Compare\nvalues', 'Explain how\nexpressions work'],
    [blue, orange, green], 500, 560, -30, 230, 42);
  yield* popAt(16.4, goals.refs[0]);
  yield* popAt(18.4, goals.refs[1]);
  yield* popAt(20.0, goals.refs[2]);
  yield* endAt(23.0, goals.group);
  yield* at(23.0);
  robot().x(0);
  yield* robot().opacity(1, 0.3);
  yield* robot().position.y(-60, 0.3);
  yield* robot().position.y(-10, 0.3);
  yield* at(24.4);
  yield* robot().opacity(0, 0.25);
  robot().x(-520);

  // ========== 3. OPERATORS AND EXPRESSIONS ==========
  yield* at(24.775);
  yield* heading('Operators and Expressions', 'Symbols that do work');
  const ex = row(['10', '+', '5'], [blue, orange, blue], 260, 320, -50, 220, 110);
  yield* all(...ex.refs.map(r => pop(r)));
  yield* at(26.5);
  yield* ex.refs[1]().scale(1.15, 0.3);
  yield* ex.refs[1]().scale(1, 0.3);
  yield* say('An operator performs an action');
  yield* sayAt(30.3, 'Expression = values + variables + operators');
  yield* sayAt(36.387, '10 + 5 is an expression');
  yield* sayAt(40.725, 'Result: 15');
  yield* endAt(43.25, ex.group);

  // ========== 4. ARITHMETIC ==========
  yield* at(43.25);
  yield* heading('Arithmetic Operators', 'They do calculations');
  const ar = row(['+\nadd', '-\nsubtract', '*\nmultiply', '/\ndivide'],
    [blue, orange, green, red], 400, 450, -30, 300, 64);
  yield* popAt(49.65, ar.refs[0]);
  yield* popAt(52.525, ar.refs[1]);
  yield* popAt(55.787, ar.refs[2]);
  yield* popAt(59.025, ar.refs[3]);
  yield* endAt(62.462, ar.group);

  // ========== 5. CODE ==========
  yield* at(62.462);
  yield* heading('Let’s Write Some Code', 'Store a result in a variable');
  const c = row(['let total = 10 + 5;'], [navy], 1200, 0, -100, 180, 64);
  const t = row(['total = 15'], [yellow], 600, 0, 100, 150, 64);
  (t.refs[0]().childAs<Txt>(0)!).fill(navy);
  (c.refs[0]().childAs<Txt>(0)!).fontFamily(mono);
  (c.refs[0]().childAs<Txt>(0)!).fill(yellow);
  yield* popAt(64.687, c.refs[0]);
  yield* popAt(73.0, t.refs[0]);
  yield* at(75.2);
  yield* t.group().opacity(0, 0.3);
  t.group().remove();
  yield* endAt(75.837, c.group);

  // ========== 6. COMPARISON ==========
  yield* at(75.837);
  yield* heading('Comparison Operators', 'They compare two values');
  const cm = row(['>\ngreater than', '<\nless than', '>=\ngreater or equal', '<=\nless or equal', '===\nexactly equal'],
    [blue, orange, green, red, navy], 330, 360, -60, 260, 32);
  yield* popAt(84.0, cm.refs[0]);
  yield* popAt(85.8, cm.refs[1]);
  yield* popAt(89.8, cm.refs[2]);
  yield* popAt(92.2, cm.refs[3]);
  yield* popAt(94.262, cm.refs[4]);
  yield* sayAt(99.512, 'The result is always true or false');
  yield* endAt(104.787, cm.group);
  yield* at(104.787);
  yield* heading('Let’s Check', 'total is 15');
  const q1 = row(['total >= 15'], [navy], 900, 0, -100, 180, 72);
  const r1 = row(['true'], [green], 500, 0, 100, 150, 80);
  yield* pop(q1.refs[0]);
  yield* popAt(111.3, r1.refs[0]);
  yield* at(113.0);
  yield* r1.group().opacity(0, 0.2);
  r1.group().remove();
  yield* clear(q1.group);

  // ========== 7. LOGICAL ==========
  yield* at(113.712);
  yield* heading('Logical Operators', 'They work with conditions');
  const lg = row(['AND  &&\n\nboth must\nbe true', 'OR  ||\n\nat least one\nmust be true', 'NOT  !\n\ntrue becomes false\nfalse becomes true'],
    [blue, orange, green], 500, 560, -30, 320, 40);
  yield* popAt(119.487, lg.refs[0]);
  yield* at(123.425);
  yield* pop(lg.refs[1]);
  yield* popAt(127.65, lg.refs[2]);
  yield* endAt(132.462, lg.group);

  // ========== 8. SHOPPING ==========
  yield* at(132.462);
  yield* heading('Let’s Go Shopping!', 'Add the prices, then compare');
  const shop = row(['Book\n500 rupees', 'Notebook\n150 rupees'], [blue, orange], 600, 700, -130, 180, 50);
  const sum = row(['500 + 150 = 650'], [navy], 1300, 0, 80, 150, 64);
  yield* popAt(135.125, shop.refs[0]);
  yield* popAt(138.6, shop.refs[1]);
  yield* popAt(144.387, sum.refs[0]);
  yield* sayAt(147.987, 'Is total > 600 ?');
  yield* sayAt(152.312, 'Yes!');
  yield* sayAt(153.7, 'total > 600  is  true');
  yield* at(155.55);
  yield* all(shop.group().opacity(0, 0.3), sum.group().opacity(0, 0.3), detail().opacity(0, 0.3));
  shop.group().remove();
  sum.group().remove();

  // ========== 9. QUICK CHECK ==========
  yield* at(155.9);
  yield* heading('Quick Check!', 'Let’s see what you remember');
  const quiz: [number, number, number, string, string][] = [
    [158.187, 161.35, 164.25, 'Which operator multiplies numbers?', 'The star  *'],
    [164.25, 166.95, 170.025, 'What does a comparison give us?', 'true or false'],
    [170.025, 172.525, 174.637, 'What is 20 - 8 ?', '12'],
  ];
  for (const [ask, answer, next, question, reply] of quiz) {
    const q = row([question], [blue], 1500, 0, -100, 160, 56);
    const r = row([reply], [green], 900, 0, 100, 160, 64);
    yield* popAt(ask, q.refs[0]);
    yield* popAt(answer, r.refs[0]);
    yield* at(next - 0.25);
    yield* all(q.group().opacity(0, 0.2), r.group().opacity(0, 0.2));
    q.group().remove();
    r.group().remove();
  }

  // ========== 10. YOUR TURN ==========
  yield* at(174.637);
  yield* heading('Now It’s Your Turn!', 'Try it yourself');
  const turn = row(['Choose two\nprices', 'Add them\n+', 'Is the total\n> 1000 ?'], [blue, orange, green], 500, 560, -30, 260, 48);
  yield* popAt(176.725, turn.refs[0]);
  yield* popAt(178.6, turn.refs[1]);
  yield* popAt(180.2, turn.refs[2]);
  yield* endAt(183.087, turn.group);

  // ========== 11. GOODBYE ==========
  yield* at(183.087);
  title().position([230, -120]);
  subtitle().position([230, -30]);
  yield* all(robot().opacity(1, 0.5), heading('Fantastic Work!', 'You can use operators and expressions'));
  for (const time of [186.662, 195.037]) {
    yield* at(time);
    yield* robot().position.y(-45, 0.3);
    yield* robot().position.y(-10, 0.3);
  }
  yield* at(END_TIME - 0.6);
  yield* all(robot().opacity(0, 0.5), title().opacity(0, 0.5), subtitle().opacity(0, 0.5));
  yield* at(END_TIME);
});
