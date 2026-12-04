import { useContext } from 'react';
import FileSubmission from "@/components/fileSubmittion"
import TranslationForm from "@/components/translationForm";
import { FileContext, FileContextType } from "@/lib/context"


export default function NewFile() {
    const [fileData, setFileData] = useContext<FileContextType>(FileContext);

    return (
        <>
            {fileData.parsed && fileData.parsed.length > 0 ?
                <>
                    <p className='p-10 mb-10 text-center'>
                        Translate each sentence below.<br />
                        Your work saves automatically in this browser. Download it as TXT or CSV at any time.
                    </p>
                    <TranslationForm />
                </>
                :
                <>
                    <p className='p-10 mb-10 text-center'>
                        Add the text you want to translate.<br />
                        Chopper splits it into sentences so you can work through them one at a time.
                    </p>
                    <FileSubmission />
                </>
            }
        </>
    )
};
