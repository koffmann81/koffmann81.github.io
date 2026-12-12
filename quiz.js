(() => {
  "use strict";
  const STORE_KEY = "daily-learning-v1";
  const letters = ["A", "B", "C", "D"];
  const data = window.QUIZ_CONTENT || [];
  const topics = data;
  const todayKey = () => {
    const d = new Date();
    return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
  };
  const dayNumber = (key) => {
    const parts = key.split("-").map(Number);
    return Math.floor(Date.UTC(parts[0], parts[1] - 1, parts[2]) / 86400000);
  };
  const shiftDay = (key, amount) => {
    const d = new Date(dayNumber(key) * 86400000);
    d.setUTCDate(d.getUTCDate() + amount);
    return [d.getUTCFullYear(), String(d.getUTCMonth() + 1).padStart(2, "0"), String(d.getUTCDate()).padStart(2, "0")].join("-");
  };
  const formatDate = (key) => new Date(dayNumber(key) * 86400000).toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric", timeZone: "UTC" });

  let state;
  try { state = JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (_) { state = {}; }
  state.missed = state.missed || {};
  state.completed = Array.isArray(state.completed) ? state.completed : [];
  const today = todayKey();
  if (!state.session || state.session.date !== today) state.session = { date: today, index: 0, answers: [], done: false };
  const session = state.session;
  let reviewActiveId = null;

  const $ = (id) => document.getElementById(id);
  const save = () => localStorage.setItem(STORE_KEY, JSON.stringify(state));
  const quizCard = $("quiz-card");
  const answerArea = $("answers");
  const topicLabel = $("question-topic");
  const topicSymbol = $("question-symbol");
  const prompt = $("question-title");
  const feedback = $("feedback");
  const progressFill = $("progress-fill");
  const questionCount = $("question-count");

  const deckForToday = () => {
    const n = dayNumber(today) - dayNumber("2025-01-01");
    return topics.map((topic, topicIndex) => {
      const question = topic.questions[(n + topicIndex * 3) % topic.questions.length];
      return { ...question, topicTitle: topic.shortTitle || topic.title, topicSymbol: topic.symbol || "•", topicId: topic.id };
    });
  };
  const deck = deckForToday();
  const streakCount = () => {
    const completed = new Set(state.completed);
    let start = completed.has(today) ? today : shiftDay(today, -1);
    let count = 0;
    while (completed.has(start)) { count += 1; start = shiftDay(start, -1); }
    return count;
  };
  const renderHeader = () => {
    $("date-label").textContent = formatDate(today);
    $("streak-number").textContent = String(streakCount());
    $("review-count").textContent = String(Object.keys(state.missed).length);
    $("review-link-count").textContent = String(Object.keys(state.missed).length);
    $("review-link-count").hidden = !Object.keys(state.missed).length;
    $("topic-list").replaceChildren(...topics.map((topic) => {
      const row = document.createElement("div");
      row.className = "topic-row";
      const icon = document.createElement("span");
      icon.className = "topic-icon";
      icon.textContent = topic.symbol || "•";
      const copy = document.createElement("span");
      const name = document.createElement("span");
      name.className = "topic-row-name";
      name.textContent = topic.shortTitle || topic.title;
      const sub = document.createElement("small");
      sub.textContent = topic.questions.length + " questions in rotation";
      copy.append(name, sub);
      row.append(icon, copy);
      return row;
    }));
    renderReviewList();
  };
  const renderQuestion = () => {
    if (session.done || session.index >= deck.length) { renderComplete(); return; }
    $("complete-panel").classList.remove("show");
    const q = deck[session.index];
    topicLabel.textContent = q.topicTitle;
    topicSymbol.textContent = q.topicSymbol;
    prompt.textContent = q.prompt;
    questionCount.textContent = "QUESTION " + (session.index + 1) + " OF " + deck.length;
    progressFill.style.width = Math.round((session.index / deck.length) * 100) + "%";
    $("progress-track").setAttribute("aria-valuenow", String(session.index));
    $("next-row").hidden = !session.answers[session.index];
    $("next-button").textContent = session.index === deck.length - 1 ? "Finish today’s quiz →" : "Next question →";
    feedback.hidden = true;
    feedback.replaceChildren();
    answerArea.replaceChildren(...q.options.map((option, i) => {
      const button = document.createElement("button");
      button.className = "answer";
      button.type = "button";
      const key = document.createElement("span");
      key.className = "answer-letter";
      key.textContent = letters[i];
      const text = document.createElement("span");
      text.className = "answer-text";
      text.textContent = option;
      button.append(key, text);
      button.addEventListener("click", () => chooseAnswer(q, i, button));
      return button;
    }));
    const saved = session.answers[session.index];
    if (saved) showAnswer(q, saved.choice, saved.correct);
  };
  const showAnswer = (q, choice, wasCorrect) => {
    $("next-row").hidden = false;
    [...answerArea.children].forEach((button, i) => {
      button.disabled = true;
      if (i === q.answer) button.classList.add("correct");
      else if (i === choice && !wasCorrect) button.classList.add("incorrect");
      else button.classList.add("muted");
    });
    feedback.hidden = false;
    feedback.className = "feedback" + (wasCorrect ? "" : " wrong");
    const title = document.createElement("div");
    title.className = "feedback-title";
    title.textContent = wasCorrect ? "Exactly right." : "Not quite — here's the useful bit.";
    const copy = document.createElement("p");
    copy.className = "feedback-copy";
    copy.textContent = q.explanation;
    feedback.replaceChildren(title, copy);
    if (q.source) {
      const link = document.createElement("a");
      link.className = "source-link";
      link.href = q.source;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Read a source ↗";
      feedback.append(link);
    }
  };
  const chooseAnswer = (q, choice, button) => {
    if (session.answers[session.index]) return;
    const correct = choice === q.answer;
    session.answers[session.index] = { choice, correct };
    if (correct) delete state.missed[q.id];
    else state.missed[q.id] = { questionId: q.id, topicId: q.topicId, added: today };
    save();
    renderHeader();
    showAnswer(q, choice, correct);
    button.setAttribute("aria-pressed", "true");
  };
  const nextQuestion = () => {
    if (!session.answers[session.index]) return;
    session.index += 1;
    if (session.index >= deck.length) {
      session.done = true;
      if (!state.completed.includes(today)) state.completed.push(today);
      save();
      renderHeader();
      renderComplete();
    } else {
      save();
      renderQuestion();
    }
  };
  const renderComplete = () => {
    $("question-view").hidden = true;
    $("complete-panel").classList.add("show");
    progressFill.style.width = "100%";
    $("progress-track").setAttribute("aria-valuenow", String(deck.length));
    questionCount.textContent = "TODAY COMPLETE";
    const score = session.answers.filter((a) => a.correct).length;
    $("score-line").textContent = score + " of " + deck.length + " correct";
    $("complete-copy").textContent = score === deck.length
      ? "A perfect round. Come back tomorrow for a fresh set, or revisit anything you missed."
      : "Every answer is a chance to make the idea stick. Review a tricky one now, then come back tomorrow.";
    $("complete-icon").textContent = score === deck.length ? "✦" : "✓";
    $("complete-icon").setAttribute("aria-label", score === deck.length ? "Perfect score" : "Quiz complete");
    $("question-view").hidden = true;
  };
  const renderReviewList = () => {
    const host = $("review-list");
    host.replaceChildren();
    const entries = Object.values(state.missed);
    $("review-empty").hidden = entries.length > 0;
    entries.forEach((entry) => {
      const topic = topics.find((item) => item.id === entry.topicId);
      const q = topic && topic.questions.find((item) => item.id === entry.questionId);
      if (!q) return;
      const row = document.createElement("div");
      row.className = "review-item";
      const text = document.createElement("div");
      text.className = "review-question";
      text.textContent = q.prompt;
      const controls = document.createElement("div");
      controls.className = "review-controls";
      const meta = document.createElement("span");
      meta.className = "review-meta";
      meta.textContent = topic.shortTitle || topic.title;
      const button = document.createElement("button");
      button.className = "review-practice";
      button.type = "button";
      button.textContent = "Practice";
      button.addEventListener("click", () => openReview(q, topic, row));
      controls.append(meta, button);
      row.append(text, controls);
      host.append(row);
    });
  };
  const openReview = (q, topic, row) => {
    document.querySelectorAll(".review-panel.open").forEach((el) => el.classList.remove("open"));
    let panel = row.querySelector(".review-panel");
    if (!panel) {
      panel = document.createElement("div");
      panel.className = "review-panel open";
      const label = document.createElement("div");
      label.className = "topic-line";
      const icon = document.createElement("span");
      icon.className = "topic-icon";
      icon.textContent = topic.symbol || "•";
      const name = document.createElement("span");
      name.className = "topic-name";
      name.textContent = topic.shortTitle || topic.title;
      label.append(icon, name);
      const title = document.createElement("div");
      title.className = "question-title";
      title.textContent = q.prompt;
      const answers = document.createElement("div");
      answers.className = "answers";
      const result = document.createElement("div");
      result.className = "feedback";
      result.hidden = true;
      q.options.forEach((option, i) => {
        const b = document.createElement("button");
        b.className = "answer";
        b.type = "button";
        const letter = document.createElement("span");
        letter.className = "answer-letter";
        letter.textContent = letters[i];
        const t = document.createElement("span");
        t.className = "answer-text";
        t.textContent = option;
        b.append(letter, t);
        b.addEventListener("click", () => {
          if (b.disabled) return;
          const correct = i === q.answer;
          [...answers.children].forEach((choice, j) => {
            choice.disabled = true;
            if (j === q.answer) choice.classList.add("correct");
            else if (j === i && !correct) choice.classList.add("incorrect");
            else choice.classList.add("muted");
          });
          result.hidden = false;
          result.className = "feedback" + (correct ? "" : " wrong");
          const heading = document.createElement("div");
          heading.className = "feedback-title";
          heading.textContent = correct ? "That's it. Nice recall." : "Keep this one in rotation.";
          const explanation = document.createElement("p");
          explanation.className = "feedback-copy";
          explanation.textContent = q.explanation;
          result.replaceChildren(heading, explanation);
          if (correct) {
            delete state.missed[q.id];
            save();
            renderHeader();
            toast("Moved to mastered.");
          } else {
            state.missed[q.id].added = today;
            save();
          }
        });
        answers.append(b);
      });
      panel.append(label, title, answers, result);
      row.append(panel);
    } else {
      panel.classList.add("open");
    }
  };
  const toast = (message) => {
    const el = $("toast");
    el.textContent = message;
    el.classList.add("show");
    window.setTimeout(() => el.classList.remove("show"), 1800);
  };
  $("next-button").addEventListener("click", nextQuestion);
  $("review-link").addEventListener("click", () => {
    $("review-section").scrollIntoView({ behavior: "smooth", block: "center" });
    $("review-section").classList.add("highlight");
    window.setTimeout(() => $("review-section").classList.remove("highlight"), 900);
  });
  renderHeader();
  if (session.done) renderComplete();
  else renderQuestion();
})();
