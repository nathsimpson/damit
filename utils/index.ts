import CFonts from "cfonts";

export const sayWelcome = (port?: number) => {
  CFonts.say("ISOBEL", {
    font: "tiny",
    align: "left",
    colors: ["cyan", "red"],
  });
  console.log(`Listening on http://localhost:${port} ...`);
};
