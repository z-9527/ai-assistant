let basename =
  document.getElementsByTagName("base")[0]?.getAttribute("href") || "";
basename = basename === "/" ? "" : basename;

export const routerBasename = basename;
