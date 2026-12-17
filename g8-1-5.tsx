import {Circle, Layout, Node, Rect, SVG, Txt, makeScene2D} from '@motion-canvas/2d';
import {Reference, all, createRef, useThread, waitFor} from '@motion-canvas/core';

// ---------------------------------------------------------------
// Grade 8 | Topic 8-1-5 | Getting Input and Displaying Output
// Timings come from src/audio/grade8/g8-1-5.srt
// ---------------------------------------------------------------

// Caption lines: [start seconds, text]
const CUES: [number, string][] = [
  [0.1, 'Hello, young programmers!'],
  [2.875, 'Welcome back to My Learning Lab.'],
  [5.737, 'I am Robo, your learning buddy!'],
  [8.912, "Today's lesson is: Getting Input and Displaying Output."],
  [13.625, 'By the end of this lesson, you will be able to explain input and output, ask the user for information, and show the result.'],
  [22.625, "Let's begin!"],
  [24.4, 'First, what is input?'],
  [27.062, 'Input is information that we give to a program.'],
  [30.9, 'And what is output?'],
  [32.975, 'Output is the information or result that the program gives back.'],
  [37.837, 'For example, when you type your name, that is input.'],
  [42.4, 'When the screen says hello to you, that is output.'],
  [46.587, 'In a web browser, we can ask for input using prompt().'],
  [51.262, 'prompt() opens a small box with a question.'],
  [54.85, 'The user types an answer, and presses OK.'],
  [58.887, "Let's write some code."],
  [61.112, 'We create a variable called name, and we use prompt() to ask: Enter your name.'],
  [67.15, 'Whatever the user types is stored inside the variable.'],
  [71.462, 'Now we show the output.'],
  [73.837, 'We use console.log to write Hello, followed by the name.'],
  [78.862, 'The plus sign joins the two pieces of text together.'],
  [83.287, 'So if the user types Sara, the console shows: Hello Sara.'],
  [88.712, 'There is another way to show output.'],
  [91.737, 'It is called alert().'],
  [93.887, 'alert() shows a message in a popup box on the screen.'],
  [98.075, 'So remember: prompt() asks for information.'],
  [102.15, 'console.log writes in the console.'],
  [105.675, 'And alert() shows a popup message.'],
  [108.725, 'Together, input and output let a program talk with its user.'],
  [113.825, "Let's do a quick check!"],
  [116.112, 'What do we call information given to a program?'],
  [119.725, "That's right, input!"],
  [122.162, 'Which function asks the user a question?'],
  [125.575, 'Excellent, prompt()!'],
  [128.025, 'Which function shows a popup message?'],
  [131.187, 'Yes, alert()!'],
  [133.287, "Now it's your turn!"],
  [135.375, 'Write a program that asks for your favourite subject, and shows a message with that subject.'],
  [142.05, 'Fantastic work, young programmers!'],
  [145.625, 'You now know how to get input and display output.'],
  [149.6, "Keep practising, and I'll see you in the next lesson."],
  [153.775, 'Bye!'],
];
const END_TIME = 156;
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
  yield* heading('Welcome to My Learning Lab!', 'Getting Input and Displaying Output');
  yield* at(T(3));
  yield* hop();
  yield* at(T(5) - 0.35);
  yield* all(robot().opacity(0, 0.3), title().opacity(0, 0.3), subtitle().opacity(0, 0.3));
  title().position([0, -390]);
  subtitle().position([0, -315]);

  // ========== GOALS ==========
  yield* at(T(5));
  yield* heading('What You Will Learn', 'By the end of this lesson');
  const goals = row(['Explain input\nand output', 'Ask the user for\ninformation', 'Show the\nresult'],
    [blue, orange, green], 500, 560, -30, 230, 44);
  yield* popAt(16.6, goals.refs[0]);
  yield* popAt(19.0, goals.refs[1]);
  yield* popAt(21.0, goals.refs[2]);
  yield* endAt(T(6), goals.group);
  yield* at(T(6));
  robot().x(0);
  yield* robot().opacity(1, 0.3);
  yield* hop();
  yield* at(T(7) - 0.3);
  yield* robot().opacity(0, 0.25);
  robot().x(-520);

  // ========== INPUT AND OUTPUT ==========
  yield* at(T(7));
  yield* heading('Input and Output', 'Giving and getting information');
  const io = row(['INPUT\nwe give it to\nthe program', 'PROGRAM', 'OUTPUT\nthe program gives\nit back'],
    [blue, navy, green], 500, 580, -50, 300, 44);
  yield* popAt(T(7), io.refs[0]);
  yield* pop(io.refs[1]);
  yield* popAt(T(9), io.refs[2]);
  yield* sayAt(T(11), 'Typing your name  =  INPUT');
  yield* sayAt(T(12), '"Hello" on the screen  =  OUTPUT');
  yield* endAt(T(13), io.group);

  // ========== prompt() ==========
  yield* at(T(13));
  yield* heading('Asking for Input', 'We use prompt()');
  const pr = row(['prompt()'], [orange], 600, 0, -150, 140, 80);
  yield* pop(pr.refs[0]);
  const ask = row(['Enter your name\n\n[                              ]\n\n[  OK  ]'], [blue], 800, 0, 80, 280, 40);
  yield* popAt(T(14), ask.refs[0]);
  yield* sayAt(T(15), 'Type an answer, press OK');
  yield* at(T(16) - 0.35);
  yield* drop(pr.group, ask.group);

  // ========== CODE ==========
  yield* at(T(16));
  yield* heading('Let’s Write Some Code', 'Input first, then output');
  const c1 = code('let name = prompt("Enter your name");', -150);
  yield* popAt(T(17), c1.refs[0]);
  yield* sayAt(T(18), 'The answer is stored in the variable: name');
  yield* at(T(19));
  yield* detail().opacity(0, 0.2);
  const c2 = code('console.log("Hello " + name);', 20);
  yield* popAt(T(20), c2.refs[0]);
  yield* sayAt(T(21), '+  joins two pieces of text');
  yield* at(T(22));
  yield* detail().opacity(0, 0.2);
  const res = row(['CONSOLE:   Hello Sara'], [blue], 900, 0, 190, 130, 52);
  yield* pop(res.refs[0]);
  yield* at(T(23) - 0.35);
  yield* drop(c1.group, c2.group, res.group);

  // ========== alert() ==========
  yield* at(T(23));
  yield* heading('Another Way to Show Output', 'A popup box');
  const al = row(['alert()'], [orange], 600, 0, -150, 140, 80);
  yield* popAt(T(24), al.refs[0]);
  const popup = row(['Hello Sara\n\n[  OK  ]'], [blue], 700, 0, 80, 250, 48);
  yield* popAt(T(25), popup.refs[0]);
  yield* at(T(26) - 0.35);
  yield* drop(al.group, popup.group);

  // ========== REMEMBER ==========
  yield* at(T(26));
  yield* heading('Remember', 'Three useful tools');
  const rm = row(['prompt()\n\nasks for\ninformation', 'console.log()\n\nwrites in the\nconsole', 'alert()\n\nshows a popup\nmessage'],
    [blue, orange, green], 500, 560, -30, 320, 44);
  yield* popAt(T(26), rm.refs[0]);
  yield* popAt(T(27), rm.refs[1]);
  yield* popAt(T(28), rm.refs[2]);
  yield* sayAt(T(29), 'Input and output let a program talk with its user');
  yield* at(T(30) - 0.35);
  yield* drop(rm.group);

  // ========== QUICK CHECK ==========
  yield* at(T(30));
  yield* heading('Quick Check!', 'Let’s see what you remember');
  const quiz: [number, string, string][] = [
    [31, 'What do we call information given to a program?', 'Input'],
    [33, 'Which function asks the user a question?', 'prompt()'],
    [35, 'Which function shows a popup message?', 'alert()'],
  ];
  for (const [n, question, reply] of quiz) {
    const q = row([question], [blue], 1500, 0, -100, 160, 50);
    const r = row([reply], [green], 900, 0, 100, 160, 64);
    yield* popAt(T(n), q.refs[0]);
    yield* popAt(T(n + 1), r.refs[0]);
    yield* at(T(n + 2) - 0.3);
    yield* drop(q.group, r.group);
  }

  // ========== YOUR TURN ==========
  yield* at(T(37));
  yield* heading('Now It’s Your Turn!', 'Ask for a favourite subject');
  const turn = row(['1. Ask with\nprompt()', '2. Store it in a\nvariable', '3. Show a\nmessage'],
    [blue, orange, green], 500, 560, -30, 260, 46);
  yield* popAt(T(38), turn.refs[0]);
  yield* popAt(138.0, turn.refs[1]);
  yield* popAt(139.8, turn.refs[2]);
  yield* endAt(T(39), turn.group);

  // ========== GOODBYE ==========
  yield* at(T(39));
  title().position([230, -120]);
  subtitle().position([230, -30]);
  yield* all(robot().opacity(1, 0.5), heading('Fantastic Work!', 'You can get input and show output'));
  yield* at(T(40));
  yield* hop();
  yield* at(T(42));
  yield* hop();
  yield* at(END_TIME - 0.6);
  yield* all(robot().opacity(0, 0.5), title().opacity(0, 0.5), subtitle().opacity(0, 0.5));
  yield* at(END_TIME);
});
