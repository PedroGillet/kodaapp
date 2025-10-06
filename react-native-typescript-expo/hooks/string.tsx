/**
 * Converts a text string containing quoted phrases into an array of objects,
 * where each object specifies the text content and whether it should be bold.
 *
 * @param {string} paragraph - The input text string.
 * @returns {Array<{text: string, bold: boolean}>} The structured array.
 */
export interface Isplit_in_parts_the_texts {
  text: string,
  bold: boolean
}

/**
 * 
 * @param paragraph 
 * @returns 
 * This function will hold the details about the texts and show what is bold and what italic, it is working only for one line of text how it should be :).
 */
export const split_in_parts_the_texts = (
  paragraph: string
): Isplit_in_parts_the_texts[] => {
  // Regular expression to find text inside double asterisks (**).
  // The 'g' flag ensures all matches are found.
  // \*\*([^\*]*)\*\* captures the content inside the asterisks (Group 1).
  // It specifically looks for ** followed by non-asterisk characters, followed by **.

  if (paragraph === undefined) {
    console.log(
      `The function split_in_parts_the_texts got an undefined paragraph value and will return an empty array.`
    );
    return [];
  }

  // NEW REGEX: Matches **text_to_be_bolded**
  const regex = /\*\*([^\*]*)\*\*/g;
  const result: Isplit_in_parts_the_texts[] = [];
  let lastIndex = 0;
  let match;

  // 1. Iterate through all bold text segments found by the regex
  while ((match = regex.exec(paragraph)) !== null) {
    // a. Extract the non-bold text segment (text before the **...**)
    const precedingText = paragraph.substring(lastIndex, match.index);

    if (precedingText.length > 0) {
      result.push({
        text: precedingText,
        bold: false
      });
    }

    // b. Extract the bold text segment (the content of Group 1: [^\*]*)
    //    match[1] holds the text *inside* the ** **
    const boldText = match[1];

    if (boldText.length > 0) {
      result.push({
        text: boldText,
        bold: true
      });
    }

    // c. Update the cursor position to the end of the current match (including both sets of asterisks)
    lastIndex = match.index + match[0].length;
  }

  // 2. Handle any remaining text after the last bolded phrase
  const remainingText = paragraph.substring(lastIndex);
  if (remainingText.length > 0) {
    result.push({
      text: remainingText,
      bold: false
    });
  }

  return result;
};

/**
 * Splits a text block into an array of non-blank lines.
 * It first unescapes double-escaped newlines (\\n -> \n), then performs a robust split
 * on all common newline formats (\n, \r\n, \r), and finally filters out blank lines.
 *
 * @param {string} content The input string, potentially with multiple lines and escaped newlines.
 * @returns {string[]} An array of strings, where each element is a non-blank line of content.
 */
/*
is not working good 
export const TextSplitForcedFix = (content: string): string[] => {
  if (typeof content !== 'string' || content.length === 0) {
    return [];
  }

  // 1. Unescape newlines: Converts literal '\\n' sequences into the actual newline character '\n'.
  // This is the critical step if your server is double-escaping the string.
  let cleanedContent = content.replace(/\\n/g, '\n');

  // 2. Robust Splitting: Splits on ALL common newline types (\r?\n|\r).
  // This handles Unix (\n), Windows (\r\n), and old Mac (\r) formats.
  const lines = cleanedContent.split(/\r?\n|\r/g);

  // 3. Filtering: Removes empty strings.
  // This filters out the blank items created by paragraph breaks (e.g., \n\n)
  // and lines containing only whitespace.
  const nonBlankLines = lines.filter(line => line.trim().length > 0);

  return nonBlankLines;
};*/

/**
 * Checks if a single string line starts with a number followed by a period (like a list item)
 * and extracts the number and the remaining text.
 *
 * @param {string} line The input string (a single line of text).
 * @returns {ITextListItem} An object containing the parsing results.
 */
export const TextParseNumberedListItem = (line: string) => {
  // Regex: Matches start of line, optional whitespace, (Group 1: digits), 
  // literal period, optional whitespace, (Group 2: the rest of the text).
  const regex = /^\s*(\d+)\.\s*(.*)$/;

  const match = line.match(regex);

  if (match) {
    // CASE 1: MATCH FOUND (It IS a list item)
    return {
      isListItem: true,
      // Convert the captured number (Group 1) to an integer
      number: parseInt(match[1], 10),
      // The text is the content of the second capturing group (Group 2), trimmed
      text: match[2].trim()
    };
  } else {
    // CASE 2: NO MATCH FOUND (It is NOT a list item)
    // We simply return the original line, trimmed.
    // This is safe because if the line did start with a number/period, 
    // it would have been caught by the regex above.
    return {
      isListItem: false,
      number: null,
      text: line.trim()
    };
  }
};