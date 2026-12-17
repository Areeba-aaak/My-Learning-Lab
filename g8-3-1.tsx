import {Circle, Node, Rect, SVG, Txt, makeScene2D} from '@motion-canvas/2d';
import {Reference, all, createRef, useThread, waitFor} from '@motion-canvas/core';

// ---------------------------------------------------------------
// Grade 8 | Topic 8-3-1 | Functions
// Timings come from src/audio/grade8/g8-3-1.srt
// ---------------------------------------------------------------

// Caption lines: [start seconds, text]
const CUES: [number, string][] = [
  [0.1, "Hello, young learners!"],
  [2.662, "Welcome back to My Learning Lab."],
  [5.525, "I am Robo, your learning buddy!"],
  [8.7, "Today, we are going to learn about Functions in JavaScript."],
  [13.412, "By the end of this lesson, you will know what a function is, how to declare it, and how to call it."],
  [20.562, "Let's begin!"],
  [22.337, "Think about a washing machine."],
  [24.912, "You press one button, and it does many steps for you."],
  [29.3, "It fills the water, washes the clothes, and spins them."],
  [34.125, "A function in programming works in the same way."],
  [37.912, "A function is a block of code with a name."],
  [41.5, "It does one job, and we can use it again and again."],
  [45.875, "Why do we need functions?"],
  [48.3, "Because they save time."],
  [50.675, "We write the instructions once, and we use them whenever we need them."],
  [55.962, "Now, let's see how to make a function."],
  [59.325, "This is called declaring a function."],
  [62.437, "We start with the word function."],
  [65.262, "Then we write the name of the function."],
  [68.287, "For example, greet."],
  [70.825, "After the name, we write an open bracket and a close bracket."],
  [75.65, "Then we write an open curly bracket."],
  [78.875, "Inside the curly brackets, we write the instructions."],
  [83.437, "Here, our instruction is console dot log, open bracket, Hello in quotation marks, close bracket, semicolon."],
  [92.75, "Finally, we close the curly bracket."],
  [96.275, "Now, here is an important point."],
  [99.425, "Declaring a function does not run it."],
  [102.55, "It only teaches the computer what the function does."],
  [106.475, "To run the function, we call it."],
  [109.562, "We write the name, greet, then an open bracket, a close bracket, and a semicolon."],
  [116.412, "When we call greet, the computer goes to the function, follows its instructions, and shows Hello in the console."],
  [124.8, "And we can call it many times!"],
  [127.637, "If we call greet three times, Hello is shown three times."],
  [132.712, "Let's quickly test what we learned."],
  [135.65, "What do we do to run a function?"],
  [138.3, "Do we declare it again, call it by its name, delete it, or close it?"],
  [144, "The answer is: we call it by its name."],
  [147.712, "Now it is your turn!"],
  [149.962, "Imagine a function named sayHi."],
  [153.137, "What two steps do you need, so that it shows a message?"],
  [157.35, "Pause the video and think."],
  [159.9, "First, declare the function."],
  [162.85, "Then, call it."],
  [164.925, "Great job!"],
  [166.637, "Thank you for learning with me."],
  [169.125, "See you in the next lesson."],
  [171.65, "Goodbye!"],
];
const END_TIME = 174.2;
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
  // fade a section and the headings out together
  function* wipe(...groups: Reference<Node>[]) {
    yield* all(
      ...groups.map(g => g().opacity(0, 0.3)),
      title().opacity(0, 0.3),
      subtitle().opacity(0, 0.3),
      detail().opacity(0, 0.3),
    );
    groups.forEach(g => g().remove());
  }
  function* hop() {
    yield* robot().position.y(-45, 0.3);
    yield* robot().position.y(-10, 0.3);
  }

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

  // ========== INTRO ==========
  yield* at(T(1));
  yield* all(robot().opacity(1, 0.8), robot().position.x(-520, 1.0));
  yield* at(T(2));
  title().position([230, -120]);
  subtitle().position([230, -30]);
  yield* heading('Welcome to My Learning Lab!', 'Functions');
  yield* at(T(3));
  yield* hop();
  yield* at(T(5) - 0.35);
  yield* all(robot().opacity(0, 0.3), title().opacity(0, 0.3), subtitle().opacity(0, 0.3));
  title().position([0, -390]);
  subtitle().position([0, -315]);

  // ========== GOALS ==========
  yield* at(T(5));
  yield* heading('What You Will Learn', 'By the end of this lesson');
  const goals = row(["What a\nfunction is", "How to\ndeclare it", "How to\ncall it"],
    [blue, orange, green], 500, 560, -30, 230, 44);
  yield* popAt(T(5) + 2.9, goals.refs[0]);
  yield* popAt(T(5) + 4.1, goals.refs[1]);
  yield* popAt(T(5) + 5.5, goals.refs[2]);
  yield* endAt(T(6), goals.group);
  yield* at(T(6));
  robot().x(0);
  yield* robot().opacity(1, 0.3);
  yield* hop();
  yield* at(T(7) - 0.3);
  yield* robot().opacity(0, 0.25);
  robot().x(-520);

  // ========== WASHING MACHINE ==========
  yield* at(T(7));
  yield* heading('A Washing Machine', 'One button, many steps');
  const wm1 = row(['Press ONE button'], [orange], 900, 0, -150, 110, 50);
  const wm2 = row(['Fill water', 'Wash clothes', 'Spin'], [blue, green, orange], 420, 480, 40, 150, 44);
  yield* popAt(T(8) + 1.2, wm1.refs[0]);
  yield* popAt(T(9) + 0.2, wm2.refs[0]);
  yield* popAt(T(9) + 1.6, wm2.refs[1]);
  yield* popAt(T(9) + 3.3, wm2.refs[2]);
  yield* sayAt(T(10), 'A function works the same way!');
  yield* at(T(11) - 0.35);
  yield* wipe(wm1.group, wm2.group);

  // ========== WHAT IS A FUNCTION ==========
  yield* at(T(11));
  yield* heading('What is a Function?', 'A block of code with a name');
  const fn = row(['A block\nof code', 'With a\nname'], [blue, orange], 600, 700, -60, 240, 56);
  yield* popAt(T(11) + 1.2, fn.refs[0]);
  yield* popAt(T(11) + 2.8, fn.refs[1]);
  yield* sayAt(T(12), 'One job  •  use it again and again');
  yield* sayAt(T(13), 'Why use functions?');
  yield* sayAt(T(14), 'They save time!');
  yield* sayAt(T(15), 'Write once, use many times');
  yield* at(T(16) - 0.35);
  yield* wipe(fn.group);

  // ========== DECLARING ==========
  yield* at(T(16));
  yield* heading('Declaring a Function', 'Write the steps once');
  const f = codePanel(5);
  yield* at(T(18));
  f.show(0, 'function');
  yield* all(f.light(green, 0), say('Start with the word:  function'));
  yield* at(T(19));
  f.show(0, 'function greet');
  yield* say('Then the name:  greet');
  yield* at(T(21));
  f.show(0, 'function greet()');
  yield* say('Add brackets  ( )');
  yield* at(T(22));
  f.show(0, 'function greet() {');
  yield* say('Open curly bracket  {');
  yield* sayAt(T(23), 'The instructions go inside');
  yield* at(T(24));
  f.show(1, '    console.log("Hello");');
  yield* all(f.light(green, 1), say('Our instruction: show Hello'));
  yield* at(T(25));
  f.show(2, '}');
  yield* all(f.light(green, 2), say('Close the curly bracket'));
  yield* at(T(26));
  yield* all(f.light(yellow), say('Important point!'));
  yield* sayAt(T(27), 'Declaring does NOT run it');
  yield* sayAt(T(28), 'It only teaches the computer');

  // ========== CALLING ==========
  yield* at(T(29));
  yield* heading('Calling a Function', 'Use its name');
  yield* at(T(30));
  f.show(4, 'greet();');
  yield* all(f.light(green, 4), say('Call it:  greet();'));
  yield* at(T(31));
  const o = output('CONSOLE:  Hello', blue);
  yield* all(pop(o.refs[0]), f.light(green, 1), say('It runs and shows Hello'));
  yield* sayAt(T(32), 'Call it many times!');
  yield* at(T(33));
  f.show(4, 'greet(); greet(); greet();');
  yield* all(f.light(green, 4), say('Three calls  →  three Hellos'));
  const shown = o.refs[0]().childAs<Txt>(0)!;
  yield* at(T(33) + 2.5);
  shown.text('CONSOLE:  Hello  Hello  Hello');
  yield* at(T(34) - 0.35);
  yield* wipe(f.group, o.group);

  // ========== QUICK CHECK ==========
  yield* at(T(34));
  yield* heading('Quick Check!', 'Let’s see what you remember');
  const q = row(['What do we do to run a function?'], [blue], 1500, 0, -130, 140, 50);
  const opts = row(['Declare it\nagain', 'Call it by\nits name', 'Delete it', 'Close it'],
    [blue, blue, blue, blue], 380, 440, 70, 170, 42);
  yield* popAt(T(35), q.refs[0]);
  yield* at(T(36));
  yield* all(...opts.refs.map(r => pop(r)));
  yield* at(T(37));
  yield* all(
    opts.refs[1]().fill(green, 0.3),
    opts.refs[0]().opacity(0.35, 0.3),
    opts.refs[2]().opacity(0.35, 0.3),
    opts.refs[3]().opacity(0.35, 0.3),
  );
  yield* at(T(38) - 0.35);
  yield* wipe(q.group, opts.group);

  // ========== YOUR TURN ==========
  yield* at(T(38));
  yield* heading('Now It’s Your Turn!', 'A function named sayHi');
  const turn = row(['Step 1\n?', 'Step 2\n?'], [blue, orange], 650, 800, -40, 260, 60);
  yield* popAt(T(40) + 1.0, turn.refs[0]);
  yield* popAt(T(40) + 2.6, turn.refs[1]);
  yield* at(T(42));
  turn.refs[0]().childAs<Txt>(0)!.text('Step 1\nDeclare it');
  yield* turn.refs[0]().fill(green, 0.3);
  yield* at(T(43));
  turn.refs[1]().childAs<Txt>(0)!.text('Step 2\nCall it');
  yield* turn.refs[1]().fill(green, 0.3);
  yield* at(T(44) - 0.35);
  yield* wipe(turn.group);

  // ========== GOODBYE ==========
  yield* at(T(44));
  title().position([230, -120]);
  subtitle().position([230, -30]);
  yield* all(robot().opacity(1, 0.5), heading('Great Job!', 'You can declare and call functions'));
  yield* at(T(45));
  yield* hop();
  yield* at(T(47));
  yield* hop();
  yield* at(END_TIME - 0.6);
  yield* all(robot().opacity(0, 0.5), title().opacity(0, 0.5), subtitle().opacity(0, 0.5));
  yield* at(END_TIME);
});
