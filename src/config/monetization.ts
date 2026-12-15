/** Google AdSense + Adsterra tags for rashifal.net (publisher panel Dec 2026). */
export const ADSENSE_CLIENT = "ca-pub-3483870164836220";

export const ADSTERRA = {
  iframeHost: "https://bicea.org/22/",
  nativeHost: "https://bicea.org/21/",
  socialBar: "https://bicea.org/14/3b404d2bd26210b42328f022f9219395",
  /** Off by default — enable only if you are not running AdSense review (aggressive). */
  popunder: "",
  // popunder: "https://afders.org/1/7c327283c7151866c606ebab555ce632",
  smartlink: "https://arwf.org/4/f9cf6348e315ddf83d51350a586c8207",
  units: {
    "160x300": { key: "06f296cabbcb2e1af30b75196a0c803d", w: 160, h: 300 },
    "160x600": { key: "bc967bcc8ad3a688e424a367702308fc", w: 160, h: 600 },
    "300x250": { key: "d0e27fdd1502c9640b0a2e0d4826d46e", w: 300, h: 250 },
    "320x50": { key: "d4b437416324ef1ee7bc9aacda152e34", w: 320, h: 50 },
    "468x60": { key: "2a6f6420f2469b1374aad302e681c91a", w: 468, h: 60 },
    "728x90": { key: "e8092a2e5ef3a42eedf9657b008fa4d2", w: 728, h: 90 },
    native: {
      key: "8c1962042af3125c8296bddff4d501a2",
      containerId: "container-8c1962042af3125c8296bddff4d501a2",
    },
  },
} as const;

export type AdsterraUnitKey = keyof typeof ADSTERRA.units;