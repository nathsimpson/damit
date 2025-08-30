import fs from "fs";
import path from "path";

const dir = path.join(__dirname, `../../cache`);

export const save = async (endpoint: string, data: any) =>
  new Promise<void>((resolve) => {
    const filePath = `${dir}/${endpoint}.json`;
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir);
    }
    fs.writeFileSync(filePath, JSON.stringify(data));
    console.log(`✅ saved ${endpoint} to file`);
    return resolve();
  });

export const read = async (endpoint: string) =>
  new Promise((resolve) => {
    const filePath = `${dir}/${endpoint}.json`;
    return resolve(JSON.parse(fs.readFileSync(filePath, "utf-8")));
  });
