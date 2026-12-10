import { open, showHUD } from "@raycast/api";

export default async function Statement() {
  await open("https://axlescan.com/statement");
  await showHUD("Opened the Hebrew accessibility statement generator");
}
