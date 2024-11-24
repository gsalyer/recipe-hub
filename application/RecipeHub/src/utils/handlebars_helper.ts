import fs from "fs";
import { SafeString } from "handlebars";
import { parse } from "ltx";
import path from "path";

// Helper to create dynamic SVGs in templates
export const createDynamicSVG = (
  icon: string,
  options: { hash: string },
): SafeString => {
  const svgPath = path.join(__dirname, "/public/svg/", icon, ".svg");
  console.log(svgPath);
  try {
    const xmlContent = fs.readFileSync(svgPath, "utf-8");
    const svg = parse(xmlContent);
    delete svg.attrs.xmlns;
    delete svg.attrs["xmlns:xlink"];
    Object.assign(svg.attrs, options.hash);

    return new SafeString(svg.root().toString());
  } catch (error) {
    // Catches broken svg files & parse errors
    // console.error(error);
    const altPath = path.join(
      __dirname,
      "/public/images/image-not-found-icon.png",
    );

    return new SafeString(`<img src="${altPath}">`);
  }
};
