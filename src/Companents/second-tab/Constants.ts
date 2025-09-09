import img1 from "../../assets/image/vindserfing.png";
import img2 from "../../assets/image/kaytserfing.png";
import img3 from "../../assets/image/endo-tur.png";
import img4 from "../../assets/image/safatinacar.png";
import type { IImgTab } from "./TypeTabs";

export const tabImages: IImgTab[] = [
  [img1, img2, img3, img4],
  [img4, img3, img2, img1],
  [img1, img3, img2, img4],
  [img2, img1, img4, img3],
  [img1, img3, img2, img4],
];
