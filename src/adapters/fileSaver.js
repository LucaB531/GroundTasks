// Saving a file from the app. On the iPhone (and wherever files can be
// shared) it opens the share sheet, where "Save to Files" stores it;
// elsewhere the browser downloads it.
//
// Returns true once the file is shared or downloaded, false if the share
// sheet was closed without saving.
export async function saveFile(blob, fileName) {
  const file = new File([blob], fileName, { type: blob.type })

  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file] })
      return true
    } catch (error) {
      if (error.name === 'AbortError') return false
      throw error
    }
  }

  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
  return true
}
