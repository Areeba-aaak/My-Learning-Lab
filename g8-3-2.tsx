import {Circle, Node, Rect, SVG, Txt, makeScene2D} from '@motion-canvas/2d';
import {Reference, all, createRef, useThread, waitFor} from '@motion-canvas/core';

// ---------------------------------------------------------------
// Grade 8 | Topic 8-3-2 | Parameters and Arguments
// Timings come from src/audio/grade8/g8-3-2.srt
// ---------------------------------------------------------------

// Caption lines: [start seconds, text]
const CUES: [number, string][] = [
  [0.1, "Hello, young learners!"],
  [2.662, "Welcome back to My Learning Lab."],
  [5.525, "I am Robo, your learning buddy!"],
  [8.7, "Today, we are going to learn about Parameters and Arguments."],
  [13.487, "By the end of this lesson, you will know what a parameter is, what an argument is, and how they are different."],
  [21.325, "Let's begin!"],
  [23.1, "In the last lesson, our greet function always showed the same message, Hello."],
  [29.062, "But what if we want to greet different people?"],
  [32.275, "For this, a function needs some information to work with."],
  [36.85, "We give this information using a parameter."],
  [40.4, "A parameter is a variable written inside the brackets when we declare a function."],
  [46.212, "Look at this code."],
  [48.162, "function greet, open bracket, name, close bracket."],
  [53.162, "Here, name is the parameter."],
  [56.075, "You can think of a parameter as an empty box."],
  [59.95, "It waits for a value."],
  [62.312, "Inside the function, we use name like any other variable."],
  [67.037, "We write console dot log, open bracket, Hello in quotation marks, plus name, close bracket."],
  [75.2, "Now, how does the empty box get its value?"],
  [78.95, "When we call the function, we give a value inside the brackets."],
  [83.95, "This value is called an argument."],
  [87.037, "For example, greet, open bracket, Areeba in quotation marks, close bracket, semicolon."],
  [95.337, "Here, Areeba is the argument."],
  [98.487, "It goes into the parameter called name."],
  [101.8, "So, the function shows Hello Areeba."],
  [105.375, "Let's call it again with Sara."],
  [108.187, "Now it shows Hello Sara."],
  [110.912, "Same function, different results!"],
  [114.3, "Remember this."],
  [116.175, "The parameter is in the declaration."],
  [119.287, "The argument is in the call."],
  [121.875, "A function can also have more than one parameter."],
  [125.975, "We separate them with a comma."],
  [128.675, "For example, a comma b."],
  [131.637, "Then, in the call, we give two arguments, in the same order."],
  [137.012, "Let's quickly test what we learned."],
  [139.95, "In greet, open bracket, Areeba, close bracket, which one is the argument?"],
  [146.437, "Is it greet, name, Areeba, or console dot log?"],
  [151.275, "The answer is: Areeba."],
  [153.925, "Now it is your turn!"],
  [156.175, "How would you call the greet function to say hello to your own name?"],
  [160.875, "Pause the video and think."],
  [163.412, "You write greet, then your name in quotation marks inside the brackets."],
  [168.787, "Well done!"],
  [170.437, "Thank you for learning with me."],
  [172.925, "See you in the next lesson."],
  [175.45, "Goodbye!"],
];
const END_TIME = 178.0;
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
  yield* heading('Welcome to My Learning Lab!', 'Parameters and Arguments');
  yield* at(T(3));
  yield* hop();
  yield* at(T(5) - 0.35);
  yield* all(robot().opacity(0, 0.3), title().opacity(0, 0.3), subtitle().opacity(0, 0.3));
  title().position([0, -390]);
  subtitle().position([0, -315]);

  // ========== GOALS ==========
  yield* at(T(5));
  yield* heading('What You Will Learn', 'By the end of this lesson');
  const goals = row(["What a\nparameter is", "What an\nargument is", "How they\ndiffer"],
    [blue, orange, green], 500, 560, -30, 230, 44);
  yield* popAt(T(5) + 3.1, goals.refs[0]);
  yield* popAt(T(5) + 4.6, goals.refs[1]);
  yield* popAt(T(5) + 6.2, goals.refs[2]);
  yield* endAt(T(6), goals.group);
  yield* at(T(6));
  robot().x(0);
  yield* robot().opacity(1, 0.3);
  yield* hop();
  yield* at(T(7) - 0.3);
  yield* robot().opacity(0, 0.25);
  robot().x(-520);

  // ========== LAST TIME ==========
  yield* at(T(7));
  yield* heading('Last Time', 'greet() always said the same thing');
  const lt1 = row(['greet()  →  Hello'], [orange], 900, 0, -130, 120, 54);
  const lt2 = row(['Sara?  Areeba?  Different people?'], [blue], 1300, 0, 40, 120, 48);
  yield* popAt(T(7) + 2.5, lt1.refs[0]);
  yield* popAt(T(8) + 1.0, lt2.refs[0]);
  yield* sayAt(T(9), 'The function needs information');
  yield* sayAt(T(10), 'We give it with a PARAMETER');
  yield* at(T(11) - 0.35);
  yield* wipe(lt1.group, lt2.group);

  // ========== PARAMETER ==========
  yield* at(T(11));
  yield* heading('Parameter', 'A variable inside the brackets');
  const p = codePanel(5);
  yield* at(T(13));
  p.show(0, 'function greet(name) {');
  yield* p.light(green, 0);
  yield* sayAt(T(14), 'name  is the PARAMETER');
  const ob = output('name  =  [ empty box ]', orange);
  const obBox = ob.refs[0];
  const obTxt = obBox().childAs<Txt>(0)!;
  yield* popAt(T(15), obBox);
  yield* sayAt(T(16), 'It waits for a value');
  yield* sayAt(T(17), 'Inside, name works like a variable');
  yield* at(T(18));
  p.show(1, '    console.log("Hello " + name);');
  p.show(2, '}');
  yield* all(p.light(green, 1), say('Hello  +  name'));

  // ========== ARGUMENT ==========
  yield* sayAt(T(19), 'How does the box get its value?');
  yield* sayAt(T(20), 'We give a value when we call it');
  yield* at(T(21));
  yield* all(heading('Argument', 'The value we give in the call'), say('This value is the ARGUMENT'));
  yield* at(T(22));
  p.show(4, 'greet("Areeba");');
  yield* p.light(green, 4);
  yield* sayAt(T(23), 'Areeba  is the ARGUMENT');
  yield* at(T(24));
  obTxt.text('name  =  "Areeba"');
  yield* all(obBox().fill(green, 0.3), say('It goes into the parameter  name'));
  yield* at(T(25));
  obTxt.text('CONSOLE:  Hello Areeba');
  yield* all(obBox().fill(blue, 0.3), p.light(green, 1), say('The function shows Hello Areeba'));
  yield* at(T(26));
  p.show(4, 'greet("Sara");');
  obTxt.text('name  =  "Sara"');
  yield* all(p.light(green, 4), obBox().fill(green, 0.3), say('Call it again with Sara'));
  yield* at(T(27));
  obTxt.text('CONSOLE:  Hello Sara');
  yield* all(obBox().fill(blue, 0.3), say('Now it shows Hello Sara'));
  yield* sayAt(T(28), 'Same function, different results!');
  yield* at(T(29) - 0.35);
  yield* wipe(p.group, ob.group);

  // ========== REMEMBER ==========
  yield* at(T(29));
  yield* heading('Remember This!', 'Parameter or argument?');
  const rem = row(['Parameter\nin the\ndeclaration', 'Argument\nin the\ncall'], [blue, orange], 650, 800, -40, 300, 54);
  yield* popAt(T(30), rem.refs[0]);
  yield* popAt(T(31), rem.refs[1]);
  yield* at(T(32) - 0.35);
  yield* wipe(rem.group);

  // ========== MORE THAN ONE ==========
  yield* at(T(32));
  yield* heading('More Than One', 'Separate them with a comma');
  const m = codePanel(3);
  yield* sayAt(T(33), 'Use a comma between parameters');
  yield* at(T(34));
  m.show(0, 'function show(a, b) {');
  m.show(1, '}');
  yield* all(m.light(green, 0), say('Parameters:  a , b'));
  yield* at(T(35));
  m.show(2, 'show(5, 7);');
  yield* all(m.light(green, 2), say('Arguments:  5 , 7  (same order)'));
  yield* at(T(36) - 0.35);
  yield* wipe(m.group);

  // ========== QUICK CHECK ==========
  yield* at(T(36));
  yield* heading('Quick Check!', 'Let’s see what you remember');
  const q = row(['In greet("Areeba"), which is the argument?'], [blue], 1500, 0, -130, 140, 48);
  const opts = row(['greet', 'name', '"Areeba"', 'console.log'],
    [blue, blue, blue, blue], 380, 440, 70, 150, 44);
  yield* popAt(T(37), q.refs[0]);
  yield* at(T(38));
  yield* all(...opts.refs.map(r => pop(r)));
  yield* at(T(39));
  yield* all(
    opts.refs[2]().fill(green, 0.3),
    opts.refs[0]().opacity(0.35, 0.3),
    opts.refs[1]().opacity(0.35, 0.3),
    opts.refs[3]().opacity(0.35, 0.3),
  );
  yield* at(T(40) - 0.35);
  yield* wipe(q.group, opts.group);

  // ========== YOUR TURN ==========
  yield* at(T(40));
  yield* heading('Now It’s Your Turn!', 'Call greet with your name');
  const yt = row(['Say hello to\nyour own name'], [blue], 900, 0, -100, 200, 54);
  const yc = code('greet("YourName");', 120, 56);
  yield* popAt(T(41) + 1.0, yt.refs[0]);
  yield* popAt(T(43), yc.refs[0]);
  yield* at(T(44) - 0.35);
  yield* wipe(yt.group, yc.group);

  // ========== GOODBYE ==========
  yield* at(T(44));
  title().position([230, -120]);
  subtitle().position([230, -30]);
  yield* all(robot().opacity(1, 0.5), heading('Well Done!', 'You know parameters and arguments'));
  yield* at(T(45));
  yield* hop();
  yield* at(T(47));
  yield* hop();
  yield* at(END_TIME - 0.6);
  yield* all(robot().opacity(0, 0.5), title().opacity(0, 0.5), subtitle().opacity(0, 0.5));
  yield* at(END_TIME);
});
