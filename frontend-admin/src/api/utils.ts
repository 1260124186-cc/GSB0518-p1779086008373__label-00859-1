import { ElMessage } from 'element-plus'

/**
 * Copies text to the clipboard and shows a feedback message.
 * @param text The text to copy
 */
export const copyToClipboard = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text)
    ElMessage.success('Code copied to clipboard!')
  } catch (err) {
    console.error('Failed to copy: ', err)
    ElMessage.error('Failed to copy code.')
  }
}
