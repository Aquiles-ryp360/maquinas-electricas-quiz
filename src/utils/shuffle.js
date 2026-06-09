export function shuffle(items) {
  const result = [...items];

  for (let index = result.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[randomIndex]] = [result[randomIndex], result[index]];
  }

  return result;
}

export function prepareQuestions(questions) {
  return shuffle(questions).map((question) => {
    const shuffledOptions = shuffle(
      question.options.map((option, index) => ({
        label: option,
        isCorrect: index === question.answer,
      })),
    );

    return {
      ...question,
      options: shuffledOptions.map((option) => option.label),
      answer: shuffledOptions.findIndex((option) => option.isCorrect),
    };
  });
}
