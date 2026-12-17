import {
  Circle,
  Node,
  Rect,
  SVG,
  Txt,
  makeScene2D,
} from '@motion-canvas/2d';
import {all, createRef, useThread, waitFor} from '@motion-canvas/core';

// ---------------------------------------------------------------
// Grade 8 | Topic 8-1-1 | Understanding Programming and JavaScript
// Timings below come from src/audio/grade8/g8-1-1.srt
// ---------------------------------------------------------------

// Caption lines: [start seconds, end seconds, text]
const CUES: [number, number, string][] = [
  [0.1, 2.4, 'Hello, learners!'],
  [2.35, 5.212, 'Welcome back to My Learning Lab.'],
  [5.212, 8.387, 'I am Robo, your learning buddy!'],
  [8.387, 13.9, 'Today, we begin an exciting journey into programming and JavaScript.'],
  [13.9, 24.9, 'By the end of this lesson, you will be able to explain what programming means, describe the purpose of JavaScript, and name some common uses of JavaScript.'],
  [24.9, 26.675, "Let's begin!"],
  [26.675, 29.5, 'First, what is programming?'],
  [29.5, 35.575, 'Programming means writing instructions that tell a computer what tasks to perform.'],
  [35.575, 38.825, 'A computer cannot think for itself.'],
  [38.825, 42.325, 'It only follows the instructions we give it.'],
  [42.325, 45.912, 'A set of instructions is called a program.'],
  [45.912, 49.825, 'We write a program using a programming language.'],
  [49.825, 52.55, 'Now, meet JavaScript!'],
  [52.55, 58.487, 'JavaScript is a popular programming language that makes websites interactive.'],
  [58.487, 62.3, 'Without it, a webpage would just sit there.'],
  [62.3, 66.175, 'With it, the page can respond to what you do.'],
  [66.175, 68.837, 'So what can JavaScript do?'],
  [68.837, 72.962, 'It can respond to user actions, like a click.'],
  [72.962, 75.962, 'It can perform calculations.'],
  [75.962, 79.45, 'It can change the content on a webpage.'],
  [79.45, 83.462, 'And it can help create interactive applications.'],
  [83.462, 89.65, 'For example, imagine you click a button on a website, and a message appears.'],
  [89.65, 94.675, 'JavaScript is the part that notices your click and shows the message.'],
  [94.675, 97.187, 'Here is another example.'],
  [97.187, 103.8, 'JavaScript can calculate twenty-five plus fifteen, and show the answer: forty.'],
  [103.8, 106.737, 'JavaScript does not work alone.'],
  [106.737, 112.937, 'It is used together with two other technologies: HTML and CSS.'],
  [112.937, 116.737, 'HTML gives a webpage its structure.'],
  [116.737, 120.3, 'CSS controls how the page looks.'],
  [120.3, 124.4, 'And JavaScript adds behaviour and interaction.'],
  [124.4, 128.862, 'JavaScript code is made of statements and expressions.'],
  [128.862, 132.862, 'They must follow special rules called syntax.'],
  [132.862, 139.65, 'Just like grammar helps us write correct sentences, syntax helps us write correct code.'],
  [139.65, 142.5, "Now, it's your turn to think!"],
  [142.5, 145.212, 'Think of a website you use.'],
  [145.212, 148.237, 'Which feature could use JavaScript?'],
  [148.237, 153.875, 'Maybe a button, a calculator, or a menu that opens when you click it.'],
  [153.875, 156.2, 'Take a moment to think.'],
  [156.2, 157.537, 'Great!'],
  [157.537, 159.812, "Let's do a quick check."],
  [159.812, 162.187, 'What does programming mean?'],
  [162.187, 166.287, "That's right, writing instructions for a computer!"],
  [166.287, 169.85, 'Which language makes websites interactive?'],
  [169.85, 172.6, 'Excellent, JavaScript!'],
  [172.6, 175.175, 'What does HTML do?'],
  [175.175, 177.962, 'It gives the page its structure.'],
  [177.962, 180.5, 'And what does CSS do?'],
  [180.5, 183.087, 'It controls the appearance.'],
  [183.087, 185.612, 'Well done, learners!'],
  [185.612, 188.637, "You have completed today's lesson."],
  [188.637, 194.287, 'Keep practising, keep exploring, and I will see you in the next lesson.'],
  [194.287, 195.537, 'Bye!'],
];

const END_TIME = 196.5; // video ends a little after the audio

// Colours (same palette as the Grade 6 video)
const cream = '#FFF5EB';
const orange = '#F45B0B';
const navy = '#17233F';
const yellow = '#FFD34E';
const blue = '#6B8FD6';
const green = '#48A878';
const red = '#E76F51';
const white = '#FFFDF9';

// Robo, copied from the Grade 6 scene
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


// Break a label into lines that fit the card width.
// (Motion Canvas cannot wrap AND keep line breaks, so we do the wrapping.)
function charWidth(ch: string, size: number) {
  if (ch === ' ') return 0.3 * size;
  if (ch === ch.toUpperCase() && ch !== ch.toLowerCase()) return 0.74 * size;
  if (ch >= '0' && ch <= '9') return 0.64 * size;
  return 0.6 * size;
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

// Wait until an exact time (in seconds) on the audio clock.
// This keeps the pictures in step with the voice.
function* at(time: number) {
  const now = useThread().time();
  if (time > now) {
    yield* waitFor(time - now);
  }
}

export default makeScene2D(function* (view) {
  view.fill(cream);

  // ---------- background circles ----------
  view.add(
    <>
      <Circle x={-800} y={-390} size={190} fill={yellow} opacity={0.22} />
      <Circle x={800} y={300} size={240} fill={orange} opacity={0.12} />
      <Circle x={700} y={-390} size={100} fill={blue} opacity={0.14} />
    </>,
  );

  // ---------- reusable pieces ----------
  const title = createRef<Txt>();
  const subtitle = createRef<Txt>();
  const detail = createRef<Txt>();
  const robot = createRef<SVG>();

  view.add(
    <>
      <Txt ref={title} x={0} y={-390} width={1700} text="" fontSize={70}
        fontWeight={800} fill={navy} textAlign="center" opacity={0} />
      <Txt ref={subtitle} x={0} y={-315} width={1700} text="" fontSize={38}
        fontWeight={600} fill={orange} textAlign="center" opacity={0} />
      <Txt ref={detail} x={0} y={215} width={1700} text="" fontSize={44}
        fontWeight={700} fill={navy} textAlign="center" opacity={0} />
      <SVG ref={robot} svg={roboSVG} x={-420} y={-10} size={420}
        opacity={0} />
    </>,
  );

  function* showHeading(main: string, sub: string) {
    title().text(main);
    subtitle().text(sub);
    yield* all(title().opacity(1, 0.4), subtitle().opacity(1, 0.4));
  }

  function* hideHeading() {
    yield* all(
      title().opacity(0, 0.3),
      subtitle().opacity(0, 0.3),
      detail().opacity(0, 0.3),
    );
  }

  function* showDetail(text: string) {
    if (detail().opacity() > 0.5) {
      yield* detail().opacity(0, 0.15);
    }
    detail().text(text);
    yield* detail().opacity(1, 0.3);
  }

  // A rounded card with one label inside
  function card(
    ref: ReturnType<typeof createRef<Rect>>,
    x: number,
    y: number,
    w: number,
    h: number,
    color: string,
    label: string,
    textColor: string = white,
    size: number = 40,
  ) {
    return (
      <Rect ref={ref} x={x} y={y} width={w} height={h} radius={28}
        fill={color} opacity={0} scale={0.85}>
        <Txt text={fitText(label, w - 80, size)} fontSize={size}
          fontWeight={800} fill={textColor} textAlign="center"
          textWrap="pre" />
      </Rect>
    );
  }

  function* pop(ref: ReturnType<typeof createRef<Rect>>) {
    yield* all(ref().opacity(1, 0.4), ref().scale(1, 0.4));
  }

  // ---------- CAPTIONS (run on their own, all the time) ----------
  const captionText = createRef<Txt>();
  const captionBar = createRef<Rect>();

  view.add(
    <Rect ref={captionBar} x={0} y={440} width={1760} height={150}
      radius={30} fill={navy} opacity={0}>
      <Txt ref={captionText} text="" fontSize={40} fontWeight={700}
        fill={white} textAlign="center" width={1660} textWrap={true} />
    </Rect>,
  );

  function* captions() {
    for (const [start, end, text] of CUES) {
      yield* at(start);
      captionText().text(text);
      captionBar().opacity(0.92);
      void end;
    }
    yield* at(195.8);
    yield* captionBar().opacity(0, 0.4);
  }
  yield captions();

  // =========================================================
  // 1. INTRO  (0 - 13.9 s)
  // =========================================================
  yield* at(0.1);
  yield* all(
    robot().opacity(1, 0.8),
    robot().position.x(-520, 1.0),
  );

  yield* at(2.35);
  title().x(230);
  subtitle().x(230);
  title().width(1100);
  subtitle().width(1100);
  title().y(-120);
  subtitle().y(-30);
  yield* showHeading(
    'Welcome to My Learning Lab!',
    'Understanding Programming and JavaScript',
  );

  yield* at(5.3);
  yield* robot().position.y(-45, 0.35);
  yield* robot().position.y(-10, 0.35);

  yield* at(13.4);
  yield* all(
    robot().opacity(0, 0.4),
    title().opacity(0, 0.4),
    subtitle().opacity(0, 0.4),
  );

  // put heading back to normal place for later sections
  title().x(0);
  subtitle().x(0);
  title().width(1700);
  subtitle().width(1700);
  title().y(-390);
  subtitle().y(-315);

  // =========================================================
  // 2. OBJECTIVES  (13.9 - 26.7 s)
  // =========================================================
  yield* at(13.9);
  yield* showHeading('What You Will Learn', 'By the end of this lesson');

  const obj1 = createRef<Rect>();
  const obj2 = createRef<Rect>();
  const obj3 = createRef<Rect>();
  const objects = createRef<Node>();

  view.add(
    <Node ref={objects}>
      {card(obj1, -560, -30, 500, 230, blue, '1. Explain what programming means', white, 40)}
      {card(obj2, 0, -30, 500, 230, orange, '2. Describe the purpose of JavaScript', white, 40)}
      {card(obj3, 560, -30, 500, 230, green, '3. Name common uses of JavaScript', white, 40)}
    </Node>,
  );

  yield* at(17.2);
  yield* pop(obj1);
  yield* at(19.5);
  yield* pop(obj2);
  yield* at(22.1);
  yield* pop(obj3);

  yield* at(24.6);
  yield* all(objects().opacity(0, 0.3), hideHeading());
  objects().remove();

  // "Let's begin!"
  yield* at(24.9);
  robot().x(0);
  yield* robot().opacity(1, 0.3);
  yield* robot().position.y(-60, 0.3);
  yield* robot().position.y(-10, 0.3);
  yield* at(26.4);
  yield* robot().opacity(0, 0.25);
  robot().x(-520);

  // =========================================================
  // 3. WHAT IS PROGRAMMING?  (26.7 - 49.8 s)
  // =========================================================
  yield* at(26.675);
  yield* showHeading('What Is Programming?', 'Giving instructions to a computer');

  const step1 = createRef<Rect>();
  const step2 = createRef<Rect>();
  const step3 = createRef<Rect>();
  const computer = createRef<Rect>();
  const arrowP = createRef<Txt>();
  const progGroup = createRef<Node>();

  view.add(
    <Node ref={progGroup}>
      {card(step1, -620, -110, 420, 110, blue, 'Instruction 1', white, 38)}
      {card(step2, -620, 20, 420, 110, blue, 'Instruction 2', white, 38)}
      {card(step3, -620, 150, 420, 110, blue, 'Instruction 3', white, 38)}
      <Txt ref={arrowP} x={-170} y={20} text="→" fontSize={150}
        fill={navy} opacity={0} />
      {card(computer, 330, 20, 560, 330, orange, 'COMPUTER', white, 62)}
    </Node>,
  );
  detail().y(260);

  yield* at(29.5);
  yield* pop(step1);
  yield* waitFor(1.2);
  yield* pop(step2);
  yield* waitFor(1.2);
  yield* pop(step3);
  yield* at(33.5);
  yield* all(arrowP().opacity(1, 0.4), pop(computer));
  yield* at(34.8);
  yield* showDetail('Instructions tell the computer what to do');

  yield* at(35.575);
  yield* showDetail('A computer cannot think for itself');
  yield* all(computer().scale(1.06, 0.3), computer().fill(red, 0.3));
  yield* computer().scale(1, 0.3);

  yield* at(38.825);
  yield* showDetail('It only follows the instructions we give it');
  yield* all(computer().fill(green, 0.4));

  // program + language
  yield* at(42.325);
  yield* all(
    step1().opacity(0, 0.3),
    step2().opacity(0, 0.3),
    step3().opacity(0, 0.3),
    arrowP().opacity(0, 0.3),
    computer().opacity(0, 0.3),
    detail().opacity(0, 0.3),
  );
  progGroup().remove();

  const progCard = createRef<Rect>();
  const langCard = createRef<Rect>();
  const progGroup2 = createRef<Node>();

  view.add(
    <Node ref={progGroup2}>
      {card(progCard, -330, 0, 560, 300, yellow, 'PROGRAM\n= a set of instructions', navy, 46)}
      {card(langCard, 330, 0, 560, 300, green, 'PROGRAMMING LANGUAGE\n(for example, JavaScript)', white, 40)}
    </Node>,
  );
  yield* pop(progCard);
  yield* at(45.912);
  yield* pop(langCard);

  yield* at(49.4);
  yield* all(progGroup2().opacity(0, 0.3), hideHeading());
  progGroup2().remove();

  // =========================================================
  // 4. MEET JAVASCRIPT  (49.8 - 68.8 s)
  // =========================================================
  yield* at(49.825);
  yield* showHeading('Meet JavaScript!', 'A popular programming language');

  const jsBadge = createRef<Rect>();
  const pageBefore = createRef<Rect>();
  const pageAfter = createRef<Rect>();
  const jsGroup = createRef<Node>();

  view.add(
    <Node ref={jsGroup}>
      {card(jsBadge, 0, -20, 300, 300, yellow, 'JS', navy, 160)}
      {card(pageBefore, -560, -20, 520, 300, white, 'WITHOUT JavaScript\nThe page just sits there', navy, 38)}
      {card(pageAfter, 560, -20, 520, 300, green, 'WITH JavaScript\nThe page responds to you', white, 38)}
    </Node>,
  );

  yield* pop(jsBadge);
  yield* at(52.55);
  yield* showDetail('JavaScript makes websites interactive');
  yield* all(jsBadge().rotation(8, 0.2), jsBadge().scale(1.1, 0.2));
  yield* all(jsBadge().rotation(0, 0.2), jsBadge().scale(1, 0.2));

  yield* at(58.487);
  yield* all(jsBadge().x(0, 0.3), pop(pageBefore));
  yield* at(62.3);
  yield* pop(pageAfter);

  yield* at(66.2);
  yield* all(jsGroup().opacity(0, 0.3), hideHeading());
  jsGroup().remove();

  // =========================================================
  // 5. WHAT CAN JAVASCRIPT DO?  (66.2 - 103.8 s)
  // =========================================================
  yield* at(66.175);
  yield* showHeading('What Can JavaScript Do?', 'Four common uses');

  const use1 = createRef<Rect>();
  const use2 = createRef<Rect>();
  const use3 = createRef<Rect>();
  const use4 = createRef<Rect>();
  const useGroup = createRef<Node>();

  view.add(
    <Node ref={useGroup}>
      {card(use1, -690, -30, 320, 260, blue, 'Respond to clicks', white, 40)}
      {card(use2, -230, -30, 320, 260, orange, 'Do calculations', white, 40)}
      {card(use3, 230, -30, 320, 260, green, 'Change webpage content', white, 40)}
      {card(use4, 690, -30, 320, 260, red, 'Build interactive apps', white, 40)}
    </Node>,
  );

  yield* at(68.837);
  yield* pop(use1);
  yield* at(72.962);
  yield* pop(use2);
  yield* at(75.962);
  yield* pop(use3);
  yield* at(79.45);
  yield* pop(use4);

  // Example 1: button click
  yield* at(83.462);
  yield* all(useGroup().opacity(0, 0.3), hideHeading());
  useGroup().remove();

  yield* showHeading('Example 1: A Button Click', 'JavaScript notices the click');

  const btn = createRef<Rect>();
  const msg = createRef<Rect>();
  const clickGroup = createRef<Node>();

  view.add(
    <Node ref={clickGroup}>
      {card(btn, -400, -30, 420, 150, orange, 'CLICK ME', white, 50)}
      <Txt x={-40} y={-30} text="→" fontSize={120} fill={navy} />
      {card(msg, 380, -30, 560, 150, green, 'Hello! You clicked!', white, 46)}
    </Node>,
  );

  yield* pop(btn);
  yield* at(87);
  yield* all(btn().scale(0.9, 0.15));
  yield* btn().scale(1, 0.15);
  yield* pop(msg);
  yield* at(89.65);
  yield* showDetail('JavaScript shows the message');

  // Example 2: calculation
  yield* at(94.675);
  yield* all(clickGroup().opacity(0, 0.3), hideHeading());
  clickGroup().remove();

  yield* showHeading('Example 2: A Calculation', 'JavaScript can do the maths');

  const calc = createRef<Rect>();
  const answer = createRef<Rect>();
  const calcGroup = createRef<Node>();

  view.add(
    <Node ref={calcGroup}>
      {card(calc, -330, -30, 560, 170, blue, '25 + 15', white, 90)}
      <Txt x={0} y={-30} text="=" fontSize={120} fill={navy} />
      {card(answer, 330, -30, 400, 170, yellow, '40', navy, 100)}
    </Node>,
  );

  yield* at(97.187);
  yield* pop(calc);
  yield* at(100);
  yield* pop(answer);
  yield* at(101.5);
  yield* showDetail('JavaScript shows the answer: 40');

  yield* at(103.4);
  yield* all(calcGroup().opacity(0, 0.3), hideHeading());
  calcGroup().remove();

  // =========================================================
  // 6. HTML + CSS + JAVASCRIPT  (103.8 - 124.4 s)
  // =========================================================
  yield* at(103.8);
  yield* showHeading('A Team of Three', 'JavaScript works with HTML and CSS');

  const htmlC = createRef<Rect>();
  const cssC = createRef<Rect>();
  const jsC = createRef<Rect>();
  const teamGroup = createRef<Node>();

  view.add(
    <Node ref={teamGroup}>
      {card(htmlC, -560, -30, 460, 300, orange, 'HTML\nStructure', white, 54)}
      {card(cssC, 0, -30, 460, 300, blue, 'CSS\nAppearance', white, 54)}
      {card(jsC, 560, -30, 460, 300, yellow, 'JavaScript\nBehaviour', navy, 54)}
    </Node>,
  );

  yield* at(106.737);
  yield* pop(htmlC);
  yield* at(112.937);
  yield* all(htmlC().scale(1.08, 0.3));
  yield* htmlC().scale(1, 0.3);
  yield* showDetail('HTML gives the page its structure');

  yield* at(116.737);
  yield* pop(cssC);
  yield* all(cssC().scale(1.08, 0.3));
  yield* cssC().scale(1, 0.3);
  yield* showDetail('CSS controls how the page looks');

  yield* at(120.3);
  yield* pop(jsC);
  yield* all(jsC().scale(1.08, 0.3));
  yield* jsC().scale(1, 0.3);
  yield* showDetail('JavaScript adds behaviour and interaction');

  yield* at(124.0);
  yield* all(teamGroup().opacity(0, 0.3), hideHeading());
  teamGroup().remove();

  // =========================================================
  // 7. SYNTAX  (124.4 - 139.65 s)
  // =========================================================
  yield* at(124.4);
  yield* showHeading('JavaScript Code', 'Statements and expressions');

  const codeBox = createRef<Rect>();
  const ruleBox = createRef<Rect>();
  const syntaxGroup = createRef<Node>();

  view.add(
    <Node ref={syntaxGroup}>
      {card(codeBox, -330, -30, 560, 220, navy, 'console.log("Hello");', yellow, 40)}
      {card(ruleBox, 330, -30, 560, 220, green, 'SYNTAX\n= the rules of the language', white, 40)}
    </Node>,
  );

  yield* pop(codeBox);
  yield* at(128.862);
  yield* pop(ruleBox);
  yield* at(132.862);
  yield* showDetail('Grammar helps us write sentences. Syntax helps us write code.');

  yield* at(139.3);
  yield* all(syntaxGroup().opacity(0, 0.3), hideHeading());
  syntaxGroup().remove();

  // =========================================================
  // 8. YOUR TURN TO THINK  (139.65 - 157.5 s)
  // =========================================================
  yield* at(139.65);
  yield* showHeading('Your Turn to Think!', 'Think of a website you use');

  const thinkCard = createRef<Rect>();
  const ideaA = createRef<Rect>();
  const ideaB = createRef<Rect>();
  const ideaC = createRef<Rect>();
  const thinkGroup = createRef<Node>();

  view.add(
    <Node ref={thinkGroup}>
      {card(thinkCard, 0, -150, 1000, 110, yellow, 'Which feature could use JavaScript?', navy, 44)}
      {card(ideaA, -520, 60, 380, 170, blue, 'A button', white, 48)}
      {card(ideaB, 0, 60, 380, 170, orange, 'A calculator', white, 48)}
      {card(ideaC, 520, 60, 380, 170, green, 'An opening menu', white, 48)}
    </Node>,
  );

  yield* at(145.212);
  yield* pop(thinkCard);
  yield* at(148.237);
  yield* pop(ideaA);
  yield* waitFor(1.5);
  yield* pop(ideaB);
  yield* waitFor(1.5);
  yield* pop(ideaC);

  yield* at(153.875);
  yield* showDetail('Take a moment to think...');

  yield* at(156.4);
  yield* all(thinkGroup().opacity(0, 0.3), hideHeading());
  thinkGroup().remove();

  // =========================================================
  // 9. QUICK CHECK  (157.5 - 183.1 s)
  // =========================================================
  yield* at(157.537);
  yield* showHeading('Quick Check!', 'Let’s see what you remember');

  const q = createRef<Rect>();
  const a = createRef<Rect>();
  const quizGroup = createRef<Node>();

  view.add(
    <Node ref={quizGroup}>
      {card(q, 0, -90, 1500, 150, blue, 'What does programming mean?', white, 58)}
      {card(a, 0, 100, 1500, 150, green, 'Writing instructions for a computer', white, 54)}
    </Node>,
  );

  yield* at(159.812);
  yield* pop(q);
  yield* at(162.187);
  yield* pop(a);

  // question 2
  yield* at(166.287);
  yield* all(q().opacity(0, 0.25), a().opacity(0, 0.25));
  q().children()[0].remove();
  a().children()[0].remove();
  q().add(
    <Txt text="Which language makes websites interactive?" fontSize={54}
      fontWeight={800} fill={white} textAlign="center" width={1400}
      textWrap={true} />,
  );
  a().add(
    <Txt text="JavaScript" fontSize={70} fontWeight={800} fill={white}
      textAlign="center" width={1400} />,
  );
  q().scale(0.85);
  a().scale(0.85);
  yield* pop(q);
  yield* at(169.85);
  yield* pop(a);

  // question 3
  yield* at(172.6);
  yield* all(q().opacity(0, 0.25), a().opacity(0, 0.25));
  q().children()[0].remove();
  a().children()[0].remove();
  q().add(
    <Txt text="What does HTML do?" fontSize={60} fontWeight={800}
      fill={white} textAlign="center" width={1400} />,
  );
  a().add(
    <Txt text="It gives the page its structure" fontSize={56}
      fontWeight={800} fill={white} textAlign="center" width={1400}
      textWrap={true} />,
  );
  q().scale(0.85);
  a().scale(0.85);
  yield* pop(q);
  yield* at(175.175);
  yield* pop(a);

  // question 4
  yield* at(177.962);
  yield* all(q().opacity(0, 0.25), a().opacity(0, 0.25));
  q().children()[0].remove();
  a().children()[0].remove();
  q().add(
    <Txt text="What does CSS do?" fontSize={60} fontWeight={800}
      fill={white} textAlign="center" width={1400} />,
  );
  a().add(
    <Txt text="It controls the appearance" fontSize={60} fontWeight={800}
      fill={white} textAlign="center" width={1400} />,
  );
  q().scale(0.85);
  a().scale(0.85);
  yield* pop(q);
  yield* at(180.5);
  yield* pop(a);

  yield* at(182.8);
  yield* all(quizGroup().opacity(0, 0.3), hideHeading());
  quizGroup().remove();

  // =========================================================
  // 10. GOODBYE  (183.1 - 196.5 s)
  // =========================================================
  yield* at(183.087);
  robot().x(-520);
  title().x(230);
  subtitle().x(230);
  title().width(1100);
  subtitle().width(1100);
  title().y(-120);
  subtitle().y(-30);
  yield* all(
    robot().opacity(1, 0.5),
    showHeading('Well Done!', 'You completed today’s lesson'),
  );

  yield* at(185.612);
  yield* robot().position.y(-45, 0.4);
  yield* robot().position.y(-10, 0.4);
  yield* at(194.3);
  yield* robot().position.y(-45, 0.3);
  yield* robot().position.y(-10, 0.3);

  yield* at(END_TIME - 0.6);
  yield* all(
    robot().opacity(0, 0.5),
    title().opacity(0, 0.5),
    subtitle().opacity(0, 0.5),
  );
  yield* at(END_TIME);
});
