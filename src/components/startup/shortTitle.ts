/** "Kickoff call (60 minutes)" → "Kickoff call": lists that must stay short. */
export const shortTitle = (title: string): string => title.replace(/ \(.*\)$/, "");
