type ClassValue = string | number | null | undefined | false | ClassValue[];

export function cn(...inputs: ClassValue[]): string {
  const classes: string[] = [];

  for (const value of inputs) {
    if (!value) continue;

    if (Array.isArray(value)) {
      const joined = cn(...value);
      if (joined) classes.push(joined);
    } else {
      classes.push(String(value));
    }
  }

  return classes.join(" ");
}
