import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";
import { routines } from "./data/exercises";

const open = (path: string) => {
  window.history.pushState({}, "", `${import.meta.env.BASE_URL}${path}`);
  render(<App />);
};

describe("app served under the GitHub Pages base path", () => {
  it("lists every routine as a link", () => {
    open("");
    for (const routine of routines) {
      expect(screen.getByRole("link", { name: new RegExp(`^${routine.title}`) })).toHaveAttribute(
        "href",
        `/zada/sestava/${routine.slug}`,
      );
    }
  });

  it("opens a routine from a deep link with a trailing slash", () => {
    open("sestava/kancelar/");
    expect(screen.getByText(routines[0].variants[0].exercises[0].name)).toBeInTheDocument();
  });

  it("switches variants and shows details on demand", () => {
    open("sestava/kancelar");
    expect(screen.queryByText("Výchozí pozice")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Varianta 2" }));
    expect(screen.getByText(routines[0].variants[1].exercises[0].name)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Zobrazit detaily" }));
    expect(screen.getAllByText("Výchozí pozice")).toHaveLength(routines[0].variants[1].exercises.length);
  });

  it.each(["neexistuje", "sestava/neexistuje"])("shows a Czech 404 for %s", (path) => {
    open(path);
    expect(screen.getByText("Stránka nenalezena")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Zpět na přehled" })).toHaveAttribute("href", "/zada/");
  });

  it("warns about pain on the routine page without opening the footer", () => {
    open("sestava/kancelar");
    expect(screen.getByRole("note")).toHaveTextContent("Při ostré bolesti nebo brnění cvičení přerušte.");
  });

  it("links to the source code and the author's site, and explains the home screen", () => {
    open("");
    expect(screen.getByRole("link", { name: "romanzdk.com", hidden: true })).toHaveAttribute("href", "https://romanzdk.com");
    expect(screen.getByRole("link", { name: "Zdrojový kód na GitHubu", hidden: true })).toHaveAttribute("href", "https://github.com/romanzdk/zada");
    expect(screen.getByText(/Přidat na plochu/)).toBeInTheDocument();
  });

  it("carries a health disclaimer", () => {
    open("");
    expect(screen.getByText(/nenahrazuje vyšetření/)).toBeInTheDocument();
  });
});

describe("exercise data", () => {
  const exercises = routines.flatMap((r) => r.variants.flatMap((v) => v.exercises));

  it("has unique ids", () => {
    expect(new Set(exercises.map((e) => e.id)).size).toBe(exercises.length);
  });

  it("has no empty texts", () => {
    for (const exercise of exercises) {
      for (const value of Object.values(exercise)) expect(value.trim()).not.toBe("");
    }
  });
});

describe("exercise animations", () => {
  it("draws an animation next to every exercise", () => {
    open("sestava/kancelar");
    expect(screen.getAllByRole("figure")).toHaveLength(routines[0].variants[0].exercises.length);
    expect(screen.getByRole("img", { name: /^Vzpřímený sed, pohled na horizont/ })).toBeInTheDocument();
  });
});
