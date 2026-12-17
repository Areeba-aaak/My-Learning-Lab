import {Circle, Layout, Node, Rect, SVG, Txt, makeScene2D} from '@motion-canvas/2d';
import {Reference, all, createRef, useThread, waitFor} from '@motion-canvas/core';

// ---------------------------------------------------------------
// Grade 8 | Topic 8-1-2 | Writing Your First JavaScript Program
// Timings come from src/audio/grade8/g8-1-2.srt
// ---------------------------------------------------------------

// Caption lines: [start seconds, text]
const CUES: [number, string][] = [
  [0.1, 'Hello, young programmers!'],
  [2.875, 'Welcome back to My Learning Lab.'],
  [5.737, 'I am Robo, your learning buddy!'],
  [8.912, "Today's lesson is: Writing Your First JavaScript Program."],
  [13.825, 'By the end of this lesson, you will be able to show a message on the screen, write more than one line of code, and fix a simple mistake.'],
  [23.187, "Let's begin!"],
  [24.962, 'A JavaScript program is a set of instructions.'],
  [29.087, 'The browser, or another JavaScript environment, follows these instructions one by one, from top to bottom.'],
  [37.4, 'Our first instruction is called console.log.'],
  [41.55, 'It tells the computer to show a message.'],
  [44.85, 'The place where the message appears is called the console.'],
  [48.937, 'Here is our first line of code.'],
  [51.85, 'We write console.log, then round brackets.'],
  [56.287, 'Inside the brackets, we write our message inside quotation marks.'],
  [61.7, 'At the end, we add a semicolon.'],
  [65.05, "Let's write the message: Hello World."],
  [68.462, 'When we run this code, the console shows: Hello World.'],
  [73.45, 'Congratulations!'],
  [75.687, 'That is your first program.'],
  [78.325, "Now let's look at each part."],
  [80.887, 'The words console.log are the command.'],
  [84.525, 'They tell the computer what to do.'],
  [87.337, 'The round brackets hold the thing we want to show.'],
  [91.175, 'The quotation marks tell the computer that this is text.'],
  [95.587, 'Text in programming is called a string.'],
  [98.937, 'The semicolon marks the end of the instruction.'],
  [102.587, "Next, let's write two lines of code."],
  [106.2, 'The first line shows the word Hello.'],
  [109.375, 'The second line shows the word Student.'],
  [112.725, 'The computer runs the first line, and Hello appears.'],
  [117.262, 'Then it runs the second line, and Student appears below it.'],
  [121.95, 'So each console.log shows its message on a new line.'],
  [126.737, 'Now, what happens if we make a mistake?'],
  [130.187, 'Look at this code.'],
  [132.137, 'We opened the quotation marks, but we forgot to close them.'],
  [136.912, 'The computer cannot understand it, so it shows a syntax error.'],
  [141.987, 'A syntax error means we broke a writing rule of the language.'],
  [146.762, 'To fix it, we add the closing quotation mark.'],
  [151.0, 'Now the program runs again!'],
  [153.787, 'Mistakes are normal.'],
  [156.05, 'Every programmer makes them.'],
  [158.762, 'Just read your code carefully and check your spelling, brackets and quotation marks.'],
  [165.075, "Let's do a quick check!"],
  [167.362, 'Which command shows a message in the console?'],
  [170.787, "That's right, console.log!"],
  [174.0, 'What do we put around text?'],
  [176.512, 'Excellent, quotation marks!'],
  [179.65, 'If we write two console.log lines, how many lines of output do we get?'],
  [185.6, 'Yes, two!'],
  [187.512, "Now it's your turn!"],
  [189.6, 'Write a program with three console.log statements.'],
  [194.212, 'Show your name, your grade, and your favourite subject.'],
  [198.912, 'Fantastic work, young programmers!'],
  [202.487, 'You have written your first JavaScript program.'],
  [206.225, "Keep practising, and I'll see you in the next lesson."],
  [210.4, 'Bye!'],
];
const END_TIME = 212.6;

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
      caption().text(text);
      captionBar().opacity(0.92);
    }
    yield* at(211.8);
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
  // one line of code made of separate pieces, so each piece can be shown or coloured
  function codeLine(refs: Reference<Txt>[], pieces: string[], y: number, size = 64) {
    return (
      <Layout layout y={y}>
        {pieces.map((piece, i) => (
          <Txt ref={refs[i]} text={piece} fontFamily={mono} fontSize={size}
            fontWeight={800} fill={yellow} />
        ))}
      </Layout>
    );
  }
  const makeRefs = (n: number) => Array.from({length: n}, () => createRef<Txt>());
  const PIECES = ['console.log', '(', '"', 'Hello World', '"', ')', ';'];

  // ========== 1. INTRO ==========
  yield* at(0.1);
  yield* all(robot().opacity(1, 0.8), robot().position.x(-520, 1.0));
  yield* at(2.875);
  title().position([230, -120]);
  subtitle().position([230, -30]);
  yield* heading('Welcome to My Learning Lab!', 'Writing Your First JavaScript Program');
  yield* at(5.737);
  yield* robot().position.y(-45, 0.35);
  yield* robot().position.y(-10, 0.35);
  yield* at(13.4);
  yield* all(robot().opacity(0, 0.3), title().opacity(0, 0.3), subtitle().opacity(0, 0.3));
  title().position([0, -390]);
  subtitle().position([0, -315]);

  // ========== 2. GOALS ==========
  yield* at(13.825);
  const goals = createRef<Node>();
  const g1 = createRef<Rect>(), g2 = createRef<Rect>(), g3 = createRef<Rect>();
  view.add(
    <Node ref={goals}>
      {card(g1, -560, -30, 500, 230, blue, 'Show a message\non the screen')}
      {card(g2, 0, -30, 500, 230, orange, 'Write more than\none line of code')}
      {card(g3, 560, -30, 500, 230, green, 'Fix a simple\nmistake')}
    </Node>,
  );
  yield* heading('What You Will Learn', 'By the end of this lesson');
  yield* at(16.5);
  yield* pop(g1);
  yield* at(19);
  yield* pop(g2);
  yield* at(21.5);
  yield* pop(g3);
  yield* at(22.8);
  yield* clear(goals);
  yield* at(23.187);
  robot().x(0);
  yield* robot().opacity(1, 0.3);
  yield* robot().position.y(-60, 0.3);
  yield* robot().position.y(-10, 0.3);
  yield* at(24.6);
  yield* robot().opacity(0, 0.25);
  robot().x(-520);

  // ========== 3. WHAT IS A PROGRAM ==========
  yield* at(24.962);
  const prog = createRef<Node>();
  const s1 = createRef<Rect>(), s2 = createRef<Rect>(), s3 = createRef<Rect>();
  view.add(
    <Node ref={prog}>
      {card(s1, 0, -180, 700, 110, blue, '1.  First instruction')}
      {card(s2, 0, -40, 700, 110, blue, '2.  Second instruction')}
      {card(s3, 0, 100, 700, 110, blue, '3.  Third instruction')}
    </Node>,
  );
  yield* heading('A JavaScript Program', 'A set of instructions');
  yield* pop(s1);
  yield* pop(s2);
  yield* pop(s3);
  yield* at(31.5);
  yield* say('One by one, from top to bottom');
  for (const [time, step] of [[32.5, s1], [34, s2], [35.5, s3]] as const) {
    yield* at(time);
    yield* step().fill(green, 0.3);
  }
  yield* at(37.0);
  yield* clear(prog);

  // ========== 4. console.log ==========
  yield* at(37.4);
  const intro = createRef<Node>();
  const cmd = createRef<Rect>(), screen = createRef<Rect>();
  view.add(
    <Node ref={intro}>
      {card(cmd, -430, -30, 700, 260, navy, 'console.log()', 72, yellow, mono)}
      {card(screen, 430, -30, 700, 260, blue, 'CONSOLE\nHi there!', 54)}
    </Node>,
  );
  yield* heading('Our First Instruction', 'console.log');
  yield* pop(cmd);
  yield* at(41.55);
  yield* say('It tells the computer to show a message');
  yield* at(44.85);
  yield* pop(screen);
  yield* say('Messages appear in the console');
  yield* at(48.6);
  yield* clear(intro);

  // ========== 5. FIRST LINE ==========
  yield* at(48.937);
  const first = createRef<Node>();
  const code = createRef<Rect>(), out = createRef<Rect>();
  const p = makeRefs(7);
  view.add(
    <Node ref={first}>
      <Rect ref={code} y={-130} width={1300} height={170} radius={28} fill={navy}>
        {codeLine(p, PIECES, 0)}
      </Rect>
      {card(out, 0, 90, 1300, 180, blue, 'CONSOLE\nHello World', 52)}
    </Node>,
  );
  p.forEach(piece => piece().opacity(0));
  yield* heading('Our First Line of Code', "Let's build it piece by piece");
  yield* at(52.8);
  yield* p[0]().opacity(1, 0.3);
  yield* at(54.6);
  yield* all(p[1]().opacity(1, 0.3), p[5]().opacity(1, 0.3));
  yield* at(58.5);
  yield* all(p[2]().opacity(1, 0.3), p[4]().opacity(1, 0.3));
  yield* say('Quotation marks go around the message');
  yield* at(63.0);
  yield* p[6]().opacity(1, 0.3);
  yield* say('A semicolon goes at the end');
  yield* at(66.8);
  yield* p[3]().opacity(1, 0.5);
  yield* say('Our message: Hello World');
  yield* at(71.0);
  yield* all(pop(out), say('Run the code!'));
  yield* at(73.45);
  yield* say('Congratulations! Your first program!');
  yield* at(78.0);
  yield* all(out().opacity(0, 0.3), detail().opacity(0, 0.3));

  // ========== 6. EACH PART (same code stays on screen) ==========
  yield* heading('Look at Each Part', 'What does each part do?');
  yield* code().y(-40, 0.4);
  function* light(ids: number[], text: string) {
    yield* all(...p.map((piece, i) => piece().fill(ids.includes(i) ? red : white, 0.25)));
    yield* say(text);
  }
  yield* at(80.887);
  yield* light([0], 'console.log  =  the command');
  yield* at(84.525);
  yield* say('It tells the computer what to do');
  yield* at(87.337);
  yield* light([1, 5], '( )  round brackets hold what we want to show');
  yield* at(91.175);
  yield* light([2, 4], '" "  quotation marks mean: this is text');
  yield* at(95.587);
  yield* light([2, 3, 4], 'Text is called a string');
  yield* at(98.937);
  yield* light([6], ';  the semicolon ends the instruction');
  yield* at(102.2);
  yield* clear(first);

  // ========== 7. TWO LINES ==========
  yield* at(102.587);
  const two = createRef<Node>();
  const box = createRef<Rect>(), con = createRef<Rect>();
  const l1 = makeRefs(1), l2 = makeRefs(1);
  const o1 = createRef<Txt>(), o2 = createRef<Txt>();
  view.add(
    <Node ref={two}>
      <Rect ref={box} y={-120} width={1300} height={220} radius={28} fill={navy}>
        {codeLine(l1, ['console.log("Hello");'], -45, 56)}
        {codeLine(l2, ['console.log("Student");'], 45, 56)}
      </Rect>
      <Rect ref={con} y={100} width={1300} height={180} radius={28} fill={blue}>
        <Txt x={-520} y={-55} text="CONSOLE" fontSize={34} fontWeight={800} fill={white} />
        <Txt ref={o1} y={-20} text="Hello" fontSize={52} fontWeight={800} fill={white} opacity={0} />
        <Txt ref={o2} y={45} text="Student" fontSize={52} fontWeight={800} fill={white} opacity={0} />
      </Rect>
    </Node>,
  );
  l1[0]().opacity(0);
  l2[0]().opacity(0);
  yield* heading('Two Lines of Code', 'The computer runs them in order');
  yield* at(106.2);
  yield* l1[0]().opacity(1, 0.4);
  yield* at(109.375);
  yield* l2[0]().opacity(1, 0.4);
  yield* at(112.725);
  yield* l1[0]().fill(green, 0.3);
  yield* at(115.2);
  yield* o1().opacity(1, 0.4);
  yield* at(117.262);
  yield* all(l1[0]().fill(yellow, 0.3), l2[0]().fill(green, 0.3));
  yield* at(119.6);
  yield* o2().opacity(1, 0.4);
  yield* at(121.95);
  yield* say('Each console.log shows its message on a new line');
  yield* at(126.4);
  yield* clear(two);

  // ========== 8. MISTAKE AND FIX ==========
  yield* at(126.737);
  const bug = createRef<Node>();
  const bad = createRef<Rect>(), result = createRef<Rect>();
  const b = makeRefs(3);
  view.add(
    <Node ref={bug}>
      <Rect ref={bad} y={-130} width={1300} height={170} radius={28} fill={navy} opacity={0}>
        {codeLine(b, ['console.log("Hello', '"', ');'], 0)}
      </Rect>
      {card(result, 0, 90, 1300, 180, red, 'SyntaxError', 60)}
    </Node>,
  );
  b[1]().opacity(0);
  yield* heading('Oops! A Mistake', 'What happens now?');
  yield* at(130.187);
  yield* bad().opacity(1, 0.4);
  yield* at(132.137);
  yield* say('The closing quotation mark is missing');
  yield* at(138.5);
  yield* pop(result);
  yield* at(141.987);
  yield* say('Syntax error = we broke a writing rule');
  yield* at(146.762);
  yield* say('Add the closing quotation mark');
  b[1]().fill(green);
  yield* b[1]().opacity(1, 0.6);
  yield* at(151.0);
  result().childAs<Txt>(0)!.text('CONSOLE\nHello');
  yield* all(result().fill(green, 0.4), say('Now the program runs again!'));
  yield* at(153.5);
  yield* clear(bug);

  // mistakes are normal
  yield* at(153.787);
  const tips = createRef<Node>();
  const t1 = createRef<Rect>(), t2 = createRef<Rect>(), t3 = createRef<Rect>();
  view.add(
    <Node ref={tips}>
      {card(t1, -560, -30, 500, 230, blue, 'Check your\nspelling', 48)}
      {card(t2, 0, -30, 500, 230, orange, 'Check your\nbrackets ( )', 48)}
      {card(t3, 560, -30, 500, 230, green, 'Check your\nquotes " "', 48)}
    </Node>,
  );
  yield* heading('Mistakes Are Normal', 'Every programmer makes them');
  yield* at(160.3);
  yield* pop(t1);
  yield* at(161.8);
  yield* pop(t2);
  yield* at(163.3);
  yield* pop(t3);
  yield* at(164.8);
  yield* clear(tips);

  // ========== 9. QUICK CHECK ==========
  yield* at(165.075);
  yield* heading('Quick Check!', 'Let’s see what you remember');
  const quiz: [number, number, string, string][] = [
    [167.362, 170.787, 'Which command shows a message?', 'console.log'],
    [174.0, 176.512, 'What do we put around text?', 'Quotation marks  " "'],
    [179.65, 185.6, 'Two console.log lines. How many output lines?', 'Two!'],
  ];
  for (const [askAt, answerAt, question, answer] of quiz) {
    const group = createRef<Node>();
    const q = createRef<Rect>(), a = createRef<Rect>();
    view.add(
      <Node ref={group}>
        {card(q, 0, -100, 1500, 160, blue, question, 52)}
        {card(a, 0, 100, 1500, 160, green, answer, 64)}
      </Node>,
    );
    yield* at(askAt);
    yield* pop(q);
    yield* at(answerAt);
    yield* pop(a);
    yield* waitFor(1.2);
    yield* group().opacity(0, 0.25);
    group().remove();
  }
  yield* all(title().opacity(0, 0.2), subtitle().opacity(0, 0.2));

  // ========== 10. YOUR TURN ==========
  yield* at(187.512);
  const turn = createRef<Node>();
  const sheet = createRef<Rect>();
  const n1 = makeRefs(1), n2 = makeRefs(1), n3 = makeRefs(1);
  view.add(
    <Node ref={turn}>
      <Rect ref={sheet} y={-30} width={1500} height={330} radius={28} fill={navy} opacity={0}>
        {codeLine(n1, ['console.log("Your name");'], -90, 52)}
        {codeLine(n2, ['console.log("Your grade");'], 0, 52)}
        {codeLine(n3, ['console.log("Your favourite subject");'], 90, 52)}
      </Rect>
    </Node>,
  );
  yield* heading("Now It's Your Turn!", 'Write three console.log statements');
  yield* at(189.6);
  yield* sheet().opacity(1, 0.4);
  yield* at(194.212);
  yield* n1[0]().fill(green, 0.3);
  yield* at(195.7);
  yield* n2[0]().fill(green, 0.3);
  yield* at(197.0);
  yield* n3[0]().fill(green, 0.3);
  yield* at(198.5);
  yield* clear(turn);

  // ========== 11. GOODBYE ==========
  yield* at(198.912);
  title().position([230, -120]);
  subtitle().position([230, -30]);
  yield* all(robot().opacity(1, 0.5), heading('Fantastic Work!', 'You wrote your first program'));
  for (const time of [202.487, 210.4]) {
    yield* at(time);
    yield* robot().position.y(-45, 0.3);
    yield* robot().position.y(-10, 0.3);
  }
  yield* at(END_TIME - 0.6);
  yield* all(robot().opacity(0, 0.5), title().opacity(0, 0.5), subtitle().opacity(0, 0.5));
  yield* at(END_TIME);
});
