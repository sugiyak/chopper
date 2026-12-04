"use client"

import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { useContext, useState } from "react"
import { FileContext, FileData } from "@/lib/context"


export default function TranslationForm() {

  const [fileData, setFileData] = useContext(FileContext);

  function saveTranslation(i: number, value: string) {
    if (fileData.parsed === null) return;

    // Update translation for the specific index
    const updatedFileData = {
      ...fileData,
      parsed: fileData.parsed.map((obj, index) =>
        index === i ? { ...obj, translation: value } : obj
      )
    };
    setFileData(updatedFileData);
    localStorage.setItem("chopper_current_file", JSON.stringify(updatedFileData));
  }

  function handleCopy(i: number, origin: string) {
    // Copy the original text to the corresponding translation textarea
    saveTranslation(i, origin);
  }

  function downloadTextAsFile(filename: string, text: string) {
    // Create a blob with the text content
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });

    // Create a link element
    const link = document.createElement('a');

    // Set link's href to point to the Blob
    link.href = window.URL.createObjectURL(blob);

    // Configure the link to automatically download the blob when clicked
    link.download = filename;

    // Append link to the body (required for Firefox)
    document.body.appendChild(link);

    // Simulate a click on the link to trigger the download
    link.click();

    // Clean up by removing the link
    setTimeout(() => {
      window.URL.revokeObjectURL(link.href);
      link.parentNode?.removeChild(link);
    }, 0);
  }

  function combineTranslations() {
    if (fileData.parsed) {
      // Combine all translations into one string, separated by a space or other delimiter
      return fileData.parsed.map((s, i) => (i === 0 ? '' : s.newParagraph ? '\n\n' : ' ') + s.translation).join('');
    }
    return '';
  }

  function handleDownloadTxt() {
    const combinedText = combineTranslations();
    if (combinedText && fileData.name) { // Ensure fileData.name is not null
      const baseName = fileData.name.replace(/\.txt$/i, '');
      downloadTextAsFile(`${baseName}_translated.txt`, combinedText);
    }
  }

  function handleDownloadCsv() {
  if (!fileData.parsed || !fileData.name) return;

  const escape = (value: string) => `"${value.replace(/"/g, '""')}"`;
  const rows = fileData.parsed.map(s =>
    [escape(s.original.trim()), escape(s.translation)].join(',')
  );
  const csv = '\uFEFF' + ['source,translation', ...rows].join('\r\n');

  const baseName = fileData.name.replace(/\.txt$/i, '');
  downloadTextAsFile(`${baseName}_translated.csv`, csv);
  }
  
  function handleNewFile() {
  if (!window.confirm("Start a new file? Your current translation will be deleted. Download it first if you want to keep it.")) return;
  localStorage.removeItem("chopper_current_file");
  setFileData({ name: null, text: null, parsed: [] });
  }
  // 
  return (
    <>
      <div className="flex gap-3">
        <Button variant="outline" onClick={handleNewFile}>Start New File</Button>
        <Button onClick={handleDownloadTxt}>Download TXT</Button>
        <Button onClick={handleDownloadCsv}>Download CSV</Button>
      </div>
      {
        fileData.parsed?.map((obj, i) => {
          return (
            <div className={`w-1/2 p-2 my-16 content-between`} key={i}>
              <p className="mb-3">{obj.original}</p>
              <Textarea
                placeholder="Enter your translation here"
                onChange={e => saveTranslation(i, e.target.value)}
                value={obj.translation || ''}
              />
              <Button className="mt-3" variant="outline" onClick={() => handleCopy(i, obj.original)}>Copy Source</Button>
            </div>
          )
        }) ?? null}
    </>
  )
}
