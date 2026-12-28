import {
  blackImg,
  blueImg,
  burgundyImg,
  iphone18CameraImg,
  iphone18FrameImg,
  iphoneLockscreenImg,
  whiteImg,
} from "../utils";
import type {
  BentoStat,
  ChipStat,
  HighlightSlide,
  PhoneModel,
  SizeOption,
} from "../types";

export const navLists: string[] = ["Store", "Mac", "iPad", "iPhone", "Watch", "Support"];

export const hightlightsSlides: HighlightSlide[] = [
  {
    id: 1,
    type: "image",
    textLists: ["Deep Burgundy.", "iPhone 18 Pro Max.", "A finish worth a closer look."],
    image: iphone18CameraImg,
    imageAlt: "Close-up of the iPhone 18 Pro Max camera plateau in Deep Burgundy",
    videoDuration: 4,
  },
  {
    id: 2,
    type: "chip",
    textLists: ["A20 Pro.", "2nm silicon power.", "Cooler. Faster. Smarter."],
    imageAlt: "A20 Pro chip",
    videoDuration: 4.5,
  },
  {
    id: 3,
    type: "image",
    textLists: ["iOS 27.", "Liquid Glass, refined.", "Made for the Pro display."],
    image: iphoneLockscreenImg,
    imageAlt: "iPhone Lock Screen and Home Screen",
    imageClass: "lockscreen-slide-image",
    videoDuration: 3.5,
  },
  {
    id: 4,
    type: "image",
    textLists: ["Forged unibody.", "Anodized burgundy.", "Built to run cool."],
    image: iphone18FrameImg,
    imageAlt: "iPhone 18 Pro Max burgundy aluminum unibody frame",
    videoDuration: 3.8,
  },
];

export const models: PhoneModel[] = [
  {
    id: 1,
    name: "Deep Burgundy",
    title: "iPhone 18 Pro Max in Deep Burgundy",
    color: ["#6B1326", "#C9566E", "#2B0A10"],
    img: burgundyImg,
  },
  {
    id: 2,
    name: "Graphite",
    title: "iPhone 18 Pro Max in Graphite",
    color: ["#3A373C", "#6E6A70", "#161518"],
    img: blackImg,
  },
  {
    id: 3,
    name: "Champagne Silver",
    title: "iPhone 18 Pro Max in Champagne Silver",
    color: ["#D9CFC4", "#FFFFFF", "#A39A90"],
    img: whiteImg,
  },
  {
    id: 4,
    name: "Midnight Navy",
    title: "iPhone 18 Pro Max in Midnight Navy",
    color: ["#24324F", "#5B6F99", "#0D1320"],
    img: blueImg,
  },
];

export const sizes: SizeOption[] = [
  { label: "18 Pro", value: "small" },
  { label: "18 Pro Max", value: "large" },
];

export const bentoStats: [BentoStat, BentoStat, BentoStat] = [
  {
    value: 48,
    suffix: "MP",
    label: "Triple Fusion cameras",
    sub: "Main, Ultra Wide and 8x Telephoto — all 48MP.",
  },
  {
    value: 39,
    suffix: "h",
    label: "Video playback",
    sub: "The longest battery life ever on an iPhone.",
  },
  {
    value: 2,
    suffix: "nm",
    label: "A20 Pro process",
    sub: "Next-generation silicon, built for Apple Intelligence.",
  },
];

export const chipStats: ChipStat[] = [
  { value: 40, suffix: "%", label: "faster CPU" },
  { value: 6, suffix: "-core", label: "GPU with ray tracing" },
  { value: 2, suffix: "x", label: "Neural Engine speed" },
];

export const footerLinks: string[] = [
  "Privacy Policy",
  "Terms of Use",
  "Sales Policy",
  "Legal",
  "Site Map",
];
