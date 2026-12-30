const gradeConvert = {
  'A+': 0.7,
  A: 1,
  'A-': 1.3,
  'B+': 1.7,
  B: 2,
  'B-': 2.3,
  'C+': 2.7,
  C: 3,
  'C-': 3.3,
  'D+': 3.7,
  D: 4,
  F: 5,
};

const rows = document.getElementById('rows');
const template = document.getElementById('row');
const gpaText = document.getElementById('gpa');
const summary = document.getElementById('summary');

function addRow() {
  rows.append(template.content.cloneNode(true));
  return rows.lastElementChild;
}

function startRows() {
  rows.replaceChildren();
  for (let i = 0; i < 4; i++) addRow();
}

// A row only counts once it has both credits and a grade.
function calculateGPA() {
  let weight = 0;
  let credits = 0;
  let count = 0;
  for (const row of rows.children) {
    const rowCredits = parseFloat(row.querySelector('.credits').value);
    const grade = row.querySelector('.grade').value;
    if (!(rowCredits > 0) || !grade) continue;
    weight += rowCredits * gradeConvert[grade];
    credits += rowCredits;
    count++;
  }
  gpaText.textContent = count ? (weight / credits).toFixed(2) : 'N/A';
  summary.textContent = count
    ? `${count} ${count === 1 ? 'course' : 'courses'}, ${credits} ${credits === 1 ? 'credit' : 'credits'}`
    : 'Add credits and a grade';
}

rows.addEventListener('input', calculateGPA);

rows.addEventListener('click', (event) => {
  const button = event.target.closest('.remove');
  if (!button) return;
  button.closest('.row').remove();
  if (!rows.children.length) addRow();
  calculateGPA();
});

document.getElementById('add').addEventListener('click', () => {
  addRow().querySelector('.name').focus();
});

document.getElementById('reset').addEventListener('click', () => {
  startRows();
  calculateGPA();
});

startRows();
calculateGPA();
