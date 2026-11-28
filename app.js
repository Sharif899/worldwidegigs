/* WorldwideGigs: render job listings from data/jobs.json and filter them.
   No frameworks. All visible copy avoids hyphens. */

(function () {
  var jobsEl = document.getElementById("jobs");
  var resultsEl = document.getElementById("results");
  var updatedEl = document.getElementById("updated");
  var searchEl = document.getElementById("search");
  var eligibilityEl = document.getElementById("eligibility");
  var categoryEl = document.getElementById("category");
  var payTypeEl = document.getElementById("pay-type");
  var payBandEl = document.getElementById("pay-band");
  var payStatedEl = document.getElementById("pay-stated");

  var allJobs = [];
  var total = 0;

  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var MONTHS_FULL = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  function formatLongDate(isoDate) {
    if (!isoDate) return "";
    var parts = isoDate.split("-");
    if (parts.length !== 3) return "";
    var day = parseInt(parts[2], 10);
    var month = MONTHS_FULL[parseInt(parts[1], 10) - 1];
    var year = parts[0];
    if (!month || isNaN(day)) return "";
    return day + " " + month + " " + year;
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatClosing(isoDate) {
    if (!isoDate) return "";
    var parts = isoDate.split("-");
    if (parts.length !== 3) return "";
    var day = parseInt(parts[2], 10);
    var month = MONTHS[parseInt(parts[1], 10) - 1];
    var year = parts[0];
    if (!month || isNaN(day)) return "";
    return "Closes " + day + " " + month + " " + year;
  }

  function isYearly(job) {
    if (!job.pay) return false;
    return job.pay.indexOf("per year") !== -1 || job.pay.indexOf("/yr") !== -1;
  }

  function payTypeMatches(job, wanted) {
    if (wanted === "all") return true;
    if (wanted === "hourly") return job.pay_type === "hourly";
    if (wanted === "per task") return job.pay_type === "per task";
    if (wanted === "yearly") return isYearly(job);
    if (wanted === "salary-monthly") return job.pay_type === "salary" && !isYearly(job);
    return true;
  }

  function currentFilters() {
    return {
      query: searchEl.value.trim().toLowerCase(),
      eligibility: eligibilityEl.value,
      category: categoryEl.value,
      payType: payTypeEl.value,
      payBand: payBandEl.value,
      payStated: payStatedEl.checked
    };
  }

  function jobMatches(job, f) {
    if (f.query) {
      var haystack = (job.title + " " + job.platform + " " + job.description).toLowerCase();
      if (haystack.indexOf(f.query) === -1) return false;
    }
    if (f.eligibility !== "all" && job.eligibility_group !== f.eligibility) return false;
    if (f.category !== "all" && job.category !== f.category) return false;
    if (!payTypeMatches(job, f.payType)) return false;
    if (f.payBand !== "all" && job.pay_band !== f.payBand) return false;
    if (f.payStated && !job.pay) return false;
    return true;
  }

  function cardHtml(job) {
    var pay = job.pay
      ? '<span class="chip chip-pay">' + escapeHtml(job.pay) + "</span>"
      : '<span class="chip chip-pay-none">Pay not stated</span>';
    var category = job.category === "platform"
      ? "Platform to join"
      : job.category;
    var closing = formatClosing(job.closing_date);
    var closingHtml = closing
      ? '<p class="job-closing">' + escapeHtml(closing) + "</p>"
      : "";
    var badgeClass = job.eligibility_group === "not_confirmed" ? "badge badge-unconfirmed" : "badge";
    var badgeText = job.eligibility_group === "not_confirmed"
      ? "Eligibility not confirmed, check before applying"
      : (job.eligibility || "Eligibility not confirmed");
    var noteHtml = job.note
      ? '<p class="job-note">' + escapeHtml(job.note) + "</p>"
      : "";
    return (
      '<article class="job-card">' +
        '<div class="job-head">' +
          (job.logo
            ? '<img class="job-logo" src="' + escapeHtml(job.logo) + '" alt="' + escapeHtml(job.platform) + ' logo" loading="lazy" width="44" height="44">'
            : "") +
          '<div class="job-head-text">' +
            "<h3>" + escapeHtml(job.title) + "</h3>" +
            '<p class="job-platform">' + escapeHtml(job.platform) + "</p>" +
          "</div>" +
        "</div>" +
        '<div class="job-meta">' + pay +
          '<span class="chip">' + escapeHtml(category) + "</span>" +
        "</div>" +
        '<p class="job-desc">' + escapeHtml(job.description) + "</p>" +
        closingHtml +
        '<p class="job-eligibility"><span class="' + badgeClass + '">' + escapeHtml(badgeText) + "</span></p>" +
        noteHtml +
        '<a class="job-apply" href="' + escapeHtml(job.apply_url) + '" target="_blank" rel="noopener" aria-label="Apply for ' +
          escapeHtml(job.title) + " at " + escapeHtml(job.platform) + '">Apply</a>' +
      "</article>"
    );
  }

  function render() {
    var f = currentFilters();
    var shown = allJobs.filter(function (job) { return jobMatches(job, f); });
    if (shown.length === 0) {
      jobsEl.innerHTML = '<p class="empty">No roles match your filters. Try widening your search.</p>';
    } else {
      jobsEl.innerHTML = shown.map(cardHtml).join("");
    }
    var label = shown.length === 1 ? "role" : "roles";
    resultsEl.innerHTML = "Showing <strong>" + shown.length + "</strong> of <strong>" + total + "</strong> " + label;
  }

  function onFilterChange() {
    render();
  }

  searchEl.addEventListener("input", onFilterChange);
  eligibilityEl.addEventListener("change", onFilterChange);
  categoryEl.addEventListener("change", onFilterChange);
  payTypeEl.addEventListener("change", onFilterChange);
  payBandEl.addEventListener("change", onFilterChange);
  payStatedEl.addEventListener("change", onFilterChange);

  fetch("data/jobs.json")
    .then(function (response) {
      if (!response.ok) throw new Error("Listings could not be loaded");
      return response.json();
    })
    .then(function (data) {
      allJobs = data.listings || [];
      total = allJobs.length;
      if (data.last_updated) {
        updatedEl.textContent = "Listings are checked and updated regularly. Last updated " + formatLongDate(data.last_updated) + ".";
      }
      render();
    })
    .catch(function () {
      jobsEl.innerHTML = '<p class="empty">Listings could not be loaded. Please try again later.</p>';
      resultsEl.textContent = "";
    });
})();
