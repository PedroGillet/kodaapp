import type {
  NextFunction,
  // Request, 
  Response
} from "express";
// import path from 'path';
import fs from 'fs';
// import axios from 'axios';
// import config from "../../config/config.js";
import { AI_AnalizeDocuments, GetInfoAboutImageDocument } from "../../hooks/ai/analize.js";
import { AI_InitQuestion, ConvertAIResultInCOntentForBack } from "../../hooks/ai/initQuestion.js";
import type { CustomRequest } from "../../interfaces/routes.js";

export const AICheckTheDocumentForDetails_Demo = async (

  // req: Request,
  req: CustomRequest,
  res: Response,
  next: NextFunction

) => {


  // fs.readFileSync()
  // const fileBuffer = await fs.readFileSync("./assets/files-temp/example-document.jpg");
  // example-credit-card.jpg
  //const fileBuffer = await fs.readFileSync("./assets/files-temp/example-credit-card.jpg");
  // testing purposes
  const fileBuffer = await fs.readFileSync("./assets/files-temp/example-credit-card-2.jpg");


  const results = await GetInfoAboutImageDocument(fileBuffer, "image/jpeg");

  console.log("results: ");
  console.log(results);

  return res.status(200).json({
    thePageWorks: "It is working",
    results: results,
  })
}

export const AI_AskQuestionsAboutTheDocuments_Demo = async (

  // req: Request,
  req: CustomRequest,
  res: Response,
  next: NextFunction

) => {


  const fileBuffer = await fs.readFileSync("./assets/files-temp/example-credit-card-2.jpg");

  const fileBufferPDF = await fs.readFileSync("./assets/files-temp/somatosensory.pdf");


  const results = await AI_AnalizeDocuments([
    {
      buffer: fileBuffer,
      mimeType: "image/jpeg"
    },
    {
      buffer: fileBufferPDF,
      mimeType: "application/pdf"
    },
  ]);


  return res.status(200).json({
    thePageWorks: "It is working",
    results: results,
  })
}







/**
 * This action will use gemini and will analize the files
 * @param req 
 * @param res 
 * @param next 
 */
export const AI_LoadAnswersForTheFiles = async (

  // req: Request,
  req: CustomRequest,
  res: Response,
  next: NextFunction

) => {

  let resultAI = {};
  try {
    resultAI = await AI_AnalizeDocuments([]);
  }
  catch (error) {
    console.log("Error Loading the AI Details and Feedback");
    return res.status(500).json({
      error: true,
      errorFromServer: error,
      message: "AI loading data error"
    })
  }

  return res.status(200).json({
    success: true,
    resultAI: resultAI,
    answer: "This will be example answer"
  })

}




export const AITestQuestionInit = async (

  // req: Request,
  req: CustomRequest,
  res: Response,
  next: NextFunction

) => {

  const result = await AI_InitQuestion(
    {
      chatScreenType: "document-id-based",
      question: `What is the color of the glasses?`,
      DocumentsIDs: [


        // no need to include this
        // "h67fskuQGeU0vDhJMLeg",

        // this document is pdf document for anatomy example
        "6031nq52ikT8qw1JGIUh",

        //Document newsletter pdf
        "VssyTbCRIMDsL2hPVSUE",

        // nino photo
        // "NFlO4lvZkP1ZHy8wpVmQ"
      ],
      parentDocumentId: "VssyTbCRIMDsL2hPVSUE",
      userId: "keUF1mZJ9WgpObDB3J1TWIVcz2j1"
    }, () => { return false }
  );

  let feedback = {
    AITestQuestionInit: true,
    ai_result: ""
    // AIResult: result,
  };
  if (result !== null && result.success === true) {
    feedback.ai_result = result.parsedAIResult;
  }

  return res.status(200).json(feedback);
}


export const AIGetInitialAnswers = async (

  // req: Request,
  req: CustomRequest,
  res: Response,
  next: NextFunction

) => {

  // testing if the route works
  // return res.status(200).json({ isworking: true });

  let ClientAbourtedTheQuestion: boolean = false;

  res.on("close", () => {
    ClientAbourtedTheQuestion = true;
    console.log("Client have aborted the question.");
  });

  const FClientAbourtedTheQuestionF = (): boolean => {
    return ClientAbourtedTheQuestion;
  }

  console.log("ClientAbourtedTheQuestion:", ClientAbourtedTheQuestion);

  /*if(ClientAbourtedTheQuestion===true){
    return res.status(500).json({
      canceled: true,
      message: "The Question Is Cancelled",
    });
  }*/

  try {

    console.log("JSON.parse(req.body.question):", JSON.parse(req.body.question));

    const question = JSON.parse(req.body.question);

    const result = await AI_InitQuestion(
      question,
      FClientAbourtedTheQuestionF
    );
    if (result === null) {
      return res.status(500).json({
        aborted: true,
        message: "The request question is aborted by the user.",
        // ai_response_content: "You stopped this response"
      });
    }

    let feedback = {

      success: true,
      message: "AI results generated",
      // AI_result: result,
      question: question,
      ai_response_content: ""
      // AIResult: result,
    };

    // result.parsedAIResult

    if (result.success === true) {
      // feedback.ai_result = result.parsedAIResult;
      feedback.ai_response_content = ConvertAIResultInCOntentForBack(result.parsedAIResult);
    }

    console.log("feedback:", feedback);

    return res.status(200).json(feedback);
  }
  catch (error) {
    return res.status(500).json({
      error: true,
      errorFromService: error,
      message: "Getting Inital Answer have error",
    });
  }

}

