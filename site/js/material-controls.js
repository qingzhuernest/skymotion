/** Google Material Web presentation; native selects remain the experiment value owners. */
(() => {
  const painted = new WeakMap();
  function updateRange(input) {
    if (!input?.matches?.('input[type="range"]')) return;
    const min = input.min === '' ? 0 : Number(input.min);
    const max = input.max === '' ? 100 : Number(input.max);
    const value = Number(input.value);
    const fraction =
      max > min ? Math.min(1, Math.max(0, (value - min) / (max - min))) : 0;
    const percent = `${Math.round(fraction * 10000) / 100}%`;
    if (painted.get(input) === percent) return;
    input.style.setProperty('--md-range-progress', percent);
    painted.set(input, percent);
  }
  function updateRanges(root = document) {
    root.querySelectorAll('input[type="range"]').forEach(updateRange);
  }
  const observedChoices = new WeakSet();
  function watchChoiceGroup(group) {
    if (!group || observedChoices.has(group) || group.closest('.md-choice-field')) return;
    observedChoices.add(group);
    new MutationObserver(() => updateChoices(group)).observe(group, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['hidden'],
    });
  }
  function updateChoices(root=document) {
    const sync=(group)=>{
      watchChoiceGroup(group);
      const all=[...group.children].filter(n=>n.matches('button,a,md-filter-chip'));
      const visible=all.filter(n=>!n.hidden);
      for(const child of all){
        const edge=visible.length===1&&child===visible[0]?'only':child===visible[0]?'first':child===visible.at(-1)?'last':'middle';
        if(child.dataset.choiceEdge!==edge)child.dataset.choiceEdge=edge;
      }
    };
    if(root.matches?.('.md-connected-choice'))sync(root);
    root.querySelectorAll?.('.md-connected-choice').forEach(sync);
  }
  const choices = new WeakMap();
  const guardedLabels = new WeakSet();
  const pending = new Set();let choiceTask=false,choiceSequence=0;
  function queueChoice(select) {
    if(!select?.matches?.('select'))return;
    pending.add(select);if(choiceTask)return;choiceTask=true;
    queueMicrotask(()=>{choiceTask=false;const batch=[...pending];pending.clear();for(const item of batch)enhanceChoices(item);});
  }
  function syncChoices(select) { choices.get(select)?.sync(); }
  // State owners commit values explicitly; native prototypes are never modified.
  function setValue(control, value) {
    if (control.value === String(value)) return;
    control.value = value;
    if (control.matches('select')) queueChoice(control);
  }
  function enhanceChoices(select) {
    if (!select?.matches?.('select')) return;
    if (choices.has(select)) { syncChoices(select); return; }
    const key = select.id || 'md-choice-' + (++choiceSequence);
    const field = document.createElement('span');
    field.className = 'md-choice-field';
    field.dataset.choiceFor = key;
    // A control gesture must not start a camera drag or a pane focus gesture.
    for (const type of ['pointerdown', 'dblclick']) field.addEventListener(type, event => event.stopPropagation());
    // Prevent an enclosing <label> from forwarding clicks to the hidden 1x1 native <select>.
    field.addEventListener('click', event => {
      if (field.closest('label')) event.preventDefault();
    });
    select.classList.add('md-choice-native');
    select.tabIndex = -1;
    select.setAttribute('aria-hidden', 'true');
    let signature = '', widget, buttons = [];
    function focusWidget() {
      const target = widget?.matches?.('md-outlined-select')
        ? widget
        : buttons.find((b) => !b.hidden && !b.disabled && b.getAttribute('aria-pressed') === 'true') ||
          buttons.find((b) => !b.hidden && !b.disabled);
      target?.focus({ preventScroll: true });
    }
    const ownerLabel = select.labels?.[0];
    if (ownerLabel && !guardedLabels.has(ownerLabel)) {
      guardedLabels.add(ownerLabel);
      ownerLabel.addEventListener('click', (event) => {
        if (
          !field.isConnected ||
          field.hidden ||
          field.contains(event.target) ||
          event.target === select
        ) return;
        event.preventDefault();
        focusWidget();
      });
    }
    function caption() {
      const label = select.labels?.[0] || select.parentElement?.querySelector('label');
      return select.getAttribute('aria-label') || (label ? [...label.childNodes]
        .filter(n => n !== select && n !== field && !n.contains?.(select) && !n.contains?.(field))
        .map(n => n.textContent).join(' ').trim() : '') ||
        ((document.documentElement.lang || '').toLowerCase().startsWith('en') ? 'Choose an option' : '选择选项');
    }
    function commit(value) {
      if (select.disabled) return;
      setValue(select, value);
      select.dispatchEvent(new Event('input', { bubbles: true }));
      select.dispatchEvent(new Event('change', { bubbles: true }));
    }
    function sync() {
      if (!select.isConnected) { widget?.close?.(); field.remove(); return; }
      if (select.nextElementSibling !== field) select.after(field);
      const options = [...select.options];
      const visible = options.filter(o => !o.hidden);
      const textUnits = s => [...String(s || '').trim()].reduce((n, ch) => n + (ch.charCodeAt(0) > 255 ? 2 : 1), 0);
      const maxUnits = visible.reduce((m, o) => Math.max(m, textUnits(o.textContent)), 0);
      const totalUnits = visible.reduce((s, o) => s + textUnits(o.textContent), 0);
      const long =
        select.dataset.preferSelect === 'true' ||
        visible.length > 4 ||
        (visible.length >= 3 && (maxUnits > 16 || totalUnits > 36)) ||
        (visible.length === 2 && maxUnits > 22);
      field.hidden = select.hidden || select.style.display === 'none' || !options.length;
      const next = JSON.stringify(options.map(o => [o.value, o.textContent, o.disabled, o.hidden]));
      if (signature !== next) {
        signature = next;
        widget?.close?.();
        widget = document.createElement(long ? 'md-outlined-select' : 'div');
        widget.className = long ? 'md-choice-select' : 'preference-choices md-choice-buttons md-connected-choice';
        if (long) {
          widget.menuPositioning = 'popover';
          widget.quick = document.documentElement.dataset.reducedMotion === 'true';
          widget.addEventListener('input', event => event.stopPropagation());
          widget.addEventListener('change', event => { event.stopPropagation(); commit(widget.value); });
        } else {
          widget.setAttribute('role', 'group');
          widget.dataset.choiceCount = options.length;
        }
        buttons = options.map(option => {
          const item = document.createElement(long ? 'md-select-option' : 'button');
          item.dataset.choiceValue = option.value;
          if (long) {
            item.value = option.value;
            const headline = document.createElement('span');
            headline.slot = 'headline'; headline.textContent = option.textContent;
            item.append(headline);
          } else {
            item.type = 'button';
            item.className = 'obs-choice-pill';
            item.textContent = option.textContent;
            item.title = option.textContent;
            item.onclick = () => { if (!item.disabled) commit(option.value); };
            item.onkeydown = event => {
              if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
              event.preventDefault(); event.stopPropagation();
              const visible = buttons.filter(b => !b.hidden && !b.disabled), i = visible.indexOf(item);
              const target = event.key === 'Home' ? visible[0] : event.key === 'End' ? visible.at(-1) :
                visible[(i + (event.key === 'ArrowLeft' ? -1 : 1) + visible.length) % visible.length];
              if (target) { target.focus(); target.click(); }
            };
          }
          widget.append(item);
          return item;
        });
        field.replaceChildren(widget);
      }
      widget.setAttribute('aria-label', caption());
      buttons.forEach((item, index) => {
        const option = options[index];
        item.hidden = option.hidden;
        item.disabled = select.disabled || option.disabled || Boolean(option.closest('optgroup')?.disabled);
        if (long) item.selected = option.selected;
        else {
          item.setAttribute('aria-pressed', String(option.selected));
          item.classList.toggle('active', option.selected);
          item.tabIndex = option.selected ? 0 : -1;
        }
      });
      if (long) { widget.disabled = select.disabled; widget.value = select.value; }
      else updateChoices(widget);
    }
    const selectObserver = new MutationObserver(() => queueChoice(select));
    selectObserver.observe(select, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['hidden', 'style', 'disabled', 'label', 'selected', 'aria-label'],
      characterData: true,
    });
    select.addEventListener('change', sync);
    select.addEventListener('focus', focusWidget);
    choices.set(select, {
      sync() {
        if (!select.isConnected) selectObserver.disconnect();
        sync();
      },
    });
    select.after(field); sync();
  }
  function enhanceAll(root=document){if(root.matches?.('select'))queueChoice(root);root.querySelectorAll?.('select').forEach(queueChoice);}
  document.addEventListener('skymotion:language',()=>enhanceAll());
  window.SkyMaterial=Object.freeze({setValue,updateRange,updateRanges,updateChoices,enhanceChoices,syncChoices});
  // Native pointer and keyboard input keep their own behavior.
  document.addEventListener('input', (event) => updateRange(event.target), true);
  document.addEventListener('change', (event) => updateRange(event.target), true);
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    const openSelect = [...document.querySelectorAll('md-outlined-select')].find((el) => el.open);
    if (!openSelect) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    openSelect.open = false;
    openSelect.shadowRoot?.querySelector('md-menu')?.close?.();
    openSelect.focus?.({ preventScroll: true });
  }, true);
  function install() {
    updateRanges();
    updateChoices();
    enhanceAll();
    new MutationObserver((records) => {
      for (const record of records) {
        if (record.target.nodeType === 1 && record.target.closest('.md-choice-field')) continue;
        for (const removed of record.removedNodes) {
          if (removed.nodeType !== 1) continue;
          if (removed.tagName === 'SELECT') queueChoice(removed);
          else if (removed.childElementCount) removed.querySelectorAll('select').forEach(queueChoice);
        }
        for (const node of record.addedNodes) {
          if (
            node.nodeType !== 1 ||
            node.namespaceURI !== 'http://www.w3.org/1999/xhtml' ||
            node.classList.contains('md-choice-field')
          )
            continue;
          if (node.tagName === 'SELECT') queueChoice(node);
          else if (node.tagName === 'INPUT' && node.type === 'range') updateRange(node);
          else if (node.classList.contains('md-connected-choice')) updateChoices(node);
          if (node.childElementCount) {
            enhanceAll(node);
            updateRanges(node);
            updateChoices(node);
          }
        }
      }
    }).observe(document.body, {
      subtree: true,
      childList: true,
    });
  }
  if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', install, { once: true });
  else install();
})();
