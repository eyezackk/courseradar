import { Navbar } from "./components/navbar.js";
import { Page } from "./components/page.js";
import { createAnalysisPage } from "./pages/analysis/index.js";
import { createGradesPage } from "./pages/grades/index.js";
import { createPredictPage } from "./pages/predict/index.js";
import { createReviewsPage } from "./pages/reviews/index.js";

// Each tab: its label/icon plus the page object ({ el, onShow? }) it renders.
const tabs = [
  { id: "analysis", label: "Analysis", icon: "lightbulb", page: createAnalysisPage() },
  { id: "grades", label: "Grades", icon: "chart", page: createGradesPage() },
  { id: "reviews", label: "Reviews", icon: "comments", page: createReviewsPage() },
  { id: "predict", label: "Predict", icon: "chat", page: createPredictPage() },
];

const pageEls = new Map(tabs.map((tab) => [tab.id, Page(tab.id, tab.page.el)]));

function select(id) {
  navbar.setActive(id);
  for (const [pageId, el] of pageEls) el.classList.toggle("active", pageId === id);
  tabs.find((tab) => tab.id === id).page.onShow?.();
}

const navbar = Navbar({ tabs, initial: tabs[0].id, onSelect: select });

document.getElementById("app").append(navbar.el, ...pageEls.values());
select(tabs[0].id);
tabs[0].page.load(); // start analysing straight away
