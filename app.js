const STORAGE_KEY = "growth-journal-demo-v1";

const SOURCE_UNDER_7 =
  "https://www.nhc.gov.cn/cms-search/downFiles/e38068f0a62d4a1eb1bd451414444ec1.pdf";
const SOURCE_7_TO_18 =
  "https://www.nhc.gov.cn/wjw/pqt/201807/a5269d062966455ea55d90a02c690311.shtml";

const ASSETS = {
  avatarBoy: "assets/default-child-avatars/boy_avatar_6yo_muted_yellow_512.png",
  avatarGirl: "assets/default-child-avatars/girl_avatar_6yo_muted_yellow_512.png",
  bear: "assets/user-stickers/clean/teddy_bear_sticker.png",
  bunny: "assets/user-stickers/clean/bunny_sticker.png",
  cloud: "assets/cloud.svg",
  giraffe: "assets/user-stickers/clean/giraffe_sticker.png",
  heart: "assets/heart.svg",
  planet: "assets/sparkle-planet.svg",
  rainbow: "assets/user-stickers/clean/rainbow_cloud_sticker.png",
  star: "assets/user-stickers/clean/star_sticker.png",
  trophy: "assets/user-stickers/clean/trophy_sticker.png",
  homeV2: {
    background: "assets/home-v2-clean/asset_01.png",
    card: "assets/home-v2-clean/asset_02.png",
    label: "assets/home-v2-clean/asset_03.png",
    boyAvatar: "assets/home-v2-clean/asset_04.png",
    girlAvatar: "assets/home-v2-clean/asset_05.png",
    boyIcon: "assets/home-v2-clean/asset_06.png",
    girlIcon: "assets/home-v2-clean/asset_07.png",
    giraffe: "assets/home-v2-clean/asset_08.png",
    bear: "assets/home-v2-clean/asset_09.png",
    trophy: "assets/home-v2-clean/asset_10.png",
    latestLabel: "assets/home-v2-clean/asset_11.png",
    primaryButton: "assets/home-v2-clean/asset_17.png",
    nav: {
      home: { off: "assets/home-v2-clean/asset_18.png", on: "assets/home-v2-clean/asset_19.png" },
      trend: { off: "assets/home-v2-clean/asset_20.png", on: "assets/home-v2-clean/asset_21.png" },
      analysis: { off: "assets/home-v2-clean/asset_22.png", on: "assets/home-v2-clean/asset_23.png" },
      records: { off: "assets/home-v2-clean/asset_24.png", on: "assets/home-v2-clean/asset_25.png" },
      profile: { off: "assets/home-v2-clean/asset_26.png", on: "assets/home-v2-clean/asset_27.png" },
    },
  },
};

const P_KEYS = ["p3", "p10", "p25", "p50", "p75", "p90", "p97"];
const P_VALUES = [3, 10, 25, 50, 75, 90, 97];
function refRows(rows) {
  return rows.map(([months, p3, p10, p25, p50, p75, p90, p97]) => ({ months, p3, p10, p25, p50, p75, p90, p97 }));
}

const UNDER_7_REFERENCE = {
  boy: {
    height: refRows([
      [0, 47.6, 48.7, 49.9, 51.2, 52.5, 53.6, 54.8],
      [1, 51.3, 52.5, 53.8, 55.1, 56.5, 57.7, 59.0],
      [2, 54.9, 56.2, 57.5, 59.0, 60.4, 61.7, 63.0],
      [3, 58.0, 59.4, 60.7, 62.2, 63.7, 65.1, 66.4],
      [4, 60.5, 61.9, 63.3, 64.8, 66.4, 67.8, 69.1],
      [5, 62.5, 63.9, 65.4, 66.9, 68.5, 69.9, 71.3],
      [6, 64.2, 65.7, 67.1, 68.7, 70.3, 71.8, 73.2],
      [7, 65.7, 67.2, 68.7, 70.3, 71.9, 73.4, 74.9],
      [8, 67.1, 68.6, 70.1, 71.7, 73.4, 74.9, 76.4],
      [9, 68.3, 69.8, 71.4, 73.1, 74.7, 76.3, 77.8],
      [10, 69.5, 71.0, 72.6, 74.3, 76.0, 77.6, 79.1],
      [11, 70.7, 72.2, 73.8, 75.5, 77.3, 78.8, 80.4],
      [12, 71.7, 73.3, 74.9, 76.7, 78.5, 80.1, 81.6],
      [13, 72.8, 74.4, 76.0, 77.8, 79.6, 81.2, 82.8],
      [14, 73.8, 75.4, 77.1, 78.9, 80.7, 82.4, 84.0],
      [15, 74.8, 76.5, 78.1, 80.0, 81.8, 83.5, 85.1],
      [16, 75.8, 77.5, 79.2, 81.0, 82.9, 84.6, 86.3],
      [17, 76.8, 78.5, 80.2, 82.1, 84.0, 85.7, 87.4],
      [18, 77.7, 79.4, 81.2, 83.1, 85.0, 86.8, 88.5],
      [19, 78.6, 80.4, 82.1, 84.1, 86.1, 87.8, 89.6],
      [20, 79.6, 81.3, 83.1, 85.1, 87.1, 88.9, 90.6],
      [21, 80.5, 82.3, 84.1, 86.1, 88.1, 89.9, 91.7],
      [22, 81.4, 83.2, 85.0, 87.0, 89.1, 90.9, 92.7],
      [23, 82.2, 84.1, 85.9, 88.0, 90.0, 91.9, 93.7],
      [24, 82.4, 84.2, 86.1, 88.2, 90.3, 92.2, 94.0],
      [27, 84.8, 86.7, 88.6, 90.8, 93.0, 94.9, 96.8],
      [30, 87.0, 88.9, 91.0, 93.2, 95.4, 97.4, 99.4],
      [33, 89.0, 91.0, 93.1, 95.4, 97.7, 99.8, 101.8],
      [36, 90.9, 93.0, 95.1, 97.5, 99.9, 102.0, 104.1],
      [39, 92.7, 94.8, 97.0, 99.5, 101.9, 104.1, 106.2],
      [42, 94.4, 96.6, 98.8, 101.3, 103.8, 106.1, 108.3],
      [45, 96.0, 98.3, 100.6, 103.1, 105.7, 108.0, 110.2],
      [48, 97.6, 99.9, 102.3, 104.9, 107.5, 109.8, 112.2],
      [51, 99.2, 101.6, 104.0, 106.6, 109.3, 111.7, 114.1],
      [54, 100.8, 103.2, 105.7, 108.4, 111.1, 113.6, 116.0],
      [57, 102.4, 104.9, 107.4, 110.2, 113.0, 115.5, 117.9],
      [60, 104.1, 106.6, 109.1, 112.0, 114.8, 117.4, 119.9],
      [63, 105.7, 108.2, 110.9, 113.7, 116.6, 119.2, 121.8],
      [66, 107.2, 109.9, 112.5, 115.5, 118.4, 121.1, 123.7],
      [69, 108.8, 111.4, 114.1, 117.1, 120.2, 122.9, 125.5],
      [72, 110.3, 113.0, 115.7, 118.8, 121.9, 124.6, 127.3],
      [75, 111.7, 114.5, 117.3, 120.4, 123.5, 126.3, 129.1],
      [78, 113.1, 116.0, 118.8, 122.0, 125.2, 128.0, 130.8],
      [81, 114.5, 117.4, 120.3, 123.5, 126.7, 129.6, 132.5],
    ]),
    weight: refRows([
      [0, 2.8, 3.0, 3.2, 3.5, 3.7, 4.0, 4.2],
      [1, 3.7, 3.9, 4.2, 4.6, 4.9, 5.2, 5.6],
      [2, 4.7, 5.0, 5.4, 5.8, 6.2, 6.7, 7.1],
      [3, 5.5, 5.9, 6.3, 6.8, 7.3, 7.8, 8.3],
      [4, 6.1, 6.5, 7.0, 7.5, 8.1, 8.6, 9.2],
      [5, 6.6, 7.0, 7.5, 8.0, 8.6, 9.2, 9.8],
      [6, 6.9, 7.4, 7.9, 8.4, 9.1, 9.7, 10.3],
      [7, 7.2, 7.7, 8.2, 8.8, 9.5, 10.1, 10.8],
      [8, 7.5, 8.0, 8.5, 9.1, 9.8, 10.4, 11.1],
      [9, 7.7, 8.2, 8.7, 9.4, 10.1, 10.8, 11.5],
      [10, 7.9, 8.4, 9.0, 9.6, 10.3, 11.0, 11.8],
      [11, 8.1, 8.6, 9.2, 9.8, 10.6, 11.3, 12.0],
      [12, 8.3, 8.8, 9.4, 10.1, 10.8, 11.5, 12.3],
      [13, 8.4, 9.0, 9.6, 10.3, 11.0, 11.7, 12.5],
      [14, 8.6, 9.2, 9.7, 10.5, 11.2, 12.0, 12.8],
      [15, 8.8, 9.3, 9.9, 10.7, 11.4, 12.2, 13.0],
      [16, 9.0, 9.5, 10.1, 10.9, 11.7, 12.4, 13.3],
      [17, 9.1, 9.7, 10.3, 11.1, 11.9, 12.7, 13.5],
      [18, 9.3, 9.9, 10.5, 11.3, 12.1, 12.9, 13.8],
      [19, 9.5, 10.1, 10.7, 11.5, 12.3, 13.2, 14.0],
      [20, 9.7, 10.3, 10.9, 11.7, 12.6, 13.4, 14.3],
      [21, 9.8, 10.5, 11.1, 11.9, 12.8, 13.7, 14.6],
      [22, 10.0, 10.6, 11.3, 12.2, 13.0, 13.9, 14.8],
      [23, 10.2, 10.8, 11.5, 12.4, 13.3, 14.2, 15.1],
      [24, 10.4, 11.0, 11.7, 12.6, 13.5, 14.4, 15.4],
      [27, 10.8, 11.5, 12.2, 13.1, 14.1, 15.1, 16.1],
      [30, 11.2, 12.0, 12.7, 13.7, 14.7, 15.7, 16.7],
      [33, 11.6, 12.4, 13.2, 14.2, 15.2, 16.3, 17.4],
      [36, 12.0, 12.8, 13.6, 14.6, 15.8, 16.9, 18.0],
      [39, 12.4, 13.2, 14.1, 15.2, 16.3, 17.5, 18.7],
      [42, 12.8, 13.7, 14.6, 15.7, 16.9, 18.1, 19.4],
      [45, 13.2, 14.1, 15.1, 16.2, 17.5, 18.7, 20.1],
      [48, 13.6, 14.5, 15.5, 16.7, 18.1, 19.4, 20.8],
      [51, 14.0, 15.0, 16.0, 17.3, 18.7, 20.1, 21.6],
      [54, 14.5, 15.4, 16.5, 17.9, 19.3, 20.8, 22.4],
      [57, 14.9, 15.9, 17.1, 18.4, 20.0, 21.6, 23.3],
      [60, 15.3, 16.4, 17.6, 19.1, 20.7, 22.4, 24.2],
      [63, 15.8, 16.9, 18.1, 19.7, 21.4, 23.2, 25.1],
      [66, 16.2, 17.4, 18.7, 20.3, 22.2, 24.0, 26.0],
      [69, 16.6, 17.9, 19.3, 21.0, 22.9, 24.8, 27.0],
      [72, 17.1, 18.3, 19.8, 21.6, 23.6, 25.7, 27.9],
      [75, 17.5, 18.8, 20.3, 22.2, 24.3, 26.5, 28.9],
      [78, 17.8, 19.2, 20.8, 22.8, 25.0, 27.3, 29.8],
      [81, 18.2, 19.7, 21.3, 23.4, 25.7, 28.0, 30.6],
    ]),
  },
  girl: {
    height: refRows([
      [0, 46.8, 47.9, 49.1, 50.3, 51.6, 52.7, 53.8],
      [1, 50.4, 51.6, 52.8, 54.1, 55.4, 56.6, 57.8],
      [2, 53.8, 55.0, 56.3, 57.7, 59.1, 60.4, 61.6],
      [3, 56.7, 58.0, 59.3, 60.8, 62.2, 63.5, 64.8],
      [4, 59.1, 60.4, 61.7, 63.3, 64.8, 66.1, 67.4],
      [5, 61.0, 62.4, 63.8, 65.3, 66.9, 68.2, 69.6],
      [6, 62.7, 64.1, 65.5, 67.1, 68.7, 70.1, 71.5],
      [7, 64.2, 65.6, 67.1, 68.7, 70.3, 71.7, 73.1],
      [8, 65.6, 67.0, 68.5, 70.1, 71.7, 73.2, 74.7],
      [9, 66.8, 68.3, 69.8, 71.5, 73.1, 74.6, 76.1],
      [10, 68.1, 69.6, 71.1, 72.8, 74.5, 76.0, 77.5],
      [11, 69.2, 70.8, 72.3, 74.0, 75.7, 77.3, 78.8],
      [12, 70.4, 71.9, 73.5, 75.2, 77.0, 78.6, 80.1],
      [13, 71.4, 73.0, 74.6, 76.4, 78.2, 79.8, 81.4],
      [14, 72.5, 74.1, 75.7, 77.5, 79.3, 81.0, 82.6],
      [15, 73.5, 75.2, 76.8, 78.6, 80.5, 82.1, 83.8],
      [16, 74.6, 76.2, 77.9, 79.7, 81.6, 83.3, 84.9],
      [17, 75.5, 77.2, 78.9, 80.8, 82.7, 84.4, 86.1],
      [18, 76.5, 78.2, 79.9, 81.9, 83.8, 85.5, 87.2],
      [19, 77.5, 79.2, 80.9, 82.9, 84.8, 86.6, 88.3],
      [20, 78.4, 80.2, 81.9, 83.9, 85.9, 87.6, 89.4],
      [21, 79.3, 81.1, 82.9, 84.9, 86.9, 88.7, 90.4],
      [22, 80.2, 82.0, 83.8, 85.8, 87.9, 89.7, 91.5],
      [23, 81.1, 82.9, 84.7, 86.8, 88.8, 90.7, 92.5],
      [24, 81.2, 83.0, 84.9, 87.0, 89.1, 90.9, 92.8],
      [27, 83.6, 85.5, 87.4, 89.5, 91.7, 93.6, 95.5],
      [30, 85.7, 87.7, 89.7, 91.9, 94.1, 96.1, 98.1],
      [33, 87.7, 89.8, 91.8, 94.1, 96.4, 98.4, 100.5],
      [36, 89.7, 91.8, 93.9, 96.2, 98.5, 100.7, 102.7],
      [39, 91.5, 93.6, 95.8, 98.2, 100.6, 102.8, 104.9],
      [42, 93.2, 95.4, 97.6, 100.1, 102.5, 104.8, 106.9],
      [45, 94.9, 97.1, 99.4, 101.9, 104.4, 106.7, 108.9],
      [48, 96.5, 98.8, 101.1, 103.7, 106.3, 108.6, 110.9],
      [51, 98.1, 100.4, 102.8, 105.4, 108.1, 110.4, 112.8],
      [54, 99.7, 102.1, 104.5, 107.2, 109.9, 112.3, 114.7],
      [57, 101.3, 103.8, 106.2, 109.0, 111.8, 114.2, 116.7],
      [60, 103.0, 105.5, 108.0, 110.8, 113.6, 116.1, 118.6],
      [63, 104.6, 107.1, 109.7, 112.6, 115.4, 118.0, 120.6],
      [66, 106.1, 108.7, 111.3, 114.3, 117.2, 119.8, 122.4],
      [69, 107.6, 110.3, 112.9, 115.9, 118.9, 121.6, 124.2],
      [72, 109.0, 111.7, 114.5, 117.5, 120.6, 123.3, 126.0],
      [75, 110.4, 113.2, 116.0, 119.1, 122.2, 124.9, 127.7],
      [78, 111.8, 114.6, 117.4, 120.6, 123.7, 126.6, 129.4],
      [81, 113.2, 116.0, 118.9, 122.1, 125.3, 128.2, 131.0],
    ]),
    weight: refRows([
      [0, 2.7, 2.9, 3.1, 3.3, 3.6, 3.8, 4.1],
      [1, 3.5, 3.7, 4.0, 4.3, 4.6, 4.9, 5.3],
      [2, 4.4, 4.7, 5.0, 5.4, 5.8, 6.2, 6.6],
      [3, 5.1, 5.4, 5.8, 6.2, 6.7, 7.2, 7.6],
      [4, 5.6, 6.0, 6.4, 6.9, 7.4, 7.9, 8.4],
      [5, 6.0, 6.4, 6.9, 7.4, 7.9, 8.5, 9.1],
      [6, 6.4, 6.8, 7.2, 7.8, 8.4, 9.0, 9.6],
      [7, 6.7, 7.1, 7.6, 8.1, 8.8, 9.4, 10.0],
      [8, 6.9, 7.4, 7.9, 8.4, 9.1, 9.7, 10.4],
      [9, 7.2, 7.6, 8.1, 8.7, 9.4, 10.0, 10.8],
      [10, 7.4, 7.8, 8.3, 9.0, 9.6, 10.3, 11.1],
      [11, 7.6, 8.0, 8.6, 9.2, 9.9, 10.6, 11.4],
      [12, 7.7, 8.2, 8.8, 9.4, 10.1, 10.9, 11.6],
      [13, 7.9, 8.4, 9.0, 9.6, 10.4, 11.1, 11.9],
      [14, 8.1, 8.6, 9.2, 9.8, 10.6, 11.3, 12.2],
      [15, 8.3, 8.8, 9.3, 10.0, 10.8, 11.6, 12.4],
      [16, 8.4, 9.0, 9.5, 10.3, 11.0, 11.8, 12.7],
      [17, 8.6, 9.1, 9.7, 10.5, 11.3, 12.1, 12.9],
      [18, 8.8, 9.3, 9.9, 10.7, 11.5, 12.3, 13.2],
      [19, 9.0, 9.5, 10.1, 10.9, 11.7, 12.6, 13.5],
      [20, 9.1, 9.7, 10.3, 11.1, 12.0, 12.8, 13.8],
      [21, 9.3, 9.9, 10.5, 11.3, 12.2, 13.1, 14.0],
      [22, 9.5, 10.1, 10.7, 11.5, 12.4, 13.3, 14.3],
      [23, 9.7, 10.3, 10.9, 11.7, 12.6, 13.6, 14.6],
      [24, 9.8, 10.4, 11.1, 11.9, 12.9, 13.8, 14.8],
      [27, 10.3, 10.9, 11.6, 12.5, 13.5, 14.4, 15.5],
      [30, 10.7, 11.4, 12.1, 13.0, 14.1, 15.1, 16.2],
      [33, 11.1, 11.8, 12.6, 13.6, 14.6, 15.7, 16.9],
      [36, 11.5, 12.3, 13.1, 14.1, 15.3, 16.4, 17.7],
      [39, 12.0, 12.7, 13.6, 14.7, 15.9, 17.1, 18.4],
      [42, 12.4, 13.2, 14.1, 15.2, 16.4, 17.7, 19.1],
      [45, 12.8, 13.6, 14.5, 15.7, 17.0, 18.3, 19.8],
      [48, 13.1, 14.0, 15.0, 16.2, 17.6, 18.9, 20.5],
      [51, 13.5, 14.4, 15.4, 16.7, 18.1, 19.6, 21.1],
      [54, 13.9, 14.8, 15.9, 17.2, 18.7, 20.2, 21.9],
      [57, 14.3, 15.3, 16.4, 17.8, 19.3, 20.9, 22.6],
      [60, 14.7, 15.8, 16.9, 18.4, 20.0, 21.6, 23.4],
      [63, 15.1, 16.2, 17.5, 19.0, 20.7, 22.4, 24.3],
      [66, 15.5, 16.7, 18.0, 19.6, 21.4, 23.2, 25.1],
      [69, 15.9, 17.1, 18.5, 20.2, 22.0, 23.9, 26.0],
      [72, 16.3, 17.6, 19.0, 20.7, 22.7, 24.7, 26.8],
      [75, 16.7, 18.0, 19.5, 21.3, 23.3, 25.4, 27.6],
      [78, 17.0, 18.4, 19.9, 21.8, 24.0, 26.1, 28.5],
      [81, 17.4, 18.8, 20.4, 22.4, 24.6, 26.8, 29.3],
    ]),
  },
};

const HEIGHT_7_TO_18 = {
  boy: [
    { years: 7, low2: 113.51, low1: 119.49, mid: 125.48, high1: 131.47, high2: 137.46 },
    { years: 8, low2: 118.35, low1: 124.53, mid: 130.72, high1: 136.9, high2: 143.08 },
    { years: 9, low2: 122.74, low1: 129.27, mid: 135.81, high1: 142.35, high2: 148.88 },
    { years: 10, low2: 126.79, low1: 133.77, mid: 140.76, high1: 147.75, high2: 154.74 },
    { years: 11, low2: 130.39, low1: 138.2, mid: 146.01, high1: 153.82, high2: 161.64 },
    { years: 12, low2: 134.48, low1: 143.33, mid: 152.18, high1: 161.03, high2: 169.89 },
    { years: 13, low2: 143.01, low1: 151.6, mid: 160.19, high1: 168.78, high2: 177.38 },
    { years: 14, low2: 150.22, low1: 157.93, mid: 165.63, high1: 173.34, high2: 181.05 },
    { years: 15, low2: 155.25, low1: 162.14, mid: 169.02, high1: 175.91, high2: 182.79 },
    { years: 16, low2: 157.72, low1: 164.15, mid: 170.58, high1: 177.01, high2: 183.44 },
    { years: 17, low2: 158.76, low1: 165.07, mid: 171.39, high1: 177.7, high2: 184.01 },
    { years: 18, low2: 158.81, low1: 165.12, mid: 171.42, high1: 177.73, high2: 184.03 },
  ],
  girl: [
    { years: 7, low2: 112.29, low1: 118.21, mid: 124.13, high1: 130.05, high2: 135.97 },
    { years: 8, low2: 116.83, low1: 123.09, mid: 129.34, high1: 135.59, high2: 141.84 },
    { years: 9, low2: 121.31, low1: 128.11, mid: 134.91, high1: 141.71, high2: 148.51 },
    { years: 10, low2: 126.38, low1: 133.78, mid: 141.18, high1: 148.57, high2: 155.97 },
    { years: 11, low2: 132.09, low1: 139.72, mid: 147.36, high1: 154.99, high2: 162.63 },
    { years: 12, low2: 138.11, low1: 145.26, mid: 152.41, high1: 159.56, high2: 166.71 },
    { years: 13, low2: 143.75, low1: 149.91, mid: 156.07, high1: 162.23, high2: 168.39 },
    { years: 14, low2: 146.18, low1: 151.98, mid: 157.78, high1: 163.58, high2: 169.38 },
    { years: 15, low2: 147.02, low1: 152.74, mid: 158.47, high1: 164.19, high2: 169.91 },
    { years: 16, low2: 147.59, low1: 153.26, mid: 158.93, high1: 164.6, high2: 170.27 },
    { years: 17, low2: 147.82, low1: 153.5, mid: 159.18, high1: 164.86, high2: 170.54 },
    { years: 18, low2: 148.54, low1: 154.28, mid: 160.01, high1: 165.74, high2: 171.48 },
  ],
};

const DEFAULT_STATE = {
  activeTab: "home",
  metric: "height",
  range: "1y",
  analysisMode: "overview",
  chartPointDate: "",
  goalEditing: false,
  customRewardEditing: false,
  resetConfirmOpen: false,
  deleteRecordIndex: null,
  profileDetail: "",
  account: {
    registered: false,
    username: "",
    createdAt: "",
  },
  child: {
    name: "小明",
    sex: "boy",
    birthdate: "2020-01-15",
    avatarDataUrl: "",
    targetHeight: 126,
    monthlyGainTarget: 0.6,
    yearlyGainTarget: 5.5,
  },
  records: [
    { date: "2025-05-20", height: 113.6, weight: 19.6, note: "夏天开始，每天晚饭后散步。" },
    { date: "2025-07-20", height: 115.2, weight: 20.2, note: "游泳课坚持得不错。" },
    { date: "2025-09-20", height: 116.5, weight: 20.8, note: "开学体检记录。" },
    { date: "2025-11-20", height: 117.8, weight: 21.3, note: "睡眠时间更稳定。" },
    { date: "2026-01-20", height: 118.8, weight: 21.8, note: "寒假运动量略少。" },
    { date: "2026-03-20", height: 119.6, weight: 22.1, note: "开始跳绳打卡。" },
    { date: "2026-04-20", height: 120.5, weight: 22.5, note: "最近一次家庭测量。" },
  ],
  rewardIndex: 0,
  customReward: {
    title: "",
    detail: "",
  },
};

const REWARDS = [
  {
    title: "周末公园寻宝地图",
    detail: "把散步变成找树叶、石头纹理和云朵形状的小任务。",
  },
  {
    title: "亲子烘焙小徽章",
    detail: "完成记录后一起做一次低糖小点心，让孩子负责命名。",
  },
  {
    title: "睡前加一本绘本",
    detail: "把奖励放在安静的睡前时段，兼顾陪伴和睡眠节律。",
  },
  {
    title: "科学小实验券",
    detail: "选择一个安全小实验，比如种豆芽或观察冰块融化。",
  },
  {
    title: "家庭电影选择权",
    detail: "让孩子挑一部电影，家长准备水果和温水小餐盘。",
  },
  {
    title: "运动装备贴纸",
    detail: "给跳绳、水杯或记录表贴一枚新贴纸，强化好习惯。",
  },
  {
    title: "小小摄影师时间",
    detail: "散步时让孩子拍三张喜欢的照片，回家一起做成长相册。",
  },
  {
    title: "睡前故事点播权",
    detail: "让孩子从书架里挑一本最想听的故事，家长负责完整讲完。",
  },
  {
    title: "亲子运动挑战卡",
    detail: "一起完成十分钟拉伸、跳绳或投篮小游戏，用轻运动庆祝进步。",
  },
  {
    title: "自然观察小队长",
    detail: "周末去观察一棵树、一朵花或一片云，把发现画在记录本里。",
  },
  {
    title: "家庭晚餐小主厨",
    detail: "让孩子参与洗菜、摆盘或给菜取名字，奖励和健康饮食结合。",
  },
  {
    title: "手账贴纸装饰券",
    detail: "给成长记录页贴上星星、奖杯或小动物贴纸，强化记录仪式感。",
  },
  {
    title: "十分钟专属陪玩",
    detail: "由孩子决定游戏内容，家长全程不看手机，专注陪伴。",
  },
  {
    title: "户外阳光打卡章",
    detail: "完成一次户外活动后，在成长目标旁盖一个小印章或画一颗星。",
  },
  {
    title: "亲子音乐会",
    detail: "一起听三首喜欢的歌，孩子可以当主持人介绍每首歌。",
  },
  {
    title: "积木创作展示位",
    detail: "给孩子的积木作品留一个展示角，并拍照放进成长记录。",
  },
  {
    title: "家庭夸夸卡",
    detail: "家人每人写一句具体夸奖，让孩子感受到努力被看见。",
  },
];

const TIPS = [
  "每月尽量固定同一天、同一时间测量，趋势会比单次数字更有参考价值。",
  "身高测量时脚跟、臀部和肩背尽量贴墙，头部保持自然平视。",
  "体重记录建议使用同一台体重秤，并在相近衣着状态下测量。",
  "孩子短期波动很常见，连续记录 3 个月以上再看趋势更稳妥。",
  "户外活动和规律睡眠对生长节律很重要，目标可以从每天 20 分钟开始。",
  "记录备注里写下睡眠、运动、饮食变化，后面分析会更有线索。",
  "如果孩子刚生病或旅行归来，可以把当天情况写进备注，避免误读趋势。",
  "身高增长通常不是每天均匀发生，月度或季度趋势更值得关注。",
  "测量前让孩子站稳深呼吸一次，身体自然伸展，数据会更稳定。",
  "把测量做成小仪式，例如贴一颗星星，孩子更容易持续配合。",
  "目标不宜设置得太紧，完成感比压力更能帮助孩子坚持好习惯。",
  "均衡饮食比单一补充更重要，蛋白质、蔬果和主食都要稳定出现。",
  "睡前减少兴奋活动，有助于建立更稳定的入睡节奏。",
  "运动奖励可以选择跳绳、散步、球类或亲子拉伸，轻松持续最好。",
  "如果体重增长快于身高增长，可以多观察饮食结构和运动量变化。",
  "如果身高连续几个月明显放缓，可以带着记录咨询儿保或儿科医生。",
  "记录不需要追求完美，稳定留下真实数据就已经很有帮助。",
  "同龄参考值只是参考，孩子自己的长期趋势同样重要。",
  "把孩子喜欢的奖励写进目标里，会比家长单方面安排更有动力。",
  "每次测量后先鼓励配合和努力，再一起看数字变化。",
  "早晚身高会有轻微差别，固定测量时间可以减少误差。",
  "体检数据也可以补录进记录，和家庭测量放在一起看趋势。",
  "给孩子解释“成长曲线”时，可以说它像一条慢慢向上的小路。",
  "不要频繁每天称量体重，月度记录更容易保持轻松心态。",
  "如果换了身高尺或体重秤，建议在备注里标出来。",
  "孩子参与选择奖励，会让目标更像共同约定而不是任务。",
  "增长快慢会受到季节、运动和睡眠影响，观察时给孩子留一点弹性。",
  "亲子共读、运动和规律作息，都是比单次奖励更长效的陪伴。",
  "把目标拆成月度和年度两层，既能看到小进步，也能看见长期方向。",
  "看到异常数据时先复测一次，确认不是站姿、工具或输入造成的误差。",
];

const SESSION_TIP = TIPS[Math.floor(Math.random() * TIPS.length)];

const PROFILE_SECTIONS = [
  { id: "child", icon: "☆", label: "宝宝档案", summary: "生日、年龄、头像与基础资料" },
  { id: "reminder", icon: "◌", label: "测量提醒", summary: "建议测量节奏与提醒规则" },
  { id: "privacy", icon: "○", label: "隐私与导出", summary: "本机存储、照片和数据备份" },
];

const TABS = [
  { id: "home", label: "首页" },
  { id: "trend", label: "趋势" },
  { id: "records", label: "记录" },
  { id: "analysis", label: "分析" },
  { id: "profile", label: "我的" },
];

let state = loadState();

function loadState() {
  try {
    const cached = localStorage.getItem(STORAGE_KEY);
    if (!cached) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(cached);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      account: { ...DEFAULT_STATE.account, ...parsed.account },
      child: { ...DEFAULT_STATE.child, ...parsed.child },
      customReward: { ...DEFAULT_STATE.customReward, ...parsed.customReward },
      records: Array.isArray(parsed.records) ? parsed.records : DEFAULT_STATE.records,
      resetConfirmOpen: false,
      deleteRecordIndex: null,
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function sortedRecords() {
  return [...state.records].sort((a, b) => new Date(a.date) - new Date(b.date));
}

function latestRecord() {
  return sortedRecords().at(-1);
}

function previousRecord() {
  return sortedRecords().at(-2);
}

function recordsForRange() {
  const records = sortedRecords();
  const latest = latestRecord();
  if (!latest || state.range === "all") return records;
  const days = { "1m": 31, "3m": 92, "6m": 183, "1y": 366 }[state.range] || 366;
  const since = new Date(latest.date);
  since.setDate(since.getDate() - days);
  return records.filter((record) => new Date(record.date) >= since);
}

function ageMonthsAt(dateString) {
  const date = new Date(dateString);
  const birth = new Date(state.child.birthdate);
  let months = (date.getFullYear() - birth.getFullYear()) * 12 + date.getMonth() - birth.getMonth();
  if (date.getDate() < birth.getDate()) months -= 1;
  return Math.max(0, months);
}

function ageLabel(dateString = latestRecord().date) {
  const months = ageMonthsAt(dateString);
  const years = Math.floor(months / 12);
  const rest = months % 12;
  return `${years}岁${rest}月`;
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
}

function formatBirthdate(dateString) {
  const date = new Date(dateString);
  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
}

function sexCode() {
  return state.child.sex === "girl" ? "girl" : "boy";
}

function sexLabel() {
  return state.child.sex === "girl" ? "女孩" : "男孩";
}

function defaultAvatarSrc() {
  return state.child.sex === "girl" ? ASSETS.homeV2.girlAvatar : ASSETS.homeV2.boyAvatar;
}

function formatShortDate(dateString) {
  const date = new Date(dateString);
  return `${date.getMonth() + 1}月${date.getDate()}日`;
}

function formatMonth(dateString) {
  const date = new Date(dateString);
  return `${date.getMonth() + 1}月`;
}

function formatAxisDate(dateString) {
  const date = new Date(dateString);
  return `${date.getMonth() + 1}/${date.getDate()}`;
}

function formatReferenceValue(value) {
  if (value == null) return "";
  const oneDecimal = round(value, 1);
  if (Math.abs(value - oneDecimal) < 0.001) return String(oneDecimal);
  return round(value, 2).toFixed(2).replace(/0$/, "");
}

function interpolateUnder7Ref(metric, months) {
  const table = UNDER_7_REFERENCE[sexCode()]?.[metric];
  if (!table) return null;
  if (months < table[0].months || months > table.at(-1).months) return null;
  if (months === table[0].months) return table[0];
  if (months === table.at(-1).months) return table.at(-1);

  const nextIndex = table.findIndex((row) => row.months >= months);
  const prev = table[nextIndex - 1];
  const next = table[nextIndex];
  if (!prev || !next || prev.months === next.months) return next || prev;

  const ratio = (months - prev.months) / (next.months - prev.months);
  const result = { months };
  for (const key of P_KEYS) {
    result[key] = round(prev[key] + (next[key] - prev[key]) * ratio, 2);
  }
  return result;
}

function schoolHeightRef(dateString) {
  const months = ageMonthsAt(dateString);
  if (months < 84) return null;
  const years = Math.min(18, Math.floor(months / 12));
  return HEIGHT_7_TO_18[sexCode()]?.find((item) => item.years === years) || null;
}

function nationalMid(metric, dateString) {
  const months = ageMonthsAt(dateString);
  const ref = interpolateUnder7Ref(metric, months);
  if (ref) return ref.p50;

  if (metric === "height") {
    return schoolHeightRef(dateString)?.mid ?? null;
  }

  return null;
}

function percentileFromTable(ref, value) {
  if (value <= ref.p3) return Math.max(1, round((value / ref.p3) * 3, 0));
  if (value >= ref.p97) return Math.min(99, round(97 + ((value - ref.p97) / ref.p97) * 20, 0));

  for (let i = 1; i < P_KEYS.length; i += 1) {
    const lowerKey = P_KEYS[i - 1];
    const upperKey = P_KEYS[i];
    if (value <= ref[upperKey]) {
      const ratio = (value - ref[lowerKey]) / (ref[upperKey] - ref[lowerKey]);
      return round(P_VALUES[i - 1] + ratio * (P_VALUES[i] - P_VALUES[i - 1]), 0);
    }
  }

  return 50;
}

function percentileFromSchoolHeight(row, value) {
  const points = [
    { value: row.low2, percentile: 3 },
    { value: row.low1, percentile: 16 },
    { value: row.mid, percentile: 50 },
    { value: row.high1, percentile: 84 },
    { value: row.high2, percentile: 97 },
  ];
  if (value <= row.low2) {
    const span = Math.max(1, row.low1 - row.low2);
    return Math.max(1, round(3 - ((row.low2 - value) / span) * 13, 0));
  }
  if (value >= row.high2) {
    const span = Math.max(1, row.high2 - row.high1);
    return Math.min(99, round(97 + ((value - row.high2) / span) * 2, 0));
  }

  for (let i = 1; i < points.length; i += 1) {
    const lower = points[i - 1];
    const upper = points[i];
    if (value <= upper.value) {
      const ratio = (value - lower.value) / (upper.value - lower.value);
      return round(lower.percentile + ratio * (upper.percentile - lower.percentile), 0);
    }
  }

  return 50;
}

function percentileFor(metric, value, dateString) {
  const ref = interpolateUnder7Ref(metric, ageMonthsAt(dateString));
  if (ref) return percentileFromTable(ref, value);

  if (metric === "height") {
    const row = schoolHeightRef(dateString);
    if (row) return percentileFromSchoolHeight(row, value);
  }

  return null;
}

function percentileBand(percentile) {
  if (percentile == null) return "先看长期趋势";
  if (percentile < 3) return "明显低于同龄常见范围";
  if (percentile < 15) return "略低于同龄常见范围";
  if (percentile <= 85) return "同龄常见范围";
  if (percentile <= 97) return "略高于同龄常见范围";
  return "明显高于同龄常见范围";
}

function percentileStatus(percentile) {
  if (percentile == null) return "观察";
  if (percentile < 3 || percentile > 97) return "关注";
  if (percentile < 15 || percentile > 85) return "观察";
  return "正常";
}

function naturalComparison(metric, value, dateString, unit) {
  const percentile = percentileFor(metric, value, dateString);
  const mid = nationalMid(metric, dateString);
  const metricName = metric === "height" ? "身高" : "体重";
  const band = percentileBand(percentile);
  const status = percentileStatus(percentile);

  if (percentile == null) {
    const detail = metric === "weight" && ageMonthsAt(dateString) >= 84
      ? "7 岁以上体重不建议只按年龄单独判断，软件会优先结合身高、体重指数和长期变化看。"
      : "当前年龄段的同龄参考暂未覆盖，先把连续记录留好，看自己的长期变化更稳。";
    return {
      percentile,
      mid,
      short: metric === "weight" ? "结合身高看" : "继续记录观察",
      status,
      detail,
      middleText: mid == null ? "暂无同龄中间线" : middleDiffText(metric, value, dateString, unit),
    };
  }

  return {
    percentile,
    mid,
    short: band,
    status,
    detail: `${metricName}${band}，${middleDiffText(metric, value, dateString, unit)}。`,
    middleText: middleDiffText(metric, value, dateString, unit),
  };
}

function percentileDetail(metric, value, dateString, unit) {
  return naturalComparison(metric, value, dateString, unit).detail;
}

function middleDiffText(metric, value, dateString, unit) {
  const reference = nationalMid(metric, dateString);
  if (reference == null) return "暂无同龄中间线";
  const diff = round(value - reference, 1);
  const threshold = metric === "height" ? 0.5 : 0.2;
  if (Math.abs(diff) < threshold) return "接近同龄中间水平";
  return `比同龄中间水平${diff > 0 ? "高" : "低"} ${Math.abs(diff)} ${unit}`;
}

function growthDelta(metric) {
  const latest = latestRecord();
  const prev = previousRecord();
  if (!latest || !prev) return 0;
  return round(latest[metric] - prev[metric], 1);
}

function annualGrowth(metric) {
  const records = sortedRecords();
  const latest = latestRecord();
  if (!latest) return 0;
  const cutoff = new Date(latest.date);
  cutoff.setFullYear(cutoff.getFullYear() - 1);
  const base = records.find((record) => new Date(record.date) >= cutoff) || records[0];
  return round(latest[metric] - base[metric], 1);
}

function annualizedGrowth(metric) {
  const records = sortedRecords();
  const latest = records.at(-1);
  if (!latest || records.length < 2) return null;
  const cutoff = new Date(latest.date);
  cutoff.setFullYear(cutoff.getFullYear() - 1);
  const base = records.find((record) => new Date(record.date) >= cutoff) || records[0];
  const days = Math.max(1, (new Date(latest.date) - new Date(base.date)) / 86400000);
  if (days < 30) return null;
  return round(((latest[metric] - base[metric]) / days) * 365, 1);
}

function growthVelocityStatus(value) {
  if (value == null) return { label: "观察", detail: "记录满 1 个月后再看年化速度更稳。" };
  if (value < 4) return { label: "观察", detail: "年化速度偏慢，建议继续连续记录。" };
  if (value <= 8.5) return { label: "正常", detail: "年化速度处在常见参考范围。" };
  return { label: "观察", detail: "年化速度偏快，可结合近期测量误差和体检记录看。" };
}

function bmi(record = latestRecord()) {
  if (!record) return 0;
  const heightM = record.height / 100;
  return round(record.weight / (heightM * heightM), 1);
}

function bmiStatus(value = bmi()) {
  if (value < 13.5) return { label: "观察", detail: "身高体重关系偏瘦，结合饮食和精神状态看。" };
  if (value <= 18.5) return { label: "正常", detail: "身高体重关系比较协调。" };
  if (value <= 20.5) return { label: "观察", detail: "身高体重关系略偏重，关注运动和饮食结构。" };
  return { label: "关注", detail: "身高体重关系明显偏重，建议持续观察或咨询医生。" };
}

function balanceStatus(heightP, weightP) {
  if (heightP == null || weightP == null) {
    return { label: "观察", detail: "体重不单独按年龄判断，先结合身高、体重指数和连续趋势看。" };
  }
  const gap = Math.abs(weightP - heightP);
  if (gap <= 20) {
    return { label: "匹配", detail: "身高和体重所处范围接近，匹配度较好。" };
  }
  const direction = weightP > heightP ? "体重相对身高偏高" : "体重相对身高偏低";
  if (gap <= 35) {
    return { label: "观察", detail: `${direction}，先结合体重指数和近期趋势看。` };
  }
  return { label: "关注", detail: `${direction}较明显，建议持续记录并必要时咨询医生。` };
}

function percentileScore(percentile) {
  if (percentile == null) return 80;
  if (percentile < 3 || percentile > 97) return 68;
  if (percentile < 15 || percentile > 85) return 84;
  return 96;
}

function score() {
  const latest = latestRecord();
  if (!latest) return 0;
  const rawHeightP = percentileFor("height", latest.height, latest.date);
  const rawWeightP = percentileFor("weight", latest.weight, latest.date);
  const heightP = rawHeightP ?? 50;
  const weightP = rawWeightP ?? 50;
  const bmiValue = bmi(latest);
  const heightScore = percentileScore(heightP);
  const weightScore = rawWeightP == null ? 86 : percentileScore(weightP);
  const bmiScore = bmiStatus(bmiValue).label === "正常" ? 94 : bmiStatus(bmiValue).label === "观察" ? 82 : 70;
  const velocity = growthVelocityStatus(annualizedGrowth("height"));
  const growthScore = velocity.label === "正常" ? 94 : 82;
  const balance = rawWeightP == null ? 86 : 100 - Math.min(30, Math.abs(heightP - weightP) * 0.45);
  return Math.round((heightScore * 0.22 + weightScore * 0.12 + bmiScore * 0.24 + growthScore * 0.22 + balance * 0.2));
}

function scoreLabel(value = score()) {
  if (value >= 88) return "整体稳定";
  if (value >= 78) return "继续观察";
  return "建议关注";
}

function currentReward() {
  if (state.rewardIndex === -1 && state.customReward?.title?.trim()) {
    return {
      title: state.customReward.title.trim(),
      detail: state.customReward.detail.trim() || "这是家长为孩子定制的专属奖励。",
      custom: true,
    };
  }

  const index = Number.isFinite(Number(state.rewardIndex)) ? Number(state.rewardIndex) : 0;
  return REWARDS[((index % REWARDS.length) + REWARDS.length) % REWARDS.length];
}

function nextReward() {
  state.rewardIndex = (state.rewardIndex + Math.floor(Math.random() * (REWARDS.length - 1)) + 1) % REWARDS.length;
  state.customRewardEditing = false;
  saveState();
  render();
  toast("已换一个奖励灵感");
}

function goalProgress() {
  const latest = latestRecord();
  const first = sortedRecords()[0];
  const monthGain = growthDelta("height");
  const yearGain = annualGrowth("height");
  const monthly = Math.min(100, Math.max(0, round((monthGain / state.child.monthlyGainTarget) * 100, 0)));
  const yearly = Math.min(100, Math.max(0, round((yearGain / state.child.yearlyGainTarget) * 100, 0)));
  const target = Math.min(100, Math.max(0, round(((latest.height - first.height) / (state.child.targetHeight - first.height)) * 100, 0)));
  return { monthly, yearly, target, monthGain, yearGain };
}

function round(value, digits = 1) {
  const base = 10 ** digits;
  return Math.round(value * base) / base;
}

function html(strings, ...values) {
  return strings.reduce((result, string, index) => `${result}${string}${values[index] ?? ""}`, "");
}

function sourceNote() {
  return html`
    <p class="source-note">
      参考：国家卫健委 <a href="${SOURCE_UNDER_7}" target="_blank" rel="noreferrer">WS/T 423-2022《7岁以下儿童生长标准》</a>；
      7-18 岁身高衔接 <a href="${SOURCE_7_TO_18}" target="_blank" rel="noreferrer">WS/T 612-2018</a>。页面已把专业指标转换成自然语言；本页用于家庭记录和趋势参考，不替代医生诊断。
    </p>
  `;
}

function render() {
  const root = document.getElementById("app");
  const tabbar = document.getElementById("tabbar");
  if (!state.account.registered) {
    root.classList.add("signup-screen");
    root.classList.remove("home-screen");
    root.innerHTML = renderSignup();
    tabbar.innerHTML = "";
    tabbar.hidden = true;
    tabbar.setAttribute("aria-hidden", "true");
    tabbar.style.display = "none";
    return;
  }

  root.classList.remove("signup-screen");
  root.classList.toggle("home-screen", state.activeTab === "home");
  tabbar.hidden = false;
  tabbar.removeAttribute("aria-hidden");
  tabbar.style.display = "";
  const views = {
    home: renderHome,
    trend: renderTrend,
    analysis: renderAnalysis,
    records: renderRecords,
    profile: () => state.profileDetail ? renderProfileDetail(state.profileDetail) : renderProfile(),
  };
  root.innerHTML = views[state.activeTab]()
    + (state.resetConfirmOpen ? renderResetConfirm() : "")
    + (state.deleteRecordIndex !== null ? renderDeleteRecordConfirm() : "");
  renderTabs();
}

function renderSignup() {
  const today = new Date().toISOString().slice(0, 10);
  return html`
    <section class="soft-card signup-card">
      <img class="profile-rainbow signup-rainbow" src="${ASSETS.rainbow}" alt="彩虹云贴纸" />
      <img class="card-sticker signup-bear" src="${ASSETS.bear}" alt="小熊贴纸" />
      <div class="label">创建成长记录账号</div>
      <h2>先建立宝宝档案</h2>
      <p class="subtext">这里是本机演示账号，信息会保存在当前浏览器，并自动导入“我的 - 宝宝档案”。</p>
      <form id="signup-form" class="signup-form">
        <label>家长账号名
          <input name="username" type="text" maxlength="16" placeholder="例如：小明妈妈" required />
        </label>
        <label>宝宝姓名
          <input name="childName" type="text" maxlength="12" value="${state.child.name}" required />
        </label>
        <label>宝宝性别
          <select name="sex" required>
            <option value="boy" ${state.child.sex !== "girl" ? "selected" : ""}>男孩 / boy</option>
            <option value="girl" ${state.child.sex === "girl" ? "selected" : ""}>女孩 / girl</option>
          </select>
        </label>
        <label>宝宝生日
          <input name="birthdate" type="date" value="${state.child.birthdate}" required />
        </label>
        <div class="two-cols">
          <label>当前身高 cm
            <input name="height" type="number" step="0.1" min="40" max="220" value="${latestRecord().height}" required />
          </label>
          <label>当前体重 kg
            <input name="weight" type="number" step="0.1" min="2" max="140" value="${latestRecord().weight}" required />
          </label>
        </div>
        <label>年度身高目标 cm
          <input name="targetHeight" type="number" step="0.1" min="60" max="220" value="${state.child.targetHeight}" required />
        </label>
        <input name="date" type="hidden" value="${today}" />
        <button class="primary-btn" type="submit">进入成长记录</button>
      </form>
    </section>
  `;
}

function renderTabs() {
  const tabbar = document.getElementById("tabbar");
  tabbar.innerHTML = TABS.map((tab) => {
    const active = tab.id === state.activeTab;
    const nav = ASSETS.homeV2.nav[tab.id];
    return html`
    <button type="button" class="${active ? "active" : ""}" data-tab="${tab.id}" aria-label="${tab.label}">
      <span class="tab-icon tab-icon-${tab.id}" aria-hidden="true">
        ${nav ? `<img src="${active ? nav.on : nav.off}" alt="" />` : tabIcon(tab.id)}
      </span>
      <span class="tab-label">${tab.label}</span>
    </button>
  `;
  }).join("");
}

function tabIcon(id) {
  const icons = {
    home: `<svg viewBox="0 0 28 28"><path d="M5 13.5 14 6l9 7.5"/><path d="M8 12.5V23h12V12.5"/><path d="M12 23v-6h4v6"/></svg>`,
    trend: `<svg viewBox="0 0 28 28"><path d="M5 22h18"/><path d="M6 19l5-5 4 3 6-8"/><circle cx="6" cy="19" r="1.7"/><circle cx="11" cy="14" r="1.7"/><circle cx="15" cy="17" r="1.7"/><circle cx="21" cy="9" r="1.7"/></svg>`,
    records: `<svg viewBox="0 0 28 28"><path d="M14 6v16"/><path d="M6 14h16"/></svg>`,
    analysis: `<svg viewBox="0 0 28 28"><path d="M7 21V13"/><path d="M14 21V7"/><path d="M21 21v-9"/><path d="M5 22h18"/></svg>`,
    profile: `<svg viewBox="0 0 28 28"><circle cx="14" cy="10" r="4"/><path d="M7 23c1.4-4.2 4-6 7-6s5.6 1.8 7 6"/></svg>`,
  };
  return icons[id] || icons.home;
}

function cameraIcon() {
  return html`
    <svg viewBox="0 0 28 28" focusable="false">
      <path class="camera-top" d="M10.2 8.2 12 5.7h4l1.8 2.5" />
      <rect class="camera-body" x="5.5" y="8" width="17" height="13.5" rx="4" />
      <circle class="camera-lens" cx="14" cy="14.7" r="4.1" />
      <circle class="camera-flash" cx="19.5" cy="11.5" r="1.2" />
    </svg>
  `;
}

function renderHome() {
  const latest = latestRecord();
  const reward = currentReward();
  const progress = goalProgress();

  return html`
    <div class="home-v2">
    <section class="profile-hero scrapbook-panel home-hero-v2">
      ${avatarMarkup("home")}
      <div class="hero-copy">
        <h1 class="kid-name">${state.child.name}<span class="sex-code sex-${sexCode()}">${sexCode()}</span></h1>
        <p class="age-line">${ageLabel()}</p>
        <p class="birth-line">${formatBirthdate(state.child.birthdate)}</p>
        <div class="chips">
          <span class="chip">最近记录 ${formatShortDate(latest.date)}</span>
          <span class="chip">综合评分 ${score()}</span>
        </div>
      </div>
      <img class="sticker-img hero-giraffe" src="${ASSETS.homeV2.giraffe}" alt="长颈鹿贴纸" />
      <img class="sticker-img hero-cloud" src="${ASSETS.cloud}" alt="" />
    </section>

    <div class="section-title latest-title">
      <h3>最新记录</h3>
      <span class="subtext">${formatDate(latest.date)}</span>
    </div>
    <section class="grid-2">
      ${metricSummaryCard("height", "身高", "cm", "orange")}
      ${metricSummaryCard("weight", "体重", "kg", "green")}
    </section>

    <div class="section-title">
      <h3>成长趋势</h3>
      <button class="text-link" type="button" data-tab="trend">查看全部 〉</button>
    </div>
    <section class="grid-2">
      ${miniTrendCard("height", "身高趋势", "cm")}
      ${miniTrendCard("weight", "体重趋势", "kg")}
    </section>

    <div class="section-title">
      <h3>成长目标</h3>
    </div>
    <section class="soft-card goal-card">
      <div class="progress-row">
        <div class="label"><span class="badge-icon">◎</span>年度身高目标 ${state.child.targetHeight} cm</div>
        <div class="progress-meta">
          <span>已达成 ${progress.target}%</span>
          <span>年增长 ${progress.yearGain} cm</span>
        </div>
        <div class="progress-track" aria-label="年度目标进度">
          <div class="progress-fill" style="width: ${progress.target}%"></div>
        </div>
      </div>
      <div class="goal-reward goal-reward-display">
        <img class="reward-medal-img" src="${ASSETS.star}" alt="星星奖励贴纸" />
        <div>
          <h4>${reward.title}</h4>
          <p>${reward.detail}</p>
        </div>
      </div>
      <img class="card-sticker goal-trophy" src="${ASSETS.homeV2.trophy}" alt="奖杯贴纸" />
    </section>

    <button class="home-record-cta" type="button" data-tab="records" aria-label="记录新数据">
      <span class="visually-hidden">记录新数据</span>
    </button>

    <section class="soft-card tip-card" style="margin-top: 12px;">
      <img class="tip-mascot" src="${ASSETS.homeV2.bear}" alt="小熊贴纸" />
      <div>
        <h4>小贴士</h4>
        <p>${SESSION_TIP}</p>
      </div>
    </section>
    </div>
  `;
}

function metricSummaryCard(metric, title, unit, tone) {
  const latest = latestRecord();
  const previous = previousRecord();
  const delta = growthDelta(metric);
  const comparison = naturalComparison(metric, latest[metric], latest.date, unit);
  const iconClass = tone === "green" ? "green" : "";
  const deltaText = previous ? `${delta >= 0 ? "↑" : "↓"} ${Math.abs(delta)} ${unit}` : "首次记录";
  const subtext = previous
    ? `较上次（${formatShortDate(previous.date)}）｜${comparison.short}`
    : `已建立初始档案｜${comparison.short}`;

  return html`
    <article class="card metric-card sticker-card">
      <div class="card-head">
        <div class="label"><span class="badge-icon ${iconClass}">${metric === "height" ? "↕" : "□"}</span>${title}</div>
      </div>
      <div class="value">${latest[metric]} <span class="unit">${unit}</span></div>
      <div class="delta">${deltaText}</div>
      <div class="subtext">${subtext}</div>
    </article>
  `;
}

function miniTrendCard(metric, title, unit) {
  const latest = latestRecord();
  return html`
    <article class="card sticker-card">
      <div class="label">${title}</div>
      <div class="value" style="font-size: 22px;">${latest[metric]} <span class="unit">${unit}</span></div>
      <div class="mini-chart">${lineChart({ metric, records: sortedRecords().slice(-5), mini: true })}</div>
    </article>
  `;
}

function renderTrend() {
  const latest = latestRecord();
  const metricName = state.metric === "height" ? "身高" : "体重";
  const unit = state.metric === "height" ? "cm" : "kg";
  const comparison = naturalComparison(state.metric, latest[state.metric], latest.date, unit);
  const velocity = state.metric === "height" ? annualizedGrowth("height") : annualizedGrowth("weight");
  const velocityText = velocity == null
    ? "继续记录观察"
    : `近一年约 ${velocity} ${unit}/年`;
  const hasReference = recordsForRange().some((record) => nationalMid(state.metric, record.date) != null);

  return html`
    <div class="screen-title">
      <button class="icon-btn" type="button" data-tab="home" aria-label="返回首页">‹</button>
      <h2>成长曲线</h2>
      <button class="icon-btn" type="button" data-tab="records" aria-label="记录新数据">＋</button>
    </div>

    <div class="segmented">
      <button class="${state.metric === "height" ? "active" : ""}" type="button" data-metric="height">身高</button>
      <button class="${state.metric === "weight" ? "active" : ""}" type="button" data-metric="weight">体重</button>
    </div>

    <div class="range-tabs">
      ${rangeButton("1m", "1个月")}
      ${rangeButton("3m", "3个月")}
      ${rangeButton("6m", "6个月")}
      ${rangeButton("1y", "1年")}
      ${rangeButton("all", "全部")}
    </div>

    <section class="trend-summary">
      <article>
        <span>当前${metricName}</span>
        <strong>${latest[state.metric]} ${unit}</strong>
      </article>
      <article>
        <span>同龄对照</span>
        <strong>${comparison.short}</strong>
      </article>
      <article>
        <span>变化速度</span>
        <strong>${velocityText}</strong>
      </article>
    </section>

    <section class="soft-card chart-card">
      <img class="card-sticker chart-cloud" src="${ASSETS.cloud}" alt="云朵贴纸" />
      <div class="card-head">
        <div>
          <div class="label">${metricName}曲线图（${unit}）</div>
          <div class="subtext">${hasReference ? "绿色线表示同龄中间水平，用来辅助理解差距" : "当前年龄段不显示单独同龄线，重点看自己的连续变化"}</div>
        </div>
      </div>
      <div class="chart-legend">
        <span><i class="dot orange"></i>${state.child.name}</span>
        ${hasReference ? `<span><i class="dot green"></i>同龄中间线</span>` : ""}
      </div>
      <div class="main-chart">
        ${lineChart({ metric: state.metric, records: recordsForRange(), mini: false })}
      </div>
    </section>

    <section class="soft-card percentile-card">
      <img class="card-sticker percentile-star" src="${ASSETS.star}" alt="星星贴纸" />
      <div class="label">怎么看这次${metricName}</div>
      <h3 class="natural-headline">${comparison.short}</h3>
      <p class="subtext">${comparison.detail}${state.metric === "weight" ? " 体重更适合结合身高、体重指数和长期趋势一起看。" : " 重点看长期趋势和生长速度。"}</p>
      ${percentileScale(comparison.percentile)}
    </section>
    ${sourceNote()}
  `;
}

function rangeButton(id, label) {
  return `<button class="${state.range === id ? "active" : ""}" type="button" data-range="${id}">${label}</button>`;
}

function renderAnalysis() {
  const latest = latestRecord();
  const modes = {
    overview: "综合评估",
    height: "身高分析",
    weight: "体重分析",
  };

  return html`
    <div class="screen-title">
      <button class="icon-btn" type="button" data-tab="home" aria-label="返回首页">‹</button>
      <h2>成长分析</h2>
      <button class="icon-btn" type="button" data-tab="records" aria-label="记录新数据">＋</button>
    </div>

    <div class="analysis-tabs">
      ${Object.entries(modes).map(([id, label]) => `<button class="${state.analysisMode === id ? "active" : ""}" type="button" data-analysis-mode="${id}">${label}</button>`).join("")}
    </div>

    ${state.analysisMode === "overview" ? renderOverview(latest) : renderMetricAnalysis(state.analysisMode)}
    ${sourceNote()}
  `;
}

function renderOverview(latest) {
  const heightP = percentileFor("height", latest.height, latest.date);
  const weightP = percentileFor("weight", latest.weight, latest.date);
  const heightVelocity = annualizedGrowth("height");
  const velocity = growthVelocityStatus(heightVelocity);
  const bmiValue = bmi(latest);
  const bmiInfo = bmiStatus(bmiValue);
  const balance = balanceStatus(heightP, weightP);
  const currentScore = score();

  return html`
    <section class="soft-card score-panel analysis-summary" style="margin-top: 14px;">
      <img class="card-sticker analysis-rainbow" src="${ASSETS.rainbow}" alt="彩虹云贴纸" />
      <div class="score-ring"><strong>${currentScore}</strong></div>
      <div class="score-copy">
        <h3>${scoreLabel(currentScore)}</h3>
        <p>综合评分会看同龄范围、身高体重匹配、体重指数和生长速度，页面尽量用自然语言解释。</p>
      </div>
    </section>

    <section class="indicator-list">
      ${indicator("↕", "身高", percentileDetail("height", latest.height, latest.date, "cm"), percentileStatus(heightP), "sky")}
      ${indicator("□", "身高体重匹配", balance.detail, balance.label, "green")}
      ${indicator("B", "体重指数", `${bmiValue}，${bmiInfo.detail}`, bmiInfo.label, "lav")}
      ${indicator("↑", "生长速度", `${heightVelocity == null ? "记录不足" : `${heightVelocity} cm/年`}，${velocity.detail}`, velocity.label, "coral")}
    </section>
  `;
}

function indicator(icon, title, detail, status, tone) {
  return html`
    <article class="indicator-card">
      <span class="round-icon ${tone}">${icon}</span>
      <div>
        <h4>${title}</h4>
        <p>${detail}</p>
      </div>
      <span class="status-pill ${status === "观察" || status === "关注" ? "warn" : ""}">${status}</span>
    </article>
  `;
}

function signed(value, unit) {
  const rounded = round(value, 1);
  return `${rounded >= 0 ? "+" : ""}${rounded} ${unit}`;
}

function renderMetricAnalysis(metric) {
  const latest = latestRecord();
  const label = metric === "height" ? "身高" : "体重";
  const unit = metric === "height" ? "cm" : "kg";
  const comparison = naturalComparison(metric, latest[metric], latest.date, unit);
  const average = nationalMid(metric, latest.date);
  const status = comparison.status;
  const velocity = metric === "height" ? annualizedGrowth("height") : annualizedGrowth("weight");
  const velocityText = velocity == null ? "记录不足" : `${velocity} ${unit}/年`;
  const hasReference = sortedRecords().some((record) => nationalMid(metric, record.date) != null);
  const balance = balanceStatus(
    percentileFor("height", latest.height, latest.date),
    percentileFor("weight", latest.weight, latest.date),
  );

  return html`
    <section class="soft-card compare-hero" style="margin-top: 14px;">
      <div>
        <div class="label">${label}对比结果</div>
        <h3 style="margin: 10px 0 4px; font-size: 22px;">${comparison.short}</h3>
        <p class="subtext">${metric === "weight" ? balance.detail : comparison.detail}</p>
      </div>
      <img class="compare-trophy" src="${ASSETS.trophy}" alt="奖杯贴纸" />
    </section>

    <section class="soft-card" style="margin-top: 12px;">
      <div class="label">这次记录怎么看</div>
      <div class="compare-grid">
        <div class="compare-cell"><strong>${latest[metric]}</strong><span>${state.child.name}${label}</span></div>
        <div class="compare-cell"><strong>${average == null ? "暂不显示" : formatReferenceValue(average)}</strong><span>同龄中间线</span></div>
        <div class="compare-cell"><strong>${velocityText}</strong><span>变化速度</span></div>
      </div>
      <p class="subtext">${comparison.detail} 状态：${status}。</p>
    </section>

    <section class="soft-card percentile-curve-card" style="margin-top: 12px;">
      <img class="card-sticker curve-bunny" src="${ASSETS.bunny}" alt="兔子贴纸" />
      <div class="card-head">
        <div class="label">${label}趋势参考图</div>
        <span class="chip">${comparison.short}</span>
      </div>
      <div class="chart-legend">
        <span><i class="dot orange"></i>${state.child.name}</span>
        ${hasReference ? `<span><i class="dot green"></i>同龄中间线</span>` : ""}
      </div>
      <div class="percentile-chart">
        ${lineChart({ metric, records: sortedRecords(), mini: false })}
      </div>
    </section>
  `;
}

function renderRecords() {
  const progress = goalProgress();
  const records = state.records
    .map((record, originalIndex) => ({ record, originalIndex }))
    .sort((a, b) => new Date(b.record.date) - new Date(a.record.date));
  const reward = currentReward();

  return html`
    <div class="screen-title">
      <button class="icon-btn" type="button" data-tab="home" aria-label="返回首页">‹</button>
      <h2>数据记录</h2>
      <span class="screen-title-spacer" aria-hidden="true"></span>
    </div>

    <section class="soft-card record-entry-card">
      <img class="card-sticker record-bunny" src="${ASSETS.bunny}" alt="兔子贴纸" />
      <div class="label">记录新数据</div>
      <form id="record-form" class="form-grid">
        <label>日期
          <input name="date" type="date" value="${new Date().toISOString().slice(0, 10)}" required />
        </label>
        <label>身高 cm
          <input name="height" type="number" step="0.1" min="40" max="220" value="${latestRecord().height}" required />
        </label>
        <label>体重 kg
          <input name="weight" type="number" step="0.1" min="2" max="140" value="${latestRecord().weight}" required />
        </label>
        <textarea name="note" placeholder="记录睡眠、运动、饮食或体检备注"></textarea>
        <div class="form-actions">
          <button class="primary-btn" type="submit">＋ 保存记录</button>
        </div>
      </form>
    </section>

    <section class="soft-card goal-settings-card" style="margin-top: 12px;">
      <div class="label">月度 / 年度目标</div>
      ${state.goalEditing ? goalEditForm(progress) : goalSummary(progress, reward)}
    </section>

    <div class="section-title">
      <h3>历史记录</h3>
      <span class="subtext">${records.length} 条</span>
    </div>
    <section class="records-list">
      ${records.map(({ record, originalIndex }) => renderRecordItem(record, originalIndex)).join("")}
    </section>
  `;
}

function goalSummary(progress, reward) {
  return html`
    <div class="goal-summary-grid">
      <div>
        <span>月增长目标</span>
        <strong>${state.child.monthlyGainTarget} cm</strong>
        <em>已完成 ${progress.monthly}%</em>
      </div>
      <div>
        <span>年增长目标</span>
        <strong>${state.child.yearlyGainTarget} cm</strong>
        <em>已完成 ${progress.yearly}%</em>
      </div>
      <div>
        <span>年度身高目标</span>
        <strong>${state.child.targetHeight} cm</strong>
        <em>目标进度 ${progress.target}%</em>
      </div>
    </div>
    <div class="progress-track">
      <div class="progress-fill" style="width: ${Math.max(progress.monthly, progress.yearly, progress.target)}%"></div>
    </div>
    <div class="goal-reward goal-reward-records">
      <img class="reward-medal-img" src="${ASSETS.star}" alt="星星奖励贴纸" />
      <div>
        <h4>${reward.custom ? "自填奖励：" : ""}${reward.title}</h4>
        <p>${reward.detail}</p>
      </div>
    </div>
    ${state.customRewardEditing ? customRewardForm() : ""}
    <div class="goal-actions">
      <button class="secondary-btn" type="button" data-random-reward>随机奖励</button>
      <button class="secondary-btn" type="button" data-edit-custom-reward>自填奖励</button>
      <button class="secondary-btn" type="button" data-edit-goal="true">修改目标</button>
    </div>
  `;
}

function customRewardForm() {
  return html`
    <form id="custom-reward-form" class="reward-form">
      <label>奖励名称
        <input name="title" type="text" maxlength="18" value="${state.customReward.title}" placeholder="例如：周末动物园小任务" required />
      </label>
      <label>奖励说明
        <textarea name="detail" maxlength="60" placeholder="写下这个奖励怎么完成">${state.customReward.detail}</textarea>
      </label>
      <div class="goal-actions">
        <button class="secondary-btn" type="button" data-cancel-custom-reward>取消</button>
        <button class="primary-btn" type="submit">保存自填奖励</button>
      </div>
    </form>
  `;
}

function goalEditForm(progress) {
  return html`
    <form id="goal-form" class="goal-form">
      <div class="two-cols">
        <label>月增长目标 cm
          <input name="monthlyGainTarget" type="number" step="0.1" min="0.1" max="3" value="${state.child.monthlyGainTarget}" required />
        </label>
        <label>年增长目标 cm
          <input name="yearlyGainTarget" type="number" step="0.1" min="1" max="14" value="${state.child.yearlyGainTarget}" required />
        </label>
      </div>
      <label>年度身高目标 cm
        <input name="targetHeight" type="number" step="0.1" min="60" max="220" value="${state.child.targetHeight}" required />
      </label>
      <div class="progress-meta">
        <span>月度 ${progress.monthly}%</span>
        <span>年度 ${progress.yearly}%</span>
        <span>目标 ${progress.target}%</span>
      </div>
      <div class="progress-track">
        <div class="progress-fill" style="width: ${Math.max(progress.monthly, progress.yearly, progress.target)}%"></div>
      </div>
      <div class="goal-actions">
        <button class="secondary-btn" type="button" data-cancel-goal>取消</button>
        <button class="primary-btn" type="submit">保存目标</button>
      </div>
    </form>
  `;
}

function renderRecordItem(record, originalIndex) {
  return html`
    <article class="record-item">
      <div class="record-date">${formatDate(record.date)}<br />${ageLabel(record.date)}</div>
      <div class="record-values">
        <span>身高 ${record.height} cm</span>
        <span>体重 ${record.weight} kg</span>
        ${record.note ? `<span class="record-note">${record.note}</span>` : ""}
      </div>
      <button class="record-delete-btn" type="button" data-delete-record="${originalIndex}" aria-label="删除${formatDate(record.date)}记录">删除</button>
    </article>
  `;
}

function renderProfile() {
  return html`
    <div class="screen-title">
      <button class="icon-btn" type="button" data-tab="home" aria-label="返回首页">‹</button>
      <h2>我的</h2>
      <span class="screen-title-spacer" aria-hidden="true"></span>
    </div>

    <section class="soft-card profile-card scrapbook-panel">
      <img class="profile-rainbow" src="${ASSETS.rainbow}" alt="彩虹云贴纸" />
      ${avatarMarkup("profile")}
      <div>
        <h1>${state.child.name}</h1>
        <p>${ageLabel()} ｜ ${sexLabel()}</p>
        <div class="chips" style="justify-content: center;">
          <span class="chip">${naturalComparison("height", latestRecord().height, latestRecord().date, "cm").short}</span>
          <span class="chip">目标 ${state.child.targetHeight} cm</span>
        </div>
      </div>
    </section>

    <section class="settings-list sticker-list">
      <img class="settings-bear" src="${ASSETS.bear}" alt="小熊贴纸" />
      ${PROFILE_SECTIONS.map((section) => setting(section)).join("")}
      <button class="setting-row reset-row" type="button" data-open-reset-confirm>
        <span>↺</span>
        <span class="setting-copy"><strong>重置数据</strong><small>清空本机记录、头像和账号资料，需再次确认</small></span>
        <span>›</span>
      </button>
    </section>
  `;
}

function renderResetConfirm() {
  return html`
    <div class="confirm-overlay" role="dialog" aria-modal="true" aria-labelledby="reset-confirm-title">
      <section class="confirm-card soft-card">
        <img class="confirm-sticker" src="${ASSETS.bear}" alt="小熊贴纸" />
        <h3 id="reset-confirm-title">确认重置数据？</h3>
        <p>这会清空本机保存的宝宝资料、头像、测量记录和目标设置，恢复到首次进入软件的状态。</p>
        <div class="confirm-actions">
          <button class="ghost-btn" type="button" data-cancel-reset>取消</button>
          <button class="primary-btn danger-btn" type="button" data-confirm-reset>确认重置</button>
        </div>
      </section>
    </div>
  `;
}

function renderDeleteRecordConfirm() {
  const record = state.records[state.deleteRecordIndex];
  if (!record) return "";
  return html`
    <div class="confirm-overlay" role="dialog" aria-modal="true" aria-labelledby="delete-record-title">
      <section class="confirm-card soft-card">
        <img class="confirm-sticker" src="${ASSETS.star}" alt="星星贴纸" />
        <h3 id="delete-record-title">删除这条记录？</h3>
        <p>${formatDate(record.date)}：身高 ${record.height} cm，体重 ${record.weight} kg。删除后首页、趋势和分析会立即同步更新。</p>
        <div class="confirm-actions">
          <button class="ghost-btn" type="button" data-cancel-delete-record>取消</button>
          <button class="primary-btn danger-btn" type="button" data-confirm-delete-record>确认删除</button>
        </div>
      </section>
    </div>
  `;
}

function renderProfileDetail(id) {
  const section = PROFILE_SECTIONS.find((item) => item.id === id) || PROFILE_SECTIONS[0];
  return html`
    <div class="screen-title">
      <button class="icon-btn" type="button" data-profile-back aria-label="返回我的">‹</button>
      <h2>${section.label}</h2>
      <button class="icon-btn" type="button" data-tab="home" aria-label="返回首页">⌂</button>
    </div>
    <section class="soft-card profile-detail-card profile-detail-page">
      <div class="label">${section.icon} ${section.label}</div>
      ${profileDetailContent(section.id)}
    </section>
  `;
}

function profileDetailContent(id) {
  const latest = latestRecord();
  const nextMeasure = new Date(latest.date);
  nextMeasure.setMonth(nextMeasure.getMonth() + 1);
  const panels = {
    child: html`
      <div class="detail-grid">
        <span><b>家长账号</b>${state.account.username || "本机账号"}</span>
        <span><b>姓名</b>${state.child.name}</span>
        <span><b>年龄</b>${ageLabel()}</span>
        <span><b>生日</b>${formatBirthdate(state.child.birthdate)}</span>
        <span><b>性别</b>${sexLabel()}</span>
        <span><b>最近身高</b>${latest.height} cm</span>
        <span><b>最近体重</b>${latest.weight} kg</span>
      </div>
      <p class="subtext">首次注册时填写的孩子信息已自动导入这里；点击头像可以更新照片。</p>
    `,
    reminder: html`
      <div class="detail-grid">
        <span><b>建议频率</b>每月 1 次</span>
        <span><b>下次测量</b>${formatDate(nextMeasure.toISOString().slice(0, 10))}</span>
        <span><b>推荐时间</b>晚饭前后</span>
        <span><b>测量工具</b>同一身高尺</span>
      </div>
      <ul class="detail-list">
        <li>建议每月固定一天测量，例如每月 20 日晚饭前后。</li>
        <li>身高记录尽量使用同一把身高尺，脚跟、臀部、肩背靠墙。</li>
        <li>连续 3 个月增长明显放缓时，可以带记录咨询儿保或儿科医生。</li>
      </ul>
    `,
    privacy: html`
      <ul class="detail-list">
        <li>当前数据保存在本机浏览器，不会自动上传到外部服务。</li>
        <li>头像照片会压缩后保存在本机，用于页面展示。</li>
        <li>当前共有 ${state.records.length} 条测量记录，后续可以扩展 CSV 导出、家庭同步和云端备份。</li>
      </ul>
    `,
  };

  return panels[id] || panels.child;
}

function avatarMarkup(variant) {
  const hasPhoto = Boolean(state.child.avatarDataUrl);
  return html`
    <label class="avatar avatar-${variant} ${hasPhoto ? "has-photo" : ""}" aria-label="上传宝宝头像">
      <input class="avatar-input" type="file" accept="image/*" data-avatar-upload />
      ${hasPhoto
        ? `<img src="${state.child.avatarDataUrl}" alt="${state.child.name}的头像" />`
        : `<img class="avatar-default" src="${defaultAvatarSrc()}" alt="${state.child.name}的默认头像" />`}
      <span class="camera-badge" aria-hidden="true">${cameraIcon()}</span>
      <span class="avatar-ribbon" aria-hidden="true"></span>
    </label>
  `;
}

function setting(section) {
  return html`
    <button class="setting-row" type="button" data-profile-detail="${section.id}">
      <span>${section.icon}</span>
      <span class="setting-copy"><strong>${section.label}</strong><small>${section.summary}</small></span>
      <span>›</span>
    </button>
  `;
}

function lineChart({ metric, records, mini }) {
  const width = 330;
  const height = mini ? 86 : 244;
  const pad = mini ? { top: 12, right: 10, bottom: 14, left: 10 } : { top: 18, right: 20, bottom: 32, left: 38 };
  const usableW = width - pad.left - pad.right;
  const usableH = height - pad.top - pad.bottom;
  const rows = records.length ? records : sortedRecords();
  const childValues = rows.map((record) => record[metric]);
  const referenceValues = rows.map((record) => nationalMid(metric, record.date));
  const hasReferenceLine = referenceValues.every((value) => value != null);
  const allValues = [...childValues, ...referenceValues.filter((value) => value != null)];
  const min = Math.floor(Math.min(...allValues) - (metric === "height" ? 2 : 1));
  const max = Math.ceil(Math.max(...allValues) + (metric === "height" ? 2 : 1));
  const x = (index) => pad.left + (rows.length === 1 ? usableW / 2 : (index / (rows.length - 1)) * usableW);
  const y = (value) => pad.top + (1 - (value - min) / (max - min || 1)) * usableH;
  const childPoints = rows.map((record, index) => `${x(index)},${y(record[metric])}`).join(" ");
  const referencePoints = hasReferenceLine
    ? rows.map((record, index) => `${x(index)},${y(referenceValues[index])}`).join(" ")
    : "";
  const selected = rows.find((record) => record.date === state.chartPointDate) || rows.at(-1);
  const selectedIndex = rows.indexOf(selected);
  const selectedX = x(selectedIndex);
  const selectedY = y(selected[metric]);
  const selectedReference = nationalMid(metric, selected.date);
  const tooltipW = 142;
  const tooltipH = 66;
  const tooltipX = Math.max(pad.left + 4, Math.min(selectedX - tooltipW / 2, width - pad.right - tooltipW));
  const preferredTooltipY = selectedY < pad.top + 76 ? selectedY + 14 : selectedY - tooltipH - 12;
  const tooltipY = Math.max(pad.top + 2, Math.min(preferredTooltipY, height - pad.bottom - tooltipH - 4));

  if (mini) {
    return `
      <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="迷你趋势图">
        <polyline points="${childPoints}" fill="none" stroke="${metric === "height" ? "#ffb51f" : "#6aa66a"}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" opacity="0.25" />
        <polyline points="${childPoints}" fill="none" stroke="${metric === "height" ? "#f2a20d" : "#5c9d5f"}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
        ${rows.map((record, index) => `<circle cx="${x(index)}" cy="${y(record[metric])}" r="4" fill="#fff" stroke="${metric === "height" ? "#f2a20d" : "#5c9d5f"}" stroke-width="2" />`).join("")}
      </svg>
    `;
  }

  const grid = [0, 0.25, 0.5, 0.75, 1].map((ratio) => {
    const gy = pad.top + ratio * usableH;
    const value = round(max - ratio * (max - min), 1);
    return `<line x1="${pad.left}" x2="${width - pad.right}" y1="${gy}" y2="${gy}" stroke="rgba(125,92,50,.16)" stroke-dasharray="4 5" />
      <text x="8" y="${gy + 4}" font-size="10" fill="#9d8060">${value}</text>`;
  }).join("");

  const labels = rows.map((record, index) => {
    if (index % Math.ceil(rows.length / 5) !== 0 && index !== rows.length - 1) return "";
    return `<text x="${x(index)}" y="${height - 8}" text-anchor="middle" font-size="10" fill="#8e7052">${formatAxisDate(record.date)}</text>`;
  }).join("");

  return `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${metric === "height" ? "身高" : "体重"}趋势图">
      ${grid}
      <line x1="${pad.left}" x2="${pad.left}" y1="${pad.top}" y2="${height - pad.bottom}" stroke="rgba(125,92,50,.16)" />
      <line x1="${pad.left}" x2="${width - pad.right}" y1="${height - pad.bottom}" y2="${height - pad.bottom}" stroke="rgba(125,92,50,.16)" />
      ${hasReferenceLine ? `<polyline points="${referencePoints}" fill="none" stroke="#6aa66a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />` : ""}
      <polyline points="${childPoints}" fill="none" stroke="#f4a80d" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
      ${rows.map((record, index) => {
        const isSelected = record.date === selected.date;
        return `<g class="chart-node" data-chart-point="${record.date}" tabindex="0" role="button" aria-label="${formatDate(record.date)} ${record[metric]} ${metric === "height" ? "cm" : "kg"}">
          <circle cx="${x(index)}" cy="${y(record[metric])}" r="13" fill="transparent" />
          <circle cx="${x(index)}" cy="${y(record[metric])}" r="${isSelected ? 8 : 5}" fill="${isSelected ? "#ffb51f" : "#fff5d9"}" stroke="${isSelected ? "#fff" : "#f4a80d"}" stroke-width="${isSelected ? 3 : 3}" />
        </g>`;
      }).join("")}
      <g class="chart-tooltip" transform="translate(${tooltipX},${tooltipY})">
        <rect width="${tooltipW}" height="${tooltipH}" rx="12" fill="rgba(255,250,235,.96)" stroke="rgba(173,122,56,.24)" />
        <text x="12" y="18" font-size="10" fill="#9d8060">${formatDate(selected.date)}</text>
        <text x="12" y="38" font-size="12" fill="#5d4028" font-weight="800">${state.child.name} ${selected[metric]} ${metric === "height" ? "cm" : "kg"}</text>
        ${selectedReference == null ? "" : `<text x="12" y="55" font-size="11" fill="#6b8f62" font-weight="800">同龄中间线 ${formatReferenceValue(selectedReference)}</text>`}
      </g>
      ${labels}
    </svg>
  `;
}

function percentileScale(percentile) {
  const left = percentile == null ? 50 : Math.min(97, Math.max(3, percentile));
  return html`
    <div class="percentile-scale" aria-label="同龄参考位置">
      <div class="scale-track"></div>
      <span class="scale-pin" style="left: ${left}%"></span>
      <div class="scale-labels">
        <span>偏低</span>
        <span>常见</span>
        <span>偏高</span>
      </div>
    </div>
  `;
}

function toast(message) {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.classList.add("show");
  window.clearTimeout(toast.timer);
  toast.timer = window.setTimeout(() => el.classList.remove("show"), 1800);
}

document.addEventListener("click", (event) => {
  const avatar = event.target.closest(".avatar");
  if (avatar && !event.target.closest("[data-avatar-upload]")) {
    const input = avatar.querySelector("[data-avatar-upload]");
    if (input) {
      event.preventDefault();
      input.click();
    }
    return;
  }

  const tab = event.target.closest("[data-tab]");
  if (tab) {
    state.activeTab = tab.dataset.tab;
    if (state.activeTab === "profile") state.profileDetail = "";
    if (tab.dataset.editGoal === "true") state.goalEditing = true;
    if (tab.dataset.editCustomReward === "true") state.customRewardEditing = true;
    saveState();
    render();
    return;
  }

  const chartPoint = event.target.closest("[data-chart-point]");
  if (chartPoint) {
    state.chartPointDate = chartPoint.dataset.chartPoint;
    saveState();
    render();
    return;
  }

  const metric = event.target.closest("[data-metric]");
  if (metric) {
    state.metric = metric.dataset.metric;
    saveState();
    render();
    return;
  }

  const range = event.target.closest("[data-range]");
  if (range) {
    state.range = range.dataset.range;
    saveState();
    render();
    return;
  }

  const mode = event.target.closest("[data-analysis-mode]");
  if (mode) {
    state.analysisMode = mode.dataset.analysisMode;
    saveState();
    render();
    return;
  }

  if (event.target.closest("[data-random-reward]")) {
    nextReward();
    return;
  }

  if (event.target.closest("[data-edit-goal]")) {
    state.goalEditing = true;
    saveState();
    render();
    return;
  }

  if (event.target.closest("[data-edit-custom-reward]")) {
    state.customRewardEditing = true;
    saveState();
    render();
    return;
  }

  if (event.target.closest("[data-cancel-custom-reward]")) {
    state.customRewardEditing = false;
    saveState();
    render();
    return;
  }

  if (event.target.closest("[data-cancel-goal]")) {
    state.goalEditing = false;
    saveState();
    render();
    return;
  }

  if (event.target.closest("[data-profile-back]")) {
    state.activeTab = "profile";
    state.profileDetail = "";
    saveState();
    render();
    return;
  }

  const profileDetail = event.target.closest("[data-profile-detail]");
  if (profileDetail) {
    state.activeTab = "profile";
    state.profileDetail = profileDetail.dataset.profileDetail;
    saveState();
    render();
    return;
  }

  const deleteRecord = event.target.closest("[data-delete-record]");
  if (deleteRecord) {
    if (state.records.length <= 1) {
      toast("至少保留一条测量记录");
      return;
    }
    state.deleteRecordIndex = Number(deleteRecord.dataset.deleteRecord);
    render();
    return;
  }

  if (event.target.closest("[data-cancel-delete-record]")) {
    state.deleteRecordIndex = null;
    render();
    return;
  }

  if (event.target.closest("[data-confirm-delete-record]")) {
    const index = state.deleteRecordIndex;
    const record = Number.isInteger(index) ? state.records[index] : null;
    if (!record || state.records.length <= 1) {
      state.deleteRecordIndex = null;
      render();
      toast("至少保留一条测量记录");
      return;
    }
    state.records.splice(index, 1);
    state.deleteRecordIndex = null;
    if (state.chartPointDate === record.date) {
      state.chartPointDate = latestRecord().date;
    }
    saveState();
    render();
    toast("记录已删除，数据已同步");
    return;
  }

  if (event.target.closest("[data-open-reset-confirm]")) {
    state.resetConfirmOpen = true;
    render();
    return;
  }

  if (event.target.closest("[data-cancel-reset]")) {
    state.resetConfirmOpen = false;
    render();
    return;
  }

  if (event.target.closest("[data-confirm-reset]")) {
    state = structuredClone(DEFAULT_STATE);
    saveState();
    render();
    toast("数据已重置");
    return;
  }

});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const chartPoint = event.target.closest("[data-chart-point]");
  if (!chartPoint) return;
  event.preventDefault();
  state.chartPointDate = chartPoint.dataset.chartPoint;
  saveState();
  render();
});

document.addEventListener("change", async (event) => {
  const input = event.target.closest("[data-avatar-upload]");
  if (!input) return;

  const file = input.files?.[0];
  if (!file) return;

  if (!file.type.startsWith("image/")) {
    toast("请选择图片文件");
    input.value = "";
    return;
  }

  try {
    state.child.avatarDataUrl = await prepareAvatarImage(file);
    saveState();
    render();
    toast("头像已更新");
  } catch {
    toast("头像处理失败，请换一张照片");
  } finally {
    input.value = "";
  }
});

function prepareAvatarImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const image = new Image();
      image.onerror = reject;
      image.onload = () => {
        const size = Math.min(image.width, image.height);
        const sx = Math.max(0, (image.width - size) / 2);
        const sy = Math.max(0, (image.height - size) / 2);
        const canvas = document.createElement("canvas");
        canvas.width = 512;
        canvas.height = 512;
        const context = canvas.getContext("2d");
        context.drawImage(image, sx, sy, size, size, 0, 0, 512, 512);
        resolve(canvas.toDataURL("image/jpeg", 0.86));
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

document.addEventListener("submit", (event) => {
  if (event.target.id === "signup-form") {
    event.preventDefault();
    const form = new FormData(event.target);
    const date = String(form.get("date") || new Date().toISOString().slice(0, 10));
    state.account = {
      registered: true,
      username: String(form.get("username") || "").trim() || "本机账号",
      createdAt: new Date().toISOString(),
    };
    state.child.name = String(form.get("childName") || "").trim() || DEFAULT_STATE.child.name;
    state.child.sex = String(form.get("sex") || DEFAULT_STATE.child.sex) === "girl" ? "girl" : "boy";
    state.child.birthdate = String(form.get("birthdate") || DEFAULT_STATE.child.birthdate);
    state.child.targetHeight = Number(form.get("targetHeight")) || DEFAULT_STATE.child.targetHeight;
    state.records = [{
      date,
      height: Number(form.get("height")) || latestRecord().height,
      weight: Number(form.get("weight")) || latestRecord().weight,
      note: "注册时录入的初始信息。",
    }];
    state.activeTab = "home";
    state.profileDetail = "";
    state.goalEditing = false;
    saveState();
    render();
    toast("账号已创建，宝宝档案已导入");
    return;
  }

  if (event.target.id === "record-form") {
    event.preventDefault();
    const form = new FormData(event.target);
    const nextRecord = {
      date: form.get("date"),
      height: Number(form.get("height")),
      weight: Number(form.get("weight")),
      note: String(form.get("note") || "").trim(),
    };
    const existingIndex = state.records.findIndex((record) => record.date === nextRecord.date);
    if (existingIndex >= 0) {
      state.records[existingIndex] = nextRecord;
    } else {
      state.records.push(nextRecord);
    }
    saveState();
    render();
    toast("记录已保存");
  }

  if (event.target.id === "goal-form") {
    event.preventDefault();
    const form = new FormData(event.target);
    state.child.monthlyGainTarget = Number(form.get("monthlyGainTarget"));
    state.child.yearlyGainTarget = Number(form.get("yearlyGainTarget"));
    state.child.targetHeight = Number(form.get("targetHeight"));
    state.goalEditing = false;
    saveState();
    render();
    toast("目标已更新");
  }

  if (event.target.id === "custom-reward-form") {
    event.preventDefault();
    const form = new FormData(event.target);
    state.customReward = {
      title: String(form.get("title") || "").trim(),
      detail: String(form.get("detail") || "").trim(),
    };
    state.rewardIndex = -1;
    state.customRewardEditing = false;
    saveState();
    render();
    toast("自填奖励已保存");
  }
});

render();
