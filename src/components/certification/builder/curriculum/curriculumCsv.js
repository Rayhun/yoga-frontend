// Pure CSV import/export for the Curriculum Builder (Sep 29 2026 feedback point 5a: "Need csv
// export / import for Courses, Modules, Lessons, Quizzes"). No React, no I/O, so it is testable
// with Node's runner; the UI (CurriculumBuilderSection) and the server calls (useCurriculum's
// importModules) live elsewhere.
//
// File shape - one header row, then rows in this order (the exporter always writes them in this
// order, and an import requires it so a question can name the quiz it belongs to):
//
//   type=module   module=<title>  description=<module description>
//   type=lesson   module=<title>  lesson_title=...  lesson_type=...  content_url=...  text_content=...  duration_minutes=...
//   type=question module=<title>  lesson_title=<quiz>  question=...  question_type=...  option_1..N  correct_options=1;3
//
// "module" + "lesson_title" are the natural key a row refers to; module titles must be unique in
// the file. option_N columns are discovered from the header (export writes as many as the widest
// quiz needs, at least 2), and correct_options holds 1-based option numbers joined by ";" (one
// number for single_choice, one or more for multiple_choice).
import { LESSON_TYPE_OPTIONS } from './lessonTypes';
import { MULTIPLE_CHOICE, SINGLE_CHOICE } from '@/components/certification/builder/sections/curriculumFields';

export const ROW_TYPES = ['module', 'lesson', 'question'];
export const QUESTION_TYPES = [SINGLE_CHOICE, MULTIPLE_CHOICE];
const MIN_OPTIONS = 2;
const MIN_OPTION_COLUMNS = 2;

// Fixed columns, in order. The option_N columns sit between question_type and correct_options.
const FIXED_BEFORE_OPTIONS = [
  'type',
  'module',
  'lesson_title',
  'lesson_type',
  'content_url',
  'text_content',
  'duration_minutes',
  'description',
  'question',
  'question_type',
];
const FIXED_AFTER_OPTIONS = ['correct_options'];

export const LESSON_TYPES = LESSON_TYPE_OPTIONS.map(option => option.value);

// --- CSV plumbing (RFC 4180: quotes doubled, commas/newlines only inside quotes) ---

const escapeCell = value => {
  const text = value === null || value === undefined ? '' : String(value);
  return /[",\r\n]/.test(text) ? '"' + text.replace(/"/g, '""') + '"' : text;
};

// Splits CSV text into rows of cells. Handles quoted cells containing commas, quotes and line
// breaks, LF and CRLF, and a UTF-8 BOM (Excel adds one).
export const parseCsv = text => {
  const source = String(text || '').replace(/^\uFEFF/, '');
  const rows = [];
  let row = [];
  let cell = '';
  let inQuotes = false;
  for (let i = 0; i < source.length; i += 1) {
    const char = source[i];
    if (inQuotes) {
      if (char === '"') {
        if (source[i + 1] === '"') {
          cell += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        cell += char;
      }
      continue;
    }
    if (char === '"' && cell === '') {
      inQuotes = true;
    } else if (char === ',') {
      row.push(cell);
      cell = '';
    } else if (char === '\n') {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
    } else if (char === '\r') {
      if (source[i + 1] === '\n') continue; // CRLF: the \n terminates the row
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += char;
    }
  }
  if (cell !== '' || row.length) {
    row.push(cell);
    rows.push(row);
  }
  // A trailing newline must not invent an empty last row.
  return rows.filter((cells, index) => index === 0 || cells.some(value => value.trim() !== ''));
};

// --- export ---

const optionColumnsFor = modules => {
  let widest = MIN_OPTION_COLUMNS;
  (modules || []).forEach(module => {
    (module.lessons || []).forEach(lesson => {
      if (lesson.lesson_type !== 'quiz') return;
      (lesson.questions || []).forEach(question => {
        widest = Math.max(widest, (question.options || []).length);
      });
    });
  });
  return Array.from({ length: widest }, (_, index) => 'option_' + (index + 1));
};

// The CSV text for a curriculum (the builder's form-shaped modules). Quoted wherever a value
// contains a comma, quote or line break, so any spreadsheet round-trips it.
export const serializeCurriculumCsv = modules => {
  const optionColumns = optionColumnsFor(modules);
  const header = [...FIXED_BEFORE_OPTIONS, ...optionColumns, ...FIXED_AFTER_OPTIONS];
  const lines = [header.join(',')];
  const push = values => lines.push(header.map(name => escapeCell(values[name])).join(','));
  (modules || []).forEach(module => {
    push({ type: 'module', module: module.title, description: module.description || '' });
    (module.lessons || []).forEach(lesson => {
      push({
        type: 'lesson',
        module: module.title,
        lesson_title: lesson.title,
        lesson_type: lesson.lesson_type,
        content_url: lesson.content_url || '',
        text_content: lesson.text_content || '',
        duration_minutes: lesson.duration_minutes ?? '',
      });
      if (lesson.lesson_type !== 'quiz') return;
      (lesson.questions || []).forEach(question => {
        const correct = (question.options || [])
          .map((option, index) => (option.is_correct ? index + 1 : null))
          .filter(value => value !== null);
        const values = {
          type: 'question',
          module: module.title,
          lesson_title: lesson.title,
          question: question.prompt,
          question_type: question.question_type || SINGLE_CHOICE,
          correct_options: correct.join(';'),
        };
        (question.options || []).forEach((option, index) => {
          values['option_' + (index + 1)] = option.text;
        });
        push(values);
      });
    });
  });
  return lines.join('\r\n');
};

// --- import ---

// The parsed file: { modules: [{ title, description, lessons: [{ title, lesson_type, content_url,
// text_content, duration_minutes, questions: [{ prompt, question_type, explanation, options }] }] }],
// errors: ['Row 4: ...'] }. An import may only run when `errors` is empty; a row that fails is
// not included, so a file with errors is reported as a whole rather than half-imported.
export const parseCurriculumCsv = text => {
  const rows = parseCsv(text);
  const errors = [];
  if (!rows.length) return { errors: ['The file is empty.'], modules: [] };

  const header = rows[0].map(name => name.trim().toLowerCase());
  const indexOf = new Map(header.map((name, index) => [name, index]));
  if (!indexOf.has('type')) {
    return {
      errors: ['The file needs a header row with at least a "type" column (module, lesson or question).'],
      modules: [],
    };
  }
  const optionColumnNames = header
    .filter(name => /^option_\d+$/.test(name))
    .sort((a, b) => Number(a.split('_')[1]) - Number(b.split('_')[1]));

  const modules = [];
  const moduleByTitle = new Map();
  const lessonByKey = new Map();
  const lessonKey = (moduleTitle, lessonTitle) => moduleTitle + '\u0000' + lessonTitle;

  rows.slice(1).forEach((cells, index) => {
    const rowNum = index + 2; // 1-based; the header is row 1
    const get = name => {
      const at = indexOf.get(name);
      return at === undefined || at >= cells.length ? '' : (cells[at] ?? '').trim();
    };
    const type = get('type').toLowerCase();
    if (!type) return;
    const rowErrors = [];
    const fail = message => rowErrors.push('Row ' + rowNum + ': ' + message);

    if (type === 'module') {
      const title = get('module');
      if (!title) {
        fail('a module row needs a title in the "module" column.');
      } else if (moduleByTitle.has(title)) {
        fail('duplicate module "' + title + '" - module titles must be unique.');
      } else {
        const parsedModule = { title, description: get('description'), lessons: [] };
        modules.push(parsedModule);
        moduleByTitle.set(title, parsedModule);
      }
    } else if (type === 'lesson') {
      const moduleTitle = get('module');
      const lessonTitle = get('lesson_title');
      const lessonType = get('lesson_type').toLowerCase();
      const parent = moduleByTitle.get(moduleTitle);
      if (!parent) fail('no module named "' + moduleTitle + '" - its module row must come first.');
      if (!lessonTitle) fail('a lesson row needs a "lesson_title".');
      if (!LESSON_TYPES.includes(lessonType)) {
        fail('unknown lesson_type "' + lessonType + '" - use one of: ' + LESSON_TYPES.join(', ') + '.');
      }
      if (parent && lessonTitle && lessonByKey.has(lessonKey(moduleTitle, lessonTitle))) {
        fail('duplicate lesson "' + lessonTitle + '" in module "' + moduleTitle + '".');
      }
      if (rowErrors.length) {
        errors.push(...rowErrors);
        return;
      }
      const lesson = {
        title: lessonTitle,
        lesson_type: lessonType,
        content_url: get('content_url'),
        text_content: get('text_content'),
        duration_minutes: get('duration_minutes'),
        questions: [],
      };
      parent.lessons.push(lesson);
      lessonByKey.set(lessonKey(moduleTitle, lessonTitle), lesson);
    } else if (type === 'question') {
      const moduleTitle = get('module');
      const lessonTitle = get('lesson_title');
      const lesson = lessonByKey.get(lessonKey(moduleTitle, lessonTitle));
      if (!lesson) {
        fail('no lesson named "' + lessonTitle + '" in module "' + moduleTitle + '" - its lesson row must come first.');
      } else if (lesson.lesson_type !== 'quiz') {
        fail('lesson "' + lesson.title + '" is a ' + lesson.lesson_type + ' lesson; questions only go on a quiz lesson.');
      }
      const prompt = get('question');
      if (!prompt) fail('a question row needs the question text in the "question" column.');
      const questionType = get('question_type').toLowerCase() || SINGLE_CHOICE;
      if (!QUESTION_TYPES.includes(questionType)) {
        fail('unknown question_type "' + questionType + '" - use ' + SINGLE_CHOICE + ' or ' + MULTIPLE_CHOICE + '.');
      }
      const optionTexts = optionColumnNames.map(name => get(name)).filter(value => value !== '');
      if (optionTexts.length < MIN_OPTIONS) {
        fail('give it at least ' + MIN_OPTIONS + ' options (option_1, option_2, ...).');
      }
      const correct = get('correct_options')
        .split(';')
        .map(value => value.trim())
        .filter(value => value !== '')
        .map(Number);
      const maxOption = optionTexts.length;
      if (!correct.length || correct.some(value => !Number.isInteger(value) || value < 1 || value > maxOption)) {
        fail('correct_options must list 1-based option numbers (e.g. "1"), each between 1 and ' + (maxOption || 'the number of options') + '.');
      } else if (questionType === SINGLE_CHOICE && correct.length !== 1) {
        fail('a single_choice question needs exactly one number in correct_options.');
      }
      if (rowErrors.length) {
        errors.push(...rowErrors);
        return;
      }
      const correctSet = new Set(correct);
      lesson.questions.push({
        prompt,
        question_type: questionType,
        explanation: '',
        options: optionTexts.map((optionText, optionIndex) => ({
          text: optionText,
          is_correct: correctSet.has(optionIndex + 1),
        })),
      });
    } else {
      fail('unknown type "' + type + '" - use ' + ROW_TYPES.join(', ') + '.');
    }
    errors.push(...rowErrors);
  });

  if (!errors.length && !modules.length) {
    errors.push('The file has no module rows to import.');
  }
  return { errors, modules };
};

// Counts for the confirm dialog / success toast.
export const countCurriculum = modules =>
  (modules || []).reduce(
    (totals, module) => {
      totals.modules += 1;
      module.lessons.forEach(lesson => {
        totals.lessons += 1;
        totals.questions += (lesson.questions || []).length;
      });
      return totals;
    },
    { modules: 0, lessons: 0, questions: 0 }
  );
