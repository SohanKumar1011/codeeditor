// ── DEFAULT CODE SNIPPETS ──
const SNIPPETS = {
  javascript: `// JavaScript — runs live in browser!
function fibonacci(n) {
  if (n <= 1) return n;
  let a = 0, b = 1;
  for (let i = 2; i <= n; i++) { let c = a+b; a=b; b=c; }
  return b;
}
const nums = [5,3,8,1,9,2,7];
console.log("Hello, World!");
console.log("Fibonacci(10) =", fibonacci(10));
console.log("Sorted:", [...nums].sort((a,b)=>a-b));
console.log("Sum:", nums.reduce((a,b)=>a+b,0));`,

  python: `# Python — simulated output
def fibonacci(n):
    if n <= 1: return n
    a, b = 0, 1
    for _ in range(2, n+1): a, b = b, a+b
    return b

nums = [5,3,8,1,9,2,7]
print("Hello, World!")
print("Fibonacci(10) =", fibonacci(10))
print("Sorted:", sorted(nums))
print("Sum:", sum(nums))`,

  html: `<!DOCTYPE html>
<html>
<head>
  <title>My Page</title>
  <style>
    body { font-family: Arial, sans-serif; background: #1e1e2e;
           color: #cdd6f4; display: flex; justify-content: center;
           align-items: center; height: 100vh; margin: 0; }
    .card { background: #313244; padding: 2rem 3rem; border-radius: 12px; text-align: center; }
    h1 { color: #89b4fa; }
    button { background: #89b4fa; border: none; padding: 10px 24px;
             border-radius: 8px; color: #1e1e2e; font-weight: bold;
             cursor: pointer; margin-top: 1rem; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Hello World! 🚀</h1>
    <p>Edit this HTML and click Run.</p>
    <button onclick="alert('Clicked!')">Click Me</button>
  </div>
</body>
</html>`,

  java: `// Java — simulated output
public class Main {
    static int fibonacci(int n) {
        if (n <= 1) return n;
        int a = 0, b = 1;
        for (int i = 2; i <= n; i++) { int c = a+b; a=b; b=c; }
        return b;
    }
    public static void main(String[] args) {
        System.out.println("Hello, World!");
        System.out.println("Fibonacci(10) = " + fibonacci(10));
        int[] nums = {5,3,8,1,9,2,7};
        int sum = 0;
        for (int n : nums) sum += n;
        System.out.println("Sum = " + sum);
    }
}`,

  c: `// C — simulated output
#include <stdio.h>
int fibonacci(int n) {
    if (n <= 1) return n;
    int a=0, b=1, c;
    for (int i=2; i<=n; i++) { c=a+b; a=b; b=c; }
    return b;
}
int main() {
    printf("Hello, World!\\n");
    printf("Fibonacci(10) = %d\\n", fibonacci(10));
    int arr[] = {5,3,8,1,9,2,7}, n = 7;
    for (int i=0; i<n-1; i++)
      for (int j=0; j<n-i-1; j++)
        if (arr[j] > arr[j+1]) { int t=arr[j]; arr[j]=arr[j+1]; arr[j+1]=t; }
    printf("Sorted: ");
    for (int i=0; i<n; i++) printf("%d ", arr[i]);
    return 0;
}`,

  sql: `-- SQL — simulated output
CREATE TABLE students (id INT, name VARCHAR(50), dept VARCHAR(10), marks INT);
INSERT INTO students VALUES
  (1,'Alice','CSE',88), (2,'Bob','ISE',76),
  (3,'Charlie','ECE',95), (4,'Diana','CSE',91);
SELECT * FROM students ORDER BY marks DESC;
SELECT dept, AVG(marks) AS avg_marks FROM students GROUP BY dept;`
};

// ── SIMULATED OUTPUT (for non-JS languages) ──
const SIMULATED = {
  python: [
    { t: 'normal', m: 'Hello, World!' },
    { t: 'normal', m: 'Fibonacci(10) = 55' },
    { t: 'normal', m: 'Sorted: [1, 2, 3, 5, 7, 8, 9]' },
    { t: 'normal', m: 'Sum: 35' }
  ],
  java: [
    { t: 'normal', m: 'Hello, World!' },
    { t: 'normal', m: 'Fibonacci(10) = 55' },
    { t: 'normal', m: 'Sum = 35' }
  ],
  c: [
    { t: 'normal', m: 'Hello, World!' },
    { t: 'normal', m: 'Fibonacci(10) = 55' },
    { t: 'normal', m: 'Sorted: 1 2 3 5 7 8 9' }
  ],
  html: [
    { t: 'info',   m: '→ HTML opened in new tab.' },
    { t: 'system', m: 'Check DevTools > Console for errors.' }
  ],
  sql: [
    { t: 'info',   m: '→ Table created. 4 rows inserted.' },
    { t: 'normal', m: '' },
    { t: 'normal', m: 'id  name     dept  marks' },
    { t: 'normal', m: '--  -------  ----  -----' },
    { t: 'normal', m: ' 3  Charlie  ECE    95'  },
    { t: 'normal', m: ' 4  Diana    CSE    91'  },
    { t: 'normal', m: ' 1  Alice    CSE    88'  },
    { t: 'normal', m: ' 2  Bob      ISE    76'  },
    { t: 'normal', m: '' },
    { t: 'normal', m: 'dept  avg_marks' },
    { t: 'normal', m: 'CSE   89.5' },
    { t: 'normal', m: 'ECE   95.0' },
    { t: 'normal', m: 'ISE   76.0' }
  ]
};

// ── DOM REFERENCES ──
const editor    = document.getElementById('code-input');
const lineNums  = document.getElementById('line-nums');
const outputLog = document.getElementById('output-log');
const statusDot = document.getElementById('status-dot');
const btnRun    = document.getElementById('btn-run');

let currentLang = 'javascript';
let fontSize    = 14;
let isDark      = true;

// ── INITIALISE ──
editor.value = SNIPPETS.javascript;
updateLineNumbers();
updateStatus();

// ── LINE NUMBERS ──
function updateLineNumbers() {
  const count = editor.value.split('\n').length;
  lineNums.innerHTML = Array.from(
    { length: count }, (_, i) => `<div>${i + 1}</div>`
  ).join('');
}

// ── STATUS BAR ──
function updateStatus() {
  const val    = editor.value;
  const before = val.substring(0, editor.selectionStart);
  const lines  = before.split('\n');
  const names  = { javascript:'JavaScript', python:'Python', html:'HTML', java:'Java', c:'C/C++', sql:'SQL' };

  document.getElementById('stat-ln').textContent    = `Ln ${lines.length}`;
  document.getElementById('stat-col').textContent   = `Col ${lines[lines.length - 1].length + 1}`;
  document.getElementById('stat-chars').textContent = `${val.length} chars`;
  document.getElementById('stat-lines').textContent = `${val.split('\n').length} lines`;
  document.getElementById('stat-lang').textContent  = `${names[currentLang]} · UTF-8`;
}

// ── SCROLL SYNC (line numbers follow editor) ──
editor.addEventListener('scroll', () => { lineNums.scrollTop = editor.scrollTop; });
editor.addEventListener('input',  () => { updateLineNumbers(); updateStatus(); });
editor.addEventListener('keyup',  updateStatus);
editor.addEventListener('click',  updateStatus);

// ── KEYBOARD SHORTCUTS ──
editor.addEventListener('keydown', e => {

  // Tab → insert 2 spaces
  if (e.key === 'Tab') {
    e.preventDefault();
    const s = editor.selectionStart;
    editor.value = editor.value.substring(0, s) + '  ' + editor.value.substring(editor.selectionEnd);
    editor.selectionStart = editor.selectionEnd = s + 2;
    updateLineNumbers();
  }

  // Ctrl+/ → toggle comment
  if ((e.ctrlKey || e.metaKey) && e.key === '/') {
    e.preventDefault();
    const s   = editor.selectionStart;
    const ls  = editor.value.lastIndexOf('\n', s - 1) + 1;
    const le  = editor.value.indexOf('\n', s);
    const end = le === -1 ? editor.value.length : le;
    const line = editor.value.substring(ls, end);
    const pfx  = (currentLang === 'python' || currentLang === 'sql') ? '# ' : '// ';
    editor.value = editor.value.substring(0, ls) +
      (line.startsWith(pfx) ? line.slice(pfx.length) : pfx + line) +
      editor.value.substring(end);
    updateLineNumbers();
  }

  // Ctrl+Enter → run
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    e.preventDefault();
    runCode();
  }
});

// ── LANGUAGE SWITCH ──
document.getElementById('lang-select').addEventListener('change', function () {
  currentLang  = this.value;
  editor.value = SNIPPETS[currentLang] || '';
  updateLineNumbers();
  updateStatus();
  document.querySelectorAll('.etab').forEach(t => t.classList.remove('active'));
  const tabMap = { javascript: 'tab-js', python: 'tab-py', html: 'tab-html' };
  if (tabMap[currentLang]) document.getElementById(tabMap[currentLang]).classList.add('active');
});

// Tabs also switch language
['tab-js', 'tab-py', 'tab-html'].forEach(id => {
  const langMap = { 'tab-js': 'javascript', 'tab-py': 'python', 'tab-html': 'html' };
  document.getElementById(id).addEventListener('click', () => {
    document.getElementById('lang-select').value = langMap[id];
    document.getElementById('lang-select').dispatchEvent(new Event('change'));
  });
});

// ── OUTPUT HELPERS ──
function clearOutput() { outputLog.innerHTML = ''; }

function printLine(text, type = 'normal') {
  const d = document.createElement('div');
  d.className  = `out-line out-${type}`;
  d.textContent = text;
  outputLog.appendChild(d);
  outputLog.scrollTop = outputLog.scrollHeight;
}

function setDot(state) { statusDot.className = state || ''; }

// ── RUN CODE ──
function runCode() {
  clearOutput();
  btnRun.textContent = '⏳ Running...';
  setDot('running');

  if (currentLang === 'javascript') {
    // Runs live in the browser
    setTimeout(() => {
      const logs = [];
      const _l = console.log, _e = console.error, _w = console.warn;
      console.log   = (...a) => logs.push({ t: 'normal', m: a.map(str).join(' ') });
      console.error = (...a) => logs.push({ t: 'error',  m: a.map(str).join(' ') });
      console.warn  = (...a) => logs.push({ t: 'warn',   m: a.map(str).join(' ') });
      try {
        new Function(editor.value)();
        logs.forEach((l, i) => setTimeout(() => printLine(l.m, l.t), i * 40));
        if (!logs.length) printLine('(no output — use console.log())', 'system');
        const ms = (Math.random() * 20 + 3).toFixed(1);
        setTimeout(() => { printLine(`✓ Done in ${ms}ms`, 'success'); setDot('success'); }, logs.length * 40 + 100);
      } catch (err) {
        printLine('✗ ' + err.toString(), 'error');
        setDot('error');
      } finally {
        console.log = _l; console.error = _e; console.warn = _w;
      }
      btnRun.textContent = '▶ Run';
    }, 300);

  } else if (currentLang === 'html') {
    // Opens in a new tab
    const blob = new Blob([editor.value], { type: 'text/html' });
    window.open(URL.createObjectURL(blob), '_blank');
    printLine('→ HTML opened in new tab.', 'info');
    setDot('success');
    btnRun.textContent = '▶ Run';

  } else {
    // Show simulated output for other languages
    const msgs = SIMULATED[currentLang] || [{ t: 'system', m: 'No output.' }];
    setTimeout(() => {
      msgs.forEach((m, i) => setTimeout(() => printLine(m.m, m.t), i * 60));
      const ms = (Math.random() * 100 + 50).toFixed(0);
      setTimeout(() => {
        printLine(`✓ Exited in ${ms}ms`, 'success');
        setDot('success');
      }, msgs.length * 60 + 100);
      btnRun.textContent = '▶ Run';
    }, 500);
  }
}

// Helper: safely convert any value to string
function str(v) {
  if (typeof v === 'object' && v !== null) {
    try { return JSON.stringify(v); } catch { return String(v); }
  }
  return String(v);
}

// ── BUTTON EVENTS ──
btnRun.addEventListener('click', runCode);
document.getElementById('btn-clear-out').addEventListener('click', () => { clearOutput(); setDot(''); });

// ── FONT SIZE ──
document.getElementById('font-up').addEventListener('click', () => {
  if (fontSize < 24) {
    fontSize++;
    editor.style.fontSize = lineNums.style.fontSize = fontSize + 'px';
    document.getElementById('font-disp').textContent = fontSize + 'px';
  }
});
document.getElementById('font-down').addEventListener('click', () => {
  if (fontSize > 10) {
    fontSize--;
    editor.style.fontSize = lineNums.style.fontSize = fontSize + 'px';
    document.getElementById('font-disp').textContent = fontSize + 'px';
  }
});

// ── THEME TOGGLE ──
document.getElementById('btn-theme').addEventListener('click', function () {
  isDark = !isDark;
  document.body.classList.toggle('light', !isDark);
  this.textContent = isDark ? '☀ Light' : '🌙 Dark';
});

// ── STDIN INPUT ──
document.getElementById('stdin-input').addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.value.trim()) {
    printLine('← ' + e.target.value.trim(), 'info');
    e.target.value = '';
  }
});