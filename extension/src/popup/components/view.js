// Shows exactly one of several named elements (loading / error / content ...) and hides the rest.
export function createView(states) {
  return {
    show(name) {
      for (const [key, el] of Object.entries(states)) {
        el.classList.toggle("hidden", key !== name);
      }
    },
  };
}
