import {Circle, Node, Rect, SVG, Txt, makeScene2D} from '@motion-canvas/2d';
import {Reference, all, createRef, useThread, waitFor} from '@motion-canvas/core';

// ---------------------------------------------------------------
// Grade 8 | Topic 8-3-3 | Return Values
// Timings come from src/audio/grade8/g8-3-3.srt
// ---------------------------------------------------------------

// Caption lines: [start seconds, text]
const CUES: [number, string][] = [
  [0.1, "Hello, young learners!"],
  [2.662, "Welcome back to My Learning Lab."],
  [5.525, "I am Robo, your learning buddy!"],
  [8.7, "Today, we are going to learn about Return Values."],
  [12.825, "By the end of this lesson, you will know what return does, and how to store the value that a function gives back."],
  [20.65, "Let's begin!"],
  [22.425, "Sometimes, we want a function to give us an answer back."],
  [27.187, "Imagine you ask a shopkeeper for the total price."],
  [31.275, "The shopkeeper does the work and gives the answer back to you."],
  [35.675, "A function can do the same."],
  [38.337, "It uses the word return."],
  [40.95, "A return value is the result that a function sends back."],
  [45.425, "Look at this function."],
  [47.625, "function add, open bracket, a, comma, b, close bracket, open curly bracket."],
  [55.187, "Inside, we write return a plus b, semicolon."],
  [59.887, "Then we close the curly bracket."],
  [62.775, "This function has two parameters, a and b."],
  [66.975, "It adds them and returns the result."],
  [70.137, "Now, let's call it."],
  [72.5, "let result equals add, open bracket, five, comma, three, close bracket, semicolon."],
  [80.55, "The arguments are five and three."],
  [83.525, "The function adds them and returns eight."],
  [86.875, "That value, eight, is stored in the variable called result."],
  [91.925, "Then, console dot log, open bracket, result, close bracket, shows eight on the screen."],
  [99.687, "Here is an important point."],
  [102.237, "When return runs, the function stops."],
  [105.987, "Any line written after return does not run."],
  [109.675, "Also, a function that only shows a message does not give a value back."],
  [115.175, "A return value is something we can store and use later."],
  [119.55, "Let's quickly test what we learned."],
  [122.487, "What value will the add function return for five and three?"],
  [127, "The answer is: eight."],
  [129.462, "Now it is your turn!"],
  [131.712, "What would the add function return for ten and four?"],
  [135.562, "Pause the video and think."],
  [138.112, "The answer is fourteen."],
  [140.6, "Great work!"],
  [142.337, "Thank you for learning with me."],
  [144.825, "See you in the next lesson."],
  [147.35, "Goodbye!"],
];
const END_TIME = 149.9;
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
  yield* heading('Welcome to My Learning Lab!', 'Return Values');
  yield* at(T(3));
  yield* hop();
  yield* at(T(5) - 0.35);
  yield* all(robot().opacity(0, 0.3), title().opacity(0, 0.3), subtitle().opacity(0, 0.3));
  title().position([0, -390]);
  subtitle().position([0, -315]);

  // ========== GOALS ==========
  yield* at(T(5));
  yield* heading('What You Will Learn', 'By the end of this lesson');
  const goals = row(["What return\ndoes", "Store the\nreturned value"],
    [blue, orange], 500, 700, -30, 230, 44);
  yield* popAt(T(5) + 3.2, goals.refs[0]);
  yield* popAt(T(5) + 5.0, goals.refs[1]);
  yield* endAt(T(6), goals.group);
  yield* at(T(6));
  robot().x(0);
  yield* robot().opacity(1, 0.3);
  yield* hop();
  yield* at(T(7) - 0.3);
  yield* robot().opacity(0, 0.25);
  robot().x(-520);

  // ========== SHOPKEEPER ==========
  yield* at(T(7));
  yield* heading('Getting an Answer Back', 'Like asking a shopkeeper');
  const sk = row(['You ask:\nTotal price?', 'Shopkeeper\ngives the\nanswer back'], [blue, green], 650, 800, -40, 280, 52);
  yield* popAt(T(8) + 1.0, sk.refs[0]);
  yield* popAt(T(9) + 0.3, sk.refs[1]);
  yield* sayAt(T(10), 'A function can do the same');
  yield* sayAt(T(11), 'It uses the word:  return');
  yield* sayAt(T(12), 'Return value  =  the result sent back');
  yield* at(T(13) - 0.35);
  yield* wipe(sk.group);

  // ========== THE add FUNCTION ==========
  yield* at(T(13));
  yield* heading('The add Function', 'It gives an answer back');
  const ad = codePanel(5);
  yield* at(T(14));
  ad.show(0, 'function add(a, b) {');
  yield* ad.light(green, 0);
  yield* at(T(15));
  ad.show(1, '    return a + b;');
  yield* all(ad.light(green, 1), say('return sends the result back'));
  yield* at(T(16));
  ad.show(2, '}');
  yield* all(ad.light(green, 2), say('Close the curly bracket'));
  yield* at(T(17));
  yield* all(ad.light(green, 0), say('Parameters:  a  and  b'));
  yield* at(T(18));
  yield* all(ad.light(green, 1), say('It adds them and returns the result'));
  yield* sayAt(T(19), 'Now, let’s call it');
  yield* at(T(20));
  ad.show(4, 'let result = add(5, 3);');
  yield* all(ad.light(green, 4), say('Call it with 5 and 3'));
  yield* sayAt(T(21), 'Arguments:  5  and  3');
  yield* at(T(22));
  const r = output('add(5, 3)  returns  8', orange);
  const rTxt = r.refs[0]().childAs<Txt>(0)!;
  yield* all(pop(r.refs[0]), say('The function returns 8'));
  yield* at(T(23));
  rTxt.text('result  =  8');
  yield* all(r.refs[0]().fill(green, 0.3), say('8 is stored in  result'));
  yield* at(T(24));
  rTxt.text('CONSOLE:  8');
  yield* all(r.refs[0]().fill(blue, 0.3), say('console.log(result)  shows 8'));
  yield* at(T(25) - 0.35);
  yield* wipe(ad.group, r.group);

  // ========== IMPORTANT ==========
  yield* at(T(25));
  yield* heading('Important!', 'return stops the function');
  const s = codePanel(3);
  yield* at(T(26));
  s.show(0, '    return a + b;');
  yield* all(s.light(green, 0), say('When return runs, the function stops'));
  yield* at(T(27));
  s.show(1, '    console.log("Hi");');
  yield* all(s.light(red, 1), s.lines[1]().opacity(0.35, 0.3), say('Lines after return do NOT run'));
  yield* sayAt(T(28), 'Showing a message is not returning a value');
  yield* sayAt(T(29), 'A returned value can be stored and used later');
  yield* at(T(30) - 0.35);
  yield* wipe(s.group);

  // ========== QUICK CHECK ==========
  yield* at(T(30));
  yield* heading('Quick Check!', 'Let’s see what you remember');
  const q = row(['What does add(5, 3) return?'], [blue], 1300, 0, -130, 140, 52);
  const opts = row(['5', '3', '8', '53'], [blue, blue, blue, blue], 300, 380, 70, 170, 70);
  yield* popAt(T(31), q.refs[0]);
  yield* at(T(31) + 2.8);
  yield* all(...opts.refs.map(x => pop(x)));
  yield* at(T(32));
  yield* all(
    opts.refs[2]().fill(green, 0.3),
    opts.refs[0]().opacity(0.35, 0.3),
    opts.refs[1]().opacity(0.35, 0.3),
    opts.refs[3]().opacity(0.35, 0.3),
  );
  yield* at(T(33) - 0.35);
  yield* wipe(q.group, opts.group);

  // ========== YOUR TURN ==========
  yield* at(T(33));
  yield* heading('Now It’s Your Turn!', 'Think about add(10, 4)');
  const yt = row(['add(10, 4)  =  ?'], [orange], 1000, 0, -40, 220, 72);
  yield* popAt(T(34) + 0.5, yt.refs[0]);
  yield* at(T(36));
  yt.refs[0]().childAs<Txt>(0)!.text('add(10, 4)  =  14');
  yield* yt.refs[0]().fill(green, 0.3);
  yield* at(T(37) - 0.35);
  yield* wipe(yt.group);

  // ========== GOODBYE ==========
  yield* at(T(37));
  title().position([230, -120]);
  subtitle().position([230, -30]);
  yield* all(robot().opacity(1, 0.5), heading('Great Work!', 'You can return values'));
  yield* at(T(38));
  yield* hop();
  yield* at(T(40));
  yield* hop();
  yield* at(END_TIME - 0.6);
  yield* all(robot().opacity(0, 0.5), title().opacity(0, 0.5), subtitle().opacity(0, 0.5));
  yield* at(END_TIME);
});
