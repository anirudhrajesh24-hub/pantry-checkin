/** Asks the browser never to clear this site's data on its own. It may say no. */
export async function askToKeepData(): Promise<boolean> {
  return (await navigator.storage?.persist?.()) ?? false;
}

export async function isDataKept(): Promise<boolean> {
  return (await navigator.storage?.persisted?.()) ?? false;
}
