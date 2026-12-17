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
// Grade 8 | Topic 8-3-6 | Introduction to Objects
// All picture times come from the sentence numbers in src/audio/grade8/g8-3-6.srt
// ---------------------------------------------------------------

// Caption lines: [start seconds, end seconds, text]
const CUES: [number, number, string][] = [
  [0.1, 2.875, "Hello, young programmers!"],
  [2.875, 5.737, "Welcome back to My Learning Lab."],
  [5.737, 8.912, "I am Robo, your learning buddy!"],
  [8.912, 13.175, "Today's lesson is: Introduction to Objects."],
  [13.175, 23.625, "By the end of this lesson, you will be able to explain what an object is, name its properties and values, and create and use a simple object."],
  [23.625, 25.4, "Let's begin!"],
  [25.4, 27.875, "Think about one student."],
  [27.875, 31.975, "A student has a name, an age, and a grade."],
  [31.975, 36.975, "An object stores all this related information in one place."],
  [36.975, 38.925, "Look at this code."],
  [38.925, 43.712, "We write let student = { }, with curly brackets."],
  [43.712, 47.512, "Inside the brackets, we write properties."],
  [47.512, 52.6, "Each property has a name, which we call a key, and a value."],
  [52.6, 57.187, "The first property has the key name, and the value \"Areeba\"."],
  [57.187, 61.525, "The second has the key age, and the value 16."],
  [61.525, 65.55, "The third has the key grade, and the value 8."],
  [65.55, 71.875, "We write a colon between each key and its value, and a comma between the properties."],
  [71.875, 75.662, "To read a value, we use dot notation."],
  [75.662, 80.212, "We write the object name, a dot, and then the key."],
  [80.212, 86.287, "For example, console.log(student.name) shows Areeba."],
  [86.287, 90.837, "Now, what is the difference between an array and an object?"],
  [90.837, 96.287, "An array stores an ordered list, and we find items by their index."],
  [96.287, 101.975, "An object stores named properties, and we find values by their key."],
  [101.975, 107.85, "A school system can use an object to keep all the information about one student."],
  [107.85, 110.137, "Let's do a quick check!"],
  [110.137, 113.062, "What do we call the name of a property?"],
  [113.062, 115.437, "That's right, the key!"],
  [115.437, 119.925, "Which notation do we use to read a value from an object?"],
  [119.925, 122.887, "Excellent, dot notation!"],
  [122.887, 126.275, "How do we show the name of the student object?"],
  [126.275, 129.1, "Yes, student.name!"],
  [129.1, 131.187, "Now it's your turn!"],
  [131.187, 137.962, "Create an object named book with three properties: title, author, and pages."],
  [137.962, 142.362, "Then show the title and the author using dot notation."],
  [142.362, 145.937, "Fantastic work, young programmers!"],
  [145.937, 150.112, "Keep practising, and I'll see you in the next lesson."],
  [150.112, 151.362, "Bye!"],
];

const END_TIME = 152.362; // video ends a little after the audio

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


// Start time (seconds) of sentence number n in the .srt file
const T = (n: number) => CUES[n - 1][0];
// A moment part-way through sentence n (0 = start of the sentence, 1 = end)
const frac = (n: number, f: number) => T(n) + f * (CUES[n - 1][1] - CUES[n - 1][0]);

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
    yield* at(END_TIME - 0.8);
    yield* captionBar().opacity(0, 0.4);
  }
  yield captions();

  // =========================================================
  // INTRO + OBJECTIVES
  // =========================================================
  yield* at(T(1));
  yield* all(
    robot().opacity(1, 0.8),
    robot().position.x(-520, 1.0),
  );

  yield* at(T(2));
  title().x(230);
  subtitle().x(230);
  title().width(1100);
  subtitle().width(1100);
  title().y(-120);
  subtitle().y(-30);
  yield* showHeading(
    'Welcome to My Learning Lab!',
    'Introduction to Objects',
  );

  yield* at(T(3) + 0.1);
  yield* robot().position.y(-45, 0.35);
  yield* robot().position.y(-10, 0.35);

  yield* at(T(5) - 0.4);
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

  yield* at(T(5));
  yield* showHeading('What You Will Learn', 'By the end of this lesson');

  const obj1 = createRef<Rect>();
  const obj2 = createRef<Rect>();
  const obj3 = createRef<Rect>();
  const objects = createRef<Node>();

  view.add(
    <Node ref={objects}>
      {card(obj1, -560, -30, 500, 230, blue, "1. Explain what an object is", white, 40)}
      {card(obj2, 0, -30, 500, 230, orange, "2. Name its properties and values", white, 40)}
      {card(obj3, 560, -30, 500, 230, green, "3. Create and use a simple object", white, 40)}
    </Node>,
  );

  yield* at(frac(5, 0.33));
  yield* pop(obj1);
  yield* at(frac(5, 0.52));
  yield* pop(obj2);
  yield* at(frac(5, 0.78));
  yield* pop(obj3);

  yield* at(T(6) - 0.4);
  yield* all(objects().opacity(0, 0.3), hideHeading());
  objects().remove();

  // "Let's begin!"
  yield* at(T(6));
  robot().x(0);
  yield* robot().opacity(1, 0.3);
  yield* robot().position.y(-60, 0.3);
  yield* robot().position.y(-10, 0.3);
  yield* at(T(7) - 0.3);
  yield* robot().opacity(0, 0.25);
  robot().x(-520);
  detail().y(260);

  // =========================================================
  // THINK ABOUT ONE STUDENT
  // =========================================================
  yield* at(T(7));
  yield* showHeading('Think About One Student', 'Related information');

  const stName = createRef<Rect>();
  const stAge = createRef<Rect>();
  const stGrade = createRef<Rect>();
  const stGroup = createRef<Node>();

  view.add(
    <Node ref={stGroup}>
      {card(stName, -560, -30, 400, 200, blue, 'Name', white, 56)}
      {card(stAge, 0, -30, 400, 200, orange, 'Age', white, 56)}
      {card(stGrade, 560, -30, 400, 200, green, 'Grade', white, 56)}
    </Node>,
  );

  yield* at(T(8));
  yield* pop(stName);
  yield* waitFor(0.9);
  yield* pop(stAge);
  yield* waitFor(0.9);
  yield* pop(stGrade);
  yield* at(T(9));
  yield* showDetail('An object stores related information in one place');

  yield* at(T(10) - 0.3);
  yield* all(stGroup().opacity(0, 0.3), hideHeading());
  stGroup().remove();

  // =========================================================
  // OUR FIRST OBJECT
  // =========================================================
  yield* at(T(10));
  yield* showHeading('Our First Object', 'Curly brackets { }');

  const codeBox = createRef<Rect>();
  const l1 = createRef<Txt>();
  const l2 = createRef<Txt>();
  const l3 = createRef<Txt>();
  const l4 = createRef<Txt>();
  const l5 = createRef<Txt>();
  const keyTag = createRef<Rect>();
  const valTag = createRef<Rect>();
  const dotCard = createRef<Rect>();
  const consoleCard = createRef<Rect>();
  const outCard = createRef<Rect>();
  const objGroup = createRef<Node>();

  const codeLineProps = {x: -250, width: 800, fontSize: 46, fontWeight: 700,
    fontFamily: 'Courier New, monospace', fill: yellow, textAlign: 'left' as const,
    textWrap: 'pre' as const, opacity: 0};

  view.add(
    <Node ref={objGroup}>
      <Rect ref={codeBox} x={-250} y={-20} width={900} height={400}
        radius={28} fill={navy} opacity={0} scale={0.9} />
      <Txt ref={l1} y={-150} text="let student = {" {...codeLineProps} />
      <Txt ref={l2} y={-80} text={'  name: "Areeba",'} {...codeLineProps} />
      <Txt ref={l3} y={-10} text="  age: 16," {...codeLineProps} />
      <Txt ref={l4} y={60} text="  grade: 8" {...codeLineProps} />
      <Txt ref={l5} y={130} text="};" {...codeLineProps} />
      {card(keyTag, 610, -80, 640, 110, blue, 'KEY = the name', white, 44)}
      {card(valTag, 610, 60, 640, 110, green, 'VALUE = the information', white, 40)}
      {card(dotCard, 610, -90, 640, 110, orange, 'student.name', white, 54)}
      {card(consoleCard, 610, 20, 640, 90, navy, 'console.log(student.name);', yellow, 32)}
      {card(outCard, 610, 130, 640, 90, green, 'Output: Areeba', white, 46)}
    </Node>,
  );

  yield* at(T(10) + 0.4);
  yield* all(codeBox().opacity(1, 0.4), codeBox().scale(1, 0.4));
  yield* at(T(11));
  yield* all(l1().opacity(1, 0.4), l5().opacity(1, 0.4));
  yield* at(T(12));
  yield* showDetail('The properties go inside the curly brackets');
  yield* at(T(13));
  yield* showDetail('Each property has a key and a value');
  yield* pop(keyTag);
  yield* waitFor(1.5);
  yield* pop(valTag);
  yield* at(T(14));
  yield* l2().opacity(1, 0.4);
  yield* at(T(15));
  yield* l3().opacity(1, 0.4);
  yield* at(T(16));
  yield* l4().opacity(1, 0.4);
  yield* at(T(17));
  yield* showDetail('A colon : after each key, a comma , after each property');

  yield* at(T(18));
  yield* all(keyTag().opacity(0, 0.3), valTag().opacity(0, 0.3));
  yield* showDetail('We read a value with dot notation');
  yield* at(T(19));
  yield* pop(dotCard);
  yield* at(T(20));
  yield* pop(consoleCard);
  yield* waitFor(0.8);
  yield* pop(outCard);

  yield* at(T(21) - 0.3);
  yield* all(objGroup().opacity(0, 0.3), hideHeading());
  objGroup().remove();

  // =========================================================
  // ARRAY OR OBJECT?
  // =========================================================
  yield* at(T(21));
  yield* showHeading('Array vs Object', 'Two ways to store data');

  const arrCard = createRef<Rect>();
  const objCard = createRef<Rect>();
  const vsGroup = createRef<Node>();

  view.add(
    <Node ref={vsGroup}>
      {card(arrCard, -440, -20, 700, 340, blue, 'ARRAY\nordered list\nfind by INDEX\nsubjects[0]', white, 46)}
      {card(objCard, 440, -20, 700, 340, orange, 'OBJECT\nnamed properties\nfind by KEY\nstudent.name', white, 46)}
    </Node>,
  );

  yield* at(T(22));
  yield* pop(arrCard);
  yield* at(T(23));
  yield* pop(objCard);
  yield* at(T(24));
  yield* showDetail('A school system can use an object for one student');

  yield* at(T(25) - 0.3);
  yield* all(vsGroup().opacity(0, 0.3), hideHeading());
  vsGroup().remove();

  // =========================================================
  // QUICK CHECK
  // =========================================================
  yield* at(T(25));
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

  setQA("What do we call the name of a property?", "The key");
  yield* at(T(26));
  yield* pop(q);
  yield* at(T(27));
  yield* pop(a);

  yield* at(T(28));
  yield* all(q().opacity(0, 0.25), a().opacity(0, 0.25));
  setQA("Which notation do we use to read a value from an object?", "Dot notation");
  yield* pop(q);
  yield* at(T(29));
  yield* pop(a);

  yield* at(T(30));
  yield* all(q().opacity(0, 0.25), a().opacity(0, 0.25));
  setQA("How do we show the name of the student object?", "student.name");
  yield* pop(q);
  yield* at(T(31));
  yield* pop(a);

  yield* at(T(32) - 0.3);
  yield* all(quizGroup().opacity(0, 0.3), hideHeading());
  quizGroup().remove();

  // =========================================================
  // YOUR TURN
  // =========================================================
  yield* at(T(32));
  yield* showHeading('Your Turn!', "Create an object");

  const turn1 = createRef<Rect>();
  const turn2 = createRef<Rect>();
  const turnGroup = createRef<Node>();

  view.add(
    <Node ref={turnGroup}>
      {card(turn1, 0, -60, 1300, 150, blue, "Make an object named book: title, author, pages", white, 48)}
      {card(turn2, 0, 130, 1300, 150, orange, "Show the title and the author with dot notation", white, 48)}
    </Node>,
  );

  yield* at(T(33));
  yield* pop(turn1);
  yield* at(T(34));
  yield* pop(turn2);

  yield* at(T(35) - 0.3);
  yield* all(turnGroup().opacity(0, 0.3), hideHeading());
  turnGroup().remove();

  // =========================================================
  // GOODBYE
  // =========================================================
  yield* at(T(35));
  robot().x(-520);
  title().x(230);
  subtitle().x(230);
  title().width(1100);
  subtitle().width(1100);
  title().y(-120);
  subtitle().y(-30);
  yield* all(
    robot().opacity(1, 0.5),
    showHeading('Fantastic Work!', "You learned how objects organise information"),
  );

  yield* at(T(35) + 0.5);
  yield* robot().position.y(-45, 0.4);
  yield* robot().position.y(-10, 0.4);
  yield* at(T(37));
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
