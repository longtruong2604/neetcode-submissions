class Solution {
  leastInterval(tasks, n) {
    if (n === 0) return tasks.length;
    const freq = {};
    for (const t of tasks) freq[t] = (freq[t] || 0) + 1;
    const counts = Object.values(freq);
    const maxCount = Math.max(...counts);
    const numMax = counts.filter(c => c === maxCount).length;
    return Math.max(tasks.length, (maxCount - 1) * (n + 1) + numMax);
  }
}
