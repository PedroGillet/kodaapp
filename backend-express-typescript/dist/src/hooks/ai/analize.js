import axios from "axios";
import config from "../../config/config.js";
export const FOR_AI__createFileDataPart__FOR_AI = (fileBuffer, fileMimeType) => {
    const imageData = fileBuffer.toString('base64');
    return {
        inlineData: {
            mimeType: fileMimeType,
            data: imageData
        }
    };
};
export const AI_AnalizeDocuments = async (docsBuffers) => {
    ///return null;
    try {
        // const fileMimeType = "image/jpeg";
        let requestPayload;
        // const imageData = fileBuffer.toString('base64');
        const generationConfig = {
            responseMimeType: "application/json",
            responseSchema: {
                type: "OBJECT",
                properties: {
                    ai_documentType: { type: "STRING" },
                    ai_dateIssued: { type: "NUMBER", description: "The format should be in seconds or 0 if not valid date" },
                    ai_dateEnded: { type: "NUMBER", description: "The format should be in seconds or 0 if not valid date" },
                    ai_summary: { type: "STRING", description: "Sensitive information hide with stars" }
                }
            }
        };
        /*requestPayload = {
          contents: [
            {
              parts: [
                { text: "Analyze this image. Identify the type of document, its issued date, and end date. If the information is not present, use 'N/A'. Provide a short summary of the document content as well." },
                { inlineData: { mimeType: fileMimeType, data: imageData } }
              ]
            }
          ],
          generationConfig
        };*/
        // Build the 'parts' array with the text prompt and all image data
        const parts = [
            { text: "Tell me more about the pdf document. what you aread about Mammalian musclespindle?" }
        ];
        // Loop through the array of files and add each one to the parts array
        for (const bufferDetails of docsBuffers) {
            parts.push(FOR_AI__createFileDataPart__FOR_AI(bufferDetails.buffer, bufferDetails.mimeType));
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
export const GetInfoAboutImageDocument = async (fileBuffer, fileMimeType) => {
    try {
        // const fileMimeType = "image/jpeg";
        let requestPayload;
        const imageData = fileBuffer.toString('base64');
        const generationConfig = {
            responseMimeType: "application/json",
            responseSchema: {
                type: "OBJECT",
                properties: {
                    ai_documentType: { type: "STRING" },
                    ai_dateIssued: { type: "NUMBER", description: "The format should be in seconds or 0 if not valid date" },
                    ai_dateEnded: { type: "NUMBER", description: "The format should be in seconds or 0 if not valid date" },
                    ai_summary: { type: "STRING", description: "Sensitive information hide with stars" }
                }
            }
        };
        requestPayload = {
            contents: [
                {
                    parts: [
                        { text: "Analyze this image. Identify the type of document, its issued date, and end date. If the information is not present, use 'N/A'. Provide a short summary of the document content as well." },
                        { inlineData: { mimeType: fileMimeType, data: imageData } }
                    ]
                }
            ],
            generationConfig
        };
        // Make the API call to Gemini.
        const apiKey = config.google.gemini.key;
        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;
        console.log("Starting the contact with AI");
        // axios.post()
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
//# sourceMappingURL=analize.js.map