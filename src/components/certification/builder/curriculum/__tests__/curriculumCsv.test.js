// Tests for the Curriculum Builder's CSV export/import (pure functions only - no DOM, no server).
//
//   node -r sucrase/register -r ./src/components/certification/learner/__tests__/harness.cjs \
//        --test src/components/certification/builder/curriculum/__tests__/curriculumCsv.test.js
const test = require('node:test');
const assert = require('node:assert/strict');

const {
  parseCsv,
  serializeCurriculumCsv,
  parseCurriculumCsv,
  countCurriculum,
  LESSON_TYPES,
  QUESTION_TYPES,
  ROW_TYPES,
} = require('../curriculumCsv');

const SAMPLE = [
  {
    title: 'Foundations',
    description: '<p>Start, with a comma</p>',
    lessons: [
      {
        title: 'Welcome video',
        lesson_type: 'video',
        content_url: 'https://host.test/v1',
        text_content: '',
        duration_minutes: '12',
        questions: [],
      },
      {
        title: 'Knowledge check',
        lesson_type: 'quiz',
        content_url: '',
        text_content: '',
        duration_minutes: '',
        questions: [
          {
            prompt: 'What is 2 + 2?',
            question_type: 'single_choice',
            options: [
              { text: '3', is_correct: false },
              { text: '4', is_correct: true },
            ],
          },
          {
            prompt: 'Pick the primes',
            question_type: 'multiple_choice',
            options: [
              { text: '2', is_correct: true },
              { text: '4', is_correct: false },
              { text: '5', is_correct: true },
            ],
          },
        ],
      },
      {
        title: 'Reading',
        lesson_type: 'text',
        content_url: '',
        text_content: 'Some text, with "quotes"',
        duration_minutes: '',
        questions: [],
      },
    ],
  },
];

test('serialize -> parse round-trips modules, lessons and questions', () => {
  const parsed = parseCurriculumCsv(serializeCurriculumCsv(SAMPLE));
  assert.deepEqual(parsed.errors, []);
  assert.equal(parsed.modules.length, 1);
  const parsedModule = parsed.modules[0];
  assert.equal(parsedModule.title, 'Foundations');
  assert.equal(parsedModule.description, '<p>Start, with a comma</p>');
  assert.equal(parsedModule.lessons.length, 3);

  const video = parsedModule.lessons[0];
  assert.equal(video.lesson_type, 'video');
  assert.equal(video.content_url, 'https://host.test/v1');
  assert.equal(video.duration_minutes, '12');

  const quiz = parsedModule.lessons[1];
  assert.equal(quiz.lesson_type, 'quiz');
  assert.equal(quiz.questions.length, 2);
  assert.deepEqual(
    quiz.questions[0].options.map(option => [option.text, option.is_correct]),
    [
      ['3', false],
      ['4', true],
    ]
  );
  assert.deepEqual(
    quiz.questions[1].options.map(option => option.is_correct),
    [true, false, true]
  );

  const text = parsedModule.lessons[2];
  assert.equal(text.text_content, 'Some text, with "quotes"');
});

test('serialize writes every lesson type the builder offers and the standard header', () => {
  const modules = LESSON_TYPES.map(lessonType => ({
    title: 'M-' + lessonType,
    description: '',
    lessons: [{ title: 'L-' + lessonType, lesson_type: lessonType, content_url: '', text_content: '', duration_minutes: '', questions: [] }],
  }));
  const csv = serializeCurriculumCsv(modules);
  const header = csv.split('\r\n')[0].split(',');
  for (const column of ['type', 'module', 'lesson_title', 'lesson_type', 'content_url', 'correct_options']) {
    assert.ok(header.includes(column), 'header is missing ' + column);
  }
  assert.deepEqual(QUESTION_TYPES, ['single_choice', 'multiple_choice']);
  assert.deepEqual(ROW_TYPES, ['module', 'lesson', 'question']);
  const parsed = parseCurriculumCsv(csv);
  assert.deepEqual(parsed.errors, []);
  assert.equal(parsed.modules.length, LESSON_TYPES.length);
});

test('parseCsv handles quoted commas, escaped quotes, embedded newlines and a BOM', () => {
  const rows = parseCsv('\uFEFFa,b\r\n"one, two","say ""hi"""\r\n"multi\nline",x\r\n');
  assert.deepEqual(rows, [
    ['a', 'b'],
    ['one, two', 'say "hi"'],
    ['multi\nline', 'x'],
  ]);
  // An UNQUOTED line break is a row separator (RFC 4180), not part of the cell.
  assert.deepEqual(parseCsv('a,b\nc,d\n'), [
    ['a', 'b'],
    ['c', 'd'],
  ]);
});

test('parseCurriculumCsv reports structural problems with their row numbers', () => {
  const bad = [
    'type,module,lesson_title,lesson_type,question,question_type,option_1,option_2,correct_options',
    'lesson,Missing,Intro,video,,,,,,', // lesson before its module
    'lesson,,Untitled,video,,,,,,', // no lesson_title
    'lesson,M1,Broken,wrong-type,,,,,', // unknown lesson_type
    'module,M1,,,,,,,',
    'module,M1,,,,,,,', // duplicate module
    'question,M1,,,,not_a_type,A,B,1', // question with no quiz lesson + bad type + no prompt
  ].join('\n');
  const parsed = parseCurriculumCsv(bad);
  assert.ok(parsed.errors.length >= 4, 'expected several errors, got: ' + JSON.stringify(parsed.errors));
  assert.ok(parsed.errors.some(error => error.startsWith('Row 2:')), parsed.errors.join('\n'));
  assert.ok(parsed.errors.some(error => error.includes('its module row must come first')), parsed.errors.join('\n'));
  assert.ok(parsed.errors.some(error => error.includes('unknown lesson_type')), parsed.errors.join('\n'));
  assert.ok(parsed.errors.some(error => error.includes('duplicate module')), parsed.errors.join('\n'));
  // The one structurally valid module row parsed fine; the import is still refused because errors exist.
  assert.deepEqual(
    parsed.modules.map(module => module.title),
    ['M1']
  );
});

test('questions are rejected on a non-quiz lesson and correct_options are validated', () => {
  const notQuiz = [
    'type,module,lesson_title,lesson_type,question,question_type,option_1,option_2,correct_options',
    'module,M1,,,,,,,',
    'lesson,M1,Intro,video,,,,,,',
    'question,M1,Intro,,Is this fine?,single_choice,A,B,1',
  ].join('\n');
  const parsedNotQuiz = parseCurriculumCsv(notQuiz);
  assert.ok(parsedNotQuiz.errors.some(error => error.includes('only go on a quiz lesson')), parsedNotQuiz.errors.join('\n'));

  const badCorrect = [
    'type,module,lesson_title,lesson_type,question,question_type,option_1,option_2,correct_options',
    'module,M1,,,,,,,',
    'lesson,M1,Quiz,quiz,,,,,,',
    'question,M1,Quiz,,Q?,single_choice,A,B,1;2', // two answers for single_choice
    'question,M1,Quiz,,Q2?,single_choice,A,B,9', // out of range
  ].join('\n');
  const parsedCorrect = parseCurriculumCsv(badCorrect);
  assert.equal(parsedCorrect.errors.length, 2, JSON.stringify(parsedCorrect.errors));
  assert.ok(parsedCorrect.errors.every(error => error.includes('correct_options')), JSON.stringify(parsedCorrect.errors));
});

test('an empty file or a header without type is refused', () => {
  assert.deepEqual(parseCurriculumCsv('').errors, ['The file is empty.']);
  const noType = parseCurriculumCsv('module,title\nM1,x');
  assert.equal(noType.errors.length, 1);
  assert.ok(noType.errors[0].includes('"type"'));
  const onlyHeader = parseCurriculumCsv('type,module\n');
  assert.deepEqual(onlyHeader.modules, []);
  assert.deepEqual(onlyHeader.errors, ['The file has no module rows to import.']);
});

test('countCurriculum counts modules, lessons and questions', () => {
  assert.deepEqual(countCurriculum(parseCurriculumCsv(serializeCurriculumCsv(SAMPLE)).modules), {
    modules: 1,
    lessons: 3,
    questions: 2,
  });
  assert.deepEqual(countCurriculum([]), { modules: 0, lessons: 0, questions: 0 });
});

test('import order: rows may interleave but a question still finds its quiz', () => {
  // Exported order, shuffled: module row last would fail; questions right after their lesson work.
  const csv = [
    'type,module,lesson_title,lesson_type,description,question,question_type,option_1,option_2,correct_options',
    'module,M1,,,,,,,',
    'lesson,M1,Quiz,quiz,,,,,,',
    'question,M1,Quiz,,,Q?,single_choice,A,B,2',
    'lesson,M1,Video,video,,,,,,',
  ].join('\n');
  const parsed = parseCurriculumCsv(csv);
  assert.deepEqual(parsed.errors, []);
  assert.deepEqual(
    parsed.modules[0].lessons.map(lesson => lesson.title),
    ['Quiz', 'Video']
  );
  assert.equal(parsed.modules[0].lessons[0].questions[0].options[1].is_correct, true);
});
