let year = Number(prompt);
if (year % 4 === 0 && year % 100 !== 0) {
  alert(`${year} là năm nhuận`);
} else {
  alert(`${year} không phải năm nhuận`);
}