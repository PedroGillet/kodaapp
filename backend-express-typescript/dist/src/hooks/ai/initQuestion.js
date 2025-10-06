import axios from "axios";
import config from "../../config/config.js";
import { Firebase_GetDoc } from "../firebase.js";
import { getDecryptedDocument } from "../files.js";
import { FOR_AI__createFileDataPart__FOR_AI } from "./analize.js";
/**
 *
 * @param question
 * @returns
 * Will return result that contain items reffered to the question
 * You can attach 10 files max
 */
export const AI_InitQuestion = async (question, AbortTheQuestion) => {
    /**
     * Should contain the mime types and the buffer
     */
    const documentsForTheQuestion = [];
    if (
    // question.DocumentsIDs !== undefined && question.DocumentsIDs?.length > 0
    Array.isArray(question.DocumentsIDs)) {
        // now we load the files here
        // for()
        for (const attachedDocObject of question.DocumentsIDs) {
            console.log("AbortTheQuestion():", AbortTheQuestion());
            if (AbortTheQuestion() === true) {
                return null;
            }
            const documentResource = await Firebase_GetDoc(question.userId, "documents", attachedDocObject.documentId);
            const document = documentResource;
            // console.log("document:", document);
            console.log("AbortTheQuestion() before getDecryptedDocument:", AbortTheQuestion());
            if (AbortTheQuestion() === true) {
                return null;
            }
            const resultBufferFile = await getDecryptedDocument(question.userId, document);
            const resultBufferFileFinal = resultBufferFile;
            if (resultBufferFileFinal.buffer === null) {
                console.log("AI_InitQuestion loading the buffer file is null for document: ", document);
            }
            else {
                documentsForTheQuestion.push(resultBufferFileFinal);
            }
        }
    }
    console.log("documentsForTheQuestion for the question:", documentsForTheQuestion);
    try {
        // const fileMimeType = "image/jpeg";
        let requestPayload;
        // const imageData = fileBuffer.toString('base64');
        const generationConfig = {
            responseMimeType: "application/json",
            responseSchema: {
                type: "OBJECT",
                properties: {
                    /////////////////////////////////////////
                    /*AskSomethingAboutFilesInTheDatabase: {
                      type: "BOOLEAN",
                      description: `If User include file names in the question`
                    },
                    AskSomethingAboutFilesInTheDatabase_FileNames: {
                      type: "ARRAY",
                      description: `If User include file names in the question, please put all the file names in the question`,
                      items: {
                        type: "STRING" // 2. Each item in the array must be a STRING
                      }
                    },*/
                    PromptNotDefined: {
                        type: "STRING",
                        description: "When the other properties don't give answer"
                    },
                    SummarizeDocument: {
                        type: "BOOLEAN",
                        description: "If user ask to Summarize the document"
                    },
                    SummarizeDocumentText: {
                        type: "STRING",
                        description: "If user ask to Summarize the document"
                    },
                    /*PutTheDocumentInFolder: {
                      type: "BOOLEAN",
                      description: "When user ask some file or files to be added in some category / folder"
                    },
                    PutTheDocumentInFolder_FilesNames: {
                      type: "ARRAY",
                      description: "When user ask some file or files to be added in some category / folder, get the file names and put in array",
                      items: {
                        type: "STRING" // 2. Each item in the array must be a STRING
                      }
                    },
                    PutTheDocumentInFolder_CategoriesNames: {
                      type: "ARRAY",
                      description: "When user ask some file or files to be added in some category / folder, get the categories and put in array",
                      items: {
                        type: "STRING" // 2. Each item in the array must be a STRING
                      }
                    },*/
                    AskItemsList: {
                        type: "BOOLEAN",
                        description: "When user ask anything about the document / documents but should wait a list of items",
                    },
                    AskItemsList_Count: {
                        type: "NUMBER",
                        description: "When user ask anything about the document / documents but should wait a list of items return me back the number of the items that the user wants",
                    },
                    AskItemsList_Items: {
                        type: "ARRAY",
                        description: "When user ask anything about the document / documents but should wait a list of items, return me back the items from the document / documents, item should contain max 20 words, should be separated in 2 parts where first part will be bold between **",
                        items: {
                            type: "STRING" // 2. Each item in the array must be a STRING
                        }
                    },
                    AskItemsList_LeadParagraph: {
                        type: "STRING",
                        description: `Make lead summary paragraph max 20 words with 2 parts, make the first part to be bold between **`
                    },
                    AskItemList_CompleteContent: {
                        type: "STRING",
                        description: `When user ask anything about the document / documents but should wait a list of items, return me back the items from the document / documents, item should contain max 20 words, should be separated in 2 parts where first part will be bold between **, but remember, now you create each line of text start with number and in the end istead of \n for new line add [new-line] of course if the list item is last don't add [new-line]`
                    },
                }
            }
        };
        const parts = [
            { text: question.question }
        ];
        for (const documentForPart of documentsForTheQuestion) {
            // documentForPart.
            parts.push(FOR_AI__createFileDataPart__FOR_AI(documentForPart.buffer, documentForPart.mimeType));
        }
        requestPayload = {
            contents: [
                {
                    parts: parts
                }
            ],
            generationConfig
        };
        // Make the API call to Gemini.
        const apiKey = config.google.gemini.key;
        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;
        console.log("Starting the contact with AI");
        // axios.post()
        console.log("AbortTheQuestion() before await axios.post(apiUrl, requestPayload:", AbortTheQuestion());
        if (AbortTheQuestion() === true) {
            return null;
        }
        const response = await axios.post(apiUrl, requestPayload, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        console.log('Ending the contact with AI');
        const analysis = response.data.candidates[0].content.parts[0].text;
        const parsedAnalysis = JSON.parse(analysis);
        return {
            success: true,
            parsedAIResult: parsedAnalysis
        };
    }
    catch (error) {
        console.log("error getting the data from AI:", error);
        return {
            success: false,
            error: error,
        };
    }
};
export const ConvertAIResultInCOntentForBack = (result) => {
    if (result.SummarizeDocument === true) {
        return result.SummarizeDocumentText;
    }
    else if (result.AskItemsList === true) {
        return `${result.AskItemsList_LeadParagraph}[new-line][new-line]${result.AskItemList_CompleteContent}`;
    }
    else {
        return result.PromptNotDefined;
    }
};
//# sourceMappingURL=initQuestion.js.map