(function () {
  "use strict";

  var BUTTONS = [
    { label: "B", title: "Bold", wrap: ["**", "**", "bold text"] },
    { label: "I", title: "Italic", wrap: ["*", "*", "italic text"] },
    { label: "H", title: "Heading", prefix: "## " },
    { label: "• List", title: "Bulleted list", prefix: "- " },
    { label: "1. List", title: "Numbered list", prefix: "1. ", numbered: true },
    { label: "❝ Quote", title: "Quote", prefix: "> " },
    { label: "Link", title: "Link", link: true },
  ];

  function csrfToken(form) {
    var el = form && form.querySelector("input[name=csrfmiddlewaretoken]");
    if (el) return el.value;
    var m = document.cookie.match(/csrftoken=([^;]+)/);
    return m ? m[1] : "";
  }

  function wrapSelection(ta, before, after, placeholder) {
    var s = ta.selectionStart, e = ta.selectionEnd;
    var sel = ta.value.slice(s, e) || placeholder;
    ta.value = ta.value.slice(0, s) + before + sel + after + ta.value.slice(e);
    ta.focus();
    ta.setSelectionRange(s + before.length, s + before.length + sel.length);
  }

  function prefixLines(ta, prefix, numbered) {
    var s = ta.selectionStart, e = ta.selectionEnd;
    var start = ta.value.lastIndexOf("\n", s - 1) + 1;
    var block = ta.value.slice(start, e) || "";
    var n = 0;
    var out = block.split("\n").map(function (line) {
      n += 1;
      return (numbered ? n + ". " : prefix) + line;
    }).join("\n");
    ta.value = ta.value.slice(0, start) + out + ta.value.slice(e);
    ta.focus();
    ta.setSelectionRange(start, start + out.length);
  }

  function insertLink(ta) {
    var url = window.prompt("Web address (https://...)", "https://");
    if (!url) return;
    var s = ta.selectionStart, e = ta.selectionEnd;
    var text = ta.value.slice(s, e) || "link text";
    var md = "[" + text + "](" + url + ")";
    ta.value = ta.value.slice(0, s) + md + ta.value.slice(e);
    ta.focus();
  }

  function init(ta) {
    if (ta.dataset.mdReady || ta.name.indexOf("__prefix__") !== -1) return;
    ta.dataset.mdReady = "1";

    var wrap = document.createElement("div");
    wrap.className = "md-editor";
    var bar = document.createElement("div");
    bar.className = "md-toolbar";
    bar.setAttribute("role", "toolbar");
    var preview = document.createElement("div");
    preview.className = "md-preview";
    preview.hidden = true;
    var note = document.createElement("p");
    note.className = "md-note";
    note.textContent = "Press Enter once for a new line. Leave an empty line to start a new paragraph.";

    BUTTONS.forEach(function (b) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = b.label;
      btn.title = b.title;
      btn.addEventListener("click", function () {
        if (!preview.hidden) togglePreview();
        if (b.wrap) wrapSelection(ta, b.wrap[0], b.wrap[1], b.wrap[2]);
        else if (b.link) insertLink(ta);
        else prefixLines(ta, b.prefix, b.numbered);
      });
      bar.appendChild(btn);
    });

    var pv = document.createElement("button");
    pv.type = "button";
    pv.className = "md-toggle";
    pv.textContent = "Preview";
    bar.appendChild(pv);

    function togglePreview() {
      if (!preview.hidden) {
        preview.hidden = true;
        ta.hidden = false;
        pv.textContent = "Preview";
        return;
      }
      pv.textContent = "Edit";
      preview.textContent = "Loading…";
      preview.hidden = false;
      ta.hidden = true;
      var body = new URLSearchParams({ text: ta.value });
      fetch(ta.dataset.previewUrl, {
        method: "POST",
        credentials: "same-origin",
        headers: {
          "X-CSRFToken": csrfToken(ta.form),
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: body.toString(),
      })
        .then(function (r) { return r.json(); })
        .then(function (data) { preview.innerHTML = data.html || "<p><em>Nothing to preview.</em></p>"; })
        .catch(function () { preview.textContent = "Preview is not available right now."; });
    }
    pv.addEventListener("click", togglePreview);

    ta.parentNode.insertBefore(wrap, ta);
    wrap.appendChild(bar);
    wrap.appendChild(ta);
    wrap.appendChild(preview);
    wrap.appendChild(note);
  }

  function initAll(root) {
    (root || document).querySelectorAll("textarea.md-source").forEach(init);
  }

  document.addEventListener("DOMContentLoaded", function () { initAll(); });
  document.addEventListener("formset:added", function (ev) { initAll(ev.target); });
})();
