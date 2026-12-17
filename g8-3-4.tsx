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
// Grade 8 | Topic 8-3-4 | Introduction to Arrays
// All picture times come from the sentence numbers in src/audio/grade8/g8-3-4.srt
// ---------------------------------------------------------------

// Caption lines: [start seconds, end seconds, text]
const CUES: [number, number, string][] = [
  [0.1, 2.875, "Hello, young programmers!"],
  [2.875, 5.737, "Welcome back to My Learning Lab."],
  [5.737, 8.912, "I am Robo, your learning buddy!"],
  [8.912, 12.912, "Today's lesson is: Introduction to Arrays."],
  [12.912, 23.325, "By the end of this lesson, you will be able to explain what an array is, create an array in JavaScript, and find array elements using their index."],
  [23.325, 25.1, "Let's begin!"],
  [25.1, 29.025, "Imagine you want to store five subject names."],
  [29.025, 33.312, "Making five separate variables takes a lot of work."],
  [33.312, 36.1, "An array solves this problem."],
  [36.1, 40.2, "An array stores many values in one variable."],
  [40.2, 42.15, "Look at this code."],
  [42.15, 47.075, "We write let subjects = [ ], with square brackets."],
  [47.075, 53.65, "Inside the brackets, we put three strings: \"Math\", \"English\", and \"Computer\"."],
  [53.65, 57.825, "Each value inside an array is called an element."],
  [57.825, 62.025, "Every element also has a number called an index."],
  [62.025, 65.837, "The index tells us the position of the element."],
  [65.837, 67.575, "Be careful!"],
  [67.575, 70.987, "JavaScript starts counting from zero."],
  [70.987, 74.1, "So Math is at index zero."],
  [74.1, 76.812, "English is at index one."],
  [76.812, 79.675, "Computer is at index two."],
  [79.675, 86.325, "To get an element, we write the array name, and then the index inside square brackets."],
  [86.325, 94.012, "For example, console.log(subjects[0]) shows Math."],
  [94.012, 100.425, "Arrays keep related information together, like all the subjects a student has chosen."],
  [100.425, 102.712, "Let's do a quick check!"],
  [102.712, 106.15, "What do we call each value inside an array?"],
  [106.15, 108.787, "That's right, an element!"],
  [108.787, 111.925, "What is the index of the first element?"],
  [111.925, 114.675, "Excellent, it is zero!"],
  [114.675, 119.175, "In our subjects array, which element is at index two?"],
  [119.175, 121.825, "Yes, it is Computer!"],
  [121.825, 123.912, "Now it's your turn!"],
  [123.912, 128.125, "Create an array with five of your favourite subjects."],
  [128.125, 132.962, "Then show the first and the third elements using their indexes."],
  [132.962, 136.537, "Fantastic work, young programmers!"],
  [136.537, 140.712, "Keep practising, and I'll see you in the next lesson."],
  [140.712, 141.962, "Bye!"],
];

const END_TIME = 142.962; // video ends a little after the audio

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
    'Introduction to Arrays',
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
      {card(obj1, -560, -30, 500, 230, blue, "1. Explain what an array is", white, 40)}
      {card(obj2, 0, -30, 500, 230, orange, "2. Create an array in JavaScript", white, 40)}
      {card(obj3, 560, -30, 500, 230, green, "3. Find elements using their index", white, 40)}
    </Node>,
  );

  yield* at(frac(5, 0.32));
  yield* pop(obj1);
  yield* at(frac(5, 0.5));
  yield* pop(obj2);
  yield* at(frac(5, 0.74));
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
  // WHY ARRAYS
  // =========================================================
  yield* at(T(7));
  yield* showHeading('Why Do We Need Arrays?', 'Storing many values');

  const subj = [createRef<Rect>(), createRef<Rect>(), createRef<Rect>(), createRef<Rect>(), createRef<Rect>()];
  const oneArray = createRef<Rect>();
  const whyGroup = createRef<Node>();

  view.add(
    <Node ref={whyGroup}>
      {card(subj[0], -640, -30, 280, 130, blue, 'Subject 1', white, 36)}
      {card(subj[1], -320, -30, 280, 130, blue, 'Subject 2', white, 36)}
      {card(subj[2], 0, -30, 280, 130, blue, 'Subject 3', white, 36)}
      {card(subj[3], 320, -30, 280, 130, blue, 'Subject 4', white, 36)}
      {card(subj[4], 640, -30, 280, 130, blue, 'Subject 5', white, 36)}
      {card(oneArray, 0, -30, 1000, 180, orange, 'ONE ARRAY\nmany values', white, 56)}
    </Node>,
  );

  yield* at(T(7) + 0.4);
  for (const s of subj) {
    yield* pop(s);
    yield* waitFor(0.3);
  }
  yield* at(T(8));
  yield* showDetail('Five separate variables = a lot of work');
  yield* at(T(9));
  yield* all(...subj.map(s => s().opacity(0, 0.3)));
  yield* pop(oneArray);
  yield* at(T(10));
  yield* showDetail('An array stores many values in one variable');

  yield* at(T(11) - 0.3);
  yield* all(whyGroup().opacity(0, 0.3), hideHeading());
  whyGroup().remove();

  // =========================================================
  // OUR FIRST ARRAY
  // =========================================================
  yield* at(T(11));
  yield* showHeading('Our First Array', 'Square brackets [ ]');

  const codeBox = createRef<Rect>();
  const codeLine = createRef<Txt>();
  const els = [createRef<Rect>(), createRef<Rect>(), createRef<Rect>()];
  const bd = [createRef<Circle>(), createRef<Circle>(), createRef<Circle>()];
  const outCard = createRef<Rect>();
  const arrGroup = createRef<Node>();

  view.add(
    <Node ref={arrGroup}>
      <Rect ref={codeBox} x={0} y={-190} width={1500} height={110}
        radius={28} fill={navy} opacity={0} scale={0.9} />
      <Txt ref={codeLine} x={0} y={-190} width={1450} fontSize={44}
        fontWeight={700} fontFamily="Courier New, monospace" fill={yellow}
        textAlign="center" opacity={0} text="let subjects = [ ];" />
      {card(els[0], -420, 10, 360, 130, blue, 'Math', white, 54)}
      {card(els[1], 0, 10, 360, 130, orange, 'English', white, 54)}
      {card(els[2], 420, 10, 360, 130, green, 'Computer', white, 50)}
      <Circle ref={bd[0]} x={-420} y={130} size={90} fill={yellow} opacity={0} scale={0.6}>
        <Txt text="0" fontSize={52} fontWeight={800} fill={navy} />
      </Circle>
      <Circle ref={bd[1]} x={0} y={130} size={90} fill={yellow} opacity={0} scale={0.6}>
        <Txt text="1" fontSize={52} fontWeight={800} fill={navy} />
      </Circle>
      <Circle ref={bd[2]} x={420} y={130} size={90} fill={yellow} opacity={0} scale={0.6}>
        <Txt text="2" fontSize={52} fontWeight={800} fill={navy} />
      </Circle>
      {card(outCard, 0, 150, 700, 100, green, 'Output: Math', white, 50)}
    </Node>,
  );

  yield* at(T(11) + 0.4);
  yield* all(codeBox().opacity(1, 0.4), codeBox().scale(1, 0.4));
  yield* at(T(12));
  yield* codeLine().opacity(1, 0.4);
  yield* at(T(13));
  codeLine().text('let subjects = ["Math", "English", "Computer"];');

  yield* at(T(14));
  yield* showDetail('Each value is called an element');
  yield* pop(els[0]);
  yield* waitFor(0.6);
  yield* pop(els[1]);
  yield* waitFor(0.6);
  yield* pop(els[2]);
  yield* at(T(15));
  yield* showDetail('Every element has an index');
  yield* at(T(16));
  yield* showDetail('The index is the position of the element');
  yield* at(T(17));
  yield* showDetail('Be careful!');
  yield* at(T(18));
  yield* showDetail('JavaScript starts counting from zero');

  yield* at(T(19));
  yield* all(bd[0]().opacity(1, 0.3), bd[0]().scale(1, 0.3));
  yield* at(T(20));
  yield* all(bd[1]().opacity(1, 0.3), bd[1]().scale(1, 0.3));
  yield* at(T(21));
  yield* all(bd[2]().opacity(1, 0.3), bd[2]().scale(1, 0.3));

  yield* at(T(22));
  yield* all(bd[0]().opacity(0, 0.3), bd[1]().opacity(0, 0.3), bd[2]().opacity(0, 0.3));
  codeLine().text('console.log(subjects[0]);');
  yield* showDetail('Array name + index inside square brackets');
  yield* at(T(23));
  yield* pop(outCard);
  yield* els[0]().scale(1.1, 0.25);
  yield* els[0]().scale(1, 0.25);
  yield* at(T(24));
  yield* showDetail('Arrays keep related information together');

  yield* at(T(25) - 0.3);
  yield* all(arrGroup().opacity(0, 0.3), hideHeading());
  arrGroup().remove();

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

  setQA("What do we call each value inside an array?", "An element");
  yield* at(T(26));
  yield* pop(q);
  yield* at(T(27));
  yield* pop(a);

  yield* at(T(28));
  yield* all(q().opacity(0, 0.25), a().opacity(0, 0.25));
  setQA("What is the index of the first element?", "Zero (0)");
  yield* pop(q);
  yield* at(T(29));
  yield* pop(a);

  yield* at(T(30));
  yield* all(q().opacity(0, 0.25), a().opacity(0, 0.25));
  setQA("In our subjects array, which element is at index 2?", "Computer");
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
  yield* showHeading('Your Turn!', "Create an array");

  const turn1 = createRef<Rect>();
  const turn2 = createRef<Rect>();
  const turnGroup = createRef<Node>();

  view.add(
    <Node ref={turnGroup}>
      {card(turn1, 0, -60, 1300, 150, blue, "Make an array with 5 favourite subjects", white, 48)}
      {card(turn2, 0, 130, 1300, 150, orange, "Show the 1st and 3rd elements using their indexes", white, 48)}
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
    showHeading('Fantastic Work!', "You learned how arrays store many values"),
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
