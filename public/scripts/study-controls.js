(() => {
  const initializeStudyControls = () => {
    const content = document.querySelector('.sl-markdown-content');
    if (!content || content.dataset.studyControlsInitialized === 'true') return;

    const headings = Array.from(content.querySelectorAll('h1, h2, h3, h4, h5, h6'));
    const questions = headings.filter((heading) => {
      const text = heading.textContent.trim();
      const hasStableId = heading.querySelector('[data-study-id]');
      const numberedH2 = heading.tagName === 'H2' && /^\d+\.\s/.test(text);
      const questionHeading = /^H[2-6]$/.test(heading.tagName) && /\?\s*$/.test(text);
      return hasStableId || numberedH2 || questionHeading;
    });
    if (questions.length === 0) return;
    content.dataset.studyControlsInitialized = 'true';

    const script = document.querySelector('script[src$="/scripts/study-controls.js"]');
    const base = script?.dataset.base || '';
    const topicSlug = window.location.pathname.match(/\/topics\/([^/]+)/)?.[1] || 'page';
    const topicId = topicSlug.replace(/^\d+-/, '');
    const oldPosition = topicSlug.match(/^(\d+)-/)?.[1];
    const storageKey = `q:${topicId}`;
    const oldStorageKeys = [
      oldPosition ? `q:${oldPosition}` : null,
      `interview-prep-progress:${window.location.pathname}`,
    ].filter(Boolean);

    const fingerprint = (heading) => {
      const text = heading.textContent
        .trim()
        .replace(/^\d+\.\s*/, '')
        .replace(/\s+/g, ' ')
        .toLowerCase();
      let hash = 2166136261;
      for (let index = 0; index < text.length; index += 1) {
        hash ^= text.charCodeAt(index);
        hash = Math.imul(hash, 16777619);
      }
      return (hash >>> 0).toString(36);
    };

    const duplicateCounts = new Map();
    const questionKeys = questions.map((heading) => {
      const stableId = heading.querySelector('[data-study-id]')?.dataset.studyId;
      const baseId = stableId || `auto-${fingerprint(heading)}`;
      const duplicate = duplicateCounts.get(baseId) || 0;
      duplicateCounts.set(baseId, duplicate + 1);
      return duplicate === 0 ? baseId : `${baseId}-${duplicate + 1}`;
    });
    const currentKeys = new Set(questionKeys);
    const legacyFingerprints = questions.map(fingerprint);
    const legacyPositionQuestions = questions.filter(
      (heading) => heading.tagName === 'H2' && /^\d+\.\s/.test(heading.textContent.trim()),
    );
    const done = new Set();

    const saveProgress = () => {
      const activeKeys = questionKeys.filter((key) => done.has(key));
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(activeKeys));
      } catch {
        // Progress remains available for this page view when storage is unavailable.
      }
    };

    const readProgress = (raw) => {
      let saved;
      try {
        saved = JSON.parse(raw);
      } catch {
        saved = raw;
      }

      if (Array.isArray(saved)) {
        saved.forEach((value) => {
          if (typeof value !== 'string') return;
          if (currentKeys.has(value)) {
            done.add(value);
            return;
          }
          const legacyIndex = legacyFingerprints.indexOf(value);
          if (legacyIndex !== -1) {
            done.add(questionKeys[legacyIndex]);
            return;
          }
          const oldHeadingIndex = questions.findIndex((heading) => heading.id === value);
          if (oldHeadingIndex !== -1) done.add(questionKeys[oldHeadingIndex]);
        });
      } else if (typeof saved === 'string' && /^[01]+$/.test(saved)) {
        saved.split('').forEach((bit, index) => {
          const heading = legacyPositionQuestions[index];
          if (bit === '1' && heading) {
            const questionIndex = questions.indexOf(heading);
            done.add(questionKeys[questionIndex]);
          }
        });
      }
    };

    try {
      const current = window.localStorage.getItem(storageKey);
      if (current !== null) {
        readProgress(current);
        saveProgress();
      } else {
        const legacyKey = oldStorageKeys.find((key) => window.localStorage.getItem(key) !== null);
        if (legacyKey) {
          readProgress(window.localStorage.getItem(legacyKey));
          saveProgress();
          oldStorageKeys.forEach((key) => window.localStorage.removeItem(key));
        }
      }
    } catch {
      // Progress remains available for this page view when storage is unavailable.
    }

    const toolbar = document.createElement('div');
    toolbar.className = 'study-toolbar';

    const back = document.createElement('a');
    back.className = 'study-back';
    back.href = `${base}/`;
    back.textContent = 'Back to topics';
    back.setAttribute('aria-label', 'Back to interview topics');

    const progressWrap = document.createElement('div');
    progressWrap.className = 'study-progress';

    const progressLabel = document.createElement('span');
    progressLabel.textContent = 'Questions completed';

    const progressCount = document.createElement('span');
    progressCount.setAttribute('aria-live', 'polite');

    const progress = document.createElement('progress');
    progress.max = questions.length;
    progress.setAttribute('aria-label', 'Question completion progress');

    progressWrap.append(progressLabel, progressCount, progress);
    toolbar.append(back, progressWrap);
    content.prepend(toolbar);

    const updateProgress = () => {
      const completed = questionKeys.filter((key) => done.has(key)).length;
      progress.value = completed;
      progressCount.textContent = `${completed} of ${questions.length}`;
    };

    questions.forEach((heading, index) => {
      const row = document.createElement('label');
      row.className = 'study-question-done';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = done.has(questionKeys[index]);
      checkbox.setAttribute(
        'aria-label',
        checkbox.checked ? `Question ${index + 1} marked done` : `Mark question ${index + 1} done`,
      );

      const label = document.createElement('span');
      label.textContent = checkbox.checked ? 'Done' : 'Mark done';
      row.append(checkbox, label);
      if (checkbox.checked) row.classList.add('is-done');
      const headingBlock = heading.closest('.sl-heading-wrapper') || heading;
      headingBlock.after(row);

      checkbox.addEventListener('change', () => {
        if (checkbox.checked) done.add(questionKeys[index]);
        else done.delete(questionKeys[index]);
        label.textContent = checkbox.checked ? 'Done' : 'Mark done';
        checkbox.setAttribute(
          'aria-label',
          checkbox.checked ? `Question ${index + 1} marked done` : `Mark question ${index + 1} done`,
        );
        row.classList.toggle('is-done', checkbox.checked);
        saveProgress();
        updateProgress();
      });
    });

    let topButton = document.getElementById('study-top');
    if (!topButton) {
      topButton = document.createElement('button');
      topButton.id = 'study-top';
      topButton.className = 'study-top';
      topButton.type = 'button';
      topButton.setAttribute('aria-label', 'Move to top of page');

      const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      icon.setAttribute('viewBox', '0 0 24 24');
      icon.setAttribute('aria-hidden', 'true');
      icon.setAttribute('focusable', 'false');
      const arrow = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      arrow.setAttribute('d', 'M12 19V5m-7 7 7-7 7 7');
      icon.append(arrow);
      topButton.append(icon, document.createTextNode('Top'));
      document.body.append(topButton);

      window.addEventListener(
        'scroll',
        () => {
          topButton.hidden = window.scrollY < 450;
        },
        { passive: true },
      );
      topButton.addEventListener('click', () => {
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      });
    }

    topButton.hidden = window.scrollY < 450;
    updateProgress();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeStudyControls, { once: true });
  } else {
    initializeStudyControls();
  }
})();
