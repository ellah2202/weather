import { computed, effect, signal } from "./signal";

function getById(id:string) {
    return document.querySelector<HTMLElement>('#' + id);
}

function checkUpdate(id: string, getValue: () => string) {
    effect(() => {
        const element = getById(id);
        if (element) element.innerHTML = getValue();
    });
}

export function initClock() {
  const now = signal(new Date());

  const hours = computed(() => {
    const value = now.value.getHours();

    return String(value % 12 || 12).padStart(2, "0");
  });
  const minutes = computed(() => String(now.value.getMinutes()).padStart(2, "0"));
  const seconds = computed(() => String(now.value.getSeconds()).padStart(2, "0"));
  const date = computed(() => String(now.value.getDate()).padStart(1, "0"));
  const day = computed(() => String(now.value.getDay()));
  const month = computed(() => String(now.value.getMonth()));

  const intervalId = setInterval(() => {
    now.value = new Date();
  }, 1000);

  checkUpdate("hours", () => hours.value);
  checkUpdate("minutes", () => minutes.value);
  checkUpdate("secondes", () => seconds.value);
  checkUpdate("days", () => day.value);
  checkUpdate("dates", () => date.value);
  checkUpdate("months", () => month.value);

  return () => {
    clearInterval(intervalId);
  };
}