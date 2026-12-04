import { Input } from "@/components/ui/input"
import { Button } from '@/components/ui/button'
import { useState, ChangeEvent, useContext, useEffect } from 'react';
import { FileContextType, FileContext, FileData } from "@/lib/context";
import detectSentences from "@/lib/sbd";
import { parseCsv } from "@/lib/csv";


export default function FileUploadButton() {

  const [tempFile, setTempFile] = useState<FileData>({ name: null, text: null, parsed: [] });
  const [fileData, setFileData] = useContext<FileContextType>(FileContext);

  // Extract content of the file and save it to text state
  const handleFileChange = (e: ChangeEvent<HTMLInputElement> | null) => {
    if (e === null) return;
    const files = e.target.files;
    if (files) {

      // Create a new FileReader object
      const selectedFile = files[0];

      const reader = new FileReader();
      // Event listener for FileReader, triggers when the file read is complete
      reader.onload = (event) => {
        let text = event.target?.result as string

        // CSV: load saved source/translation pairs instead of splitting sentences
        if (/\.csv$/i.test(selectedFile.name)) {
          try {
            const parsed = parseCsv(text);
            const name = selectedFile.name.replace(/(_translated)?\.csv$/i, "") + ".txt";
            setTempFile({ name: name, text: parsed.map(s => s.original).join(" "), parsed: parsed });
          } catch (err) {
            alert((err as Error).message);
            setTempFile({ name: null, text: null, parsed: [] });
          }
          return;
        }

        let parsed = detectSentences(text)
        // Save file content to state
        setTempFile({ name: selectedFile.name, text: text, parsed: parsed });
        console.log("File completely read");
      };
      // Read the content of the file as text. This triggers reader.onload upon complete.
      reader.readAsText(selectedFile);
    }
  };

  useEffect(() => {
    if (tempFile.parsed && tempFile.parsed.length > 0) {
      console.log("fileData has been updated");
      console.log(tempFile.parsed);
    }
  }, [tempFile]);

  // Save content of the file to localStorage
  const handleSubmit = () => {
    setFileData(tempFile);
    let fileToSaveLocal: FileData = { name: tempFile.name, text: tempFile.text, parsed: tempFile.parsed };
    if (tempFile.text) {
      localStorage.setItem("chopper_current_file", JSON.stringify(fileToSaveLocal));
    }
  };

  const handleCheck = () => console.log(fileData);


  return (

    <>
      {/* bottun for uploading file*/}
      <p>Upload a .txt file, or a Chopper .csv to continue earlier work</p>
      <div className="flex w-full max-w-sm items-center space-x-2 p-5">
        <Input className="file:text-foreground" type="file" accept='.txt,.csv' placeholder="Up to 5MB" onChange={handleFileChange} />

        {tempFile.name === null ?
          <Button className="shrink-0" disabled>Start translating</Button> :
          <Button className="shrink-0" onClick={handleSubmit}>Start translating</Button>
        }
      </div>
    </>

  )

}
