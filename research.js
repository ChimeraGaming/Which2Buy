window.createResearch = function ({
  snapshot, resaleWarning, hardware, usdFormatter, visibleUsedOffer, escapeHtml, systems, getState
}) {
  const { checkedOn, sheet } = window.PlayabilityData;
  const { get, details, legend } = window.Playability;
  const names = new Map(systems.map(system => [system.id, system.name]));

  function gradeRows(device) {
    const selected = new Set(getState()?.selectedSystems);
    return [...systems].sort((a, b) => Number(selected.has(b.id)) - Number(selected.has(a.id)))
      .map(({ id, name }) => {
        const { community, review, owner, logs, estimate } = get(device.id, id);
        return [name, community, review, owner, logs ? logs + " log" : estimate];
      });
  }

  function gradeTable(device) {
    if (!names.size || device.id?.endsWith("-other") || !device.id) return "";
    const rows = gradeRows(device).map(([name, ...cells]) =>
      '<tr><th scope="row">' + escapeHtml(name) + '</th>'
      + cells.map(grade => grade ? "<td>" + grade + "</td>" : '<td aria-label="No grade"></td>').join("") + "</tr>"
    ).join("");
    return `<details class="grade-table">
      <summary>Playability by system</summary>
      <p>${legend} Selected systems appear first. Review and owner grades describe the games sampled. See the reports below for settings and sources.</p>
      <p>Est. is a hardware prediction. N/A means the recorded software lacks a native environment for that workload. See Other for the reasons.</p>
      ${details(device.id)?.gameNative ? "<p>The PC grade marked log uses pooled GameNative sessions. See User Reports for the test threshold.</p>" : ""}
      <table><thead><tr><th>System</th><th>Chart</th><th>Review</th><th>Owner</th><th>Est.</th></tr></thead>
      <tbody>${rows}</tbody></table>
    </details>`;
  }

  function addPlayability(device, company, users, reports, other) {
    const data = details(device.id);
    if (!data) return;
    const chart = data.chart;
    if (chart) {
      other.push({
        title: "Community estimate", text: chart.model + " family ratings can include projections. Individual configurations may differ.",
        source: chart.url ? "Handheld Database" : "Handhelds community chart", url: chart.url || sheet, date: checkedOn
      });
    }
    const predictions = new Map();
    for (const { id, name } of systems) {
      const { reason, estimate } = get(device.id, id);
      if (!reason) continue;
      if (!predictions.has(reason)) predictions.set(reason, []);
      predictions.get(reason).push(name + " " + estimate);
    }
    for (const [reason, grades] of predictions) {
      other.push({ title: grades.join(", "), text: reason, source: "Hardware estimate" });
    }
    if (data.gameNative) {
      const { model, good, total, through, grade, percent, example, rate, url } = data.gameNative;
      users.push({
        title: "PC through GameNative (" + grade + ")",
        text: `${model} pooled results for 180 days through ${through}. GameNative rated ${good} of ${total} games Great or Works. `
          + `${percent}% of sessions exceeded one minute at 15 fps or more. For ${example}, only ${rate}% met that threshold. `
          + "Players often choose lighter games. Memory, settings and drivers vary. These figures do not affect ranking.",
        source: "GameNative session logs", url, date: checkedOn
      });
    }
    for (const row of [...data.reviews, ...data.owners]) {
      const owner = data.owners.includes(row);
      const title = Object.entries(row.grades).map(([id, grade]) => names.get(id) + " " + grade).join(", ");
      (owner ? users : reports).push({
        title, text: row.note, date: checkedOn, url: row.url, source: owner ? "Owner sample" : "Review sample"
      });
    }
    for (const row of data.sessions) {
      for (const [key, title] of [["power", "Battery and sustained use"], ["software", "Software and sleep"]]) {
        if (row[key]) (row.company ? company : row.owner ? users : reports).push({
          title, text: row[key], date: checkedOn, url: row.url, source: row.company ? "Release notes" : row.owner ? "Owner experience" : "Independent test"
        });
      }
    }
  }

  function evidenceSections(device, browsing = false) {
    const listing = device.id ? snapshot.records[device.id] : device;
    const { rows, review, missing, caveat } = device.evidence || hardware.inspect(device, listing);
    const company = [];
    const users = [];
    const reports = [];
    const other = [];
    if (caveat) other.push(caveat);
    if (device.cardStorage) {
      other.push({
        title: "Removable storage",
        text: device.id === "gameforce-chi"
          ? "The 64 GB card came with the DROIX bundle. The standard Chi shipped without a card or operating system."
          : "The storage figure is for a microSD card in the cited configuration. Check which cards the seller includes, especially when buying used."
      });
    }
    if (listing?.storeUrl) {
      company.push({
        title: "Store check", text: listing.storeStatus, source: "Company page",
        url: listing.storeUrl, date: snapshot.checkedOn
      });
    }
    if (review?.report) {
      users.push({ title: "Owner report", text: review.report.note, source: "View owner report", url: review.report.url, date: review.checkedOn });
    }
    if (review?.demo) {
      const { note, name, url } = review.demo;
      users.push({ title: "User demonstration", text: note, source: name, url, date: review.checkedOn });
    }
    if (review?.test) {
      const { preview, note, name, url } = review.test;
      const title = preview ? "Independent hands-on preview" : "Independent review";
      reports.push({ title, text: note, source: name, url, date: review.checkedOn });
    }
    if (review?.retailTest) {
      const { note, name, url } = review.retailTest;
      reports.push({ title: "Retailer test", text: note, source: name, url, date: review.checkedOn });
    }

    addPlayability(device, company, users, reports, other);
    const sections = new Map();
    for (const row of rows) {
      const key = [row.group, row.source, row.url].join("|");
      if (!sections.has(key)) {
        sections.set(key, { title: row.group, source: row.source, url: row.url, date: row.date, values: [] });
      }
      sections.get(key).values.push(row.label + " " + row.value);
    }
    for (const section of sections.values()) {
      const group = !section.url ? other : hardware.isCompanySource(section.url) ? company : reports;
      group.push({ ...section, text: section.values.join(", ") });
    }
    if (missing.length) other.push({ title: "No current source", text: missing.join(", ") });
    const offer = browsing ? snapshot.used[device.id] : visibleUsedOffer(device);
    if (offer) {
      other.push({
        title: "Used Market", text: usdFormatter.format(offer.priceUsd) + " asking price. " + resaleWarning,
        source: "Resale listing", url: offer.url, date: snapshot.checkedOn
      });
    }
    return [
      { title: "Company", entries: company },
      { title: "User Reports", entries: users },
      { title: "Hardware Reports", entries: reports },
      { title: "Other", entries: other }
    ];
  }

  function evidenceSummary(device) {
    const { rows, missing } = device.evidence || hardware.inspect(device, device);
    const count = new Set(rows.filter((row) => row.url).map((row) => row.group)).size;
    if (!count) return "Generic ownership estimate. No model-specific hardware sources.";
    const estimates = rows.some((row) => !row.url) ? " Earlier profile values may be estimates." : "";
    return count + " of " + (count + missing.length) + " categories have at least one sourced specification."
      + estimates + " Scores use chart estimates capped by broad review findings. Owner reports are for context.";
  }

  function renderEvidence(device, browsing = false) {
    const groups = evidenceSections(device, browsing).map((group) => {
      const rows = group.entries.map(({ title, text, source, url, date }) => {
        const citation = url
          ? `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source)}</a> checked ${escapeHtml(date)}`
          : escapeHtml(source || "");
        return `<div><dt>${escapeHtml(title)}</dt><dd>${escapeHtml(text)}<small>${citation}</small></dd></div>`;
      }).join("");
      return `<h4>${group.title}</h4>${rows ? "<dl>" + rows + "</dl>" : "<p>No entries recorded.</p>"}`;
    }).join("");
    const review = device.evidence?.review;
    const reportLabel = review?.report ? " and owner reports" : review?.demo ? " and user demonstration" : "";
    return `<details class="hardware-details"${browsing ? " open" : ""}>
      <summary>${escapeHtml(device.name)} hardware${reportLabel}</summary>
      <p>${escapeHtml(evidenceSummary(device))}</p>
      ${gradeTable(device)}
      ${groups}
    </details>`;
  }

  function exportEvidence(device) {
    const lines = ["", device.name + " hardware", evidenceSummary(device)];
    if (device.id && !device.id.endsWith("-other")) {
      lines.push("", legend, "Estimates use hardware. N/A means outside the recorded software environment. Log indicates pooled GameNative sessions.",
        "System | Chart | Review | Owner | Estimate");
      for (const row of gradeRows(device)) lines.push(row.map(cell => cell || "").join(" | "));
    }
    for (const group of evidenceSections(device)) {
      lines.push("", group.title);
      if (!group.entries.length) lines.push("No entries recorded.");
      for (const entry of group.entries) {
        lines.push([entry.title, entry.text, entry.source, entry.date, entry.url].filter(Boolean).join(" | "));
      }
    }
    return [...lines, ""];
  }

  return {
    renderEvidence, exportEvidence
  };
};
