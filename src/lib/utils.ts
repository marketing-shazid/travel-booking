import { clsx, type ClassValue } from "clsx";
import dayjs from "dayjs";
import { twMerge } from "tailwind-merge";
import Cookies from "js-cookie";
import { authKey } from "./constants";
import * as cheerio from "cheerio";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const RandomString = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// dateTime
export const formatDate = (date: any, type: string = "DD MMM YYYY") => {
  return dayjs(date).format(type);
};
export const formatTime = (date: any) => {
  return dayjs(date).format("h:s A");
};

export const formatDateTime = (date: any) => {
  return dayjs(date).format("h:s A - DD MMM YYYY");
};

// delay Time
export const delay = (ms: number = 4000) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const capitalize = (s: string | any) =>
  s[0]?.toUpperCase() + s?.slice(1);

export const PlaceholderImg = (
  width: number = 600,
  height: number = 400,
): string => {
  return `https://placehold.co/${width}x${height}.png`;
};

// Cookies
export function setCookie(key: string, value: string) {
  return Cookies.set(key, value);
}

export function getCookie(key: string): string | undefined {
  return Cookies.get(key);
}

export function removeCookie(key: string) {
  return Cookies.remove(key);
}

export function IsToken() {
  return Cookies.get(authKey);
}

export const getDateAfterMonths = (months: any) => {
  const date = new Date();
  date.setMonth(date.getMonth() + months);
  return formatDate(date, "YYYY-MM-DD");
};

export function PlanText(content: string): string {
  const $ = cheerio.load(content);
  const plainText = $("body").text();
  return plainText?.slice(0, 500);
}

export function isPromotedTime(lastDate: any): boolean {
  const currentDate = new Date();
  const compareDate = new Date(lastDate);

  currentDate.setHours(0, 0, 0, 0);
  compareDate.setHours(0, 0, 0, 0);

  return currentDate <= compareDate;
}
