// Тема без службового початку: «Завдання. Підсумкові запити», «УРОК 2. ACTOR» -> «Підсумкові запити», «ACTOR»
export const topicOf = (title: string) => title.replace(/^(Завдання|Урок\s+\d+)\.\s*/i, '');
