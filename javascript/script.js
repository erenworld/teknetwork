
let logConsoleMessage = () => {
  console.log(
    "%c👋 Hey there" +
      "\n\n%cLooks like you're poking around in the console. Why not add your site to the webring?" +
      "\n\n%c→ https://github.com/erenworld/teknetwork",
    "font-size: 18px; font-weight: bold; color: #FF3366;",
    "font-size: 14px; color: #00FF00;",
    "font-size: 14px; color: #3399FF; text-decoration: underline;"
  );
};
let createWebringList = (matchedSiteIndices) => {
  const webringList = document.getElementById("webring-list");
  webringList.innerHTML = "";

  let firstHighlightedItem = null;

  webringData.sites.forEach((site, index) => {
    const displayUrl = formatUrl(site.website);

    const listItem = document.createElement("div");
    listItem.className = "grid grid-cols-12 sm:grid-cols-8 gap-3 sm:gap-6";
    const isSearchItem =
      matchedSiteIndices.includes(index) &&
      matchedSiteIndices.length !== webringData.sites.length;
    if (isSearchItem) {
      listItem.className += " bg-epi-blue";
    }

    if (firstHighlightedItem === null && isSearchItem) {
      firstHighlightedItem = listItem;
    }

    const name = document.createElement("span");
    name.className = "col-span-5 sm:col-span-3 font-latinRomanCaps truncate";
    name.textContent = site.name;
    if (isSearchItem) {
      name.className += " text-epi-light"
    }

    const year = document.createElement("span");
    year.className = "col-span-2 sm:col-span-1 text-right font-latinRoman";
    year.textContent = site.year;
    if (isSearchItem) {
      year.className += " text-epi-light"
    }

    const company = document.createElement("span");
    company.className = "hidden sm:block sm:col-span-2 font-latinRoman truncate";
    company.textContent = site.company || "—";
    if (isSearchItem) {
      company.className += " text-epi-light"
    }

    const link = document.createElement("a");
    link.href = site.website;
    link.className =
      "col-span-5 sm:col-span-2 font-latinMonoRegular underline truncate";
    link.textContent = displayUrl;
    if (isSearchItem) {
      link.className += " text-epi-light"
    } else {
      link.className += " text-epi-blue"
    }

    listItem.appendChild(name);
    listItem.appendChild(year);
    listItem.appendChild(company);
    listItem.appendChild(link);
    webringList.appendChild(listItem);
  });

  // Only scroll if there's a highlighted item
  if (firstHighlightedItem) {
    setTimeout(() => {
      firstHighlightedItem.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
  }
};
function handleUrlFragment(searchInput) {
  const fragment = window.location.hash.slice(1); // Remove the # symbol
  if (fragment) {
    searchInput.value = decodeURIComponent(fragment);
    filterWebring(fragment);
    const searchEvent = new Event("input");
    searchInput.dispatchEvent(searchEvent);
  }
}
function filterWebring(searchTerm) {
  const searchLower = searchTerm.toLowerCase();
  const matchedSiteIndices = [];
  webringData.sites.forEach((site, index) => {
    if (
      site.name.toLowerCase().includes(searchLower) ||
      fuzzyMatch(site.website.toLowerCase(), searchLower) ||
      site.year.toString().includes(searchLower) ||
      (site.company || "").toLowerCase().includes(searchLower)
    ) {
      matchedSiteIndices.push(index);
    }
  });
  createWebringList(matchedSiteIndices);
}
let navigateWebring = () => {
  // https://teknetwork.vercel.app/#your-site-here?nav=next OR
  // https://teknetwork.vercel.app/#your-site-here?nav=prev
  const fragment = window.location.hash.slice(1); // #your-site-here?nav=
  if (!fragment.includes("?")) return;

  const [currentSite, query] = fragment.split("?");
  const params = new URLSearchParams(query);
  const nav = params.get("nav");
  const navTrimmed = nav ? nav.replace(/\/+$/, "").trim() : "";
  if (!nav || !["next", "prev"].includes(navTrimmed)) return;

  const match = webringData.sites.filter((site) =>
    fuzzyMatch(currentSite, site.website)
  );
  if (match.length === 0) return;
  if (match.length > 1) {
    throw new Error(
      `Cannot calculate navigation state because mutiple URLs matched ${currentSite}`
    );
  }

  const currIndex = webringData.sites.findIndex((site) =>
    fuzzyMatch(currentSite, site.website)
  );
  const increment = navTrimmed === "next" ? 1 : -1;
  let newIndex = (currIndex + increment) % webringData.sites.length;
  if (newIndex < 0) newIndex = webringData.sites.length - 1;
  if (!webringData.sites[newIndex]) return;

  document.body.innerHTML = `
  <main class="p-6 min-h-[100vh] w-[100vw] text-epi-ink">
    <p class="font-latinMonoCondOblique">redirecting...</p>
  </main>
  `;
  window.location.href = webringData.sites[newIndex].website;
};

document.addEventListener("DOMContentLoaded", () => {
  if (window.location.hash.includes("?nav=")) {
    navigateWebring();
  }
  const desktopInput = document.getElementById("search");
  const mobileInput = document.getElementById("search-mobile");

  logConsoleMessage();
  createWebringList(webringData.sites);
  handleUrlFragment(desktopInput);
  handleUrlFragment(mobileInput);

  desktopInput.addEventListener("input", (e) => {
    filterWebring(e.target.value);
  });
  mobileInput.addEventListener("input", (e) => {
    filterWebring(e.target.value);
  });
  window.addEventListener("hashChange", () => {
    handleUrlFragment(desktopInput);
    handleUrlFragment(mobileInput);
  });
  window.addEventListener("hashchange", navigateWebring);
});
