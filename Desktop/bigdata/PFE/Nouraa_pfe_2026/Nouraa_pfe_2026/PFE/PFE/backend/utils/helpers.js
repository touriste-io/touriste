module.exports = {
  formatDate: function (date) {
    if (!date) return '';
    const d = new Date(date);
    return d.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  },
  eq: function (a, b) { return a === b; },
  ne: function (a, b) { return a !== b; },
  and: function (a, b) { return a && b; },
  gt: function (a, b) { return a > b; }
};