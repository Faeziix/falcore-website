const postDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export function formatPostDate(isoDate: string) {
  return postDateFormatter.format(new Date(`${isoDate}T00:00:00Z`));
}
