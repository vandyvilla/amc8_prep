import { PILLARS, UPCOMING_TOPICS, FREE_RESOURCE_HUB } from './data/curriculum.js?v=8';
import { GEOMETRY_TOPICS } from './data/geometry.js?v=8';
import { PROBABILITY_TOPICS } from './data/probability.js?v=8';
import { ALGEBRA_TOPICS } from './data/algebra.js?v=8';
import { NUMBER_THEORY_TOPICS } from './data/numberTheory.js?v=8';
import { COUNTING_LOGIC_TOPICS } from './data/countingLogic.js?v=8';
import { ARCHIVE_10YR, ARCHIVE_YEARS } from './data/archive10yr.js?v=8';
import { renderDiagram } from './components/diagrams.js?v=8';

const STORAGE_KEY = 'amc8_quest_progress_v1';

const LIVE_TOPICS = [
  ...GEOMETRY_TOPICS,
  ...PROBABILITY_TOPICS,
  ...ALGEBRA_TOPICS,
  ...NUMBER_THEORY_TOPICS,
  ...COUNTING_LOGIC_TOPICS,
];
const ALL_TOPICS = [...LIVE_TOPICS, ...UPCOMING_TOPICS];
const ALL_PROBLEMS = LIVE_TOPICS.flatMap(t =>
  t.problems.map(p => ({ ...p, topicId: t.id, topicTitle: t.title, pillar: t.pillar }))
);

// App state
const state = {
  view: 'dashboard', // 'dashboard' | 'topic' | 'quiz' | 'resources'
  activePillarFilter: 'all',
  searchQuery: '',
  activeTopicId: null,
  activeTab: 'concepts', // 'concepts' | 'videos' | 'practice'
  activeVideoIndex: 0,
  flashcardMode: false,
  revealedCards: new Set(),
  revealedExamples: new Set(),
  problemFeedback: {}, // problemId -> { selected, isCorrect }
  shownHints: new Set(),
  shownSolutions: new Set(),
  quizOrder: [],
  archiveFilterYear: 'all',
  archiveFilterPillar: 'all',
  archiveFilterTopic: 'all',
  archiveFilterDiff: 'all',
  archiveSearch: '',
  progress: loadProgress(),
};

const INTERACTIVE_IDS = new Set(ALL_PROBLEMS.map(p => p.id));
const TOPIC_MAP = Object.fromEntries(ALL_TOPICS.map(t => [t.id, t]));
const ALL_OFFICIAL_IDS = new Set([
  ...ARCHIVE_10YR.map(p => p.id),
  ...ALL_PROBLEMS.map(p => p.id),
]);

function getTopicOfficialProblems(topic) {
  const interactive = topic.problems || [];
  const interactiveIds = new Set(interactive.map(p => p.id));
  const archiveOnly = ARCHIVE_10YR.filter(
    item => item.topicId === topic.id && !interactiveIds.has(item.id)
  );
  return {
    interactive,
    archiveOnly,
    allIds: [...interactive.map(p => p.id), ...archiveOnly.map(p => p.id)],
    total: interactive.length + archiveOnly.length,
  };
}

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        completedTopics: Array.isArray(parsed.completedTopics) ? parsed.completedTopics : [],
        solvedProblems: Array.isArray(parsed.solvedProblems) ? parsed.solvedProblems : [],
      };
    }
  } catch (err) {
    console.warn('Could not load saved progress:', err);
  }
  return { completedTopics: [], solvedProblems: [] };
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
  } catch (err) {
    console.warn('Could not save progress:', err);
  }
  updateHeaderStats();
}

function getXP() {
  return state.progress.solvedProblems.length * 25 + state.progress.completedTopics.length * 50;
}

function updateHeaderStats() {
  const xpEl = document.getElementById('statXp');
  const solvedEl = document.getElementById('statSolved');
  const totalEl = document.getElementById('statTotalProblems');
  const officialSolved = state.progress.solvedProblems.filter(id => ALL_OFFICIAL_IDS.has(id)).length;
  if (xpEl) xpEl.textContent = String(getXP());
  if (solvedEl) solvedEl.textContent = String(officialSolved);
  if (totalEl) totalEl.textContent = String(ALL_OFFICIAL_IDS.size);
}

function getPillarById(id) {
  return PILLARS.find(p => p.id === id);
}

function difficultyBadgeClass(diff) {
  if (diff === 'Warm-up') return 'badge-diff-warmup';
  if (diff === 'Standard') return 'badge-diff-standard';
  if (diff === 'Challenge') return 'badge-diff-challenge';
  return 'badge-diff-boss';
}

function setNavActive() {
  document.getElementById('navRoadmapBtn')?.classList.toggle('active', state.view === 'dashboard');
  document.getElementById('navArchiveBtn')?.classList.toggle('active', state.view === 'archive');
  document.getElementById('navResourcesBtn')?.classList.toggle('active', state.view === 'resources');
}

// ---------- RENDERERS ----------

function render() {
  setNavActive();
  updateHeaderStats();
  const root = document.getElementById('appRoot');
  if (!root) return;

  if (state.view === 'dashboard') {
    root.innerHTML = renderDashboard();
    attachDashboardEvents();
  } else if (state.view === 'topic') {
    root.innerHTML = renderTopicStudio();
    attachTopicStudioEvents();
  } else if (state.view === 'archive') {
    root.innerHTML = renderArchiveView();
    attachArchiveEvents();
  } else if (state.view === 'quiz') {
    root.innerHTML = renderQuizView();
    attachQuizEvents();
  } else if (state.view === 'resources') {
    root.innerHTML = renderResourcesView();
  }
}

function renderDashboard() {
  const completedCount = state.progress.completedTopics.length;
  const liveCount = LIVE_TOPICS.length;
  const pct = liveCount > 0 ? Math.round((completedCount / liveCount) * 100) : 0;

  const query = state.searchQuery.trim().toLowerCase();

  const visiblePillars = PILLARS.filter(p =>
    state.activePillarFilter === 'all' || state.activePillarFilter === p.id
  );

  const pillarSectionsHtml = visiblePillars.map(pillar => {
    const topics = ALL_TOPICS.filter(t => {
      if (t.pillar !== pillar.id) return false;
      if (!query) return true;
      return (
        t.title.toLowerCase().includes(query) ||
        t.id.toLowerCase().includes(query) ||
        t.summary.toLowerCase().includes(query)
      );
    });

    if (topics.length === 0) return '';

    const isLive = pillar.status === 'live';

    return `
      <section class="pillar-section">
        <div class="pillar-header">
          <div class="pillar-title-group">
            <div class="pillar-icon" style="background:${pillar.bgLight}; border:1px solid ${pillar.borderLight};">${pillar.icon}</div>
            <div>
              <h2>${pillar.name}</h2>
              <div class="pillar-meta">${pillar.examWeight} · ${topics.length} topics</div>
            </div>
          </div>
          <span class="badge ${isLive ? 'badge-live' : 'badge-soon'}">
            ${isLive ? '● Interactive & Ready' : 'Coming Soon'}
          </span>
        </div>

        <div class="topics-grid">
          ${topics.map(t => renderTopicCard(t, pillar)).join('')}
        </div>
      </section>
    `;
  }).join('');

  return `
    <section class="hero">
      <div>
        <h1>Master the AMC 8, One Topic at a Time.</h1>
        <p>
          All <strong>5 AMC 8 Pillars (${ALL_TOPICS.length} topics)</strong> are 100% live! Study AoPS-aligned lessons,
          watch exact free AoPS YouTube walkthroughs, and practice with <strong>${ALL_OFFICIAL_IDS.size} real past AMC 8 exam problems</strong>.
        </p>
        <div class="hero-actions">
          <button class="btn btn-primary" id="heroStartGeo" type="button">📐 Geometry (G1)</button>
          <button class="btn btn-secondary" id="heroStartProb" type="button">🎲 Probability (P1)</button>
          <button class="btn btn-secondary" id="heroStartAlg" type="button">🧮 Algebra (A1)</button>
        </div>
      </div>

      <div class="hero-card">
        <div class="hero-card-label">Overall AMC 8 Mastery</div>
        <div class="hero-card-big">${completedCount} / ${liveCount} Topics</div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${pct}%;"></div>
        </div>
        <div style="display:flex; justify-content:space-between; margin-top:0.65rem; font-size:0.82rem; color:#E0E7FF;">
          <span>Solved: ${state.progress.solvedProblems.filter(id => ALL_OFFICIAL_IDS.has(id)).length}/${ALL_OFFICIAL_IDS.size} past AMC 8 problems</span>
          <span>${pct}%</span>
        </div>
      </div>
    </section>

    <div class="controls-bar">
      <div class="filter-pills" role="tablist" aria-label="Filter by module">
        <button class="pill ${state.activePillarFilter === 'all' ? 'active' : ''}" data-filter="all" type="button">All (${ALL_TOPICS.length})</button>
        ${PILLARS.map(p => `
          <button class="pill ${state.activePillarFilter === p.id ? 'active' : ''}" data-filter="${p.id}" type="button">
            ${p.icon} ${p.shortName}
          </button>
        `).join('')}
      </div>

      <input
        type="search"
        class="search-input"
        id="topicSearch"
        placeholder="Search topics (e.g. circles, dice)..."
        value="${escapeHtml(state.searchQuery)}"
      />
    </div>

    ${pillarSectionsHtml || '<p style="color:var(--text-muted); text-align:center; padding:2rem;">No topics matched your search. Try another keyword!</p>'}
  `;
}

function renderTopicCard(topic, pillar) {
  const isLive = topic.status === 'live';
  const isCompleted = state.progress.completedTopics.includes(topic.id);
  const topicProbs = isLive ? getTopicOfficialProblems(topic) : { total: 0, allIds: [] };
  const solvedInTopic = isLive
    ? topicProbs.allIds.filter(id => state.progress.solvedProblems.includes(id)).length
    : 0;

  return `
    <article
      class="topic-card ${isLive ? 'live' : 'upcoming'} ${isCompleted ? 'completed' : ''}"
      ${isLive ? `data-topic-id="${topic.id}" tabindex="0" role="button"` : ''}
    >
      <div class="topic-card-top">
        <span class="topic-code" style="background:${pillar.bgLight}; color:${pillar.color};">${topic.id}</span>
        ${isCompleted
          ? '<span class="badge badge-live">✓ Completed</span>'
          : `<span class="badge badge-soon">${topic.range}</span>`}
      </div>
      <h3>${topic.title}</h3>
      <p>${topic.summary}</p>
      <div class="topic-card-footer">
        <span>Freq: ${topic.frequency}</span>
        ${isLive
          ? `<span style="color:${pillar.color};">${solvedInTopic}/${topicProbs.total} Past AMC 8 →</span>`
          : '<span>Roadmap Preview</span>'}
      </div>
    </article>
  `;
}

function renderTopicStudio() {
  const topic = LIVE_TOPICS.find(t => t.id === state.activeTopicId);
  if (!topic) return renderDashboard();

  const pillar = getPillarById(topic.pillar);
  const isCompleted = state.progress.completedTopics.includes(topic.id);
  const idx = LIVE_TOPICS.findIndex(t => t.id === topic.id);
  const prevTopic = idx > 0 ? LIVE_TOPICS[idx - 1] : null;
  const nextTopic = idx < LIVE_TOPICS.length - 1 ? LIVE_TOPICS[idx + 1] : null;

  const topicProbs = getTopicOfficialProblems(topic);

  return `
    <div class="studio-nav">
      <button class="btn btn-secondary btn-sm" id="backToMapBtn" type="button">← Back to Curriculum</button>
      <div style="display:flex; gap:0.5rem;">
        ${prevTopic ? `<button class="btn btn-secondary btn-sm" data-jump-topic="${prevTopic.id}" type="button">← ${prevTopic.id}</button>` : ''}
        ${nextTopic ? `<button class="btn btn-secondary btn-sm" data-jump-topic="${nextTopic.id}" type="button">${nextTopic.id} →</button>` : ''}
      </div>
    </div>

    <section class="studio-header">
      <div class="studio-header-top">
        <div>
          <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
            <span class="topic-code" style="background:${pillar.bgLight}; color:${pillar.color};">${pillar.icon} ${pillar.name} · ${topic.id}</span>
            <span class="badge badge-soon">AMC 8 ${topic.range}</span>
            <span class="badge badge-soon">Frequency: ${topic.frequency}</span>
            ${topic.aopsWikiUrl ? `<a class="aops-video-chip" href="${topic.aopsWikiUrl}" target="_blank" rel="noopener noreferrer">📚 AoPS Wiki Guide ↗</a>` : ''}
          </div>
          <h1>${topic.title}</h1>
          <p>${topic.summary}</p>
        </div>

        <button class="btn ${isCompleted ? 'btn-success' : 'btn-secondary'}" id="toggleCompleteBtn" type="button">
          ${isCompleted ? '✓ Topic Completed' : '○ Mark Complete (+50 XP)'}
        </button>
      </div>
    </section>

    <div class="tabs" role="tablist">
      <button class="tab-btn ${state.activeTab === 'concepts' ? 'active' : ''}" data-tab="concepts" type="button">
        📘 Full AoPS-Aligned Lesson (${topic.sublessons ? topic.sublessons.length : topic.concepts.length} Units)
      </button>
      <button class="tab-btn ${state.activeTab === 'videos' ? 'active' : ''}" data-tab="videos" type="button">
        🎬 Free Video Lessons (${topic.videos.length})
      </button>
      <button class="tab-btn ${state.activeTab === 'practice' ? 'active' : ''}" data-tab="practice" type="button">
        🏆 Past AMC 8 Problems (${topicProbs.total})
      </button>
    </div>

    <div class="tab-panel">
      ${state.activeTab === 'concepts' ? renderConceptsTab(topic) : ''}
      ${state.activeTab === 'videos' ? renderVideosTab(topic) : ''}
      ${state.activeTab === 'practice' ? renderTopicPracticeTab(topic) : ''}
    </div>
  `;
}

function renderConceptsTab(topic) {
  return `
    ${topic.sublessons && topic.sublessons.length > 0 ? `
      <h2 class="section-heading">📖 AoPS Video-Aligned Study Units</h2>
      <div class="sublessons-stack">
        ${topic.sublessons.map(u => `
          <article class="sublesson-card">
            <div class="sublesson-top">
              <h3>${u.title}</h3>
              <a class="aops-video-chip" href="${u.aopsVideoUrl}" target="_blank" rel="noopener noreferrer">
                ▶ ${u.aopsVideoTitle} ↗
              </a>
            </div>
            <p class="sublesson-body">${u.explanation}</p>
            <div class="sublesson-takeaway">★ Key Takeaway: ${u.keyTakeaway}</div>
          </article>
        `).join('')}
      </div>
    ` : ''}

    ${topic.workedExamples && topic.workedExamples.length > 0 ? `
      <h2 class="section-heading">✏️ Guided Worked Examples (Try Before Revealing!)</h2>
      <div class="worked-grid">
        ${topic.workedExamples.map((ex, i) => {
          const exKey = `${topic.id}-ex-${i}`;
          const isShown = state.revealedExamples.has(exKey);
          return `
            <section class="worked-card">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.6rem;">
                <span class="badge ${ex.level === 'Foundational' ? 'badge-diff-warmup' : 'badge-diff-challenge'}">${ex.level} Example</span>
                <button class="btn btn-secondary btn-sm" type="button" data-toggle-example="${exKey}">
                  ${isShown ? 'Hide Steps' : 'Show Walkthrough'}
                </button>
              </div>
              <div class="worked-prompt">${ex.prompt}</div>
              ${isShown ? `
                <ol>
                  ${ex.steps.map(s => `<li>${s}</li>`).join('')}
                </ol>
              ` : `<p style="font-size:0.84rem; color:var(--text-muted); font-style:italic;">Think through your strategy first, then click "Show Walkthrough" to check your steps.</p>`}
            </section>
          `;
        }).join('')}
      </div>
    ` : ''}

    ${topic.commonTraps && topic.commonTraps.length > 0 ? `
      <section class="traps-card">
        <h3>⚠️ AoPS & AMC 8 Warnings — Common Traps to Avoid</h3>
        <ul>
          ${topic.commonTraps.map(trap => `<li>${trap}</li>`).join('')}
        </ul>
      </section>
    ` : ''}

    <div class="concepts-toolbar">
      <h2 class="section-heading" style="margin-bottom:0;">🃏 Formula & Strategy Flashcards</h2>
      <button class="btn ${state.flashcardMode ? 'btn-primary' : 'btn-secondary'} btn-sm" id="toggleFlashcardBtn" type="button">
        ${state.flashcardMode ? '👀 Show All Formulas' : '🃏 Flashcard Quiz Mode'}
      </button>
    </div>

    <div class="concepts-grid">
      ${topic.concepts.map((c, i) => {
        const cardKey = `${topic.id}-c-${i}`;
        const isRevealed = state.revealedCards.has(cardKey);
        return `
          <div
            class="concept-card ${state.flashcardMode ? 'flashcard-hidden' : ''} ${isRevealed ? 'revealed' : ''}"
            data-flashcard="${cardKey}"
          >
            <h3 style="font-size:1rem;">${c.title}</h3>
            <div class="formula-box">${c.formula}</div>
            <div class="concept-tip"><strong>💡 AMC 8 Pro Tip:</strong> ${c.tip}</div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function renderVideosTab(topic) {
  const playableVideos = topic.videos.filter(v => v.youtubeId);
  const safeIdx = Math.min(state.activeVideoIndex, Math.max(0, playableVideos.length - 1));
  const activeVideo = playableVideos[safeIdx] || topic.videos[0];
  const externalOnlyVideos = topic.videos.filter(v => !v.youtubeId);

  return `
    <div class="video-layout">
      ${activeVideo && activeVideo.youtubeId ? `
        <div class="video-player-card">
          <div class="video-iframe-wrap">
            <iframe
              src="https://www.youtube.com/embed/${activeVideo.youtubeId}"
              title="${escapeHtml(activeVideo.title)}"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen
            ></iframe>
          </div>
          <div class="video-caption">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap;">
              <span class="resource-source">${activeVideo.source}</span>
              <a class="btn btn-secondary btn-sm" href="${activeVideo.externalUrl}" target="_blank" rel="noopener noreferrer">Open on YouTube ↗</a>
            </div>
            <h3 style="font-size:1.08rem; margin:0.35rem 0 0.25rem;">${activeVideo.title}</h3>
            <p style="font-size:0.87rem; color:var(--text-muted);">${activeVideo.note}</p>

            ${activeVideo.takeaways && activeVideo.takeaways.length > 0 ? `
              <div class="video-takeaways-box">
                <h4>📋 Key Knowledge Points in This Video</h4>
                <ul>
                  ${activeVideo.takeaways.map(pt => `<li>${pt}</li>`).join('')}
                </ul>
              </div>
            ` : ''}
          </div>
        </div>
      ` : ''}

      <div class="video-links-list">
        <h3 style="font-size:1rem; margin-bottom:0.2rem;">🎬 Select Exact Video Lesson (${playableVideos.length})</h3>
        ${playableVideos.map((v, i) => `
          <button
            class="video-selector-card ${i === safeIdx ? 'active' : ''}"
            type="button"
            data-select-video="${i}"
          >
            <div style="display:flex; justify-content:space-between; align-items:center; width:100%; gap:0.5rem;">
              <span class="resource-source">${v.source}</span>
              <span class="badge ${i === safeIdx ? 'badge-live' : 'badge-soon'}">${i === safeIdx ? '▶ Playing' : '▶ Watch'}</span>
            </div>
            <strong style="font-size:0.94rem; color:var(--text);">${v.title}</strong>
            <span style="font-size:0.82rem; color:var(--text-muted);">${v.note}</span>
          </button>
        `).join('')}

        ${externalOnlyVideos.map(v => `
          <a class="resource-link-card" href="${v.externalUrl}" target="_blank" rel="noopener noreferrer">
            <span class="resource-source">${v.source} ↗</span>
            <strong>${v.title}</strong>
            <span style="font-size:0.84rem; color:var(--text-muted);">${v.note}</span>
            ${v.takeaways && v.takeaways.length > 0 ? `
              <ul style="margin-left:1.1rem; margin-top:0.25rem; font-size:0.8rem; color:var(--text-muted);">
                ${v.takeaways.map(pt => `<li>${pt}</li>`).join('')}
              </ul>
            ` : ''}
          </a>
        `).join('')}

        <a class="resource-link-card" href="https://artofproblemsolving.com/alcumus" target="_blank" rel="noopener noreferrer">
          <span class="resource-source">AoPS Alcumus · Free Adaptive Drills ↗</span>
          <strong>Practice More ${getPillarById(topic.pillar).name} Problems</strong>
          <span style="font-size:0.84rem; color:var(--text-muted);">Create a free AoPS account and pick this topic in Alcumus for unlimited adaptive drills.</span>
        </a>
      </div>
    </div>
  `;
}

function renderPracticeTab(problems) {
  return `
    <div class="problems-list">
      ${problems.map(p => renderProblemCard(p)).join('')}
    </div>
  `;
}

function renderTopicPracticeTab(topic) {
  const { interactive, archiveOnly } = getTopicOfficialProblems(topic);

  return `
    ${interactive.length > 0 ? `
      <h2 class="section-heading">⚡ Interactive Official Past AMC 8 Problems (${interactive.length})</h2>
      <div class="problems-list" style="margin-bottom:1.6rem;">
        ${interactive.map(p => renderProblemCard(p)).join('')}
      </div>
    ` : ''}

    ${archiveOnly.length > 0 ? `
      <section class="archive-year-block">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
          <div>
            <h2 style="font-size:1.1rem; font-weight:800;">📚 All Other Past AMC 8 Problems for ${topic.id} (2015–2025)</h2>
            <p style="font-size:0.84rem; color:var(--text-muted);">
              Click <strong>AoPS ↗</strong> to view the official MAA problem &amp; step-by-step solutions, and check <strong>○ / ✓</strong> to track your mastery.
            </p>
          </div>
          <span class="badge badge-official">${archiveOnly.length} Official Past ${archiveOnly.length === 1 ? 'Problem' : 'Problems'}</span>
        </div>

        <table class="archive-table">
          <thead>
            <tr>
              <th>Exam Problem</th>
              <th>Concept Summary</th>
              <th>Level</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            ${archiveOnly.map(p => {
              const solved = state.progress.solvedProblems.includes(p.id);
              return `
                <tr>
                  <td style="white-space:nowrap;"><strong>${p.year} AMC 8 #${p.number}</strong></td>
                  <td style="font-size:0.86rem; color:var(--text);">${p.summary}</td>
                  <td><span class="badge ${difficultyBadgeClass(p.difficulty)}">${p.difficulty}</span></td>
                  <td style="white-space:nowrap;">
                    <div style="display:flex; gap:0.35rem; align-items:center;">
                      <button
                        class="btn ${solved ? 'btn-success' : 'btn-ghost'} btn-sm"
                        type="button"
                        data-toggle-archive-done="${p.id}"
                        title="Mark problem solved"
                      >${solved ? '✓ Done' : '○ Mark Done'}</button>
                      <a class="btn btn-secondary btn-sm" href="${p.aopsUrl}" target="_blank" rel="noopener noreferrer">AoPS ↗</a>
                    </div>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </section>
    ` : ''}
  `;
}

function renderProblemCard(p) {
  const fb = state.problemFeedback[p.id];
  const isSolved = state.progress.solvedProblems.includes(p.id);
  const showHint = state.shownHints.has(p.id);
  const showSol = state.shownSolutions.has(p.id);
  const isOfficial = p.isOfficial !== false && Boolean(p.year);

  return `
    <article class="problem-card" data-problem-id="${p.id}">
      <div class="problem-header">
        <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
          <span class="problem-tag">
            ${isOfficial ? `🏆 ${p.year} AMC 8 · Problem #${p.number}` : '🧪 AMC 8-Style Practice'}
          </span>
          ${isOfficial
            ? '<span class="badge badge-official">Official Past Exam</span>'
            : '<span class="badge badge-practice">Original Practice · Not Past Exam</span>'}
          ${p.unitTag ? `<span class="badge badge-soon">${p.unitTag}</span>` : ''}
          <span class="badge ${difficultyBadgeClass(p.difficulty)}">${p.difficulty}</span>
          ${isSolved ? '<span class="badge badge-live">✓ Solved (+25 XP)</span>' : ''}
        </div>
        ${isOfficial && p.aopsUrl
          ? `<a class="btn btn-ghost btn-sm" href="${p.aopsUrl}" target="_blank" rel="noopener noreferrer">AoPS Wiki ↗</a>`
          : ''}
      </div>

      <p class="problem-statement">${p.statement}</p>

      ${p.diagramId ? `<div class="problem-diagram-wrap">${renderDiagram(p.diagramId)}</div>` : ''}

      <div class="choices-grid">
        ${p.choices.map(c => {
          let cls = '';
          if (fb) {
            if (c.label === fb.selected && fb.isCorrect) cls = 'correct';
            else if (c.label === fb.selected && !fb.isCorrect) cls = 'wrong';
            else if (c.label === p.answer && !fb.isCorrect && showSol) cls = 'correct';
          }
          return `
            <button
              class="choice-btn ${cls}"
              type="button"
              data-choose-problem="${p.id}"
              data-choice="${c.label}"
            >
              <span class="choice-letter">${c.label}</span>
              <span>${c.text}</span>
            </button>
          `;
        }).join('')}
      </div>

      ${fb ? `
        <div class="feedback-banner ${fb.isCorrect ? 'correct' : 'wrong'}">
          ${fb.isCorrect
            ? `🎉 Awesome! (${p.answer}) is correct! ${!isSolved ? '' : 'Great job mastering this AMC 8 problem.'}`
            : `Not quite! (${fb.selected}) isn't right yet. Try using the Hint or test another approach!`}
        </div>
      ` : ''}

      <div class="problem-tools">
        <button class="btn btn-secondary btn-sm" type="button" data-toggle-hint="${p.id}">
          ${showHint ? 'Hide Hint' : '💡 Show Hint'}
        </button>
        <button class="btn btn-secondary btn-sm" type="button" data-toggle-sol="${p.id}">
          ${showSol ? 'Hide Step-by-Step Solution' : '📝 Show Solution'}
        </button>
      </div>

      ${showHint ? `
        <div class="hint-box">
          <strong>💡 Hint:</strong> ${p.hint}
        </div>
      ` : ''}

      ${showSol ? `
        <div class="solution-box">
          <strong>📝 Step-by-Step Solution (Answer: ${p.answer})</strong>
          <ol>
            ${p.solution.map(step => `<li>${step}</li>`).join('')}
          </ol>
        </div>
      ` : ''}
    </article>
  `;
}

function renderQuizView() {
  if (state.quizOrder.length === 0) {
    state.quizOrder = shuffle([...ALL_PROBLEMS]);
  }
  const solvedCount = state.quizOrder.filter(p => state.progress.solvedProblems.includes(p.id)).length;

  return `
    <div class="quiz-header">
      <div>
        <span class="badge badge-live">⚡ Mixed Practice Arena</span>
        <h1 style="font-size:1.5rem; margin-top:0.3rem;">Full AMC 8 Mixed Challenge</h1>
        <p style="color:var(--text-muted); font-size:0.9rem;">
          Randomized official past AMC 8 exam questions across all 5 pillars (Geometry, Probability, Algebra, Number Theory &amp; Counting).
        </p>
      </div>
      <div style="display:flex; gap:0.6rem; align-items:center; flex-wrap:wrap;">
        <span class="badge badge-diff-standard">Solved: ${solvedCount} / ${state.quizOrder.length}</span>
        <button class="btn btn-secondary btn-sm" id="shuffleQuizBtn" type="button">🔀 Shuffle Order</button>
        <button class="btn btn-secondary btn-sm" id="quizBackBtn" type="button">← Back to Map</button>
      </div>
    </div>

    ${renderPracticeTab(state.quizOrder)}
  `;
}

function renderArchiveView() {
  const q = state.archiveSearch.trim().toLowerCase();

  // Compute 10-year distribution across the 5 pillars
  const totalArchive = ARCHIVE_10YR.length;
  const pillarCounts = PILLARS.map(p => {
    const count = ARCHIVE_10YR.filter(item => item.pillar === p.id).length;
    return { ...p, count, pct: Math.round((count / totalArchive) * 100) };
  });

  const filtered = ARCHIVE_10YR.filter(item => {
    if (state.archiveFilterYear !== 'all' && String(item.year) !== state.archiveFilterYear) return false;
    if (state.archiveFilterPillar !== 'all' && item.pillar !== state.archiveFilterPillar) return false;
    if (state.archiveFilterTopic !== 'all' && item.topicId !== state.archiveFilterTopic) return false;
    if (state.archiveFilterDiff !== 'all' && item.difficulty !== state.archiveFilterDiff) return false;
    if (q) {
      const topicTitle = TOPIC_MAP[item.topicId]?.title?.toLowerCase() || '';
      const hay = `${item.year} #${item.number} ${item.topicId} ${topicTitle} ${item.summary}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const availableTopics = ALL_TOPICS.filter(t =>
    state.archiveFilterPillar === 'all' || t.pillar === state.archiveFilterPillar
  );

  const solvedArchiveCount = ARCHIVE_10YR.filter(item => state.progress.solvedProblems.includes(item.id)).length;

  // Group filtered problems by year (descending)
  const yearsWithMatches = ARCHIVE_YEARS.filter(y => filtered.some(item => item.year === y));

  const renderYearTable = (year, probs) => `
    <section class="archive-year-block">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
        <div>
          <h2 style="font-size:1.15rem; font-weight:800;">${year} AMC 8</h2>
          <p style="font-size:0.84rem; color:var(--text-muted);">
            Showing ${probs.length} of 25 official problems ·
            <a href="https://artofproblemsolving.com/wiki/index.php/${year}_AMC_8_Problems" target="_blank" rel="noopener noreferrer" style="color:var(--primary); font-weight:600;">Full ${year} Exam on AoPS ↗</a>
          </p>
        </div>
        <span class="badge badge-diff-standard">${probs.filter(p => state.progress.solvedProblems.includes(p.id)).length}/${probs.length} Done</span>
      </div>
      <table class="archive-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Topic &amp; Module</th>
            <th>Concept Summary</th>
            <th>Level</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${probs.map(p => {
            const pillar = getPillarById(p.pillar);
            const topic = TOPIC_MAP[p.topicId];
            const solved = state.progress.solvedProblems.includes(p.id);
            const hasInteractive = INTERACTIVE_IDS.has(p.id);
            return `
              <tr>
                <td><strong>#${p.number}</strong></td>
                <td style="white-space:nowrap;">
                  <span class="topic-code" style="background:${pillar.bgLight}; color:${pillar.color};">${p.topicId}</span>
                  <span style="margin-left:0.3rem; font-size:0.82rem; color:var(--text-muted);">${topic ? topic.title : p.pillar}</span>
                </td>
                <td style="font-size:0.84rem; color:var(--text);">${p.summary}</td>
                <td><span class="badge ${difficultyBadgeClass(p.difficulty)}">${p.difficulty}</span></td>
                <td style="white-space:nowrap;">
                  <div style="display:flex; gap:0.35rem; align-items:center;">
                    <button
                      class="btn ${solved ? 'btn-success' : 'btn-ghost'} btn-sm"
                      type="button"
                      data-toggle-archive-done="${p.id}"
                      title="Mark problem done"
                    >${solved ? '✓' : '○'}</button>
                    ${hasInteractive
                      ? `<button class="btn btn-primary btn-sm" data-open-practice="${p.topicId}" type="button">Solve ⚡</button>`
                      : `<button class="btn btn-secondary btn-sm" data-open-lesson="${p.topicId}" type="button">Study ${p.topicId}</button>`}
                    <a class="btn btn-ghost btn-sm" href="${p.aopsUrl}" target="_blank" rel="noopener noreferrer">AoPS ↗</a>
                  </div>
                </td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </section>
  `;

  return `
    <div class="quiz-header">
      <div>
        <span class="badge badge-live">📊 Complete 10-Year Exam Classification (2015–2025)</span>
        <h1 style="font-size:1.55rem; margin-top:0.3rem;">Past 10 Years AMC 8 Archive (250 Problems)</h1>
        <p style="color:var(--text-muted); font-size:0.92rem;">
          All 250 official problems from the last 10 AMC 8 contests (2015–2025, no exam in 2021) classified into all 5 modules and 30 topics.
        </p>
      </div>
      <div style="display:flex; gap:0.5rem; align-items:center; flex-wrap:wrap;">
        <span class="badge badge-live">✓ ${solvedArchiveCount} / ${totalArchive} Completed</span>
        <button class="btn btn-secondary btn-sm" id="archiveBackBtn" type="button">← Back to Map</button>
      </div>
    </div>

    <div class="archive-stats-grid" aria-label="10-Year Distribution by Module">
      ${pillarCounts.map(p => `
        <button
          class="archive-stat-card ${state.archiveFilterPillar === p.id ? 'active' : ''}"
          type="button"
          data-archive-pillar="${p.id}"
        >
          <div style="font-size:0.82rem; font-weight:700; color:${p.color};">${p.icon} ${p.shortName}</div>
          <div style="font-size:1.35rem; font-weight:800; margin:0.15rem 0;">${p.count} <span style="font-size:0.82rem; font-weight:600; color:var(--text-muted);">(${p.pct}%)</span></div>
          <div style="font-size:0.75rem; color:var(--text-muted);">Click to filter</div>
        </button>
      `).join('')}
    </div>

    <div class="archive-filters-bar">
      <select class="archive-select" id="archiveYearSelect" aria-label="Filter by Year">
        <option value="all" ${state.archiveFilterYear === 'all' ? 'selected' : ''}>All 10 Years (250)</option>
        ${ARCHIVE_YEARS.map(y => `<option value="${y}" ${state.archiveFilterYear === String(y) ? 'selected' : ''}>${y} AMC 8 (25)</option>`).join('')}
      </select>

      <select class="archive-select" id="archivePillarSelect" aria-label="Filter by Module">
        <option value="all" ${state.archiveFilterPillar === 'all' ? 'selected' : ''}>All 5 Modules</option>
        ${PILLARS.map(p => `<option value="${p.id}" ${state.archiveFilterPillar === p.id ? 'selected' : ''}>${p.icon} ${p.name}</option>`).join('')}
      </select>

      <select class="archive-select" id="archiveTopicSelect" aria-label="Filter by Topic">
        <option value="all" ${state.archiveFilterTopic === 'all' ? 'selected' : ''}>All Topics (${availableTopics.length})</option>
        ${availableTopics.map(t => `<option value="${t.id}" ${state.archiveFilterTopic === t.id ? 'selected' : ''}>${t.id} — ${t.title}</option>`).join('')}
      </select>

      <select class="archive-select" id="archiveDiffSelect" aria-label="Filter by Difficulty">
        <option value="all" ${state.archiveFilterDiff === 'all' ? 'selected' : ''}>All Levels (Q1–25)</option>
        <option value="Warm-up" ${state.archiveFilterDiff === 'Warm-up' ? 'selected' : ''}>Warm-up (Q1–8)</option>
        <option value="Standard" ${state.archiveFilterDiff === 'Standard' ? 'selected' : ''}>Standard (Q9–16)</option>
        <option value="Challenge" ${state.archiveFilterDiff === 'Challenge' ? 'selected' : ''}>Challenge (Q17–21)</option>
        <option value="Final Boss" ${state.archiveFilterDiff === 'Final Boss' ? 'selected' : ''}>Final Boss (Q22–25)</option>
      </select>

      <input
        type="search"
        class="search-input"
        id="archiveSearchInput"
        placeholder="Search keyword (e.g. circle, LCM, dice)..."
        value="${escapeHtml(state.archiveSearch)}"
        style="flex:1; min-width:180px;"
      />

      ${(state.archiveFilterYear !== 'all' || state.archiveFilterPillar !== 'all' || state.archiveFilterTopic !== 'all' || state.archiveFilterDiff !== 'all' || state.archiveSearch)
        ? `<button class="btn btn-ghost btn-sm" id="archiveResetFiltersBtn" type="button">✕ Clear Filters</button>`
        : ''}
    </div>

    <p style="font-size:0.86rem; color:var(--text-muted); margin-bottom:0.9rem;">
      Showing <strong>${filtered.length}</strong> of ${totalArchive} classified AMC 8 problems.
      Problems with <strong>Solve ⚡</strong> include built-in interactive quizzes &amp; diagrams right in this app!
    </p>

    ${yearsWithMatches.length > 0
      ? yearsWithMatches.map(y => renderYearTable(y, filtered.filter(item => item.year === y))).join('')
      : '<p style="text-align:center; padding:2rem; color:var(--text-muted);">No problems match these filters. Try clearing one of the filters above!</p>'}
  `;
}

function attachArchiveEvents() {
  document.getElementById('archiveBackBtn')?.addEventListener('click', () => {
    state.view = 'dashboard';
    render();
  });

  document.querySelectorAll('[data-archive-pillar]').forEach(btn => {
    btn.addEventListener('click', () => {
      const pid = btn.dataset.archivePillar;
      state.archiveFilterPillar = state.archiveFilterPillar === pid ? 'all' : pid;
      state.archiveFilterTopic = 'all';
      render();
    });
  });

  document.getElementById('archiveYearSelect')?.addEventListener('change', e => {
    state.archiveFilterYear = e.target.value;
    render();
  });

  document.getElementById('archivePillarSelect')?.addEventListener('change', e => {
    state.archiveFilterPillar = e.target.value;
    state.archiveFilterTopic = 'all';
    render();
  });

  document.getElementById('archiveTopicSelect')?.addEventListener('change', e => {
    state.archiveFilterTopic = e.target.value;
    render();
  });

  document.getElementById('archiveDiffSelect')?.addEventListener('change', e => {
    state.archiveFilterDiff = e.target.value;
    render();
  });

  const searchInput = document.getElementById('archiveSearchInput');
  if (searchInput) {
    searchInput.addEventListener('input', e => {
      state.archiveSearch = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const refreshed = document.getElementById('archiveSearchInput');
      if (refreshed) {
        refreshed.focus();
        refreshed.setSelectionRange(pos, pos);
      }
    });
  }

  document.getElementById('archiveResetFiltersBtn')?.addEventListener('click', () => {
    state.archiveFilterYear = 'all';
    state.archiveFilterPillar = 'all';
    state.archiveFilterTopic = 'all';
    state.archiveFilterDiff = 'all';
    state.archiveSearch = '';
    render();
  });

  document.querySelectorAll('[data-toggle-archive-done]').forEach(btn => {
    btn.addEventListener('click', () => {
      const pid = btn.dataset.toggleArchiveDone;
      const idx = state.progress.solvedProblems.indexOf(pid);
      if (idx === -1) state.progress.solvedProblems.push(pid);
      else state.progress.solvedProblems.splice(idx, 1);
      saveProgress();
      render();
    });
  });

  document.querySelectorAll('[data-open-practice]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeTopicId = btn.dataset.openPractice;
      state.activeTab = 'practice';
      state.activeVideoIndex = 0;
      state.view = 'topic';
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  document.querySelectorAll('[data-open-lesson]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeTopicId = btn.dataset.openLesson;
      state.activeTab = 'concepts';
      state.activeVideoIndex = 0;
      state.view = 'topic';
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

function renderResourcesView() {
  return `
    <div class="quiz-header">
      <div>
        <span class="badge badge-live">100% Free Online Resources</span>
        <h1 style="font-size:1.55rem; margin-top:0.3rem;">AMC 8 Free Resource Hub</h1>
        <p style="color:var(--text-muted); font-size:0.92rem;">
          The highest-quality free competition math courses, textbooks, and problem banks on the web.
        </p>
      </div>
      <button class="btn btn-secondary btn-sm" id="resetProgressBtn" type="button">↺ Reset Local Progress</button>
    </div>

    <div class="resources-grid">
      ${FREE_RESOURCE_HUB.map(r => `
        <a class="resource-link-card" href="${r.url}" target="_blank" rel="noopener noreferrer">
          <span class="resource-source">${r.type} ↗</span>
          <strong style="font-size:1.05rem;">${r.name}</strong>
          <p style="font-size:0.88rem; color:var(--text-muted);">${r.description}</p>
        </a>
      `).join('')}
    </div>
  `;
}

// ---------- EVENTS ----------

function attachDashboardEvents() {
  document.getElementById('heroStartGeo')?.addEventListener('click', () => openTopic('G1'));
  document.getElementById('heroStartProb')?.addEventListener('click', () => openTopic('P1'));
  document.getElementById('heroStartAlg')?.addEventListener('click', () => openTopic('A1'));

  document.querySelectorAll('[data-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activePillarFilter = btn.dataset.filter;
      render();
    });
  });

  const searchInput = document.getElementById('topicSearch');
  if (searchInput) {
    searchInput.addEventListener('input', e => {
      state.searchQuery = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const refreshed = document.getElementById('topicSearch');
      if (refreshed) {
        refreshed.focus();
        refreshed.setSelectionRange(pos, pos);
      }
    });
  }

  document.querySelectorAll('.topic-card.live').forEach(card => {
    const handler = () => openTopic(card.dataset.topicId);
    card.addEventListener('click', handler);
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handler();
      }
    });
  });
}

function attachTopicStudioEvents() {
  document.getElementById('backToMapBtn')?.addEventListener('click', () => {
    state.view = 'dashboard';
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.querySelectorAll('[data-jump-topic]').forEach(btn => {
    btn.addEventListener('click', () => openTopic(btn.dataset.jumpTopic));
  });

  document.getElementById('toggleCompleteBtn')?.addEventListener('click', () => {
    const id = state.activeTopicId;
    const idx = state.progress.completedTopics.indexOf(id);
    if (idx === -1) state.progress.completedTopics.push(id);
    else state.progress.completedTopics.splice(idx, 1);
    saveProgress();
    render();
  });

  document.querySelectorAll('[data-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeTab = btn.dataset.tab;
      render();
    });
  });

  document.getElementById('toggleFlashcardBtn')?.addEventListener('click', () => {
    state.flashcardMode = !state.flashcardMode;
    state.revealedCards.clear();
    render();
  });

  document.querySelectorAll('[data-flashcard]').forEach(card => {
    card.addEventListener('click', () => {
      if (!state.flashcardMode) return;
      const key = card.dataset.flashcard;
      if (state.revealedCards.has(key)) state.revealedCards.delete(key);
      else state.revealedCards.add(key);
      render();
    });
  });

  document.querySelectorAll('[data-toggle-example]').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.toggleExample;
      if (state.revealedExamples.has(key)) state.revealedExamples.delete(key);
      else state.revealedExamples.add(key);
      render();
    });
  });

  document.querySelectorAll('[data-select-video]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeVideoIndex = Number(btn.dataset.selectVideo) || 0;
      render();
    });
  });

  document.querySelectorAll('[data-toggle-archive-done]').forEach(btn => {
    btn.addEventListener('click', () => {
      const pid = btn.dataset.toggleArchiveDone;
      const idx = state.progress.solvedProblems.indexOf(pid);
      if (idx === -1) state.progress.solvedProblems.push(pid);
      else state.progress.solvedProblems.splice(idx, 1);
      saveProgress();
      render();
    });
  });

  attachProblemEvents();
}

function attachQuizEvents() {
  document.getElementById('quizBackBtn')?.addEventListener('click', () => {
    state.view = 'dashboard';
    render();
  });

  document.getElementById('shuffleQuizBtn')?.addEventListener('click', () => {
    state.quizOrder = shuffle([...ALL_PROBLEMS]);
    render();
  });

  attachProblemEvents();
}

function attachProblemEvents() {
  document.querySelectorAll('[data-choose-problem]').forEach(btn => {
    btn.addEventListener('click', () => {
      const pid = btn.dataset.chooseProblem;
      const choice = btn.dataset.choice;
      const problem = ALL_PROBLEMS.find(p => p.id === pid);
      if (!problem) return;

      const isCorrect = choice === problem.answer;
      state.problemFeedback[pid] = { selected: choice, isCorrect };

      if (isCorrect && !state.progress.solvedProblems.includes(pid)) {
        state.progress.solvedProblems.push(pid);
        saveProgress();
      }
      render();
    });
  });

  document.querySelectorAll('[data-toggle-hint]').forEach(btn => {
    btn.addEventListener('click', () => {
      const pid = btn.dataset.toggleHint;
      if (state.shownHints.has(pid)) state.shownHints.delete(pid);
      else state.shownHints.add(pid);
      render();
    });
  });

  document.querySelectorAll('[data-toggle-sol]').forEach(btn => {
    btn.addEventListener('click', () => {
      const pid = btn.dataset.toggleSol;
      if (state.shownSolutions.has(pid)) state.shownSolutions.delete(pid);
      else state.shownSolutions.add(pid);
      render();
    });
  });
}

function openTopic(topicId) {
  state.activeTopicId = topicId;
  state.activeTab = 'concepts';
  state.activeVideoIndex = 0;
  state.view = 'topic';
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

// Global topbar listeners
document.getElementById('homeBtn')?.addEventListener('click', () => {
  state.view = 'dashboard';
  render();
});

document.getElementById('navRoadmapBtn')?.addEventListener('click', () => {
  state.view = 'dashboard';
  render();
});

document.getElementById('navArchiveBtn')?.addEventListener('click', () => {
  state.view = 'archive';
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.getElementById('navQuizBtn')?.addEventListener('click', () => {
  state.view = 'quiz';
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.getElementById('navResourcesBtn')?.addEventListener('click', () => {
  state.view = 'resources';
  render();
  // Attach reset button listener after render
  document.getElementById('resetProgressBtn')?.addEventListener('click', () => {
    if (confirm('Reset all saved XP, solved problems, and completed topics?')) {
      state.progress = { completedTopics: [], solvedProblems: [] };
      state.problemFeedback = {};
      saveProgress();
      render();
    }
  });
});

// Initial render
render();
