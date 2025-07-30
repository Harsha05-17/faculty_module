// src/utils/generateFeedbackSummary.ts

export interface FeedbackSummary {
  bulletPoints: string[];
  sentimentScore: number; // 0-100
  summary: string;
}

/**
 * Mocks a GPT call to generate a feedback summary from student comments.
 * @param comments Array of student comments
 * @returns FeedbackSummary
 */
export function generateFeedbackSummary(comments: string[]): FeedbackSummary {
  // Simple mock: extract keywords, count positive/negative words, and summarize
  if (!comments || comments.length === 0) {
    return {
      bulletPoints: [],
      sentimentScore: 50,
      summary: 'No feedback provided.'
    };
  }

  // Mock bullet points: first 3 comments as bullets
  const bulletPoints = comments.slice(0, 3).map(c => `• ${c}`);

  // Mock sentiment: count positive/negative words
  const positiveWords = ['good', 'great', 'excellent', 'helpful', 'positive', 'improve', 'support'];
  const negativeWords = ['bad', 'poor', 'confusing', 'negative', 'slow', 'unhelpful', 'problem'];
  let score = 50;
  comments.forEach(comment => {
    positiveWords.forEach(word => {
      if (comment.toLowerCase().includes(word)) score += 5;
    });
    negativeWords.forEach(word => {
      if (comment.toLowerCase().includes(word)) score -= 5;
    });
  });
  score = Math.max(0, Math.min(100, score));

  // Mock summary: join first 2 comments
  const summary = comments.length === 1
    ? comments[0]
    : comments.slice(0, 2).join(' ');

  return {
    bulletPoints,
    sentimentScore: score,
    summary,
  };
}
