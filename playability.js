window.Playability = (() => {
  const data = window.PlayabilityData;
  const models = new Map();
  const factors = { A: 1, B: 0.95, C: 0.65, D: 0.25, F: 0.05 };
  const legend = "A runs well, B playable, C mixed, D struggles, F poor or unsupported. A blank means no grade. PC and Android samples cover games on those platforms.";

  function model(id) {
    if (!models.has(id)) {
      models.set(id, { community: {}, reviews: [], owners: [], sessions: [] });
    }
    return models.get(id);
  }

  for (const row of data.community) {
    for (const id of row.ids) {
      const entry = model(id);
      entry.chart = row;
      data.systems.forEach((system, index) => {
        const grade = row.grades[index];
        if (grade in factors) entry.community[system] = grade;
      });
    }
  }
  for (const key of ["reviews", "owners", "sessions"]) {
    for (const row of data[key]) model(row.id)[key].push(row);
  }

  function get(id, system) {
    const entry = models.get(id);
    const community = entry?.community[system] || null;
    const review = entry?.reviews.find(row => row.grades[system]);
    const owner = entry?.owners.find(row => row.grades[system]);
    // Only broad tests can cap a chart estimate. A single title cannot rate a library.
    const limit = review?.limits?.includes(system) ? review.grades[system] : null;
    const grade = limit && factors[limit] < (factors[community] ?? Infinity) ? limit : community;
    return {
      community, review: review?.grades[system] || null, owner: owner?.grades[system] || null,
      grade, factor: factors[grade] ?? 1, limited: Boolean(grade && "CDF".includes(grade))
    };
  }

  function summary(entries) {
    return entries.map(({ name, playability }) => name + " " + (playability.grade || "ungraded")).join(", ");
  }

  return { get, summary, legend, details: id => models.get(id) };
})();
