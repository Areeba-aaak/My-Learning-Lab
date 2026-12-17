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
// Grade 8 | Topic 8-3-5 | Working with Array Elements
// All picture times come from the sentence numbers in src/audio/grade8/g8-3-5.srt
// ---------------------------------------------------------------

// Caption lines: [start seconds, end seconds, text]
const CUES: [number, number, string][] = [
  [0.1, 2.875, "Hello, young programmers!"],
  [2.875, 5.737, "Welcome back to My Learning Lab."],
  [5.737, 8.912, "I am Robo, your learning buddy!"],
  [8.912, 13.125, "Today's lesson is: Working with Array Elements."],
  [13.125, 23.312, "By the end of this lesson, you will be able to access array elements, update values in an array, and use methods to add and remove elements."],
  [23.312, 25.087, "Let's begin!"],
  [25.087, 27.8, "Look at this array of fruits."],
  [27.8, 32.962, "It has three elements: Apple, Banana, and Mango."],
  [32.962, 36.812, "We can access an element using its index."],
  [36.812, 44.0, "fruits[1] gives us Banana, because counting starts from zero."],
  [44.0, 46.887, "We can also change an element."],
  [46.887, 52.687, "We write fruits[1] = \"Orange\"."],
  [52.687, 57.562, "Now index one stores Orange, and Banana is gone."],
  [57.562, 60.712, "Next, let's add a new element."],
  [60.712, 64.687, "The push method adds a value to the end of an array."],
  [64.687, 69.312, "fruits.push(\"Grapes\") puts Grapes at the end."],
  [69.312, 72.562, "Now the array has four elements."],
  [72.562, 75.437, "The pop method does the opposite."],
  [75.437, 78.85, "It removes the last element from the array."],
  [78.85, 82.0, "fruits.pop() removes Grapes."],
  [82.0, 87.462, "Finally, the length property tells us how many elements are in an array."],
  [87.462, 93.0, "Our fruits array has three elements, so fruits.length is 3."],
  [93.0, 94.725, "Be careful!"],
  [94.725, 98.825, "The last index is always one less than the length."],
  [98.825, 105.55, "These tools help programs manage lists, like a shopping cart that grows and shrinks."],
  [105.55, 107.837, "Let's do a quick check!"],
  [107.837, 111.487, "Which method adds an element to the end of an array?"],
  [111.487, 114.375, "That's right, the push method!"],
  [114.375, 117.537, "Which method removes the last element?"],
  [117.537, 120.412, "Excellent, the pop method!"],
  [120.412, 123.362, "What does the length property tell us?"],
  [123.362, 127.187, "Yes, how many elements the array has!"],
  [127.187, 129.275, "Now it's your turn!"],
  [129.275, 132.362, "Create an array of three colours."],
  [132.362, 138.812, "Change the second colour, add one new colour using push, and show the array length."],
  [138.812, 142.387, "Fantastic work, young programmers!"],
  [142.387, 146.562, "Keep practising, and I'll see you in the next lesson."],
  [146.562, 147.812, "Bye!"],
];

const END_TIME = 148.812; // video ends a little after the audio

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
    'Working with Array Elements',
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
      {card(obj1, -560, -30, 500, 230, blue, "1. Access array elements", white, 40)}
      {card(obj2, 0, -30, 500, 230, orange, "2. Update values in an array", white, 40)}
      {card(obj3, 560, -30, 500, 230, green, "3. Add and remove elements with methods", white, 40)}
    </Node>,
  );

  yield* at(frac(5, 0.34));
  yield* pop(obj1);
  yield* at(frac(5, 0.5));
  yield* pop(obj2);
  yield* at(frac(5, 0.72));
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
  // ARRAY ELEMENTS
  // =========================================================
  yield* at(T(7));
  yield* showHeading('Array Elements', 'Access, change, add and remove');

  const codeBox = createRef<Rect>();
  const codeLine = createRef<Txt>();
  const outBox = createRef<Rect>();
  const outTxt = createRef<Txt>();
  const fr = [createRef<Rect>(), createRef<Rect>(), createRef<Rect>(), createRef<Rect>()];
  const frTxt = [createRef<Txt>(), createRef<Txt>(), createRef<Txt>(), createRef<Txt>()];
  const bd = [createRef<Circle>(), createRef<Circle>(), createRef<Circle>(), createRef<Circle>()];
  const fruitX = [-630, -210, 210, 630];
  const fruitName = ['Apple', 'Banana', 'Mango', 'Grapes'];
  const fruitColor = [blue, yellow, green, orange];
  const fruitText = [white, navy, white, white];
  const arrGroup = createRef<Node>();

  view.add(
    <Node ref={arrGroup}>
      <Rect ref={codeBox} x={-250} y={-190} width={1100} height={110}
        radius={28} fill={navy} opacity={0} scale={0.9} />
      <Txt ref={codeLine} x={-250} y={-190} width={1050} fontSize={38}
        fontWeight={700} fontFamily="Courier New, monospace" fill={yellow}
        textAlign="center" opacity={0}
        text={'let fruits = ["Apple", "Banana", "Mango"];'} />
      <Rect ref={outBox} x={600} y={-190} width={420} height={110}
        radius={28} fill={green} opacity={0} scale={0.85}>
        <Txt ref={outTxt} text="Output: Banana" fontSize={40} fontWeight={800}
          fill={white} />
      </Rect>
      {[0, 1, 2, 3].map(i => (
        <Rect ref={fr[i]} x={fruitX[i]} y={-10} width={380} height={130}
          radius={28} fill={fruitColor[i]} opacity={0} scale={0.85}>
          <Txt ref={frTxt[i]} text={fruitName[i]} fontSize={54} fontWeight={800}
            fill={fruitText[i]} />
        </Rect>
      ))}
      {[0, 1, 2, 3].map(i => (
        <Circle ref={bd[i]} x={fruitX[i]} y={110} size={80} fill={yellow}
          opacity={0} scale={0.6}>
          <Txt text={String(i)} fontSize={46} fontWeight={800} fill={navy} />
        </Circle>
      ))}
    </Node>,
  );

  yield* all(codeBox().opacity(1, 0.4), codeBox().scale(1, 0.4));
  yield* codeLine().opacity(1, 0.4);

  yield* at(T(8));
  for (let i = 0; i < 3; i++) {
    yield* all(
      pop(fr[i]),
      bd[i]().opacity(1, 0.4),
      bd[i]().scale(1, 0.4),
    );
    yield* waitFor(0.5);
  }
  yield* at(T(9));
  yield* showDetail('We access an element with its index');
  yield* at(T(10));
  codeLine().text('console.log(fruits[1]);');
  outTxt().text('Output: Banana');
  yield* all(pop(outBox), fr[1]().scale(1.1, 0.3));
  yield* fr[1]().scale(1, 0.3);

  yield* at(T(11));
  yield* outBox().opacity(0, 0.3);
  yield* showDetail('We can change an element');
  yield* at(T(12));
  codeLine().text('fruits[1] = "Orange";');
  yield* at(T(13));
  frTxt[1]().text('Orange');
  fr[1]().fill(orange);
  frTxt[1]().fill(white);
  yield* fr[1]().scale(1.1, 0.25);
  yield* fr[1]().scale(1, 0.25);
  yield* showDetail('Index 1 now stores Orange');

  yield* at(T(14));
  yield* showDetail('Next, let’s add a new element');
  yield* at(T(15));
  codeLine().text('fruits.push("Grapes");');
  yield* showDetail('push() adds a value to the end');
  yield* at(T(16));
  yield* all(pop(fr[3]), bd[3]().opacity(1, 0.4), bd[3]().scale(1, 0.4));
  yield* at(T(17));
  yield* showDetail('Now the array has 4 elements');
  yield* at(T(18));
  yield* showDetail('pop() does the opposite');
  yield* at(T(19));
  codeLine().text('fruits.pop();');
  yield* showDetail('pop() removes the last element');
  yield* at(T(20));
  yield* all(fr[3]().opacity(0, 0.4), bd[3]().opacity(0, 0.4));
  yield* showDetail('Grapes is removed');

  yield* at(T(21));
  codeLine().text('console.log(fruits.length);');
  yield* showDetail('length tells us how many elements there are');
  yield* at(T(22));
  outTxt().text('Output: 3');
  yield* pop(outBox);
  yield* at(T(23));
  yield* showDetail('Be careful!');
  yield* at(T(24));
  yield* showDetail('The last index is always length - 1');
  yield* at(T(25));
  yield* showDetail('Like a shopping cart that grows and shrinks');

  yield* at(T(26) - 0.3);
  yield* all(arrGroup().opacity(0, 0.3), hideHeading());
  arrGroup().remove();

  // =========================================================
  // QUICK CHECK
  // =========================================================
  yield* at(T(26));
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

  setQA("Which method adds an element to the end of an array?", "push()");
  yield* at(T(27));
  yield* pop(q);
  yield* at(T(28));
  yield* pop(a);

  yield* at(T(29));
  yield* all(q().opacity(0, 0.25), a().opacity(0, 0.25));
  setQA("Which method removes the last element?", "pop()");
  yield* pop(q);
  yield* at(T(30));
  yield* pop(a);

  yield* at(T(31));
  yield* all(q().opacity(0, 0.25), a().opacity(0, 0.25));
  setQA("What does the length property tell us?", "How many elements the array has");
  yield* pop(q);
  yield* at(T(32));
  yield* pop(a);

  yield* at(T(33) - 0.3);
  yield* all(quizGroup().opacity(0, 0.3), hideHeading());
  quizGroup().remove();

  // =========================================================
  // YOUR TURN
  // =========================================================
  yield* at(T(33));
  yield* showHeading('Your Turn!', "Practise with an array");

  const turn1 = createRef<Rect>();
  const turn2 = createRef<Rect>();
  const turnGroup = createRef<Node>();

  view.add(
    <Node ref={turnGroup}>
      {card(turn1, 0, -60, 1300, 150, blue, "Make an array of 3 colours", white, 48)}
      {card(turn2, 0, 130, 1300, 150, orange, "Change the 2nd colour, add one with push(), show the length", white, 48)}
    </Node>,
  );

  yield* at(T(34));
  yield* pop(turn1);
  yield* at(T(35));
  yield* pop(turn2);

  yield* at(T(36) - 0.3);
  yield* all(turnGroup().opacity(0, 0.3), hideHeading());
  turnGroup().remove();

  // =========================================================
  // GOODBYE
  // =========================================================
  yield* at(T(36));
  robot().x(-520);
  title().x(230);
  subtitle().x(230);
  title().width(1100);
  subtitle().width(1100);
  title().y(-120);
  subtitle().y(-30);
  yield* all(
    robot().opacity(1, 0.5),
    showHeading('Fantastic Work!', "You can now manage array elements"),
  );

  yield* at(T(36) + 0.5);
  yield* robot().position.y(-45, 0.4);
  yield* robot().position.y(-10, 0.4);
  yield* at(T(38));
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
