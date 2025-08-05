// Karakterweb's course evaluations are in Norwegian; these map them to English.
// Anything missing from a table is shown as-is.

const ANSWERS = {
  "Svært dårlig": "Very poor",
  "Dårlig": "Poor",
  "Nøytral": "Neutral",
  "Bra": "Good",
  "Svært bra": "Very good",
  "Svært lett": "Very easy",
  "Lett": "Easy",
  "Passende": "Appropriate",
  "Vanskelig": "Difficult",
  "Svært vanskelig": "Very difficult",
  "Svært liten": "Very low",
  "Liten": "Low",
  "Passe": "Appropriate",
  "Stor": "High",
  "Svært stor": "Very high",
  "Svært uenig": "Strongly disagree",
  "Uenig": "Disagree",
  "Verken enig eller uenig": "Neutral",
  "Enig": "Agree",
  "Svært enig": "Strongly agree",
  "Svært irrelevant": "Very irrelevant",
  "Noe irrelevant": "Somewhat irrelevant",
  "Middels": "Medium",
  "Noe relevant": "Somewhat relevant",
  "Svært relevant": "Very relevant",
  "Noe dårlig": "Somewhat poor",
  "Helt OK": "Okay",
  "Noe bra": "Somewhat good",
  "Litt lett": "Somewhat easy",
  "Litt vanskelig": "Somewhat difficult",
  "Litt liten": "Somewhat low",
  "Litt stor": "Somewhat high",
};

const QUESTIONS = {
  "Hvor relevant opplever du emnet?": "How relevant do you find the course?",
  "Hva er ditt generelle inntrykk av kurset?": "What is your overall impression of the course?",
  "Hva synes du om emnets nivå?": "What do you think about the course difficulty level?",
  "Hva synes du om arbeidsmengden sett i forhold til antall studiepoeng?": "How is the workload relative to credits?",
  "Jeg mener at undervisningen har vært god": "I think the teaching has been good",
  "Jeg mener at emnet har vært faglig stimulerende": "I think the course has been academically stimulating",
  "Jeg mener at jeg har hatt godt faglig utbytte av emnet": "I feel I have had good academic benefit from the course",
};

export const translateAnswer = (text) => ANSWERS[text] || text;
export const translateQuestion = (text) => QUESTIONS[text] || text;
