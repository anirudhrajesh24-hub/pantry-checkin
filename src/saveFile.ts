/** Hands a file to the browser to download. Nothing is sent anywhere. */
export function saveFile(name: string, contents: Blob) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(contents);
  link.download = name;
  link.click();
  // Older versions of Safari need the address to live a little longer than the click.
  setTimeout(() => URL.revokeObjectURL(link.href), 60_000);
}
