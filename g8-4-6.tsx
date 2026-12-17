import {Circle, Layout, Node, Rect, SVG, Txt, makeScene2D} from '@motion-canvas/2d';
import {Reference, all, createRef, useThread, waitFor} from '@motion-canvas/core';

// ---------------------------------------------------------------
// Grade 8 | Topic 8-4-6 | Debugging and Testing JavaScript Programs
// Timings come from src/audio/grade8/g8-4-6.srt
// ---------------------------------------------------------------

// Caption lines: [start seconds, text]
const CUES: [number, string][] = [
  [0.1, 'Hello, young programmers!'],
  [2.875, 'Welcome back to My Learning Lab.'],
  [5.737, 'I am Robo, your learning buddy!'],
  [8.912, "Today's lesson is: Debugging and Testing JavaScript Programs."],
  [14.362, 'By the end of this lesson, you will be able to explain what debugging is, name common errors, and describe how testing improves a program.'],
  [24.387, "Let's begin!"],
  [26.162, 'Every programmer makes mistakes.'],
  [29.25, 'Even experts!'],
  [31.275, 'What matters is how we find and fix them.'],
  [34.825, 'Debugging means finding and correcting errors in a program.'],
  [39.5, 'There are three common kinds of errors.'],
  [42.912, 'First, a syntax error.'],
  [45.787, 'The code breaks a writing rule, like a missing bracket or quotation mark.'],
  [51.325, 'The program cannot run.'],
  [53.812, 'Second, a runtime error.'],
  [56.762, 'The program starts, but something goes wrong while it is running.'],
  [61.775, 'Third, a logical error.'],
  [64.537, 'The program runs, but gives the wrong answer.'],
  [68.55, 'Imagine a calculator that should add numbers, but it subtracts.'],
  [73.825, 'There is no error message.'],
  [76.412, 'The answer is simply wrong.'],
  [79.05, 'That is a logical error.'],
  [81.625, 'How do we find it?'],
  [83.55, 'By testing.'],
  [85.325, 'Testing means trying a program with different inputs, and checking if the results are correct.'],
  [92.05, 'We test the calculator with two and three.'],
  [95.7, 'We expect five.'],
  [97.875, 'But it shows minus one.'],
  [100.412, 'So we know there is a mistake.'],
  [103.125, 'To help us, we use the browser console and developer tools.'],
  [108.15, 'They show error messages, and the output of our code.'],
  [112.462, 'After fixing the mistake, we run the program again, and check that the problem is gone.'],
  [118.912, "Let's do a quick check!"],
  [121.2, 'What does debugging mean?'],
  [123.525, "That's right, finding and fixing errors!"],
  [127.287, 'Which error gives a wrong answer, with no message?'],
  [131.325, 'Excellent, a logical error!'],
  [134.375, 'What do we do after fixing a mistake?'],
  [137.537, 'Yes, we test again!'],
  [140.187, "Now it's your turn!"],
  [142.275, 'A program should add two numbers, but shows the wrong result.'],
  [147.212, 'How would you test it, and find the mistake?'],
  [150.837, 'Congratulations, young programmers!'],
  [154.512, 'You have finished all the lessons of Grade 8 JavaScript.'],
  [159.037, 'Keep practising, and keep building.'],
  [162.412, 'I am so proud of you.'],
  [164.95, 'Bye!'],
];
const END_TIME = 167.4;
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

// Cards: break text into lines and shrink it so every word stays inside its box.
function charWidth(ch: string, size: number) {
  if (ch === ' ') return 0.3 * size;
  if (ch === ch.toUpperCase() && ch !== ch.toLowerCase()) return 0.74 * size;
  if (ch >= '0' && ch <= '9') return 0.64 * size;
  return 0.62 * size;
}
function textWidth(text: string, size: number) {
  let total = 0;
  for (const ch of text) total += charWidth(ch, size);
  return total;
}
function fitText(label: string, maxWidth: number, size: number) {
  const lines: string[] = [];
  for (const paragraph of label.split('\n')) {
    let current = '';
    for (const word of paragraph.split(' ')) {
      const attempt = current === '' ? word : current + ' ' + word;
      if (current !== '' && textWidth(attempt, size) > maxWidth) {
        lines.push(current);
        current = word;
      } else {
        current = attempt;
      }
    }
    lines.push(current);
  }
  return lines.join('\n');
}
function fitCard(label: string, w: number, h: number, size: number) {
  let s = size;
  for (;;) {
    const text = fitText(label, w - 70, s);
    const rows = text.split('\n').length;
    if (rows * s * 1.3 <= h - 30 || s <= 22) return {text, size: s};
    s -= 2;
  }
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
    const fit = fitCard(label, w, h, size);
    return (
      <Rect ref={ref} x={x} y={y} width={w} height={h} radius={28} fill={color} opacity={0} scale={0.85}>
        <Txt text={fit.text} fontSize={fit.size} fontWeight={800} fontFamily={font}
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
  yield* heading('Welcome to My Learning Lab!', 'Debugging and Testing JavaScript Programs');
  yield* at(T(3));
  yield* hop();
  yield* at(T(5) - 0.35);
  yield* all(robot().opacity(0, 0.3), title().opacity(0, 0.3), subtitle().opacity(0, 0.3));
  title().position([0, -390]);
  subtitle().position([0, -315]);

  // ========== GOALS ==========
  yield* at(T(5));
  yield* heading('What You Will Learn', 'By the end of this lesson');
  const goals = row(["Explain what\ndebugging is", "Name common\nerrors", "Describe how\ntesting helps"],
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

  // ========== MISTAKES ==========
  yield* at(T(7));
  yield* heading('Everyone Makes Mistakes', 'Even experts');
  const mk = row(['Every programmer\nmakes mistakes', 'Even experts!'], [blue, orange], 600, 750, -40, 260, 52);
  yield* popAt(T(7), mk.refs[0]);
  yield* popAt(T(8), mk.refs[1]);
  yield* sayAt(T(9), 'What matters: find and fix them');
  yield* at(T(10) - 0.35);
  yield* drop(mk.group);

  yield* at(T(10));
  yield* heading('Debugging', 'Finding and correcting errors');
  const db = row(['DEBUGGING\n=  finding and fixing\nerrors in a program'], [orange], 900, 0, -40, 300, 56);
  yield* pop(db.refs[0]);
  yield* at(T(11) - 0.35);
  yield* drop(db.group);

  // ========== THREE ERRORS ==========
  yield* at(T(11));
  yield* heading('Three Kinds of Errors', 'Common mistakes');
  const er = row(['SYNTAX\nerror', 'RUNTIME\nerror', 'LOGICAL\nerror'], [red, orange, blue], 450, 520, -60, 260, 56);
  yield* popAt(T(12), er.refs[0]);
  yield* sayAt(T(13), 'Breaks a writing rule, like a missing bracket');
  yield* sayAt(T(14), 'The program cannot run');
  yield* at(T(15));
  yield* detail().opacity(0, 0.2);
  yield* pop(er.refs[1]);
  yield* sayAt(T(16), 'Goes wrong while the program is running');
  yield* at(T(17));
  yield* detail().opacity(0, 0.2);
  yield* pop(er.refs[2]);
  yield* sayAt(T(18), 'Runs, but gives the wrong answer');
  yield* at(T(19) - 0.35);
  yield* drop(er.group);

  // ========== CALCULATOR ==========
  yield* at(T(19));
  yield* heading('A Calculator Example', 'It should add, but it subtracts');
  detail().y(262);
  const c = codePanel(3);
  yield* at(T(19) + 0.3);
  c.show(0, 'function add(a, b) {');
  c.show(1, '    return a - b;');
  c.show(2, '}');
  yield* at(T(19) + 3.5);
  yield* c.light(red, 1);
  yield* sayAt(T(20), 'There is no error message');
  yield* sayAt(T(21), 'The answer is simply wrong');
  yield* at(T(22));
  yield* detail().opacity(0, 0.2);
  const le = row(['LOGICAL ERROR'], [red], 900, 0, 150, 96, 52);
  yield* pop(le.refs[0]);
  yield* at(T(23) - 0.35);
  yield* drop(c.group, le.group);
  detail().y(255);

  // ========== TESTING ==========
  yield* at(T(23));
  yield* heading('How Do We Find It?', 'By testing');
  const ts = row(['TESTING\ntry different inputs and\ncheck the results'], [green], 900, 0, -40, 300, 54);
  yield* popAt(T(24), ts.refs[0]);
  yield* at(T(26) - 0.35);
  yield* drop(ts.group);

  yield* at(T(26));
  yield* heading('Test the Calculator', 'We expect 5');
  const tt = row(['add(2, 3)', 'Expected:  5', 'Result:  -1'], [navy, green, red], 450, 520, -40, 220, 54);
  yield* popAt(T(26) + 0.3, tt.refs[0]);
  yield* popAt(T(27), tt.refs[1]);
  yield* popAt(T(28), tt.refs[2]);
  yield* sayAt(T(29), 'So we know there is a mistake');
  yield* at(T(30) - 0.35);
  yield* drop(tt.group);

  // ========== TOOLS ==========
  yield* at(T(30));
  yield* heading('Browser Tools', 'Console and developer tools');
  const tl = row(['Browser\nconsole', 'Error\nmessages', 'Output of\nour code'], [blue, red, green], 450, 520, -40, 260, 52);
  yield* popAt(T(30) + 2.5, tl.refs[0]);
  yield* popAt(T(31), tl.refs[1]);
  yield* popAt(T(31) + 2.4, tl.refs[2]);
  yield* at(T(32) - 0.35);
  yield* drop(tl.group);

  yield* at(T(32));
  yield* heading('After Fixing', 'Check that the problem is gone');
  const fx = row(['Fix the\nmistake', 'Run the\nprogram again', 'Problem\ngone'], [orange, blue, green], 450, 520, -40, 260, 52);
  yield* popAt(T(32) + 0.5, fx.refs[0]);
  yield* popAt(T(32) + 2.5, fx.refs[1]);
  yield* popAt(T(32) + 4.5, fx.refs[2]);
  yield* at(T(33) - 0.35);
  yield* drop(fx.group);

  // ========== QUICK CHECK ==========
  yield* at(T(33));
  yield* heading('Quick Check!', 'Let’s see what you remember');
  const quiz: [number, string, string][] = [[34, "What does debugging mean?", "Finding and fixing errors"], [36, "Which error gives a wrong answer, with no message?", "A logical error"], [38, "What do we do after fixing a mistake?", "We test again"]];
  for (const [n, question, reply] of quiz) {
    const q = row([question], [blue], 1500, 0, -100, 160, 50);
    const r = row([reply], [green], 1100, 0, 100, 160, 56);
    yield* popAt(T(n), q.refs[0]);
    yield* popAt(T(n + 1), r.refs[0]);
    yield* at(T(n + 2) - 0.3);
    yield* drop(q.group, r.group);
  }

  // ========== YOUR TURN ==========
  yield* at(T(40));
  yield* heading('Now It’s Your Turn!', "Test and find the mistake");
  const tn = row(["Test with\ndifferent inputs", "Compare with the\nexpected result", "Find and fix\nthe mistake"], [blue, orange, green], 450, 520, -40, 260, 48);
  yield* popAt(T(41) + 1.0, tn.refs[0]);
  yield* popAt(T(42) + 0.2, tn.refs[1]);
  yield* popAt(T(42) + 2.0, tn.refs[2]);
  yield* at(T(43) - 0.35);
  yield* drop(tn.group);

  // ========== GOODBYE ==========
  yield* at(T(43));
  title().position([230, -120]);
  subtitle().position([230, -30]);
  yield* all(robot().opacity(1, 0.5), heading('Congratulations!', "Grade 8 JavaScript complete!"));
  yield* at(T(44));
  yield* hop();
  yield* at(T(47));
  yield* hop();
  yield* at(END_TIME - 0.6);
  yield* all(robot().opacity(0, 0.5), title().opacity(0, 0.5), subtitle().opacity(0, 0.5));
  yield* at(END_TIME);
});
