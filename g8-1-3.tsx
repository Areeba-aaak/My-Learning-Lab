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
// Grade 8 | Topic 8-1-3 | Variables and Data Types
// Timings below come from src/audio/grade8/g8-1-3.srt
// ---------------------------------------------------------------

// Caption lines: [start seconds, end seconds, text]
// (Captions show the real code words, e.g. "const", even where Robo says "constant".)
const CUES: [number, number, string][] = [
  [0.1, 2.4, 'Hello, learners!'],
  [2.35, 5.212, 'Welcome back to My Learning Lab.'],
  [5.212, 8.387, 'I am Robo, your learning buddy!'],
  [8.387, 15.55, 'Today, we will learn how programs remember information, using variables and data types.'],
  [15.55, 27.2, 'By the end of this lesson, you will be able to explain what a variable is, identify common JavaScript data types, and create variables using let and const.'],
  [27.2, 28.975, "Let's begin!"],
  [28.975, 31.887, 'First, what is a variable?'],
  [31.887, 36.937, 'A variable is a named place where a program stores information.'],
  [36.937, 39.8, 'Think of it like a labelled box.'],
  [39.8, 44.337, 'The label is the name, and inside the box is the value.'],
  [44.337, 50.362, 'A program can use the name of the variable to get the value that is stored inside it.'],
  [50.362, 57.212, 'In JavaScript, we create variables using two keywords: let, and const.'],
  [57.212, 62.425, 'The second keyword is spelled C, O, N, S, T.'],
  [62.425, 65.037, 'It is short for constant.'],
  [65.037, 69.5, 'A variable made with let can be given a new value later.'],
  [69.5, 76.062, 'A variable made with the const keyword cannot be changed after its first value is set.'],
  [76.062, 79.175, "Now, let's meet the data types."],
  [79.175, 84.212, 'A data type tells us what kind of information a variable holds.'],
  [84.212, 86.8, 'A string stores text.'],
  [86.8, 90.912, 'Text is always written inside quotation marks.'],
  [90.912, 95.237, 'A number stores numeric values, like 15.'],
  [95.237, 98.912, 'Numbers are written without quotation marks.'],
  [98.912, 104.412, 'A boolean stores only one of two values: true, or false.'],
  [104.412, 106.912, "Let's look at an example."],
  [106.912, 112.15, 'First, we write let studentName, and store the text Areeba.'],
  [112.15, 114.95, 'This variable holds a string.'],
  [114.95, 119.9, 'Next, we write let age, and store the number 15.'],
  [119.9, 122.687, 'This variable holds a number.'],
  [122.687, 128.625, 'Then, we use const to create isStudent, and store the value true.'],
  [128.625, 131.55, 'This variable holds a boolean.'],
  [131.55, 136.675, 'We used const, because this value is not meant to change.'],
  [136.675, 139.212, 'Notice something important.'],
  [139.212, 143.35, 'The variable names describe the information they store.'],
  [143.35, 147.037, 'Good names make code easier to understand.'],
  [147.037, 149.562, 'Here is a real example.'],
  [149.562, 160.562, "A student registration program can store a student's name in a string variable, the age in a number variable, and the enrollment status in a boolean variable."],
  [160.562, 163.462, "Now, it's your turn to try!"],
  [163.462, 169.962, 'Create three variables: your name, your age, and whether you enjoy programming.'],
  [169.962, 175.112, 'Choose a suitable declaration and a suitable data type for each one.'],
  [175.112, 177.437, 'Take a moment to think.'],
  [177.437, 178.775, 'Great!'],
  [178.775, 181.05, "Let's do a quick check."],
  [181.05, 185.075, 'What do we call a named place that stores information?'],
  [185.075, 187.837, "That's right, a variable!"],
  [187.837, 192.262, 'Which keyword creates a variable that can be changed later?'],
  [192.262, 194.487, 'Excellent, let!'],
  [194.487, 197.4, 'Which data type stores text?'],
  [197.4, 198.975, 'A string!'],
  [198.975, 202.962, 'And which data type stores only true or false?'],
  [202.962, 204.625, 'A boolean!'],
  [204.625, 207.15, 'Well done, learners!'],
  [207.15, 211.075, 'You have learned how variables store information.'],
  [211.075, 216.725, 'Keep practising, keep exploring, and I will see you in the next lesson.'],
  [216.725, 217.975, 'Bye!'],
];

const END_TIME = 219; // video ends a little after the audio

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
      captionText().fontSize(text.length > 110 ? 34 : 40);
      captionText().text(text);
      captionBar().opacity(0.92);
      void end;
    }
    yield* at(218.2);
    yield* captionBar().opacity(0, 0.4);
  }
  yield captions();

  // =========================================================
  // 1. INTRO  (0 - 15.5 s)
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
    'Variables and Data Types',
  );

  yield* at(5.3);
  yield* robot().position.y(-45, 0.35);
  yield* robot().position.y(-10, 0.35);

  yield* at(15.1);
  yield* all(
    robot().opacity(0, 0.4),
    title().opacity(0, 0.4),
    subtitle().opacity(0, 0.4),
  );

  title().x(0);
  subtitle().x(0);
  title().width(1700);
  subtitle().width(1700);
  title().y(-390);
  subtitle().y(-315);

  // =========================================================
  // 2. OBJECTIVES  (15.55 - 27.2 s)
  // =========================================================
  yield* at(15.55);
  yield* showHeading('What You Will Learn', 'By the end of this lesson');

  const obj1 = createRef<Rect>();
  const obj2 = createRef<Rect>();
  const obj3 = createRef<Rect>();
  const objects = createRef<Node>();

  view.add(
    <Node ref={objects}>
      {card(obj1, -560, -30, 500, 230, blue, '1. Explain what a variable is', white, 40)}
      {card(obj2, 0, -30, 500, 230, orange, '2. Identify common data types', white, 40)}
      {card(obj3, 560, -30, 500, 230, green, '3. Create variables using let and const', white, 40)}
    </Node>,
  );

  yield* at(19.0);
  yield* pop(obj1);
  yield* at(21.1);
  yield* pop(obj2);
  yield* at(23.95);
  yield* pop(obj3);

  yield* at(26.8);
  yield* all(objects().opacity(0, 0.3), hideHeading());
  objects().remove();

  // "Let's begin!"
  yield* at(27.2);
  robot().x(0);
  yield* robot().opacity(1, 0.3);
  yield* robot().position.y(-60, 0.3);
  yield* robot().position.y(-10, 0.3);
  yield* at(28.7);
  yield* robot().opacity(0, 0.25);
  robot().x(-520);

  // =========================================================
  // 3. WHAT IS A VARIABLE?  (28.975 - 50.4 s)
  // =========================================================
  detail().y(260);
  yield* at(28.975);
  yield* showHeading('What Is a Variable?', 'A named place that stores information');

  const varTag = createRef<Rect>();
  const varBox = createRef<Rect>();
  const varValue = createRef<Txt>();
  const nameNote = createRef<Rect>();
  const valueNote = createRef<Rect>();
  const varGroup = createRef<Node>();

  view.add(
    <Node ref={varGroup}>
      {card(varTag, 0, -150, 300, 90, blue, 'age', white, 48)}
      <Rect ref={varBox} x={0} y={0} width={420} height={200} radius={28}
        fill={yellow} opacity={0} scale={0.85}>
        <Txt ref={varValue} text="?" fontSize={110} fontWeight={800}
          fill={navy} />
      </Rect>
      {card(nameNote, -560, -150, 420, 130, white, 'NAME\n(the label)', navy, 40)}
      {card(valueNote, 560, 0, 480, 160, white, 'VALUE\n(inside the box)', navy, 40)}
    </Node>,
  );

  yield* at(31.887);
  yield* pop(varBox);
  yield* showDetail('A variable is a named place that stores information');

  yield* at(36.937);
  yield* pop(varTag);
  yield* showDetail('Think of it like a labelled box');

  yield* at(39.8);
  yield* pop(nameNote);

  yield* at(42.0);
  varValue().text('15');
  yield* all(varBox().scale(1.08, 0.2), pop(valueNote));
  yield* varBox().scale(1, 0.2);

  yield* at(44.337);
  yield* showDetail('The program uses the name to get the value');
  yield* all(varTag().scale(1.1, 0.25), varBox().scale(1.05, 0.25));
  yield* all(varTag().scale(1, 0.25), varBox().scale(1, 0.25));

  yield* at(50.0);
  yield* all(varGroup().opacity(0, 0.3), hideHeading());
  varGroup().remove();

  // =========================================================
  // 4. LET AND CONST  (50.362 - 76.062 s)
  // =========================================================
  yield* at(50.362);
  yield* showHeading('Two Keywords', 'We create variables with let and const');

  const letCard = createRef<Rect>();
  const constCard = createRef<Rect>();
  const letNote = createRef<Rect>();
  const constNote = createRef<Rect>();
  const kwGroup = createRef<Node>();

  view.add(
    <Node ref={kwGroup}>
      {card(letCard, -330, -80, 520, 190, blue, 'let', white, 90)}
      {card(constCard, 330, -80, 520, 190, orange, 'const', white, 90)}
      {card(letNote, -330, 125, 520, 175, green, 'Can get a new value later\nage = 16', white, 36)}
      {card(constNote, 330, 125, 520, 175, red, 'Cannot be changed\nafter its first value', white, 36)}
    </Node>,
  );

  yield* at(54.8);
  yield* pop(letCard);
  yield* at(56.4);
  yield* pop(constCard);

  yield* at(57.212);
  yield* showDetail('Spelled C - O - N - S - T');
  yield* at(62.425);
  yield* showDetail('const is short for constant');

  yield* at(65.037);
  yield* pop(letNote);
  yield* at(69.5);
  yield* pop(constNote);

  yield* at(75.7);
  yield* all(kwGroup().opacity(0, 0.3), hideHeading());
  kwGroup().remove();

  // =========================================================
  // 5. DATA TYPES  (76.062 - 104.412 s)
  // =========================================================
  yield* at(76.062);
  yield* showHeading('Data Types', 'What kind of information is stored?');

  const strCard = createRef<Rect>();
  const numCard = createRef<Rect>();
  const boolCard = createRef<Rect>();
  const typeGroup = createRef<Node>();

  view.add(
    <Node ref={typeGroup}>
      {card(strCard, -560, -30, 480, 300, blue, 'STRING\n"Areeba"', white, 54)}
      {card(numCard, 0, -30, 480, 300, orange, 'NUMBER\n15', white, 54)}
      {card(boolCard, 560, -30, 480, 300, green, 'BOOLEAN\ntrue or false', white, 46)}
    </Node>,
  );

  yield* at(79.175);
  yield* showDetail('A data type tells us what kind of information is stored');

  yield* at(84.212);
  yield* pop(strCard);
  yield* at(86.8);
  yield* showDetail('Text is written inside quotation marks');

  yield* at(90.912);
  yield* pop(numCard);
  yield* at(95.237);
  yield* showDetail('Numbers have no quotation marks');

  yield* at(98.912);
  yield* pop(boolCard);
  yield* at(101.5);
  yield* showDetail('A boolean has only two values');

  yield* at(104.0);
  yield* all(typeGroup().opacity(0, 0.3), hideHeading());
  typeGroup().remove();

  // =========================================================
  // 6. CODE EXAMPLE  (104.412 - 147.037 s)
  // =========================================================
  yield* at(104.412);
  yield* showHeading('Let’s Look at an Example', 'Three variables');

  const codeBox = createRef<Rect>();
  const line1 = createRef<Txt>();
  const line2 = createRef<Txt>();
  const line3 = createRef<Txt>();
  const tag1 = createRef<Rect>();
  const tag2 = createRef<Rect>();
  const tag3 = createRef<Rect>();
  const codeGroup = createRef<Node>();

  view.add(
    <Node ref={codeGroup}>
      <Rect ref={codeBox} x={-150} y={-30} width={1100} height={330}
        radius={28} fill={navy} opacity={0} scale={0.9} />
      <Txt ref={line1} x={-150} y={-110} width={1000} fontSize={50}
        fontWeight={700} fontFamily="Courier New, monospace" fill={yellow}
        textAlign="left" opacity={0} text={'let studentName = "Areeba";'} />
      <Txt ref={line2} x={-150} y={-30} width={1000} fontSize={50}
        fontWeight={700} fontFamily="Courier New, monospace" fill={yellow}
        textAlign="left" opacity={0} text="let age = 15;" />
      <Txt ref={line3} x={-150} y={50} width={1000} fontSize={50}
        fontWeight={700} fontFamily="Courier New, monospace" fill={yellow}
        textAlign="left" opacity={0} text="const isStudent = true;" />
      {card(tag1, 700, -110, 260, 70, blue, 'STRING', white, 34)}
      {card(tag2, 700, -30, 260, 70, orange, 'NUMBER', white, 34)}
      {card(tag3, 700, 50, 260, 70, green, 'BOOLEAN', white, 34)}
    </Node>,
  );

  yield* all(codeBox().opacity(1, 0.4), codeBox().scale(1, 0.4));

  yield* at(106.912);
  yield* line1().opacity(1, 0.4);
  yield* at(112.15);
  yield* pop(tag1);

  yield* at(114.95);
  yield* line2().opacity(1, 0.4);
  yield* at(119.9);
  yield* pop(tag2);

  yield* at(122.687);
  yield* line3().opacity(1, 0.4);
  yield* at(128.625);
  yield* pop(tag3);

  yield* at(131.55);
  yield* showDetail('We use const because this value should not change');

  yield* at(139.212);
  yield* showDetail('The names describe what each variable stores');
  yield* at(143.35);
  yield* showDetail('Good names make code easier to understand');

  yield* at(146.7);
  yield* all(codeGroup().opacity(0, 0.3), hideHeading());
  codeGroup().remove();

  // =========================================================
  // 7. REAL EXAMPLE  (147.037 - 160.562 s)
  // =========================================================
  yield* at(147.037);
  yield* showHeading('A Real Example', 'A student registration program');

  const regName = createRef<Rect>();
  const regAge = createRef<Rect>();
  const regStatus = createRef<Rect>();
  const regGroup = createRef<Node>();

  view.add(
    <Node ref={regGroup}>
      {card(regName, -560, -30, 480, 260, blue, 'Student name\nSTRING', white, 50)}
      {card(regAge, 0, -30, 480, 260, orange, 'Age\nNUMBER', white, 50)}
      {card(regStatus, 560, -30, 480, 260, green, 'Enrollment status\nBOOLEAN', white, 50)}
    </Node>,
  );

  yield* at(152.3);
  yield* pop(regName);
  yield* at(155.1);
  yield* pop(regAge);
  yield* at(157.2);
  yield* pop(regStatus);

  yield* at(160.2);
  yield* all(regGroup().opacity(0, 0.3), hideHeading());
  regGroup().remove();

  // =========================================================
  // 8. YOUR TURN  (160.562 - 177.437 s)
  // =========================================================
  yield* at(160.562);
  yield* showHeading('Your Turn to Try!', 'Create three variables');

  const tryName = createRef<Rect>();
  const tryAge = createRef<Rect>();
  const tryEnjoy = createRef<Rect>();
  const tryGroup = createRef<Node>();

  view.add(
    <Node ref={tryGroup}>
      {card(tryName, -560, -30, 480, 240, blue, 'Your name', white, 54)}
      {card(tryAge, 0, -30, 480, 240, orange, 'Your age', white, 54)}
      {card(tryEnjoy, 560, -30, 480, 240, green, 'Do you enjoy programming?', white, 44)}
    </Node>,
  );

  yield* at(165.6);
  yield* pop(tryName);
  yield* at(167.0);
  yield* pop(tryAge);
  yield* at(168.3);
  yield* pop(tryEnjoy);

  yield* at(169.962);
  yield* showDetail('Choose let or const, and a data type');
  yield* at(175.112);
  yield* showDetail('Take a moment to think...');

  yield* at(177.2);
  yield* all(tryGroup().opacity(0, 0.3), hideHeading());
  tryGroup().remove();

  // =========================================================
  // 9. QUICK CHECK  (177.437 - 204.6 s)
  // =========================================================
  yield* at(177.437);
  yield* showHeading('Quick Check!', 'Let’s see what you remember');

  const q = createRef<Rect>();
  const a = createRef<Rect>();
  const qTxt = createRef<Txt>();
  const aTxt = createRef<Txt>();
  const quizGroup = createRef<Node>();

  view.add(
    <Node ref={quizGroup}>
      <Rect ref={q} x={0} y={-90} width={1500} height={170} radius={28}
        fill={blue} opacity={0} scale={0.85}>
        <Txt ref={qTxt} text="" fontSize={50} fontWeight={800} fill={white}
          textAlign="center" textWrap="pre" />
      </Rect>
      <Rect ref={a} x={0} y={110} width={1500} height={150} radius={28}
        fill={green} opacity={0} scale={0.85}>
        <Txt ref={aTxt} text="" fontSize={64} fontWeight={800} fill={white}
          textAlign="center" textWrap="pre" />
      </Rect>
    </Node>,
  );

  function setQA(question: string, answer: string) {
    qTxt().text(fitText(question, 1400, 50));
    aTxt().text(fitText(answer, 1400, 64));
    q().scale(0.85);
    a().scale(0.85);
  }

  setQA('What do we call a named place that stores information?', 'A variable');
  yield* at(181.05);
  yield* pop(q);
  yield* at(185.075);
  yield* pop(a);

  yield* at(187.837);
  yield* all(q().opacity(0, 0.25), a().opacity(0, 0.25));
  setQA('Which keyword creates a variable that can be changed later?', 'let');
  yield* pop(q);
  yield* at(192.262);
  yield* pop(a);

  yield* at(194.487);
  yield* all(q().opacity(0, 0.25), a().opacity(0, 0.25));
  setQA('Which data type stores text?', 'A string');
  yield* pop(q);
  yield* at(197.4);
  yield* pop(a);

  yield* at(198.975);
  yield* all(q().opacity(0, 0.25), a().opacity(0, 0.25));
  setQA('Which data type stores only true or false?', 'A boolean');
  yield* pop(q);
  yield* at(202.962);
  yield* pop(a);

  yield* at(204.3);
  yield* all(quizGroup().opacity(0, 0.3), hideHeading());
  quizGroup().remove();

  // =========================================================
  // 10. GOODBYE  (204.625 - 219 s)
  // =========================================================
  yield* at(204.625);
  robot().x(-520);
  title().x(230);
  subtitle().x(230);
  title().width(1100);
  subtitle().width(1100);
  title().y(-120);
  subtitle().y(-30);
  yield* all(
    robot().opacity(1, 0.5),
    showHeading('Well Done!', 'You learned how variables store information'),
  );

  yield* at(207.15);
  yield* robot().position.y(-45, 0.4);
  yield* robot().position.y(-10, 0.4);
  yield* at(216.7);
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
