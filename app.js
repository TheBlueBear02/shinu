(function () {
  const output = document.getElementById("output");
  if (!output) return;

  const LOADING = "טוען…";
  const ERR_LOAD = "לא ניתן לטעון את המשפטים. בדקו שאתם פותחים דרך שרת (לא קובץ ישיר).";
  const ERR_EMPTY = "אין משפטים בקובץ הנתונים.";

  function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function setResultTheme(key) {
    document.body.classList.remove("result-yes", "result-no");
    if (key === "yes") document.body.classList.add("result-yes");
    if (key === "no") document.body.classList.add("result-no");
  }

  function resolveBranch(data) {
    const yes = Array.isArray(data.yes) ? data.yes : [];
    const no = Array.isArray(data.no) ? data.no : [];
    const useYesFirst = Math.random() < 0.5;
    if (useYesFirst) {
      if (yes.length) return { key: "yes", list: yes };
      if (no.length) return { key: "no", list: no };
    } else {
      if (no.length) return { key: "no", list: no };
      if (yes.length) return { key: "yes", list: yes };
    }
    return { key: null, list: [] };
  }

  output.textContent = LOADING;
  setResultTheme(null);

  fetch("data/sentences.json")
    .then(function (res) {
      if (!res.ok) throw new Error("network");
      return res.json();
    })
    .then(function (data) {
      const resolved = resolveBranch(data);
      if (!resolved.list.length) {
        setResultTheme(null);
        output.classList.add("is-error");
        output.textContent = ERR_EMPTY;
        return;
      }
      setResultTheme(resolved.key);
      output.classList.remove("is-error");
      output.textContent = pickRandom(resolved.list);
    })
    .catch(function () {
      setResultTheme(null);
      output.classList.add("is-error");
      output.textContent = ERR_LOAD;
    });
})();
